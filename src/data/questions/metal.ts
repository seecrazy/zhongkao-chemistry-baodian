import type { Question } from '../types';
import { createBank } from './helpers';
import { metalChoiceA } from './metal-choice-a';
import { metalChoiceB } from './metal-choice-b';
import { metalFill } from './metal-fill';
import { metalExperiment, metalCalculation } from './metal-applied';

/**
 * 模块 04：金属与金属材料（120 题：60 选择 + 30 填空 + 15 实验 + 15 计算）。
 * 题目按题型拆分在 metal-*.ts 中维护，这里统一注册题号并锁定知识点 → 微课映射。
 */
const bank = createBank('metal', 'me', {
  金属材料与合金: 'metal-properties',
  金属的化学性质: 'metal-properties',
  金属活动性顺序: 'metal-activity',
  置换反应: 'metal-activity',
  铁的冶炼: 'metal-activity',
  金属的锈蚀与防护: 'metal-activity',
  金属资源的利用与保护: 'metal-activity',
});

for (const spec of [...metalChoiceA, ...metalChoiceB]) bank.choice(spec);
for (const spec of metalFill) bank.fill(spec);
for (const spec of metalExperiment) bank.experiment(spec);
for (const spec of metalCalculation) bank.calculation(spec);

export const metalQuestions: Question[] = bank.all();
