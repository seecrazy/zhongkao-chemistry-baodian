/**
 * 满分诊断：16 道题，八大模块各 2 道，覆盖基础、中档与综合层级。
 * 全部为选择题或填空题，可自动判分。
 */
export const DIAGNOSTIC_QUESTION_IDS = [
  'mt-f01',
  'mt-c13',
  'ar-c01',
  'ar-c44',
  'so-f01',
  'so-c48',
  'me-c01',
  'me-c43',
  'ab-c01',
  'ab-f25',
  'ex-c01',
  'ex-f15',
  'ca-c01',
  'ca-f30',
  'sc-c01',
  'sc-f21',
] as const;

export const DIAGNOSTIC_META = {
  title: '16 分钟满分诊断',
  shortTitle: '满分诊断',
  description: '八大模块各 2 题、覆盖三个难度层级，用 16 道题找出最该先补的三个漏洞。',
  durationMinutes: 16,
  questionCount: DIAGNOSTIC_QUESTION_IDS.length,
};
