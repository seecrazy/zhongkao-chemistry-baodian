import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { DIAGNOSTIC_QUESTION_IDS } from '../diagnostic';
import { DIAGRAMS } from '../../components/diagrams';
import { FORMULAS, FORMULA_CATEGORIES } from '../formulas';
import { MODULES, moduleLessonSlugs, type ModuleId } from '../modules';
import { ALL_QUESTIONS, QUESTIONS } from '../questions';
import { MOCK_PAPER, MOCK_PAPER_2, paperQuestionIds } from '../papers';

const lessonDir = path.resolve('src/content/lessons');
const lessonFiles = fs
  .readdirSync(lessonDir)
  .filter((file) => file.endsWith('.mdx'))
  .sort();

interface ParsedLesson {
  slug: string;
  fields: Record<string, string | number | string[]>;
  body: string;
}

function parseFrontmatter(source: string): Record<string, string | number | string[]> {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) throw new Error('缺少 frontmatter');
  const fields: Record<string, string | number | string[]> = {};
  let currentListKey: string | null = null;
  for (const line of match[1].split(/\r?\n/)) {
    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && currentListKey) {
      const rawItem = listItem[1].trim();
      let value = rawItem;
      try {
        value = JSON.parse(rawItem);
      } catch {
        value = rawItem.replace(/^["']|["']$/g, '');
      }
      (fields[currentListKey] as string[]).push(value);
      continue;
    }
    currentListKey = null;
    const keyValue = line.match(/^([A-Za-z][\w]*):\s*(.*)$/);
    if (!keyValue) continue;
    const [, key, rawValue] = keyValue;
    const trimmed = rawValue.trim();
    if (trimmed === '') {
      fields[key] = [];
      currentListKey = key;
    } else if (trimmed.startsWith('[')) {
      fields[key] = JSON.parse(trimmed);
    } else if (/^-?\d+(?:\.\d+)?$/.test(trimmed)) {
      fields[key] = Number(trimmed);
    } else {
      try {
        fields[key] = JSON.parse(trimmed);
      } catch {
        fields[key] = trimmed.replace(/^["']|["']$/g, '');
      }
    }
  }
  return fields;
}

const lessons: ParsedLesson[] = lessonFiles.map((file) => {
  const source = fs.readFileSync(path.join(lessonDir, file), 'utf8');
  return {
    slug: file.replace(/\.mdx$/, ''),
    fields: parseFrontmatter(source),
    body: source.replace(/^---\r?\n[\s\S]*?\r?\n---/, ''),
  };
});

const lessonBySlug = new Map(lessons.map((lesson) => [lesson.slug, lesson]));
const allIds = new Set(ALL_QUESTIONS.map((question) => question.id));

describe('训练题库', () => {
  it('总量 960 题，八大模块各 120 题，题型结构与设计一致', () => {
    expect(QUESTIONS).toHaveLength(960);
    expect(ALL_QUESTIONS).toHaveLength(1002);
    expect(new Set(ALL_QUESTIONS.map((question) => question.id)).size).toBe(1002);

    for (const module of MODULES) {
      const list = QUESTIONS.filter((question) => question.moduleId === module.id);
      expect(list.length, `${module.id} 题量`).toBe(120);
      const counts: Record<string, number> = {
        choice: 0,
        fill: 0,
        'solve:experiment': 0,
        'solve:calculation': 0,
      };
      for (const question of list) {
        const key =
          question.type === 'solve'
            ? `solve:${question.solveKind ?? 'unknown'}`
            : question.type;
        counts[key] = (counts[key] ?? 0) + 1;
      }
      expect(counts, `${module.id} 题型分布`).toEqual({
        choice: 60,
        fill: 30,
        'solve:experiment': 15,
        'solve:calculation': 15,
      });
    }
  });

  it('题目字段完整，知识点、微课与题型结构合法', () => {
    const slugs = new Set(moduleLessonSlugs());
    const moduleById = new Map(MODULES.map((module) => [module.id, module]));
    for (const question of ALL_QUESTIONS) {
      const where = `${question.id}`;
      expect(question.stem.trim().length, `${where} stem`).toBeGreaterThan(0);
      expect(question.answer.trim().length, `${where} answer`).toBeGreaterThan(0);
      expect(question.solution.trim().length, `${where} solution`).toBeGreaterThan(0);
      expect(question.hint.trim().length, `${where} hint`).toBeGreaterThan(0);
      expect(['basic', 'medium', 'hard']).toContain(question.tier);
      expect(question.difficulty).toBeGreaterThanOrEqual(1);
      expect(question.difficulty).toBeLessThanOrEqual(5);
      expect(slugs.has(question.lessonId), `${where} lessonId=${question.lessonId}`).toBe(true);

      const isPaperQuestion = question.id.startsWith('pk-') || question.id.startsWith('pk2-');
      if (!isPaperQuestion) {
        const module = moduleById.get(question.moduleId)!;
        expect(module, `${where} moduleId`).toBeTruthy();
        expect(module.topics, `${where} topic=${question.topic}`).toContain(question.topic);
      }

      if (question.type === 'choice') {
        expect(question.options, `${where} options`).toHaveLength(4);
        expect(question.options!.every((option) => option.trim().length > 0), `${where} 选项`).toBe(
          true,
        );
        expect(question.correctIndex, `${where} correctIndex`).toBeGreaterThanOrEqual(0);
        expect(question.correctIndex, `${where} correctIndex`).toBeLessThanOrEqual(3);
      } else if (question.type === 'fill') {
        expect(question.answer.trim().length, `${where} fill answer`).toBeGreaterThan(0);
      } else {
        expect(question.type, `${where} type`).toBe('solve');
        expect(['experiment', 'calculation'], `${where} solveKind`).toContain(question.solveKind);
        expect(question.scoringPoints?.length ?? 0, `${where} scoringPoints`).toBeGreaterThan(0);
      }
    }
  });

  it('两套手写仿真卷题量与题池一致', () => {
    expect(paperQuestionIds(MOCK_PAPER)).toHaveLength(22);
    expect(paperQuestionIds(MOCK_PAPER_2)).toHaveLength(20);
    for (const id of [...paperQuestionIds(MOCK_PAPER), ...paperQuestionIds(MOCK_PAPER_2)]) {
      expect(allIds.has(id), `仿真卷题 ${id}`).toBe(true);
    }
  });
});

describe('微课内容', () => {
  it('20 篇微课与 modules.lessonSlugs 一一对应，模块分布正确', () => {
    expect(MODULES).toHaveLength(8);
    const slugs = moduleLessonSlugs();
    expect(slugs).toHaveLength(20);
    expect(new Set(slugs).size).toBe(20);
    expect(lessons).toHaveLength(20);
    expect(lessons.map((lesson) => lesson.slug).sort()).toEqual([...slugs].sort());

    const expectedCounts: Record<ModuleId, number> = {
      matter: 3,
      air: 2,
      solution: 3,
      metal: 2,
      acidBaseSalt: 3,
      experiment: 2,
      calculation: 2,
      society: 3,
    };
    for (const module of MODULES) {
      expect(module.lessonSlugs.length, `${module.id} 微课数`).toBe(expectedCounts[module.id]);
      for (const slug of module.lessonSlugs) {
        const lesson = lessonBySlug.get(slug);
        expect(lesson, `缺少微课文件 ${slug}.mdx`).toBeTruthy();
        expect(lesson!.fields.moduleId, `${slug} moduleId`).toBe(module.id);
      }
    }
  });

  it('frontmatter 字段完整，练习题引用真实且属于同一模块', () => {
    const questionMap = new Map(ALL_QUESTIONS.map((question) => [question.id, question]));
    const validDifficulties = new Set(['基础', '中档', '综合']);
    for (const lesson of lessons) {
      const f = lesson.fields;
      const where = lesson.slug;
      expect(typeof f.title === 'string' && f.title.trim().length > 0, `${where} title`).toBe(true);
      expect(typeof f.summary === 'string' && f.summary.trim().length > 0, `${where} summary`).toBe(
        true,
      );
      expect(typeof f.goal === 'string' && f.goal.trim().length > 0, `${where} goal`).toBe(true);
      expect(typeof f.order === 'number' && f.order > 0, `${where} order`).toBe(true);
      expect(typeof f.time === 'number' && f.time > 0, `${where} time`).toBe(true);
      expect(validDifficulties.has(String(f.difficulty)), `${where} difficulty`).toBe(true);
      expect(Array.isArray(f.tags) && f.tags.length > 0, `${where} tags`).toBe(true);
      expect(Array.isArray(f.prerequisites), `${where} prerequisites`).toBe(true);
      for (const key of ['keyPoints', 'pitfalls', 'checks'] as const) {
        const list = f[key];
        expect(Array.isArray(list) && list.length > 0, `${where} ${key}`).toBe(true);
        expect(
          (list as string[]).every((item) => item.trim().length > 0),
          `${where} ${key} 含空项`,
        ).toBe(true);
      }
      const exerciseIds = f.exerciseIds;
      expect(Array.isArray(exerciseIds) && exerciseIds.length >= 3, `${where} exerciseIds`).toBe(
        true,
      );
      for (const id of exerciseIds as string[]) {
        const question = questionMap.get(id);
        expect(question, `${where} 引用不存在的题 ${id}`).toBeTruthy();
        expect(question!.moduleId, `${where} 引用题 ${id} 模块不一致`).toBe(f.moduleId);
      }
    }
  });

  it('同一模块内 order 不重复，全部 20 篇都有导入图示与自测环节', () => {
    for (const module of MODULES) {
      const orders = module.lessonSlugs.map((slug) => lessonBySlug.get(slug)!.fields.order);
      expect(new Set(orders).size, `${module.id} order 重复`).toBe(orders.length);
    }
    for (const lesson of lessons) {
      expect(
        lesson.body,
        `${lesson.slug} 需导入 Diagram.astro`,
      ).toContain("import Diagram from '../../components/Diagram.astro'");
      expect(lesson.body, `${lesson.slug} 缺少自测环节`).toMatch(/自测/);
    }
  });

  it('每课内联图示 2–6 张、无重复且在注册表中，全站合计 55 张', () => {
    let total = 0;
    for (const lesson of lessons) {
      const refs = [...lesson.body.matchAll(/<Diagram\s+name="([^"]+)"/g)].map((m) => m[1]);
      expect(refs.length, `${lesson.slug} 图示数量`).toBeGreaterThanOrEqual(2);
      expect(refs.length, `${lesson.slug} 图示数量`).toBeLessThanOrEqual(6);
      expect(new Set(refs).size, `${lesson.slug} 图示重复`).toBe(refs.length);
      for (const name of refs) {
        expect(DIAGRAMS[name], `${lesson.slug} 引用未注册图示 ${name}`).toBeTruthy();
        const caption = lesson.body.match(
          new RegExp(`<Diagram\\s+name="${name}"[^>]*?caption="([^"]*)"`),
        );
        expect(caption?.[1]?.trim().length ?? 0, `${name} 缺少 caption`).toBeGreaterThan(10);
      }
      total += refs.length;
    }
    expect(total).toBe(55);
    expect(Object.keys(DIAGRAMS)).toHaveLength(55);
  });

  it('未在微课正文里的裸 HTML 风险标记（除 Diagram 与内联 strong 外）不破坏 MDX', () => {
    for (const lesson of lessons) {
      const withoutDiagram = lesson.body.replace(/<Diagram[\s\S]*?\/>/g, '');
      expect(withoutDiagram, `${lesson.slug} 出现未闭合 script`).not.toMatch(/<script/i);
    }
  });
});

describe('诊断题、公式速查与卷题', () => {
  it('诊断题 16 道且在训练题库内、八大模块各 2 道', () => {
    expect(DIAGNOSTIC_QUESTION_IDS).toHaveLength(16);
    const trainingIds = new Set(QUESTIONS.map((question) => question.id));
    const byModule = new Map<string, number>();
    const questionMap = new Map(QUESTIONS.map((question) => [question.id, question]));
    for (const id of DIAGNOSTIC_QUESTION_IDS) {
      expect(trainingIds.has(id), `诊断题 ${id} 不在训练题库`).toBe(true);
      const question = questionMap.get(id)!;
      byModule.set(question.moduleId, (byModule.get(question.moduleId) ?? 0) + 1);
    }
    for (const module of MODULES) {
      expect(byModule.get(module.id), `${module.id} 诊断题数`).toBe(2);
    }
  });

  it('公式与结论速查 30 条，8 个分类均有内容且字段完整', () => {
    expect(FORMULA_CATEGORIES).toHaveLength(8);
    expect(FORMULAS).toHaveLength(30);
    expect(new Set(FORMULAS.map((item) => item.id)).size).toBe(30);
    const categoryIds = new Set<string>(FORMULAS.map((item) => item.category));
    for (const category of FORMULA_CATEGORIES) {
      expect(categoryIds.has(category.id), `${category.id} 无公式`).toBe(true);
    }
    for (const formula of FORMULAS) {
      expect(formula.title.trim().length, `${formula.id} title`).toBeGreaterThan(0);
      expect(formula.formula.trim().length, `${formula.id} formula`).toBeGreaterThan(0);
      expect(formula.plain.trim().length, `${formula.id} plain`).toBeGreaterThan(0);
      expect(formula.condition.trim().length, `${formula.id} condition`).toBeGreaterThan(0);
      expect((formula.caution ?? '').trim().length, `${formula.id} caution`).toBeGreaterThan(0);
    }
  });
});
