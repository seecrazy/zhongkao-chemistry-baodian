import { matterAirDiagrams } from './chem-matter-air';
import { solutionMetalDiagrams } from './chem-solution-metal';
import { acidExperimentDiagrams } from './chem-acid-experiment';
import { calcSocietyDiagrams } from './chem-calc-society';
import type { DiagramDef } from './types';

export type { DiagramDef } from './types';

/**
 * 全站化学读图图示注册表。
 * A 组：matter 6 + air 4；B 组：solution 6 + metal 5；
 * C 组：acidBaseSalt 10 + experiment 4；D 组：calculation 10 + society 10。
 */
export const DIAGRAMS: Record<string, DiagramDef> = {
  ...matterAirDiagrams,
  ...solutionMetalDiagrams,
  ...acidExperimentDiagrams,
  ...calcSocietyDiagrams,
};
