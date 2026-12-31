import type { ModuleId } from '../modules';
import type { Question, QuestionTier } from '../types';

export const CHOICE_LETTERS = ['A', 'B', 'C', 'D'] as const;

export interface ChoiceSpec {
  topic: string;
  tier: QuestionTier;
  stem: string;
  options: string[];
  correct: number;
  solution: string;
  hint?: string;
  commonMistake?: string;
}

export interface FillSpec {
  topic: string;
  tier: QuestionTier;
  stem: string;
  answer: string;
  acceptableAnswers?: string[];
  solution: string;
  hint?: string;
  commonMistake?: string;
}

export interface ExperimentSpec {
  topic: string;
  tier: QuestionTier;
  stem: string;
  answer: string;
  solution: string;
  hint?: string;
  commonMistake?: string;
  scoringPoints: string[];
}

export interface CalculationSpec {
  topic: string;
  tier: QuestionTier;
  stem: string;
  answer: string;
  solution: string;
  hint?: string;
  commonMistake?: string;
  scoringPoints: string[];
}

function difficultyOf(tier: QuestionTier, offset = 0): 1 | 2 | 3 | 4 | 5 {
  if (tier === 'basic') return offset % 2 === 0 ? 1 : 2;
  if (tier === 'medium') return 3;
  return offset % 2 === 0 ? 4 : 5;
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

/**
 * 模块题库构建器：自动生成全站唯一题号并补齐来源、难度、预计用时。
 * 题号规则：`${prefix}-c01`（选择）/`f01`（填空）/`e01`（实验探究）/`k01`（计算综合）。
 */
export function createBank(
  moduleId: ModuleId,
  prefix: string,
  lessonByTopic: Record<string, string>,
  source = '原创精编',
) {
  const questions: Question[] = [];
  const counters = { choice: 0, fill: 0, experiment: 0, calculation: 0 };

  function lessonFor(topic: string): string {
    const lessonId = lessonByTopic[topic];
    if (!lessonId) throw new Error(`[${moduleId}] 知识点未配置微课：${topic}`);
    return lessonId;
  }

  return {
    choice(spec: ChoiceSpec): void {
      counters.choice += 1;
      const index = counters.choice;
      const id = `${prefix}-c${pad(index)}`;
      if (spec.options.length !== 4) throw new Error(`${id} 选项数量不是 4`);
      if (spec.correct < 0 || spec.correct > 3) throw new Error(`${id} 正确选项越界`);
      questions.push({
        id,
        moduleId,
        topic: spec.topic,
        lessonId: lessonFor(spec.topic),
        difficulty: difficultyOf(spec.tier, index),
        tier: spec.tier,
        type: 'choice',
        stem: spec.stem,
        options: spec.options,
        correctIndex: spec.correct,
        answer: CHOICE_LETTERS[spec.correct],
        solution: spec.solution,
        hint: spec.hint ?? '先圈出题干关键词，再逐项排除。',
        commonMistake: spec.commonMistake,
        source,
        estimatedSeconds: spec.tier === 'basic' ? 45 : spec.tier === 'medium' ? 60 : 80,
      });
    },

    fill(spec: FillSpec): void {
      counters.fill += 1;
      const index = counters.fill;
      questions.push({
        id: `${prefix}-f${pad(index)}`,
        moduleId,
        topic: spec.topic,
        lessonId: lessonFor(spec.topic),
        difficulty: difficultyOf(spec.tier, index),
        tier: spec.tier,
        type: 'fill',
        stem: spec.stem,
        answer: spec.answer,
        acceptableAnswers: spec.acceptableAnswers ?? [],
        solution: spec.solution,
        hint: spec.hint ?? '注意化学用语的书写规范与大小写。',
        commonMistake: spec.commonMistake,
        source,
        estimatedSeconds: spec.tier === 'basic' ? 50 : spec.tier === 'medium' ? 65 : 90,
      });
    },

    experiment(spec: ExperimentSpec): void {
      counters.experiment += 1;
      const index = counters.experiment;
      questions.push({
        id: `${prefix}-e${pad(index)}`,
        moduleId,
        topic: spec.topic,
        lessonId: lessonFor(spec.topic),
        difficulty: difficultyOf(spec.tier, index),
        tier: spec.tier,
        type: 'solve',
        solveKind: 'experiment',
        stem: spec.stem,
        answer: spec.answer,
        solution: spec.solution,
        hint: spec.hint ?? '按“操作—现象—结论”组织语言，别漏掉对照与条件。',
        commonMistake: spec.commonMistake,
        scoringPoints: spec.scoringPoints,
        source,
        estimatedSeconds: spec.tier === 'basic' ? 210 : spec.tier === 'medium' ? 270 : 330,
      });
    },

    calculation(spec: CalculationSpec): void {
      counters.calculation += 1;
      const index = counters.calculation;
      questions.push({
        id: `${prefix}-k${pad(index)}`,
        moduleId,
        topic: spec.topic,
        lessonId: lessonFor(spec.topic),
        difficulty: difficultyOf(spec.tier, index),
        tier: spec.tier,
        type: 'solve',
        solveKind: 'calculation',
        stem: spec.stem,
        answer: spec.answer,
        solution: spec.solution,
        hint: spec.hint ?? '先找纯净物质量，再列比例式，最后带单位作答。',
        commonMistake: spec.commonMistake,
        scoringPoints: spec.scoringPoints,
        source,
        estimatedSeconds: spec.tier === 'basic' ? 210 : spec.tier === 'medium' ? 270 : 330,
      });
    },

    all(): Question[] {
      return questions;
    },

    counts() {
      return { ...counters };
    },
  };
}

/** 四舍五入到指定小数位并去掉多余尾零。 */
export function round(value: number, digits = 1): string {
  const factor = 10 ** digits;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return String(Number(rounded.toFixed(digits)));
}

/** 按比例格式化，保留指定小数位（用于百分数等）。 */
export function fixed(value: number, digits = 1): string {
  return value.toFixed(digits);
}

/** 从数组里按题号循环取数据，保证变式题使用不同素材。 */
export function cycle<T>(items: T[], index: number): T {
  return items[index % items.length];
}
