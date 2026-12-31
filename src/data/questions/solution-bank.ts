import type { Question } from '../types';
import { createBank } from './helpers';
import { solChoiceA } from './sol-choice-a';
import { solChoiceB } from './sol-choice-b';
import { solFill } from './sol-fill';
import { solExperiment, solCalculation } from './sol-applied';

/**
 * 模块 03：水与溶液（120 题：60 选择 + 30 填空 + 15 实验 + 15 计算）。
 * 题目按题型拆分在 sol-*.ts 中维护，这里统一注册题号并锁定知识点 → 微课映射。
 */
const bank = createBank('solution', 'so', {
  水的净化与硬水软水: 'water',
  水的组成与电解水: 'water',
  溶液的形成与特征: 'solution',
  饱和溶液与溶解度: 'solubility',
  溶解度曲线: 'solubility',
  溶质质量分数: 'solution',
  溶液的配制: 'solution',
  乳化与结晶: 'solution',
});

for (const spec of [...solChoiceA, ...solChoiceB]) bank.choice(spec);
for (const spec of solFill) bank.fill(spec);
for (const spec of solExperiment) bank.experiment(spec);
for (const spec of solCalculation) bank.calculation(spec);

export const solutionQuestions: Question[] = bank.all();
