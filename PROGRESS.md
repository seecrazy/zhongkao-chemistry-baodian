# 实施进度 — 中考化学满分宝典

> 最后更新：2026-12-31

## 1. 范围与目标

从零交付一个可部署到 GitHub Pages 的静态学习站「中考化学满分宝典」：八大模块、60 个知识点、20 节微课（内嵌 55 张读图图示）、960 道训练题（全站题池 1002 道，含两套手写仿真卷 42 题）、16 道诊断题、30 条公式与结论、两套手写仿真卷（22 + 20 题）与 200 套固定种子智能组卷（跨套频次均衡）。完整闭环：诊断 → 路线 → 知识地图 → 微课 → 专项训练 → 错题复习 → 限时模考 → 学习报告，另含公式速查、全站搜索、草稿纸、本地持久化、响应式与可访问性。无后端、无登录，学习数据仅存本机 `localStorage`。

## 2. 状态总览

| 工作项 | 状态 |
| --- | --- |
| 方案设计（`DESIGN.md`） | ✅ 完成 |
| 工程脚手架（Astro 7.5.1 + React 19.3.1 + MDX + KaTeX + Pagefind 1.6 + Vitest 5.1.2） | ✅ 完成 |
| 题库：8 个模块各 120 道训练题（选择 60 / 填空 30 / 实验探究 15 / 计算综合 15），合计 960 道 | ✅ 完成 |
| 知识点体系：8 模块 60 个知识点（8/7/8/7/8/8/7/7），题内 `topic` 字段 | ✅ 完成 |
| 诊断：16 题（八大模块各 2 题，自动判分）+ 分层报告 + 7 天修复计划 | ✅ 完成 |
| 仿真卷一：22 题 / 100 分 / 90 分钟 / 四大题（24 + 16 + 36 + 24） | ✅ 完成 |
| 仿真卷二：20 题 / 100 分 / 90 分钟 / 实验计算强化（16 + 12 + 48 + 24） | ✅ 完成 |
| 公式与结论速查：30 条 / 8 分类（4/4/4/3/5/4/4/2） | ✅ 完成 |
| 数据层与 `lib`（判分、复习、诊断、模考、进度、存储、路径、组卷） | ✅ 完成 |
| 20 节 MDX 微课（每模块 3/2/3/2/3/2/2/3 节，每节 5 题当堂练习） | ✅ 完成 |
| 微课读图图示：55 张内联 SVG（20 节全覆盖，每节 2–6 张，注册表 + `Diagram.astro`） | ✅ 完成 |
| 化学专属视觉（实验室记录本 × 方格纸 × 元素周期表卡 × 钴蓝试剂墨 + 铜色校验章 + 石绿 + 酚酞玫红） | ✅ 完成 |
| 模考大厅：200 套固定种子智能组卷（跨套频次均衡 + 组卷校验 + 懒加载 JSON + 筛选/跳号/已考徽章） | ✅ 完成 |
| 专项训练结算页变式推荐 + 30 天正确率趋势图 | ✅ 完成 |
| 草稿纸模块（书写 / 橡皮 / 撤销重做 / 持久化 / 导出 PNG，独立可移植） | ✅ 完成 |
| 类型检查 `astro check` | ✅ 0 errors / 0 warnings / 23 hints |
| 单元测试 `vitest run` | ✅ 11 文件 / 108 条全部通过 |
| 生产构建 + Pagefind 索引（默认与子路径） | ✅ 36 页 + 200 份 JSON；Pagefind 33 页 / 14731 词 |
| 内部链接爬取（子路径预览） | ✅ 132 URL 全部可达，无 404 |
| 浏览器全流程交互与 console 检查 | ✅ 通过 |
| 55 张图示文字包围盒检查与截图复核 | ✅ 通过（1465 个文本，0 越界 / 0 重叠） |
| 三档响应式（1280 / 768 / 390，15 个代表页面） | ✅ 通过 |
| 文档（DESIGN / PROGRESS / README / HANDOFF） | ✅ 完成 |
| 本地 Git 初始化并提交到 `main` | ✅ 完成（未推送远程） |

## 3. 交付清单

### 3.1 内容

- **8 大模块**（`src/data/modules.ts`）：`matter` 物质的构成与化学用语 / `air` 空气、氧气与燃烧 / `solution` 水与溶液 / `metal` 金属与金属材料 / `acidBaseSalt` 酸、碱、盐与转化 / `experiment` 化学实验与探究 / `calculation` 化学计算与守恒 / `society` 化学与社会。模块主题顺序与初中化学教材主线一致：物质构成 → 空气与燃烧 → 水与溶液 → 金属 → 酸碱盐 → 实验探究 → 计算守恒 → 社会与生活。
- **60 个知识点**：各模块 `topics` 长度 8 / 7 / 8 / 7 / 8 / 8 / 7 / 7；每道训练题在题对象内登记 `topic`（属于所在模块 `topics`），知识地图每个知识点标注题量并直达专项训练。
- **960 道训练题**（`src/data/questions/`，8 个模块文件）：每模块 120 道 = 选择 60 + 填空 30 + 实验探究 15 + 计算综合 15，ID 前缀 `mt- / ar- / so- / me- / ab- / ex- / ca- / sc-`；字段含 `stem / answer / solution / hint / commonMistake / tier / difficulty / topic / lessonId`，填空题配 `acceptableAnswers` 多写法，实验与计算题带 `solveKind` 与 `scoringPoints`。
- **题池与难度**：训练题 960 + 手写仿真卷题 42 = **1002 道题池**；按题型选择 500 / 填空 247 / 实验探究 130 / 计算综合 125；按难度基础 437 / 中档 409 / 综合 156；按模块（含仿真卷题）125 / 125 / 127 / 125 / 127 / 124 / 126 / 123。
- **16 道诊断题**（`src/data/diagnostic.ts`）：八大模块各 2 道，均为可自动判分的选择 / 填空题，取自训练题库。
- **20 节微课**（`src/content/lessons/*.mdx`）：模块分布 3 / 2 / 3 / 2 / 3 / 2 / 2 / 3；每节含学习目标、易错点、30 秒自检、正文与例题、满分表达、当堂练习（`exerciseIds` 5 题，均指向同模块真实题）。每节导入 `Diagram.astro` 并内嵌 2–6 张读图图示。
- **55 张读图图示**（`src/components/diagrams/`）：4 个化学模块文件 `chem-matter-air.ts`（10）/ `chem-solution-metal.ts`（11）/ `chem-acid-experiment.ts`（14）/ `chem-calc-society.ts`（20），注册表 55 张、MDX 引用 55 张、无闲置、无重复；模块分布 6 / 4 / 6 / 5 / 10 / 4 / 10 / 10。全部为站内原创内联 SVG，无外部图片。
- **仿真卷一**（`src/data/papers.ts` + `src/data/questions/paper.ts`）：「满分冲刺通用仿真卷（一）」`universal-100-01`，22 题 / 100 分 / 90 分钟——选择 12×2=24、填空 4×4=16、实验与探究 4×9=36、计算与综合 2×12=24。
- **仿真卷二**（`src/data/papers.ts` + `src/data/questions/paper2.ts`）：「实验计算强化卷（二）」`intensive-100-02`，20 题 / 100 分 / 90 分钟——选择 8×2=16、填空 3×4=12、实验与探究 6×8=48、计算与综合 3×8=24（实验 + 计算合计 72 分，9 道大题待自评）。
- **200 套智能组卷**（`src/lib/paperGen.ts`）：三种卷型按套号轮换——经典全真卷 67 套（22 题：12/4/4/2，分值 2/4/9/12）、实验计算强化卷 67 套（20 题：8/3/6/3，分值 2/4/8/8）、均衡模拟卷 66 套（21 题：10/4/5/2，分值 2/4/8/12）；全部 100 分 / 90 分钟。跨套频次均衡：200 套共 4200 题次摊到 1002 道题——选择 500 题池单题 3–5 次、填空 247 题池 2–4 次、实验探究 130 题池 7–9 次、计算综合 125 题池 3–5 次，全部题目至少入卷 2 次（选择 ≥3、填空 ≥2、实验 ≥7、计算 ≥3），每类池极差 ≤ 2。
- **30 条公式与结论**（`src/data/formulas.ts`）：8 个分类（物质与化学用语 4 / 空气与氧气 4 / 水与溶液 4 / 金属与材料 3 / 酸碱盐 5 / 实验与探究 4 / 化学计算 4 / 化学与社会 2），每条含 KaTeX 公式、适用条件、易错提醒。

### 3.2 页面与产物

- 构建产出 **36 个静态 HTML 页面**（含 404）：
  - 核心流程：`/`、`/diagnose/`、`/path/`、`/map/`、`/lessons/`、20 个 `/lesson/<slug>/`、`/practice/`、`/review/`、`/progress/`；
  - 模考：`/mock/`（卷一）、`/mock2/`（卷二）、`/mocks/`（200 套大厅）、`/papers/`（模考与仿真卷说明）；
  - 辅助：`/formulas/`、`/search/`、`/about/`、`404.html`。
- 另有 **200 个构建期 JSON 端点** `/mocks/gen-001.json … gen-200.json`（`src/pages/mocks/[setNo].json.ts`，含渲染好的试卷与 KaTeX 题面，共约 4.9 MB），大厅进入考场时按套懒加载。
- 所有页面使用 `BaseLayout` 与 `withBase()`，适配 GitHub Pages 根路径与项目子路径。

### 3.3 库与组件

- `src/lib/`：`quiz.ts`（化学答案归一化：全半角、大小写、上下标、电荷、化学式 / 中文名称、LaTeX）、`mock.ts`（判分与 80 / 100 / 120 折算）、`diagnostic.ts`（分层与 7 天计划）、`review.ts`（1 / 3 / 7 / 21 / 45 天间隔）、`progress.ts`（模块掌握度、每日统计、30 天趋势）、`storage.ts`（`zkhx:` 键、备份 / 恢复 / 清空）、`paperGen.ts`（200 套组卷与频次均衡）、`date.ts`、`math.ts`、`paths.ts`、`types.ts`。
- `src/components/`：React 岛 —— `DiagnosticApp`、`PracticeApp`、`QuestionRunner` / `QuestionParts`、`LessonPracticeApp`、`ReviewApp`、`MockApp`、`MocksHall`、`FormulaExplorer`、`ProgressApp`、`HomeToday`、`hooks.ts`；Astro 组件 —— `Header`、`Footer`、`MobileTabBar`、`Diagram`；`src/components/diagrams/` 为 55 张 SVG 注册表与测试。
- **微课读图图示系统**（`Diagram.astro` + `diagrams.css`）：MDX 写 `<Diagram name="..." caption="...<strong>...</strong>..." />`；`Diagram.astro` 查注册表并输出 `<figure class="lesson-figure">` + `<svg role="img">`（含 `<title>` 与 `aria-labelledby`），按图名自动生成 6 种箭头 marker（`arrow / gold / red / blue / green / muted`，id 前缀 `${name}-arrow-`，避免同页冲突），未注册 `name` 直接抛错。统一 `viewBox="0 0 720 xxx"`，用站内色板（钴蓝 / 铜 / 酚酞玫红 / 试剂蓝 / 石绿）。窄屏下图框内横向滚动，不撑宽页面。
- `src/modules/draft-paper/`：**草稿纸独立模块**（`core.ts` 纯逻辑 + `ReactDraftPaper.tsx` 面板 + `draft-paper.css` 自带样式 + `README.md` 移植说明），4 文件拷贝即用，类名前缀 `draft-`，已集成到专项训练、模考、诊断三处做题场景。
- `src/styles/`：`global.css`（沿用基线 11148 行）+ `chemistry.css`（461 行，覆盖颜色 / 字体令牌并实现首页元素卡、锥形瓶、今日反应条、化学细节）+ `diagrams.css`（86 行）。

## 4. 验证记录

> 以下验证均针对最终代码状态执行；子路径预览基址为 `http://localhost:4321/zhongkao-chemistry-baodian/`。

### 4.1 静态检查

```
npm run check  →  0 errors / 0 warnings / 23 hints（exit 0，106 files）
```

23 条 hints 均为类型弃用提示：`src/content.config.ts` 中 Astro 内置 zod 的 `z` 弃用提示，以及 `MocksHall.tsx` 中 React 19 `FormEvent` 类型弃用提示；非项目逻辑错误。

### 4.2 单元测试

```
npx vitest run  →  Test Files 11 passed (11)，Tests 108 passed (108)
```

| 文件 | 条数 | 覆盖 |
| --- | --- | --- |
| `src/data/__tests__/content.test.ts` | 10 | 960 训练题 / 1002 题池、每模块 120 题及题型结构、题目字段与知识点 / 微课归属、两套仿真卷题量、20 篇微课与模块一一对应、frontmatter 与练习引用、order 唯一与自测环节、55 张图示引用（每课 2–6 张无重复）、MDX 裸 HTML 风险、16 道诊断题、30 条公式 8 分类 |
| `src/lib/__tests__/mock.test.ts` | 11 | 卷一 22 题 / 100 分 / 90 分钟、题号与四大题分值、重复 / 缺题 / 总分校验、未作答判零与自评、满分场景、自评上下限、缺题报错、卷二 20 题 9 道大题、100→120 折算、异常满分保护 |
| `src/lib/__tests__/diagnostic.test.ts` | 9 | 四层级划分与文案、难度名、模块统计与顺序、空试卷不除零、7 天计划从最弱模块开始、最强 / 最弱模块、空结果、16 道诊断题真实且每模块 2 道可自动判分 |
| `src/lib/__tests__/review.test.ts` | 7 | 三档掌握度对阶段的影响、阶段上限、1/3/7/21/45 天间隔、遗忘计数、新错题次日复习、到期筛选与排序、文案边界 |
| `src/lib/__tests__/progress.test.ts` | 11 | 作答次数正确率、空记录零值、未学 / 稳拿 / 待巩固、文案、最弱模块、分制与目标标签、每日累加、30 天趋势序列、旧数据缺少 `daily` 降级 |
| `src/lib/__tests__/quiz.test.ts` | 11 | 全半角 / 空格 / 大小写与化学单位、化学式上下标 / 电荷 / 中文名称、LaTeX / 负号 / 小数 / 比例、可接受答案、错答与空答、非填空判定、选项索引、选项字母、未作答处理、作答结果、描述函数 |
| `src/lib/__tests__/date.test.ts` | 6 | 本地日期与补零、跨月与闰年、本地日界与加天、日期时间格式、倒计时与时长、逾期 / 今天 / 明天 / 更远 |
| `src/lib/__tests__/storage.test.ts` | 15 | `zkhx:` 前缀与 `zkhx:data-changed`、设置保存与事件、损坏设置回退、作答 / 每日 / 活动记录、微课完成与模考记录上限 20 条、损坏进度回退、错题与复习安排、多次加入错题、复习不存在错题、模考会话保存 / 读取 / 清除、版本不符忽略、备份格式、重置范围与恢复、空会话覆盖、占用字节 |
| `src/lib/__tests__/paperGen.test.ts` | 9 | setNo 1..200 范围、同 seed 确定性、结构合规（100 分 / 4 大题 / 八大模块 / 题型分值）、200 套全部可生成、200 套两两不同、模板轮换、元数据、同卷不重复、频次均衡（4200 题次摊平、全部题目入卷、池内极差 ≤ 2） |
| `src/components/diagrams/__tests__/diagrams.test.ts` | 3 | 注册表 title / viewBox / body 合法与禁用标签、外链、事件属性，marker 前缀；每课至少 2 张已注册图示且标题不重复；全部注册图示被引用、无闲置、无重复引用 |
| `src/modules/draft-paper/__tests__/core.test.ts` | 16 | 初始状态、绘制与 ID 递增、空点集、撤销 / 重做、重做栈清空、橡皮命中与恢复、多笔擦除一步撤销、空擦除、清空可撤销、命中判定、`findHits` 顺序、序列化往返、非法数据、丢弃非法坐标与超长笔画、历史栈裁剪、笔画上限 |

### 4.3 构建

```
npm run build（默认根路径）  →  exit 0；36 page(s) built；Pagefind Indexed 33 pages / 14731 words
BASE_PATH=/zhongkao-chemistry-baodian SITE_URL=https://example.github.io npm run build
                              →  exit 0；36 page(s) built；Pagefind Indexed 33 pages / 14731 words
```

- 产物：36 个 HTML 页面 + 200 份 `/mocks/gen-001.json … gen-200.json`；`public/.nojekyll`、`favicon.svg`、`og.svg`、`site.webmanifest`、`robots.txt` 均随构建复制。
- 说明：`BASE_PATH` 首尾斜杠由 `astro.config.mjs` 的 `normalizeBase()` 自动补齐，带或不带尾部 `/` 均可。

### 4.4 内部链接爬取

```
CRAWL_BASE=http://localhost:4321/zhongkao-chemistry-baodian/ node scripts/crawl.mjs
→  visited 132 urls
   all links ok
```

覆盖全部静态页面、20 节微课、站内链接与静态资源，无 404；组卷 JSON 与 `?set=NNN` 考场入口由客户端按需懒加载，不在静态 HTML 链接里。

### 4.5 浏览器全流程交互验证

同一子路径预览站点上清空 `localStorage` 后逐项实测：

- **满分诊断 `/diagnose/`**：说明页核对规格 16 题 / 8 模块 / 16 题自动判分 → 作答 16 题 → 确认提交 → 报告显示正确率 6%、1/16、3 个最该先补的模块、基础 / 中档 / 综合三层表现、8 个模块行与 7 天计划 →「把错题加入错题本」写入 15 条错题 → 刷新后仍显示「上次诊断 1/16 · 查看报告」并可重新打开报告。
- **专项训练 `/practice/`**：模块筛选（9 个按钮含混合训练）、难度 / 题型 / 题量（10 → 5 题）、知识点芯片选择、`?module=metal` URL 参数直达；完成 5 题（选择、填空、实验 / 计算 `solve` 自评）→ 结算页 5 题 / 正确率 40% / 未作答 0 / 变式推荐 2 条；`progress.attempts`、`progress.daily`、错题本同步更新；解答题「查看答案与评分点」→「基本拿稳 / 还需要练」→ 下一题流程正常。
- **微课 `/lesson/equation-calculation/`**：页面渲染 6 张图示；当堂练习 5 题全部作答 →「完成本节练习」→ 结算页显示「本节训练进度已记录」，`progress.lessons` 写入 `completedAt` 与 `lastVisitedAt`。
- **错题复习 `/review/`**：概览统计与 1 / 3 / 7 / 21 / 45 天间隔说明正常；切到「全部错题」→ 作答填空题 → 选择错因「计算失误」→「已掌握」→ `nextReviewAt` 由 2026-12-31 推至 2027-01-02、`stage` 0→1、`reviewCount` 0→1，toast 显示「已掌握。下次复习间隔会往后延长。」；「从错题本移除」正常。
- **模考卷一 `/mock/`**：说明页规格 100 分 / 22 题 / 90 分钟 / 6 道实验计算题 / 四大题 24+16+36+24 → 开始计时答卷 → 逐题作答 22/22 → 刷新后点「继续答卷」恢复进度，提示「剩余 90:00 · 已作答 1/22」计数正确 → 交卷确认 → 客观题自动判分 → 6 道大题按评分点自评（9/9/9/9/12/12）→ 报告 58/100（客观 4 + 自评 54）→ `progress.mockAttempts` 写入 1 条，`attemptSaved: true`。
- **模考卷二 `/mock2/`**：说明页规格 20 题 / 100 分 / 90 分钟 / 9 道实验计算题（「实验计算强化卷（二）」）→ 作答 20/20 → 交卷自评 →「返回检查试卷」→ 再次交卷 → 9 道大题自评（末题给一半）→ 报告 68/100（客观 0 + 自评 68）；两次模考记录 `universal-100-01` 58%、`intensive-100-02` 68%。
- **模考大厅 `/mocks/`**：200 张卡片渲染；筛选芯片（全部 200 / 经典全真卷 67 / 实验计算强化卷 67 / 均衡模拟卷 66）；筛「实验计算强化卷」得到 67 张且卡片卷型标签唯一；跳到 `200` → URL `?set=200` → 第 200 套 · 实验计算强化卷（20 题 / 100 分 / 90 分钟）；返回大厅后查询参数清空；「随机来一套」成功进入随机套号（实测一次为第 68 套 · 实验计算强化卷）。
- **公式速查 `/formulas/`**：30 张卡片、25 处 KaTeX 渲染；搜索「质量守恒」得 3 条（质量守恒定律 / 溶液稀释规律 / 反应后溶液质量）；「只看有易错提醒」切换正常；分类切到「物质与化学用语」得 4 条；无匹配时显示空态「没有匹配的公式…」。
- **全站搜索 `/search/`**：Pagefind UI 与样式加载正常；「质量守恒」返回 9 条结果（微课 / 地图 / 微课列表链接均为子路径）；「金属活动性顺序」返回 7 条结果（含微课及锚点链接）。
- **学习报告 `/progress/`**：hero 统计（1 学习天数、1 连续天数、63% 累计正确率、16 练过题数）、活动柱、正确率趋势 SVG、8 模块掌握度、2 条模考记录（`mock-history-row`）、微课完成 1/20；设置切到 120 分制 + 冲刺满分 + 地区「杭州」保存 → 徽章更新并持久化；导出备份（拦截下载验证文件名 `zhongkao-chemistry-baodian-backup-20261230.json`、`format: zhongkao-chemistry-baodian-backup`、`version: 1`，含 attempts / mistakes / mocks / mockSession / settings）→ 导入测试备份（80 分制 / 中档稳定 / 导入测试）成功并提示「✓ 备份已恢复…」→ 再导入原备份恢复 120 分制 / 冲刺满分 / 杭州；刷新后徽章与记录保持。
- **清空本机数据**：在设置面板点「清空」并确认 → 提示「✓ 本机学习数据已清空。」→ `settings / progress / mistakes / mock-session` 被清除（草稿纸键 `zkhx:draft:*` 不参与清空，按设计保留）→ 刷新后统计归零、设置回到默认「100 分制 / 中档稳定」。
- **Console 检查**：遍历 15 个代表页面（`/`、`/lessons/`、`/lesson/equation-calculation/`、`/practice/`、`/diagnose/`、`/review/`、`/mock/`、`/mock2/`、`/mocks/`、`/formulas/`、`/progress/`、`/search/`、`/about/`、`/map/`、`/path/`）读取浏览器 error 级日志，全部为空。

### 4.6 图示验证

- **自动包围盒检测**：通过微课页 `fetch` 全部 20 课 HTML，抽取所有 `figure.lesson-figure` 中的 SVG，在浏览器中逐图检测全部 **1465 个 `<text>`** 相对 SVG viewBox 与画布容器是否越界、文字彼此是否重叠：**outs: 0 / overlaps: 0 / canvasOver: 0**。
- **发现的排版问题与修复（20 处）**：初检修正 16 处重叠 / 越界；逐图审阅追加修复 4 处——`water-purification` 重排、`saturated-crystallization` 文案与字号、`calc-writing-format` ⑧ 文案、`salt-network` 字号。修复后重新执行全量检测通过，并对追加修复项逐张截图复核。
- **样式修复**：`.lesson-figure figcaption` 保持块级流 + 内联「读图」胶囊（不用 flex，避免文字与 `<strong>` 拆列）；微课双栏网格使用 `minmax(0, 1fr)` 与 `min-width: 0`，配合 `.lesson-figure__canvas` 的 `overflow-x: auto`，把窄屏横向滚动限制在图框内部。

### 4.7 三档响应式验证（1280 / 768 / 390）

通过同源 iframe 精确设定 1280 / 768 / 390 宽度，对 15 个代表页面（`/`、`/path/`、`/map/`、`/lessons/`、`/lesson/equation-calculation/`、`/lesson/acid-base/`、`/practice/`、`/mock/`、`/mocks/`、`/formulas/`、`/progress/`、`/review/`、`/diagnose/`、`/search/`、`/about/`）检查：

- 15 页 × 3 宽度全部 `documentElement.scrollWidth === clientWidth`，无整页横向溢出；过滤掉图示 canvas 内部滚动与 SVG path 后无越界可见元素。
- 首页 hero：1280 宽度显示镁元素卡（约 121×122）与锥形瓶，锥形瓶 `rect` 横向 [1112, 1262] 完整位于 1265 内容宽度内；768 宽度显示元素卡、隐藏锥形瓶（`display: none`）；390 宽度两者均隐藏，仅保留 hero 记录纸卡。
- 390 宽度微课页图示仅 `.lesson-figure__canvas` 内部横向滚动（`equation-calculation` 6/6、`acid-base` 2/2 图框可滚，SVG 最小宽 500px），图框不撑宽页面；768 / 1280 图示 SVG 铺满容器（约 627 / 760px），无内部滚动。
- 首页锥形瓶最终定位为 `.hero-flask { right: calc(50% - 297px); }`：修正了早期 `calc(50% - 318px)` 在 1280 视口下被 `.home-hero { overflow: hidden }` 裁掉右缘约 18px 的问题；过早收回到 `calc(50% - 270px)` 又会被记录纸卡几乎完全遮住，最终值在「不被裁切」与「瓶身轮廓 + 酚酞玫红液体清晰可辨」之间取得平衡，并已截图确认 1280 / 768 / 390 三档视觉。

### 4.8 未执行的验证

- 未推送到 GitHub，未做真实 GitHub Pages 线上部署与线上复核；`.github/workflows/deploy.yml` 已就绪，推送并在仓库 Settings → Pages 选择 GitHub Actions 后生效。
- 未做多浏览器（Firefox / Safari）与真实手机 / 平板设备测试；响应式通过 Chromium 内核下的同源 iframe 宽度模拟验证。
- 未引入 Playwright 等端到端测试框架；交互回归为浏览器脚本驱动的实测记录，不可一键重放。
- 未做真实考场计时时长（90 分钟）的长时间稳定性 / 断网 / 多标签页并发写入测试。
- 题目与解析均为原创精编，未经过第三方教研审稿；不同地区教材、题型与分值差异需以当地考试说明为准。

## 5. 已知限制与注意事项

1. **分制折算**：仿真卷与组卷固定 100 分制，80 / 120 分制为线性折算展示，不等于各地实际卷面结构。
2. **主观题判分**：实验探究与计算综合题采用「按评分点自评」，依赖学生诚实自评，无智能判分。
3. **数据仅在本机**：清缓存 / 换设备即丢失，需用学习报告页的 JSON 备份迁移；备份格式 `zhongkao-chemistry-baodian-backup`，`version: 1`。
4. **搜索索引**：Pagefind 索引只在生产构建后存在；开发服务器（`npm run dev`）下搜索页提示索引不可用属正常现象。
5. **清空范围**：清空本机数据只清理 `zkhx:` 下的设置 / 进度 / 错题 / 模考会话；草稿纸键 `zkhx:draft:*` 不参与备份与清空。
6. **`astro check` 的 23 条 hints**：来自 Astro 内置 zod 与 React 19 类型弃用提示，目前 0 errors / 0 warnings；升级 Astro / React 类型时可顺手消除。
7. **内容边界**：全部题目为原创精编，不冒充历年真题；「满分」是训练目标，不构成考试结果承诺。
8. **图示维护成本**：55 张图为手写 SVG 坐标，新增 / 修改后必须跑包围盒与截图检查，不能只靠单测。

## 6. 后续计划

### P0（发布前）

- 推送仓库到 GitHub，在 Settings → Pages → Build and deployment 选择 **GitHub Actions**，等待 `Deploy to GitHub Pages` 工作流完成。
- 用真实 `SITE_URL` 复核 canonical / Open Graph / `og.svg` 可访问性与 Pagefind 搜索索引。

### P1（内容扩展）

- 按地区真题结构补充仿真卷或地区卷型模板（如实验题分值占比、计算题数量不同的地区）。
- 扩充公式库的典型例题与「一句话适用条件」；为实验探究题增加更多装置图 / 流程图类题干。
- 收集真实学生错题数据（离线）后补强高频易错知识点的变式题。

### P2（体验强化）

- 引入 Playwright 做诊断 / 训练 / 模考 / 复习的关键路径冒烟测试。
- 模考增加逐题计时、题型维度失分归因、错题导出与复习提醒（本地通知）。
- 对 55 张图示建立更系统的可视化回归基线（按图截图存档）。

## 7. 关键决策日志

| 决策 | 理由 |
| --- | --- |
| 沿用已验证的 Astro + React 岛静态骨架，保留 `global.css` 基线并叠加 `chemistry.css` | 降低工程风险，同时用化学主题令牌与专属首页元素彻底区分于物理站，不复制其视觉 |
| 8 模块 60 知识点、20 节微课、每节 2–6 张共 55 张图示 | 对齐初中化学教材主线（物质构成 → 空气燃烧 → 水溶液 → 金属 → 酸碱盐 → 实验 → 计算 → 社会），并为高频难点（溶解度曲线、酸碱盐转化、气体制取、方程式计算、实验探究）配足图示 |
| 训练题每模块固定 120 道（60/30/15/15），合计 960 道 | 模块题量一致、题型结构与中考真实卷面相近；实验与计算各 15 道保证 240 道主观题可练 |
| 两套手写仿真卷 22 + 20 题与 200 套智能组卷共享 1002 题池 | 手写卷控制节奏与难度梯度，组卷提供无限练习；卷一 / 卷二同时作为组卷约束的样板 |
| 组卷采用跨套频次均衡（`pickLeastUsed` + `ensureSequence`） | 200 套共 4200 题次摊平到 1002 道题，消除冷门题，单类池极差 ≤ 2，避免反复刷到同题 |
| `localStorage` 前缀 `zkhx:` 与备份标识 `zhongkao-chemistry-baodian-backup` | 与物理站 `zkwl:`、数学站 `zkbaodian:` 同域部署互不干扰 |
| 草稿纸键 `zkhx:draft:*` 不参与备份与清空 | 草稿是演算过程，不是学习记录；避免备份文件膨胀，也避免误清演算中的草稿 |
| 微课图示用集中式内联 SVG 注册表 + `Diagram.astro` | 零外部请求、随 HTML 静态输出可被搜索索引；统一 `viewBox` 与 marker 前缀避免同页 id 冲突，约束由测试强制 |
| 首页锥形瓶 `right: calc(50% - 297px)` + 断点 1220 / 980 / 760 | 在 1280 视口不被裁切且从记录纸卡后探出可辨；1220 以下隐藏锥形瓶，760 以下再隐藏元素卡，避免遮挡主文案 |
| 化学式与方程式统一用 Unicode 下标（₂、₃ 等）与规范条件标注 | 题干、解析、图示与搜索索引中均可读可检索，避免在普通文本中混用 LaTeX 造成判分归一化复杂化；公式速查再使用 KaTeX 正式排版 |

## 8. 变更记录

- **2026-12-31（首次交付）**：从 `zhongkao-physics-baodian` 经验基线出发，从零完成「中考化学满分宝典」静态学习站。
  - **内容与数据**：新建 8 模块 60 知识点（`modules.ts`）、960 道训练题库（8 个模块文件，各 60 选择 + 30 填空 + 15 实验 + 15 计算）+ 42 道手写仿真卷题（卷一 22 / 卷二 20），题池 1002；16 道诊断题；30 条公式 8 分类；20 篇 MDX 微课（每节 5 题练习）；55 张读图图示注册表（4 个模块文件，MDX 引用 55 张）。
  - **交互与页面**：诊断（分层报告 + 7 天计划 + 加错题本）、路线、知识地图、微课与当堂练习、专项训练（筛选 / 自评 / 变式推荐）、错题本（1/3/7/21/45 天间隔 + 5 类错因 + 三档掌握度）、限时模考（卷一 / 卷二 / 200 套大厅，计时、自动保存、续考、自评、报告、分制折算）、公式速查（KaTeX + 搜索 + 分类 + 易错提醒过滤）、学习报告（趋势图、模块掌握度、设置、JSON 导出 / 导入 / 清空）、Pagefind 全站搜索、独立草稿纸模块（练习 / 诊断 / 模考三处接入）。
  - **化学视觉**：`chemistry.css` 覆盖令牌并实现首页记录本纸卡、镁元素卡、酚酞玫红锥形瓶、今日反应方程式条与化学细节；`favicon.svg` 与 `og.svg` 重绘为锥形瓶 + 元素卡 + 化学方程式的品牌资产；全站浏览器验证确认视觉与交互一致。
  - **修复与加固**：清理物理站残留（备份文件名、续考计数、注释与模块 README）；修正 `about.astro` 图示总数 40→55；修复 `MockApp` 续考提示已作答计数（新增 `savedAnsweredCount`）；修复 20 处图示文字重叠 / 越界并全量复检 1465 个文本通过；调整首页锥形瓶定位与断点，解决 1280 裁切与遮挡问题；输出四份文档并完成本地 Git 提交。
  - **验证结论**：`astro check` 0 errors / 0 warnings / 23 hints；Vitest 11 文件 108 条全绿；默认与子路径构建均 exit 0（36 页 + 200 JSON，Pagefind 33 页 / 14731 词）；内部链接爬虫 132 URL 全部可达；浏览器全流程、15 页 × 3 档响应式、15 页 console 无 error、55 张图示包围盒检查全部通过。
