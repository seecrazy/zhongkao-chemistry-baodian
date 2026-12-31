import type { Question } from '../types';
import { createBank } from './helpers';
import { calcChoiceA } from './calc-choice-a';
import { calcChoiceB } from './calc-choice-b';
import { calcFill } from './calc-fill';
import { calcExperiment, calcCalculation } from './calc-applied';

/**
 * 模块 07：化学计算与守恒（120 题：60 选择 + 30 填空 + 15 实验 + 15 计算）。
 * 题目按题型拆分在 calc-*.ts 中维护，这里统一注册题号并锁定知识点 → 微课映射。
 */
const bank = createBank('calculation', 'ca', {
  相对分子质量与元素质量比: 'formula-calculation',
  元素质量分数与物质纯度: 'formula-calculation',
  化学方程式计算步骤: 'equation-calculation',
  含杂质物质的计算: 'equation-calculation',
  溶质质量分数计算: 'equation-calculation',
  溶液稀释与配制计算: 'equation-calculation',
  综合计算与守恒法: 'equation-calculation',
});

for (const spec of [...calcChoiceA, ...calcChoiceB]) bank.choice(spec);
for (const spec of calcFill) bank.fill(spec);
for (const spec of calcExperiment) bank.experiment(spec);
for (const spec of calcCalculation) bank.calculation(spec);

export const calculationQuestions: Question[] = bank.all();
