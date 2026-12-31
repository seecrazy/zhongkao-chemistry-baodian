import type { Question } from '../types';
import { createBank } from './helpers';
import { absChoiceA } from './abs-choice-a';
import { absChoiceB } from './abs-choice-b';
import { absFill } from './abs-fill';
import { absExperiment, absCalculation } from './abs-applied';

/**
 * 模块 05：酸、碱、盐与转化（120 题：60 选择 + 30 填空 + 15 实验 + 15 计算）。
 * 题目按题型拆分在 abs-*.ts 中维护，这里统一注册题号并锁定知识点 → 微课映射。
 */
const bank = createBank('acidBaseSalt', 'ab', {
  常见的酸与酸的通性: 'acid-base',
  常见的碱与碱的通性: 'acid-base',
  '溶液的酸碱性与 pH': 'ph-neutralization',
  中和反应及其应用: 'ph-neutralization',
  常见的盐: 'salt-conversion',
  复分解反应与发生条件: 'salt-conversion',
  化肥的鉴别与合理使用: 'salt-conversion',
  酸碱盐转化与物质推断: 'salt-conversion',
});

for (const spec of [...absChoiceA, ...absChoiceB]) bank.choice(spec);
for (const spec of absFill) bank.fill(spec);
for (const spec of absExperiment) bank.experiment(spec);
for (const spec of absCalculation) bank.calculation(spec);

export const acidBaseSaltQuestions: Question[] = bank.all();
