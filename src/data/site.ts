export const SITE = {
  name: '中考化学满分宝典',
  shortName: '化学满分宝典',
  tagline: '把每个方程式，写成得分点。',
  description:
    '中考化学满分宝典：通过满分诊断、知识地图、核心微课、专项训练、错题复习与限时模考，把化学用语、实验探究、计算与酸碱盐转化练成稳定得分点，帮助中学生稳步冲击中考化学满分。',
  foundingNote: '无需注册 · 学习数据只保存在本机浏览器',
  disclaimer:
    '满分是训练目标，不构成考试结果承诺。站内题目为原创训练题，请以所在地区教材、考试大纲与学校要求为准。',
};

export const NAV_ITEMS = [
  { href: '/path', label: '满分路线' },
  { href: '/map', label: '知识地图' },
  { href: '/lessons', label: '核心微课' },
  { href: '/practice', label: '专项训练' },
  { href: '/mocks', label: '限时模考' },
  { href: '/review', label: '错题本' },
  { href: '/formulas', label: '速查手册' },
] as const;

export const MOBILE_NAV_ITEMS = [
  { href: '/', label: '首页', glyph: '⌂' },
  { href: '/lessons', label: '微课', glyph: '▤' },
  { href: '/practice', label: '训练', glyph: '✎' },
  { href: '/review', label: '错题', glyph: '↺' },
] as const;

export const FIVE_GATES = [
  {
    number: '01',
    key: 'reading',
    title: '审题圈条件',
    description: '圈出物质、反应条件、用量与设问关键词，先分清“正确 / 错误”“适量 / 过量”“现象 / 结论”。',
    detail: '化学题的分，一半藏在条件和限定词里。',
  },
  {
    number: '02',
    key: 'language',
    title: '写对化学用语',
    description: '元素符号、化学式、离子符号、化合价、化学方程式——先写对，再谈配平与计算。',
    detail: '化学式写错，方程式、计算、推断会一起丢分。',
  },
  {
    number: '03',
    key: 'relation',
    title: '找纯量列比例',
    description: '化学方程式计算只代纯净物质量；溶液题先找溶质，含杂质题先换算纯物质。',
    detail: '“36.5 g 盐酸”不是 36.5 g HCl，别把溶液当溶质。',
  },
  {
    number: '04',
    key: 'expression',
    title: '按规范写答案',
    description: '实验题用“操作—现象—结论”完整作答；计算题按“设、方、关、比、算、答”写全步骤。',
    detail: '会做但写不全，是实验探究题最常见的丢分方式。',
  },
  {
    number: '05',
    key: 'check',
    title: '回读检验',
    description: '查配平、查条件、查气体沉淀符号、查单位与有效数字；填空题查化学式大小写与错别字。',
    detail: '“CO”和“Co”只差一个字母，却是两种完全不同的物质。',
  },
];

export const START_ROUTES = [
  {
    id: 'foundation',
    eyebrow: '适合 60 分以下',
    title: '先止漏',
    description: '化学用语、基础概念和方程式书写还在混，先把选择题、填空题里的送分题稳稳拿回来。',
    focus: ['元素符号与化学式过关', '氧气、水、碳等核心反应', '错题当日复盘'],
    lesson: '从「物质的变与不变」开始',
    goal: 'foundation' as const,
    accent: 'red' as const,
  },
  {
    id: 'steady',
    eyebrow: '适合 60–85 分',
    title: '稳中档',
    description: '基础能拿分但实验题写不全、计算题漏步骤、溶解度曲线读不准，把中档题变成稳定得分区。',
    focus: ['实验题规范表达', '方程式计算六步', '45 分钟小卷'],
    lesson: '从「化学方程式计算六步」开始',
    goal: 'steady' as const,
    accent: 'gold' as const,
  },
  {
    id: 'full',
    eyebrow: '适合 85 分以上',
    title: '冲满分',
    description: '基础和中档已经稳定，最后一公里在酸碱盐推断、实验方案评价、图像题与考场节奏。',
    focus: ['酸碱盐转化网络', '实验探究压轴', '限时全卷与检查顺序'],
    lesson: '从「回读检验」开始',
    goal: 'full' as const,
    accent: 'green' as const,
  },
];

export const ROADMAP_STAGES = [
  {
    id: 'diagnose',
    number: '00',
    title: '诊断定位',
    timeframe: '第 0 步 · 16 分钟',
    description:
      '先用一套覆盖八大模块的 16 题小卷，找到最该先补的三个漏洞。不要凭感觉决定复习顺序，也不要用一次考试给自己贴标签。',
    deliverables: ['模块掌握热区', '基础 / 中档 / 综合表现', '7 天修复计划'],
    gate: '完成诊断，知道明天先学哪一课',
    href: '/diagnose',
    cta: '开始诊断',
  },
  {
    id: 'foundation',
    number: '01',
    title: '化学用语清障',
    timeframe: '1 周',
    description:
      '回归元素符号、化学式、化合价、化学方程式与核心概念。每个知识点都要经历“看懂 → 默写 → 说清条件”。',
    deliverables: ['20 节核心微课', '30 条公式与结论速查', '基础题限时训练'],
    gate: '基础题正确率 ≥ 95%，常见方程式默写零失误',
    href: '/map',
    cta: '打开知识地图',
  },
  {
    id: 'steady',
    number: '02',
    title: '模块专项固化',
    timeframe: '2 周',
    description:
      '按模块和题型训练标准解法：实验题练“操作—现象—结论”，计算题练“设、方、关、比、算、答”，推断题练“找突破口”。',
    deliverables: ['题型模板', '评分点自评', '错因归类统计'],
    gate: '中档题正确率 ≥ 90%，实验题能写全得分点',
    href: '/practice',
    cta: '开始专项训练',
  },
  {
    id: 'finale',
    number: '03',
    title: '实验与综合拆解',
    timeframe: '4 周',
    description:
      '把实验探究按“目的—原理—步骤—现象—结论—评价”拆开，把酸碱盐推断按“特征离子与现象”拆开，一段一段拿分。',
    deliverables: ['实验探究专题', '计算题评分点', '酸碱盐转化网络'],
    gate: '实验题丢分 ≤ 2 分，计算与推断拿到前两问',
    href: '/map#acidBaseSalt',
    cta: '进入酸碱盐专题',
  },
  {
    id: 'exam',
    number: '04',
    title: '考场稳定',
    timeframe: '考前 2 周',
    description:
      '用 90 分钟完整限时卷训练时间分配、答题顺序与检查顺序。模考后必须做错因复盘，而不是只看分数。',
    deliverables: ['限时仿真卷', '答题卡与时间分配', '考前检查清单'],
    gate: '连续两次达到目标分数区间，且基础题零失误',
    href: '/mocks',
    cta: '进入考场模式',
  },
];

export const METHOD_STEPS = [
  {
    number: '01',
    title: '先独立想',
    description: '遮住解析，先让大脑真正参与。选择题写出排除理由，实验题先列得分点关键词。',
  },
  {
    number: '02',
    title: '再对照评分点',
    description: '逐条对照答案与评分点，标出“没想到”“没配平”“没写条件”“单位丢了”的地方。',
  },
  {
    number: '03',
    title: '说出错因',
    description: '从概念、计算、审题、表达、策略五类错因中选一个，别只写“粗心”。',
  },
  {
    number: '04',
    title: '隔天再做变式',
    description: '按 1、3、7、21、45 天间隔复习，隔天重做同知识点变式，把一次看懂变成长期稳定。',
  },
];

export const FAQS = [
  {
    q: '不注册会不会丢失学习记录？',
    a: '学习记录保存在当前浏览器的 localStorage 中，不需要注册，也不会上传。清理浏览器数据、换浏览器或换设备后不会自动同步，建议在「学习报告」中定期导出 JSON 备份。',
  },
  {
    q: '80 分制、100 分制、120 分制都能用吗？',
    a: '可以。诊断按正确率与模块表现评分，不依赖卷面总分；仿真卷按 100 分制命题，选择其他分制时报告会同时显示折算分。题目难度和知识范围按全国通用核心内容设计，地区差异请以当地考试要求为准。',
  },
  {
    q: '实验题和计算题能自动判分吗？',
    a: '不能完全自动判分。选择题与填空题自动判分；实验探究与计算综合题展示参考答案与评分点，由你按步骤自评得分，这更接近真实阅卷方式，也能训练规范表达。',
  },
  {
    q: '填空题输入化学式很麻烦，判分严格吗？',
    a: '判分会先做化学专用归一化：统一全角半角、括号、空格、Unicode 上下标、常见 LaTeX 写法，并忽略大小写差异。建议仍按规范书写，如 H₂O、CO₂、Ca(OH)₂、Fe²⁺；常见变体都能识别。',
  },
  {
    q: '这些题目是中考真题吗？',
    a: '首版题目为站点原创与改编训练题，侧重诊断、训练和评分点表达，不冒充历年真题。后续如收录真题会标注年份、地区和来源，并遵守相应版权要求。',
  },
  {
    q: '智能组卷的 200 套卷子会重复吗？',
    a: '组卷从 1002 道题的题库中按固定种子抽取，同套号永远是同一张卷，可分享、可复现。跨套使用“低频优先”策略摊平题次，但同一道题仍会在不同套卷中出现，用于反复巩固。',
  },
  {
    q: '可以在手机上使用吗？',
    a: '可以。页面适配手机、平板和桌面；微课、专项训练、错题本和模考都能在手机上完成，图形计算与实验探究题建议搭配草稿纸演算。',
  },
  {
    q: '满分宝典能保证中考化学满分吗？',
    a: '不能，也不应该这样承诺。它提供的是一套可执行的诊断、训练和复盘路径。最终成绩取决于基础、练习质量、考场状态和所在地区试卷难度。',
  },
];

export const FOOTER_LINKS = [
  { href: '/path', label: '满分路线' },
  { href: '/map', label: '知识地图' },
  { href: '/lessons', label: '核心微课' },
  { href: '/diagnose', label: '满分诊断' },
  { href: '/mocks', label: '限时模考' },
  { href: '/formulas', label: '速查手册' },
  { href: '/progress', label: '学习报告' },
  { href: '/about', label: '关于与说明' },
  { href: '/search', label: '全站搜索' },
];
