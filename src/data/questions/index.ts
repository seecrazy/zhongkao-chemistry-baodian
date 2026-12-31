import type { Question } from '../types';
import type { ModuleId } from '../modules';
import { matterQuestions } from './matter';
import { airQuestions } from './air';
import { solutionQuestions } from './solution-bank';
import { metalQuestions } from './metal';
import { acidBaseSaltQuestions } from './acidBaseSalt';
import { experimentQuestions } from './experiment';
import { calculationQuestions } from './calculation';
import { societyQuestions } from './society';
import { paperQuestions } from './paper';
import { paper2Questions } from './paper2';

/** 训练题库（专项训练与诊断使用）：8 模块 × 120 题 = 960 题。 */
export const QUESTIONS: Question[] = [
  ...matterQuestions,
  ...airQuestions,
  ...solutionQuestions,
  ...metalQuestions,
  ...acidBaseSaltQuestions,
  ...experimentQuestions,
  ...calculationQuestions,
  ...societyQuestions,
];

/** 全部题目：训练题库 + 两套手写仿真卷 42 题 = 1002 题池。 */
export const ALL_QUESTIONS: Question[] = [...QUESTIONS, ...paperQuestions, ...paper2Questions];

export const QUESTION_MAP = new Map(ALL_QUESTIONS.map((question) => [question.id, question]));

export function getQuestion(id: string): Question {
  const question = QUESTION_MAP.get(id);
  if (!question) throw new Error(`Unknown question: ${id}`);
  return question;
}

export function getQuestions(ids: string[]): Question[] {
  return ids.map(getQuestion);
}

export function questionsByModule(moduleId: ModuleId): Question[] {
  return QUESTIONS.filter((question) => question.moduleId === moduleId);
}

export function questionsByLesson(lessonId: string): Question[] {
  return QUESTIONS.filter((question) => question.lessonId === lessonId);
}

export function questionCountByTier(): Record<string, number> {
  return QUESTIONS.reduce<Record<string, number>>((counts, question) => {
    counts[question.tier] = (counts[question.tier] ?? 0) + 1;
    return counts;
  }, {});
}
