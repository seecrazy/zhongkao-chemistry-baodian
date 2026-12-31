import type { Paper } from './types';

/**
 * 限时模考（一）：22 题 · 100 分 · 90 分钟。
 * 结构：选择 12×2 + 填空 4×4 + 实验探究 4×9 + 计算综合 2×12。
 */
export const MOCK_PAPER: Paper = {
  id: 'universal-100-01',
  title: '满分冲刺通用仿真卷（一）',
  subtitle: '100 分制 · 22 题 · 90 分钟',
  durationMinutes: 90,
  scoreSystem: 100,
  totalScore: 100,
  intro:
    '这份精编卷覆盖化学八大模块，按真实中考结构命题：选择、填空、实验探究、计算综合。请按考场节奏作答：先易后难，卡题超过 3 分钟先跳过。交卷后，选择与填空自动判分；实验与计算题按评分点自评。',
  sections: [
    {
      id: 'choice',
      title: '一、选择题',
      instruction: '本大题共 12 小题，每小题 2 分，共 24 分。每小题只有一个正确选项。',
      questionIds: [
        'pk-01',
        'pk-02',
        'pk-03',
        'pk-04',
        'pk-05',
        'pk-06',
        'pk-07',
        'pk-08',
        'pk-09',
        'pk-10',
        'pk-11',
        'pk-12',
      ],
      pointsByQuestion: {
        'pk-01': 2,
        'pk-02': 2,
        'pk-03': 2,
        'pk-04': 2,
        'pk-05': 2,
        'pk-06': 2,
        'pk-07': 2,
        'pk-08': 2,
        'pk-09': 2,
        'pk-10': 2,
        'pk-11': 2,
        'pk-12': 2,
      },
    },
    {
      id: 'fill',
      title: '二、填空题',
      instruction: '本大题共 4 小题，每小题 4 分，共 16 分。请把答案写在横线上，注意化学式大小写、配平与单位。',
      questionIds: ['pk-13', 'pk-14', 'pk-15', 'pk-16'],
      pointsByQuestion: {
        'pk-13': 4,
        'pk-14': 4,
        'pk-15': 4,
        'pk-16': 4,
      },
    },
    {
      id: 'experiment',
      title: '三、实验与探究',
      instruction: '本大题共 4 小题，每小题 9 分，共 36 分。请写出必要的操作、现象、结论与依据，交卷后按评分点自评。',
      questionIds: ['pk-17', 'pk-18', 'pk-19', 'pk-20'],
      pointsByQuestion: {
        'pk-17': 9,
        'pk-18': 9,
        'pk-19': 9,
        'pk-20': 9,
      },
    },
    {
      id: 'calculation',
      title: '四、计算与综合',
      instruction: '本大题共 2 小题，每小题 12 分，共 24 分。请写出必要的化学方程式、比例式、计算过程与单位。',
      questionIds: ['pk-21', 'pk-22'],
      pointsByQuestion: {
        'pk-21': 12,
        'pk-22': 12,
      },
    },
  ],
};

/**
 * 限时模考（二）：20 题 · 100 分 · 90 分钟。
 * 结构：选择 8×2 + 填空 3×4 + 实验探究 6×8 + 计算综合 3×8。
 */
export const MOCK_PAPER_2: Paper = {
  id: 'intensive-100-02',
  title: '实验计算强化卷（二）',
  subtitle: '100 分制 · 20 题 · 90 分钟',
  durationMinutes: 90,
  scoreSystem: 100,
  totalScore: 100,
  intro:
    '这份强化卷专攻中考化学最容易拉开分差的两块：实验探究与计算综合。实验题按步骤给分，计算题按“设、方、关、比、算、答”六步自评。先做完整卷（一）打基础，再用本卷检验输出的稳定性。',
  sections: [
    {
      id: 'choice',
      title: '一、选择题',
      instruction: '本大题共 8 小题，每小题 2 分，共 16 分。每小题只有一个正确选项。',
      questionIds: [
        'pk2-01',
        'pk2-02',
        'pk2-03',
        'pk2-04',
        'pk2-05',
        'pk2-06',
        'pk2-07',
        'pk2-08',
      ],
      pointsByQuestion: {
        'pk2-01': 2,
        'pk2-02': 2,
        'pk2-03': 2,
        'pk2-04': 2,
        'pk2-05': 2,
        'pk2-06': 2,
        'pk2-07': 2,
        'pk2-08': 2,
      },
    },
    {
      id: 'fill',
      title: '二、填空题',
      instruction: '本大题共 3 小题，每小题 4 分，共 12 分。请把答案写在横线上，注意化学式大小写、配平与单位。',
      questionIds: ['pk2-09', 'pk2-10', 'pk2-11'],
      pointsByQuestion: {
        'pk2-09': 4,
        'pk2-10': 4,
        'pk2-11': 4,
      },
    },
    {
      id: 'experiment',
      title: '三、实验与探究',
      instruction: '本大题共 6 小题，每小题 8 分，共 48 分。请写出必要的操作、现象、结论与依据，交卷后按评分点自评。',
      questionIds: ['pk2-12', 'pk2-13', 'pk2-14', 'pk2-15', 'pk2-16', 'pk2-17'],
      pointsByQuestion: {
        'pk2-12': 8,
        'pk2-13': 8,
        'pk2-14': 8,
        'pk2-15': 8,
        'pk2-16': 8,
        'pk2-17': 8,
      },
    },
    {
      id: 'calculation',
      title: '四、计算与综合',
      instruction: '本大题共 3 小题，每小题 8 分，共 24 分。请写出必要的化学方程式、比例式、计算过程与单位。',
      questionIds: ['pk2-18', 'pk2-19', 'pk2-20'],
      pointsByQuestion: {
        'pk2-18': 8,
        'pk2-19': 8,
        'pk2-20': 8,
      },
    },
  ],
};

export const PAPERS = [MOCK_PAPER, MOCK_PAPER_2];

export function paperQuestionIds(paper: Paper): string[] {
  return paper.sections.flatMap((section) => section.questionIds);
}

export function paperPoints(paper: Paper, questionId: string): number {
  for (const section of paper.sections) {
    if (section.questionIds.includes(questionId)) {
      return section.pointsByQuestion[questionId] ?? 0;
    }
  }
  return 0;
}

export function computedPaperTotal(paper: Paper): number {
  return paper.sections.reduce(
    (total, section) =>
      total +
      section.questionIds.reduce(
        (sectionTotal, questionId) => sectionTotal + (section.pointsByQuestion[questionId] ?? 0),
        0,
      ),
    0,
  );
}
