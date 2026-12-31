export type ModuleId =
  | 'matter'
  | 'air'
  | 'solution'
  | 'metal'
  | 'acidBaseSalt'
  | 'experiment'
  | 'calculation'
  | 'society';

export interface LearningModule {
  id: ModuleId;
  index: string;
  title: string;
  subtitle: string;
  glyph: string;
  accent: 'copper' | 'red' | 'green' | 'blue' | 'teal' | 'brown' | 'ink' | 'plum';
  description: string;
  topics: string[];
  lessonSlugs: string[];
}

export const MODULES: LearningModule[] = [
  {
    id: 'matter',
    index: '01',
    title: '物质的构成与化学用语',
    subtitle: 'Matter & Chemical Language',
    glyph: '原',
    accent: 'blue',
    description:
      '从宏观变化走进微观粒子：元素符号、化学式、化合价与化学方程式，是整张化学卷的共同语言。',
    topics: [
      '物质的性质与变化',
      '纯净物与混合物',
      '元素与元素符号',
      '化学式的意义与书写',
      '化合价与化学式',
      '原子结构与离子',
      '质量守恒定律',
      '化学方程式的书写与配平',
    ],
    lessonSlugs: ['matter-change', 'chemical-language', 'equation-balance'],
  },
  {
    id: 'air',
    index: '02',
    title: '空气、氧气与燃烧',
    subtitle: 'Air, Oxygen & Combustion',
    glyph: '氧',
    accent: 'teal',
    description:
      '空气成分、氧气性质与制取、燃烧条件与灭火，中考实验题与生活情境题的高频起点。',
    topics: [
      '空气的组成与用途',
      '空气中氧气含量的测定',
      '氧气的性质',
      '氧气的实验室制取',
      '催化剂与反应速率',
      '燃烧的条件与灭火',
      '燃料的合理利用与环境保护',
    ],
    lessonSlugs: ['air-oxygen', 'combustion'],
  },
  {
    id: 'solution',
    index: '03',
    title: '水与溶液',
    subtitle: 'Water & Solutions',
    glyph: '液',
    accent: 'copper',
    description:
      '水的净化与电解、溶液的形成、溶解度曲线与溶质质量分数，是计算与读图题的必争之地。',
    topics: [
      '水的净化与硬水软水',
      '水的组成与电解水',
      '溶液的形成与特征',
      '饱和溶液与溶解度',
      '溶解度曲线',
      '溶质质量分数',
      '溶液的配制',
      '乳化与结晶',
    ],
    lessonSlugs: ['water', 'solution', 'solubility'],
  },
  {
    id: 'metal',
    index: '04',
    title: '金属与金属材料',
    subtitle: 'Metals & Materials',
    glyph: '金',
    accent: 'brown',
    description:
      '金属材料、金属活动性顺序、铁的冶炼与锈蚀防护，反应规律清晰，最忌忽略条件与顺序。',
    topics: [
      '金属材料与合金',
      '金属的化学性质',
      '金属活动性顺序',
      '置换反应',
      '铁的冶炼',
      '金属的锈蚀与防护',
      '金属资源的利用与保护',
    ],
    lessonSlugs: ['metal-properties', 'metal-activity'],
  },
  {
    id: 'acidBaseSalt',
    index: '05',
    title: '酸、碱、盐与转化',
    subtitle: 'Acids, Bases & Salts',
    glyph: '盐',
    accent: 'red',
    description:
      '常见酸、碱、盐的性质，中和反应、pH 与复分解反应条件，是推断题与探究题的主战场。',
    topics: [
      '常见的酸与酸的通性',
      '常见的碱与碱的通性',
      '溶液的酸碱性与 pH',
      '中和反应及其应用',
      '常见的盐',
      '复分解反应与发生条件',
      '化肥的鉴别与合理使用',
      '酸碱盐转化与物质推断',
    ],
    lessonSlugs: ['acid-base', 'ph-neutralization', 'salt-conversion'],
  },
  {
    id: 'experiment',
    index: '06',
    title: '化学实验与探究',
    subtitle: 'Experiments & Inquiry',
    glyph: '验',
    accent: 'green',
    description:
      '仪器使用、基本操作、气体制取与净化、检验鉴别、方案评价——把“会背”变成“会做、会写”。',
    topics: [
      '常用仪器的识别与使用',
      '化学实验基本操作',
      '药品的取用与加热',
      '气体的制取、净化与收集',
      '物质的检验与鉴别',
      '物质的分离与除杂',
      '实验方案设计与评价',
      '实验安全与意外处理',
    ],
    lessonSlugs: ['lab-basics', 'gas-experiment'],
  },
  {
    id: 'calculation',
    index: '07',
    title: '化学计算与守恒',
    subtitle: 'Calculations & Conservation',
    glyph: '算',
    accent: 'ink',
    description:
      '化学式、化学方程式、溶液与综合计算，抓住“找关系、列比例、带单位”三步，把过程分拿稳。',
    topics: [
      '相对分子质量与元素质量比',
      '元素质量分数与物质纯度',
      '化学方程式计算步骤',
      '含杂质物质的计算',
      '溶质质量分数计算',
      '溶液稀释与配制计算',
      '综合计算与守恒法',
    ],
    lessonSlugs: ['formula-calculation', 'equation-calculation'],
  },
  {
    id: 'society',
    index: '08',
    title: '化学与社会',
    subtitle: 'Chemistry & Society',
    glyph: '社',
    accent: 'plum',
    description:
      '营养物质、人体健康、有机材料、能源与环境，常以新材料、碳中和等真实情境出现在卷面上。',
    topics: [
      '人体重要的营养物质',
      '化学元素与人体健康',
      '有机化合物与有机高分子材料',
      '常见的合成材料',
      '化学与能源',
      '化学与资源综合利用',
      '化学与环境及可持续发展',
    ],
    lessonSlugs: ['food-health', 'materials-energy', 'environment'],
  },
];

export const MODULE_MAP = new Map(MODULES.map((module) => [module.id, module]));

export function getModule(moduleId: ModuleId): LearningModule {
  const module = MODULE_MAP.get(moduleId);
  if (!module) throw new Error(`Unknown module: ${moduleId}`);
  return module;
}

export function moduleLessonSlugs(modules: LearningModule[] = MODULES): string[] {
  return modules.flatMap((module) => module.lessonSlugs);
}
