import { describe, expect, it } from 'vitest';
import { DIAGNOSTIC_QUESTION_IDS } from '../../data/diagnostic';
import { MODULES, type ModuleId } from '../../data/modules';
import { QUESTIONS } from '../../data/questions';
import type { GradableQuestion, QuestionTier } from '../../data/types';
import {
  buildSevenDayPlan,
  diagnosticLevel,
  diagnosticTierLabel,
  scoreDiagnostic,
  strongestModule,
  weakestModules,
} from '../diagnostic';

type DiagnosticQuestion = GradableQuestion & {
  moduleId: ModuleId;
  tier: QuestionTier;
};

const questions: DiagnosticQuestion[] = [
  {
    id: 'q-basic-solution',
    moduleId: 'solution',
    tier: 'basic',
    type: 'choice',
    correctIndex: 0,
    answer: 'A',
  },
  {
    id: 'q-basic-air',
    moduleId: 'air',
    tier: 'basic',
    type: 'fill',
    answer: 'O₂',
  },
  {
    id: 'q-medium-matter',
    moduleId: 'matter',
    tier: 'medium',
    type: 'choice',
    correctIndex: 1,
    answer: 'B',
  },
  {
    id: 'q-hard-metal',
    moduleId: 'metal',
    tier: 'hard',
    type: 'fill',
    answer: 'Cu',
  },
];

describe('diagnosticLevel', () => {
  it('按正确率划分四个层级', () => {
    expect(diagnosticLevel(90).label).toBe('稳定区');
    expect(diagnosticLevel(89).label).toBe('提升区');
    expect(diagnosticLevel(70).label).toBe('提升区');
    expect(diagnosticLevel(69).label).toBe('修复区');
    expect(diagnosticLevel(45).label).toBe('修复区');
    expect(diagnosticLevel(44).label).toBe('起步区');
  });

  it('每个层级都有可展示的标题与建议', () => {
    for (const percent of [0, 30, 50, 80, 100]) {
      const level = diagnosticLevel(percent);
      expect(level.title.length).toBeGreaterThan(0);
      expect(level.description.length).toBeGreaterThan(0);
    }
  });
});

describe('diagnosticTierLabel', () => {
  it('返回中文难度名', () => {
    expect(diagnosticTierLabel('basic')).toBe('基础题');
    expect(diagnosticTierLabel('medium')).toBe('中档题');
    expect(diagnosticTierLabel('hard')).toBe('综合题');
  });
});

describe('scoreDiagnostic', () => {
  const now = new Date(2026, 11, 13, 10, 0);

  it('按题统计总分、层级与模块，并按 modules 顺序输出', () => {
    const result = scoreDiagnostic(
      questions,
      {
        'q-basic-solution': { choiceIndex: 0 },
        'q-basic-air': { text: 'CO2' },
        'q-medium-matter': { choiceIndex: 1 },
      },
      now,
    );

    expect(result.correct).toBe(2);
    expect(result.total).toBe(4);
    expect(result.percent).toBe(50);
    expect(result.completedAt).toBe(now.toISOString());
    expect(result.byTier).toEqual({
      basic: { correct: 1, total: 2 },
      medium: { correct: 1, total: 1 },
      hard: { correct: 0, total: 1 },
    });
    expect(result.byModule).toEqual([
      { moduleId: 'matter', correct: 1, total: 1 },
      { moduleId: 'air', correct: 0, total: 1 },
      { moduleId: 'solution', correct: 1, total: 1 },
      { moduleId: 'metal', correct: 0, total: 1 },
    ]);
    expect(result.wrongIds).toEqual(['q-basic-air', 'q-hard-metal']);
    expect(result.plan).toHaveLength(7);
  });

  it('空试卷不会除以零', () => {
    const result = scoreDiagnostic([], {}, now);
    expect(result.percent).toBe(0);
    expect(result.total).toBe(0);
    expect(result.byModule).toEqual([]);
    expect(result.plan).toHaveLength(7);
  });
});

describe('plan and module helpers', () => {
  const results = [
    { moduleId: 'matter' as ModuleId, correct: 1, total: 2 },
    { moduleId: 'air' as ModuleId, correct: 0, total: 2 },
    { moduleId: 'solution' as ModuleId, correct: 2, total: 2 },
    { moduleId: 'metal' as ModuleId, correct: 1, total: 4 },
  ];

  it('七天计划从最薄弱模块开始，且每天任务完整', () => {
    const plan = buildSevenDayPlan(results);
    expect(plan).toHaveLength(7);
    expect(plan.map((day) => day.day)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(plan[0].moduleId).toBe('air');
    expect(plan[0].taskType).toBe('lesson');
    expect(plan[0].lessonSlug).toBe('air-oxygen');
    expect(plan.every((day) => day.minutes > 0 && day.title && day.description)).toBe(true);
  });

  it('能找出最强与最弱模块', () => {
    expect(strongestModule(results)?.moduleId).toBe('solution');
    expect(weakestModules(results, 2)).toEqual(['air', 'metal']);
  });

  it('空结果返回 null 与空数组', () => {
    expect(strongestModule([])).toBeNull();
    expect(weakestModules([])).toEqual([]);
  });
});

describe('DIAGNOSTIC_QUESTION_IDS', () => {
  it('16 道诊断题真实存在、不重复，八大模块各 2 道且均可自动判分', () => {
    expect(DIAGNOSTIC_QUESTION_IDS).toHaveLength(16);
    expect(new Set(DIAGNOSTIC_QUESTION_IDS).size).toBe(16);
    const map = new Map(QUESTIONS.map((question) => [question.id, question]));
    const countByModule = new Map<ModuleId, number>();
    for (const id of DIAGNOSTIC_QUESTION_IDS) {
      const question = map.get(id);
      expect(question, `诊断题 ${id} 不存在`).toBeTruthy();
      expect(['choice', 'fill']).toContain(question!.type);
      countByModule.set(question!.moduleId, (countByModule.get(question!.moduleId) ?? 0) + 1);
    }
    for (const module of MODULES) {
      expect(countByModule.get(module.id), `${module.id} 诊断题数量`).toBe(2);
    }
  });
});
