import type { ModuleId } from './modules';
import { MODULES } from './modules';
import type { Question } from './types';
import { ALL_QUESTIONS } from './questions';

/**
 * 知识点标签体系：
 * - 知识点定义在 modules.ts 的 topics（全站 60 个）；
 * - 每道题在题对象上显式声明 `topic`；
 * - TOPIC_BY_QUESTION 覆盖 ALL_QUESTIONS，测试会校验知识点归属与覆盖情况。
 */

export interface TopicRef {
  id: string;
  moduleId: ModuleId;
  moduleTitle: string;
}

export const TOPICS: TopicRef[] = MODULES.flatMap((module) =>
  module.topics.map((topic) => ({
    id: topic,
    moduleId: module.id,
    moduleTitle: module.title,
  })),
);

export const TOPIC_IDS = TOPICS.map((topic) => topic.id);

const TOPIC_MODULE = new Map(TOPICS.map((topic) => [topic.id, topic.moduleId]));

export function isTopicId(topicId: string): boolean {
  return TOPIC_MODULE.has(topicId);
}

export function topicModuleId(topicId: string): ModuleId | undefined {
  return TOPIC_MODULE.get(topicId);
}

export function topicsOfModule(moduleId: ModuleId): string[] {
  const module = MODULES.find((item) => item.id === moduleId);
  return module ? module.topics : [];
}

/** 每道题的主知识点，由题目自身的 topic 字段汇总得到。 */
export const TOPIC_BY_QUESTION: Record<string, string> = Object.fromEntries(
  ALL_QUESTIONS.filter((question) => question.topic).map((question) => [
    question.id,
    question.topic,
  ]),
);

export function topicOfQuestion(questionId: string): string | undefined {
  return TOPIC_BY_QUESTION[questionId];
}

/** 统计一组题在各知识点上的数量（按知识点定义顺序）。 */
export function topicCounts(questions: Array<Pick<Question, 'id'>>): Map<string, number> {
  const counts = new Map<string, number>(TOPIC_IDS.map((id) => [id, 0]));
  for (const question of questions) {
    const topic = TOPIC_BY_QUESTION[question.id];
    if (topic) counts.set(topic, (counts.get(topic) ?? 0) + 1);
  }
  return counts;
}

/** 某模块下各知识点的题量（用于知识地图覆盖显示）。 */
export function moduleTopicCounts(
  moduleId: ModuleId,
  questions: Array<Pick<Question, 'id'>>,
): Array<{ topic: string; count: number }> {
  const counts = topicCounts(questions);
  return topicsOfModule(moduleId).map((topic) => ({
    topic,
    count: counts.get(topic) ?? 0,
  }));
}

/** 知识点在全部题目中的数量（含模考卷题）。 */
export function totalTopicCounts(): Map<string, number> {
  return topicCounts(ALL_QUESTIONS);
}
