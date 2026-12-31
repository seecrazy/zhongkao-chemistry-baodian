# 维护与交接手册 — 中考化学满分宝典

## 1. 一分钟了解

- **这是什么**：面向中考化学满分与高分的静态学习站「中考化学满分宝典」，Astro 7.5.1 + React 19 岛 + MDX + KaTeX + Pagefind 1.6，无后端、无登录。
- **内容规模**：8 模块 / 60 知识点 / 20 节微课 / 55 张读图图示 / 30 条公式 / 960 道训练题 + 42 道手写仿真卷题 = 1002 道题池 / 16 道诊断题 / 两套手写仿真卷（22 + 20 题）+ 200 套固定种子组卷。
- **数据在哪**：全部在浏览器 `localStorage`（键前缀 `zkhx:`），学习报告页支持 JSON 备份导出 / 导入。
- **部署方式**：`.github/workflows/deploy.yml`，推送到 `main` 后由 GitHub Actions 构建并部署到 GitHub Pages；支持项目子路径。
- **当前状态（2026-12-31）**：功能、内容、验证与四份文档全部完成；本地 `main` 已提交，**尚未配置远程仓库、尚未推送、尚未做线上复核**。
- **四份文档**：`DESIGN.md`（视觉与规范）、`PROGRESS.md`（进度与验证证据）、`README.md`（对外说明）、本文件（维护手册）。

## 2. 快速开始

要求 Node.js **≥ 22.23.4**（CI 使用 Node 24），npm 随 Node 安装。

```bash
npm install
npm run dev        # http://localhost:4321/
```

### 验证命令

```bash
npm run check      # Astro / TypeScript 检查（基线 0 errors / 0 warnings / 23 hints）
npm test           # Vitest：11 文件 / 108 条
npm run build      # astro build + pagefind --site dist
npm run validate   # check + test + build 一次跑完
```

### 本地预览子路径生产构建

```powershell
$env:SITE_URL='https://example.github.io'
$env:BASE_PATH='/zhongkao-chemistry-baodian/'
npm run build
npm run preview    # http://localhost:4321/zhongkao-chemistry-baodian/
node scripts/crawl.mjs   # 内部链接爬虫，默认爬 http://localhost:4321/zhongkao-chemistry-baodian/
```

- `BASE_PATH` 首尾斜杠由 `astro.config.mjs` 的 `normalizeBase()` 自动补齐（`/zhongkao-chemistry-baodian` 与 `/zhongkao-chemistry-baodian/` 等价）；根路径留空或 `/`。
- `scripts/crawl.mjs` 可用环境变量 `CRAWL_BASE` 指向其它站点；它会递归爬取同源 HTML 中的 `href` / `src`，报告访问 URL 数与坏链。
- 开发服务器（`npm run dev`）没有 Pagefind 索引：全站搜索仅在 `npm run build` 后的预览站点可用；200 份组卷 JSON 是构建期产物，只在 `dist/mocks/` 下存在。

## 3. 部署

### 3.1 GitHub Pages

1. 在 GitHub 新建仓库并把本地 `main` 推送上去。
2. 仓库 **Settings → Pages → Build and deployment** 选择 **GitHub Actions**。
3. 推送后工作流自动执行：`npm ci` → `actions/configure-pages@v5`（读取 `origin` 与 `base_path`）→ `npm run build`（注入 `SITE_URL` / `BASE_PATH`）→ 上传 `dist` → 部署。
4. 项目站点地址通常为 `https://<用户名>.github.io/zhongkao-chemistry-baodian/`；若仓库名不同，Pages 自动注入的 `base_path` 会随之变化，无需改代码。

工作流文件：`.github/workflows/deploy.yml`（触发条件 `push` 到 `main` 与手动 `workflow_dispatch`；`concurrency` 取消进行中的旧部署）。

### 3.2 本地模拟项目子路径

```powershell
$env:SITE_URL='https://example.github.io'
$env:BASE_PATH='/zhongkao-chemistry-baodian/'
npm run build
npm run preview
```

### 3.3 路由铁律

- 所有站内链接必须经 `src/lib/paths.ts` 的 `withBase()` 生成；**不要**在页面或组件里写死 `/practice/`、`/lesson/xxx/` 这类绝对路径，否则子路径部署会 404。
- 静态资源（`public/` 下的 `favicon.svg`、`og.svg` 等）通过 `withBase('/favicon.svg')` 或 `new URL(BASE_URL + 'og.svg', Astro.site)` 引用。
- 修改路由后必须跑子路径构建 + `node scripts/crawl.mjs`，确认无坏链。
- `public/.nojekyll` 已就位，避免 GitHub Pages 的 Jekyll 处理。

## 4. 内容维护

### 4.1 新增 / 修改微课

微课文件：`src/content/lessons/<slug>.mdx`，frontmatter 由 `src/content.config.ts` 校验：

```yaml
---
title: "标题"
moduleId: "matter"          # 8 个模块 ID 之一：matter / air / solution / metal / acidBaseSalt / experiment / calculation / society
order: 4                    # 同一模块内不可重复
summary: "一句话摘要"
goal: "本节目标"
time: 15                    # 正整数，预计分钟
difficulty: "基础"          # 基础 / 中档 / 综合
tags: ["标签"]
prerequisites: ["前置知识"]
exerciseIds: ["mt-c01", "mt-c02", "mt-f01", "mt-e01", "mt-k01"]   # 必须真实存在、与 moduleId 同模块；测试要求 ≥ 3 题
keyPoints: ["本节必须记住"]
pitfalls: ["易错点"]
checks: ["30 秒自检问题"]
---
```

正文约定（与现有 20 节保持一致）：

1. 顶部导入图示组件：`import Diagram from '../../components/Diagram.astro';`
2. 结构：学习目标 → 易错点 / 30 秒自检 → 正文（含图示、表格、例题）→ 满分表达 → 30 秒自测 → 当堂练习。正文必须出现「自测」二字（`content.test.ts` 检查）。
3. 公式用 `$...$` / `$$...$$`（KaTeX）；化学式与方程式正文优先使用规范 Unicode 下标与条件写法，与题干解析保持一致。
4. 图示写 `<Diagram name="..." caption="...<strong>...</strong>..." />`，caption 是 HTML 片段，不要用 Markdown `**`。
5. 新增或删除微课必须同步修改 `src/data/modules.ts` 的 `lessonSlugs`，以及 `src/data/__tests__/content.test.ts` 中的课时数断言（当前固定 20 篇、模块分布 3/2/3/2/3/2/2/3、每课图示 2–6 张、全站 55 张）。
6. 完成后跑 `npm run check && npm test`，并检查新页面在 390 宽度下无整页横向溢出。

### 4.2 新增 / 修改训练题

- 题库文件：`src/data/questions/<module>.ts`（`matter / air / solution-bank / metal / acidBaseSalt / experiment / calculation / society`），使用 `createBank(moduleId, prefix, lessonByTopic)`，通过 `bank.choice / fill / experiment / calculation` 添加。
- 题号自动生成规则：`${prefix}-cNN`（选择）/ `fNN`（填空）/ `eNN`（实验探究）/ `kNN`（计算综合）。8 个模块前缀：`mt / ar / so / me / ab / ex / ca / sc`。
- `createBank` 自动补齐：`lessonId`（由 `lessonByTopic` 映射）、`difficulty` / `estimatedSeconds`（按 `tier` 与序号）、`answer`（选择自动转 A/B/C/D）、`solveKind`（e→experiment，k→calculation）、`source: '原创精编'`。
- `topic` 必须**严格等于** `modules.ts` 中该模块 `topics` 的某个字符串；新增知识点时同时更新 `modules.ts` 的 `topics` 与 `content.test.ts` 的数量断言（当前 60 个，分布 8/7/8/7/8/8/7/7）。
- 字段要求（`content.test.ts` 强制）：`stem / answer / solution / hint` 非空；`tier ∈ basic|medium|hard`；`difficulty ∈ 1..5`；选择题 4 个非空选项且 `correctIndex ∈ 0..3`；填空建议给 `acceptableAnswers` 覆盖常见等价写法（如 `Ca(OH)2` / `氢氧化钙` / 上下标变体）；实验与计算题必须有非空 `scoringPoints`。
- **数量是硬约束**：当前每模块恰好 120 题（选择 60 / 填空 30 / 实验 15 / 计算 15），全站 960 题。若有意增删题，必须同步更新 `content.test.ts` 的断言以及所有对外文案数量（`site.ts`、`index.astro`、`about.astro`、`papers.astro`、`mocks/index.astro`、`MocksHall.tsx` 等；对外口径见下文 4.5）。
- 知识点工具在 `src/data/topics.ts`（`TOPICS`、`TOPIC_BY_QUESTION`、`topicCounts`、`moduleTopicCounts`）；所有题目自带 `topic`，无需手工映射。
- 仿真卷题单独存放：卷一 `src/data/questions/paper.ts`（`pk-01..pk-22`）、卷二 `src/data/questions/paper2.ts`（`pk2-01..pk2-20`），不计入每模块 120 题，但计入 `ALL_QUESTIONS`（1002 题池）。

### 4.3 修改手写仿真卷

- `src/data/papers.ts`：导出 `MOCK_PAPER`（卷一 `/mock/`，22 题 / 100 分 / 90 分钟 / 选择 12×2 + 填空 4×4 + 实验 4×9 + 计算 2×12）、`MOCK_PAPER_2`（卷二 `/mock2/`，20 题 / 100 分 / 90 分钟 / 选择 8×2 + 填空 3×4 + 实验 6×8 + 计算 3×8）与 `PAPERS`。
- 每个大题 `PaperSection` 含 `id / title / instruction / questionIds / pointsByQuestion`；`validatePaper()` 与 `src/lib/__tests__/mock.test.ts` 会校验题号连续、题目存在、分值合计 100、题量与结构一致。
- 大题按 `solveKind` 自评：实验 / 计算题满分由 `pointsByQuestion` 决定；客观题自动判分。
- 两套卷共用 `MockApp` 与单个进行中会话键 `zkhx:mock-session:v1`（按 `paperId` 区分，同时只保存一场）；卷一 `paperId = universal-100-01`，卷二 `paperId = intensive-100-02`。
- 修改题量 / 结构后同步 `mock.test.ts`、`content.test.ts` 以及首页、`papers.astro`、`mock.astro`、`mock2.astro` 上的规格文案。

### 4.4 修改公式库

`src/data/formulas.ts`：

- `FORMULA_CATEGORIES`：固定 8 个分类（`matter / air / solution / metal / acidBaseSalt / experiment / calculation / society`）。
- `FORMULAS`：`FormulaItem { id, category, title, formula, plain, condition, caution? }`；`formula` 用 KaTeX 语法（`$...$`），页面由 `FormulaExplorer.tsx` 渲染。
- 当前 30 条、分类分布 4/4/4/3/5/4/4/2；`content.test.ts` 断言数量与字段完整性，增删时同步更新测试与 `formulas.astro` / `DESIGN.md` 的文案。

### 4.5 修改站点文案 / 导航 / 路线 / FAQ

- 集中在 `src/data/site.ts`：`SITE`（站名、口号、描述）、导航、`FIVE_GATES`（五关方法论）、`START_ROUTES`（三条起点路线）、`ROADMAP_STAGES`（五步路线）、`FAQ`、`FOOTER` 等。
- 首页数据条由数据实时计算：`ALL_QUESTIONS.length`（1002）、`lessons.length`（20）、`MODULES.length`（8）、`FORMULAS.length`（30）、手写仿真卷题数（42）、实验与计算**训练题**数（240）；首页文案另有「1002 道原创精编题」等静态数字（`index.astro` 首屏标签与说明），改动题池时必须全局搜索旧数字。
- 对外口径要一致：
  - 训练题 960（每模块 120）；题池 1002（+ 两套手写仿真卷 42 题）；
  - 实验 + 计算池 255（实验 130 + 计算 125），其中训练题内 240 道（每模块 30）；对外提到「255 道实验与计算题」时指全题池（见 `papers.astro`），首页反应条「共 240 道」指训练题，二者都不矛盾；
  - 20 节微课、55 张读图图示、30 条公式、16 道诊断、卷一 22 题、卷二 20 题、200 套组卷、36 个静态页面（含 404）。
- 重点检查可能硬编码数量或规格的文件：`src/data/site.ts`、`src/pages/index.astro`、`src/pages/about.astro`、`src/pages/papers.astro`、`src/pages/mock.astro`、`src/pages/mock2.astro`、`src/pages/mocks/index.astro`、`src/components/MocksHall.tsx`，以及 `src/pages/lessons/index.astro` 等列表页文案。改数后请全局 grep 旧数字。
- `DESIGN.md` / `README.md` / `PROGRESS.md` 也记录了数量，同步更新以免文档失真。

### 4.6 修改视觉 / 主题

- `src/styles/global.css`（11148 行）是从物理站继承的基线样式（布局、卡片、按钮、表单等）；`src/styles/chemistry.css`（461 行）在其后加载，重设全部颜色 / 字体令牌并实现化学专属元素；`src/styles/diagrams.css`（86 行）负责图示图框。
- 设计概念（详见 `DESIGN.md`）：实验室记录本 × 方格纸 × 元素周期表卡 × 钴蓝试剂墨 + 铜色校验章 + 石绿正确色 + 酚酞玫红点缀。
- 主要令牌（`chemistry.css` `:root`，覆盖 `global.css`）：`--paper #f7f4ec`、`--ink #12294a`、`--gold #b26a2e`、`--green #25765d`、`--red #c4306f`、`--phenol #d63384`、`--blue #2d55a3`、`--plum #7b5b83`；焦点环 `outline: 3px solid rgba(178, 106, 46, 0.72)`。
- 首页专属元素（都在 `chemistry.css` 与 `index.astro`）：
  - `.home-hero`（`overflow: hidden`，带背景装饰）；
  - `.hero-paper`（记录纸卡，旋转 -1.2°）；
  - `.hero-element-tile`（镁元素卡，112px；≤1220px 宽 108px）；
  - `.hero-flask`（酚酞玫红锥形瓶，`right: calc(50% - 297px)`，134px 宽，z-index 0 压在记录纸后）；
  - `.chem-equation-strip`（今日反应方程式条）；
  - 断点：`max-width: 1220px` 隐藏锥形瓶、记录纸取消偏移；`max-width: 980px` 元素卡左移到 `calc(50% - 232px)`；`max-width: 760px` 元素卡与锥形瓶都隐藏、记录纸不旋转；`max-width: 420px` 反应条缩小；`print` 隐藏装饰。
  - **调整 `.hero-flask` 的 `right` 时务必检查 1280 视口**：`50%` 相对 `.home-hero__visual` 计算，值过大会被 `.home-hero { overflow: hidden }` 裁切右缘，过小会被 `.hero-paper` 遮住；修改后截图确认三档（1280 完整可见、768 仅元素卡、390 均隐藏）。
- `global.css` 中虽保留基线过程中性注释，但颜色均被 `chemistry.css` 覆盖，改色只需改 `chemistry.css` 的 `:root`；若改诊断 / 成功 / 警示色，同时检查 `diagrams/helpers.ts` 的 `C` 色板。
- 品牌资产：`public/favicon.svg`（钴蓝底 + 锥形瓶 + 玫红液体 + 石绿对勾）、`public/og.svg`（1200×630 分享图）、`public/site.webmanifest`（主题色 `#12294a`、背景 `#f7f4ec`）。
- 首页 / 全站英文小标：页眉 `ZHONGKAO CHEMISTRY`、页脚 `ZHONGKAO CHEMISTRY LAB NOTES`、首页 `CHEMISTRY · 中考化学`。

### 4.7 草稿纸模块（独立可移植）

`src/modules/draft-paper/` 四个文件自成一体，**移植到其它项目只需整目录拷贝**（详见模块内 `README.md`）：

| 文件 | 职责 |
| --- | --- |
| `core.ts` | 纯逻辑：笔画模型、撤销 / 重做栈、橡皮命中、序列化；零 DOM / 框架依赖 |
| `ReactDraftPaper.tsx` | 悬浮面板：指针绘制、工具栏、快捷键、`localStorage` 持久化、PNG 导出 |
| `draft-paper.css` | 全部样式（自带 `--dp-*` 变量与 fallback，类名前缀 `draft-`） |
| `README.md` | 移植与使用说明（Props、快捷键、边界） |

- 集成点：`src/components/practice/QuestionRunner.tsx`（练习顶栏，`zkhx:draft:practice`）、`src/components/MockApp.tsx`（模考 toolbar，`zkhx:draft:mock:${paper.id}`）、`src/components/DiagnosticApp.tsx`（诊断 quiz，`zkhx:draft:diagnostic`）。
- 面板始终挂载、仅控制显隐（关闭不丢内容）；`z-index: 150` 位于移动底栏（90）之上、交卷确认弹窗（200）之下。
- 草稿纸键 `zkhx:draft:*` **不参与**学习数据备份与清空。
- 改动后必跑 `src/modules/draft-paper/__tests__/core.test.ts`（16 条）。

### 4.8 模考大厅与 200 套固定种子组卷

| 文件 | 职责 |
| --- | --- |
| `src/lib/paperGen.ts` | 组卷生成器：`GENERATED_SET_COUNT = 200`、`PAPER_TEMPLATES`、mulberry32 固定种子、约束组卷、`validateGeneratedPaper`、`generatePaperSet(setNo)`、`listPaperSets()`、`paperSetMeta()`、`questionUsage()` |
| `src/pages/mocks/index.astro` | 大厅页：构建期调用 `listPaperSets()` 生成 200 张卡片数据，挂载 `MocksHall` |
| `src/pages/mocks/[setNo].json.ts` | 构建期 JSON 端点：输出 `/mocks/gen-001.json … gen-200.json`（`{ paper, questions }`，题面已由 `renderQuestionViews` 渲染 KaTeX） |
| `src/components/MocksHall.tsx` | 大厅岛：卷型筛选 / 随机来一套 / 跳到套号 / 已考徽章 / `?set=NNN` 进入考场（懒加载 JSON 后复用 `MockApp`） |

- **三种卷型模板**（按 `(setNo - 1) % 3` 轮换，全部 100 分 / 90 分钟）：

| 模板 | 卷名 | 套数 | 题量结构（选择 / 填空 / 实验 / 计算） | 单题分值 | 总题数 |
| --- | --- | --- | --- | --- | --- |
| `classic` | 经典全真卷 | 67 | 12 / 4 / 4 / 2 | 2 / 4 / 9 / 12 | 22 |
| `intensive` | 实验计算强化卷 | 67 | 8 / 3 / 6 / 3 | 2 / 4 / 8 / 8 | 20 |
| `balanced` | 均衡模拟卷 | 66 | 10 / 4 / 5 / 2 | 2 / 4 / 12 / 8 | 21 |

- **约束**：同卷不重复、八大模块全覆盖、题型与分值合规、`experiment` 区只放 `solveKind = 'experiment'`、`calculation` 区只放 `solveKind = 'calculation'`、分值合计 100；`validateGeneratedPaper` 在生成期自检。
- **确定性**：`setNo` 决定随机种子，同一套号永远得到同一张卷，可分享、可复现、可测试。
- **跨套频次均衡**：`ensureSequence(upTo)` 按 1..200 顺序生成并缓存，`pickLeastUsed` 优先挑历史使用次数最少的题。200 套共 4200 题次：选择 500 题池单题 3–5 次（合计 2000）、填空 247 题池 2–4 次（733）、实验探究 130 题池 7–9 次（1000）、计算综合 125 题池 3–5 次（467）；全部 1002 题至少入卷 2 次，每类池极差 ≤ 2。
- **题库依赖**：从 `ALL_QUESTIONS`（1002）抽取。增删题目后无需改组卷代码，`paperGen` 自动适配；`paperGen.test.ts` 会校验 200 套合规、两两不同、模板轮换与频次均衡。若新增的题型池过小导致 200 套无法满足约束，测试会立刻暴露，需要补充题目。
- **考场会话与成绩**：`paperId = gen-XXX`（如 `gen-001`），与手写卷一 `universal-100-01`、卷二 `intensive-100-02` 共用 `zkhx:mock-session:v1`（同一时刻只保存一场）；成绩写入 `progress.mockAttempts`，大厅据此显示「已考 N 分」。
- **URL 约定**：大厅 `/mocks/`；带套号 `/mocks/?set=3` 自动进入第 3 套考场；`gen-XXX.json` 由客户端按套懒加载，共约 4.9 MB。
- 改动后必跑 `npm test`（`paperGen.test.ts` 9 条）并重新构建；`dist/mocks/` 应仍有 200 个 JSON。

### 4.9 微课读图图示（55 张内联 SVG）

| 文件 | 张数 | 覆盖微课（图示数） |
| --- | --- | --- |
| `src/components/Diagram.astro` | — | MDX 图示包装组件：查注册表，输出 `figure.lesson-figure` + `svg role="img"`，自动注入 6 种 marker（`arrow / gold / red / blue / green / muted`，id 前缀 `${name}-arrow-`），未注册 `name` 直接抛错 |
| `src/components/diagrams/types.ts` / `helpers.ts` | — | `DiagramDef = { title; viewBox; body }`；色板 `C` 与 `wave / squareWave / hatchHorizontal / hatchVertical` 等工具 |
| `src/components/diagrams/chem-matter-air.ts` | 10 | `matter-change`(2)、`chemical-language`(2)、`equation-balance`(2)、`air-oxygen`(2)、`combustion`(2) |
| `src/components/diagrams/chem-solution-metal.ts` | 11 | `water`(2)、`solution`(2)、`solubility`(2)、`metal-properties`(2)、`metal-activity`(3) |
| `src/components/diagrams/chem-acid-experiment.ts` | 14 | `acid-base`(2)、`ph-neutralization`(3)、`salt-conversion`(5)、`lab-basics`(2)、`gas-experiment`(2) |
| `src/components/diagrams/chem-calc-society.ts` | 20 | `formula-calculation`(4)、`equation-calculation`(6)、`food-health`(2)、`materials-energy`(4)、`environment`(4) |
| `src/components/diagrams/index.ts` | — | 合并导出 `DIAGRAMS` 注册表（55 个键） |
| `src/styles/diagrams.css` | — | 图框、图注「读图」胶囊、窄屏图框内横向滚动、打印样式 |
| `src/components/diagrams/__tests__/diagrams.test.ts` | — | 约束测试（3 条） |

- **MDX 用法**：

```mdx
import Diagram from '../../components/Diagram.astro';

<Diagram name="water-purification" caption="自来水厂净化是<strong>物理变化</strong>的组合：沉降、过滤、吸附、消毒；蒸馏得到的是纯净物。" />
```

- **新增 / 修改图示步骤**：
  1. 在对应模块文件的 `Record<string, DiagramDef>` 添加条目：`name` 只用小写字母、数字、短横线；`viewBox` 必须是 `0 0 720 xxx`（高度三位数）；`title` 写成一句完整结论；`body` 只放 SVG 内部元素，不写 `<svg>` 外壳，不用 `<script>` / `<image>` / `<foreignObject>`、外链或 `on*` 事件属性。
  2. 箭头引用格式 `url(#${name}-arrow-<suffix>)`，`suffix` 仅限 `arrow / gold / red / blue / green / muted`；`Diagram.astro` 会生成对应 marker；其它 `url(#...)` 引用会被测试拒绝。
  3. 颜色从 `helpers.ts` 的 `C` 取，保持站内色板（钴蓝 `#12294a` 结构 / 文字、铜 `#b26a2e` 能量 / 考点、玫红 `#d63384` 危险 / 放热 / 错误、试剂蓝 `#2d55a3` 冷色 / 物理变化 / 步骤、石绿 `#2f8a6e` 生成物 / 结论）。
  4. 在目标 MDX 中写 `<Diagram name="..." caption="...<strong>...</strong>..." />`；每课 2–6 张，全站恰好 55 张，每个注册图只被引用一次。增删图后同步 `content.test.ts` 的 55 张断言、`about.astro` 文案及 `DESIGN.md` / `README.md` / `PROGRESS.md` 中的分布数字。
  5. 运行 `npm test`（`diagrams.test.ts` 3 条 + `content.test.ts` 图示断言），再做下方几何自检。

- **图示历史修复要点（改图时避免回退）**：
  - 20 处排版问题已修复：初检 16 处 + 逐图审阅追加 4 处（`water-purification` 重排、`saturated-crystallization` 文案与字号、`calc-writing-format` ⑧ 文案、`salt-network` 字号）。
  - `.lesson-figure figcaption` 必须保持块级流（`display: block`），不能用 flex，否则文字与 `<strong>` 会被拆成多列；`::before` 的「读图」胶囊用 `inline-block`。
  - 窄屏（`≤ 720px`）`.lesson-figure svg { min-width: 500px; }`，外层 `.lesson-figure__canvas { overflow-x: auto; }` 承担横向滚动；微课双栏 / 网格容器需 `minmax(0, 1fr)` 与 `min-width: 0`，保证图框不撑宽整页。
  - 图内文字不要贴边或与图形压叠；如増加文本 / 调整坐标，须重跑包围盒检查。

- **几何自检方法（建议每次改图后执行）**：
  1. `npm run build && npm run preview`（或使用子路径预览）。
  2. 在浏览器中 `fetch` 20 篇微课 HTML，抽取所有 `figure.lesson-figure` 注入临时 2 列 × 2 行画廊（每张 4 图），用 `svg.getBBox()` / `getBoundingClientRect()` 对比 viewBox 与容器，检查三类问题：文字越出 viewBox（outs）、文字之间重叠（overlaps）、内容越出画布（canvasOver）。
  3. 本次交付基线：**55 张图 / 1465 个 SVG `<text>`，outs 0 / overlaps 0 / canvasOver 0**。
  4. 抽查截图重点图（曲线、装置、网络图、工艺流程图、计算步骤图）；同时在 390 / 768 / 1280 宽度下确认微课页 `documentElement.scrollWidth === clientWidth`，390 下仅 `.lesson-figure__canvas` 内部横向滚动。

## 5. 数据状态

### 5.1 localStorage 键

| 键 | 内容 |
| --- | --- |
| `zkhx:settings:v1` | 分制（80 / 100 / 120，默认 100）、学习目标（如冲刺满分 / 中档稳定）、地区 |
| `zkhx:progress:v1` | 答题记录 `attempts`、每日统计 `daily`、学习活动、微课完成 `lessons`、模拟考记录 `mockAttempts`（最多保留 20 条）、最近诊断结果 |
| `zkhx:mistakes:v1` | 错题与复习调度（1 / 3 / 7 / 21 / 45 天间隔、阶段、错因、复习次数） |
| `zkhx:mock-session:v1` | 进行中的模考场（`paperId`、剩余时间、作答、自评；同一时刻只保存一场，版本不符会被忽略） |
| `zkhx:draft:practice` | 专项训练草稿纸（当前画面笔画，不含撤销栈） |
| `zkhx:draft:diagnostic` | 诊断草稿纸 |
| `zkhx:draft:mock:<paperId>` | 模考草稿纸（按卷隔离，如 `zkhx:draft:mock:universal-100-01`、`zkhx:draft:mock:gen-001`） |

- 组件间通过 `window.dispatchEvent(new CustomEvent('zkhx:data-changed'))` 同步状态（`DATA_CHANGED_EVENT`）。
- 草稿纸键不参与备份导出与「清空本机数据」；这是刻意设计（草稿是演算过程，不是学习记录）。
- 与同域姊妹站隔离：物理站使用 `zkwl:`，数学站使用 `zkbaodian:`，化学站使用 `zkhx:`，同域部署互不干扰。

### 5.2 备份 / 恢复

- 入口：`/progress/` → 设置面板 → 数据与备份（显示占用大小、导出备份、导入备份、清空）。
- 导出文件名：`zhongkao-chemistry-baodian-backup-<YYYYMMDD>.json`；内容格式：

```json
{
  "format": "zhongkao-chemistry-baodian-backup",
  "version": 1,
  "exportedAt": "...",
  "settings": { "...": "..." },
  "progress": { "...": "..." },
  "mistakes": { "...": "..." },
  "mockSession": null
}
```

- `isBackupData()` 校验 `format`、`version === 1` 及四类字段；不匹配会拒绝导入并提示，不会覆盖现有数据。
- `restoreBackup()` 整体恢复四类数据（`mockSession: null` 时清空本地会话）并触发 `zkhx:data-changed`；`resetAllData()` 只清理 `STORAGE_KEYS` 中的四个键，草稿纸保留。
- 相关实现：`src/lib/storage.ts`、`src/lib/__tests__/storage.test.ts`（15 条）。

### 5.3 存储不可用

`storage.ts` 对 `localStorage` 的读写全部 try/catch：隐私模式、配额超限或禁用存储时，读取回退默认值、写入静默失败，**不抛错、不阻塞当次作答**，但刷新后记录无法保留。损坏 JSON 由 `readJson` 回退默认值，`loadSettings` 对越界字段回退。

## 6. 测试

```bash
npm test        # 等价于 npx vitest run
```

| 文件 | 条数 | 覆盖 |
| --- | --- | --- |
| `src/data/__tests__/content.test.ts` | 10 | 960 训练题 / 1002 题池、每模块 120 与题型结构、字段 / 知识点 / 微课归属、两套仿真卷题量、20 篇微课对应、frontmatter / 练习引用、order 唯一与自测、55 张图示、MDX 风险、16 诊断、30 公式 |
| `src/lib/__tests__/mock.test.ts` | 11 | 卷一结构、题号 / 分值校验、判分与自评限制、缺题报错、卷二 20 题 9 大题、100→120 折算、异常满分 |
| `src/lib/__tests__/diagnostic.test.ts` | 9 | 四层划分与文案、难度名、模块统计、空试卷、7 天计划、最强 / 最弱、空结果、16 诊断题 |
| `src/lib/__tests__/review.test.ts` | 7 | 阶段推进、上限、间隔表、遗忘计数、新错题次日、到期筛选排序、文案 |
| `src/lib/__tests__/progress.test.ts` | 11 | 正确率、零值、掌握度、最弱模块、分制与目标标签、每日累加、30 天趋势、旧数据 |
| `src/lib/__tests__/quiz.test.ts` | 11 | 化学答案归一化（全半角 / 大小写 / 化学式上下标 / 电荷 / 中文名 / LaTeX / 比例）、可接受答案、未作答、索引判分 |
| `src/lib/__tests__/date.test.ts` | 6 | 本地日期、跨月闰年、日界与加天、格式化、倒计时、相对日期 |
| `src/lib/__tests__/storage.test.ts` | 15 | `zkhx:` 键与事件、设置读写与回退、作答 / 每日 / 活动、微课与模考记录、进度容错、错题与复习、会话、备份格式、重置与恢复、字节数 |
| `src/lib/__tests__/paperGen.test.ts` | 9 | 范围、确定性、结构合规、200 套全部可生成、两两不同、模板轮换、元数据、同卷不重复、频次均衡 |
| `src/components/diagrams/__tests__/diagrams.test.ts` | 3 | 注册表合法性与禁用内容、marker 前缀；每课 ≥2 张已注册图示；无闲置 / 无重复引用 |
| `src/modules/draft-paper/__tests__/core.test.ts` | 16 | 绘制、撤销 / 重做、擦除与恢复、清空、命中与 `findHits`、序列化往返 / 容错、栈裁剪、上限 |

合计 **11 文件 / 108 条**。

### 改动后必跑

```bash
npm run check && npm test
BASE_PATH=/zhongkao-chemistry-baodian/ SITE_URL=https://example.github.io npm run build
# 启动预览后：
node scripts/crawl.mjs
```

- 改了内容 / 图示：追加图示包围盒检查 + 390 宽度抽查。
- 改了交互组件：在浏览器实测对应主流程（诊断 / 训练 / 复习 / 模考 / 报告），并查看 console 无 error。
- 改了样式：至少检查首页、微课页、模考页、报告页在 1280 / 768 / 390 三档无整页横向溢出。

## 7. 常见问题

### Q1：搜索页提示「搜索索引尚未就绪 / 不可用」？

Pagefind 索引只在 `npm run build` 后生成（输出在 `dist/pagefind/`）。`npm run dev` 下属于正常现象；用 `npm run build && npm run preview` 打开预览站点即可。

### Q2：子路径部署后样式 / 链接 404？

检查是否绕过 `withBase()` 写死了 `/...`；确认构建时 `BASE_PATH` 已设置且重新构建；用 `node scripts/crawl.mjs` 复查。不要手工在 `dist` 里改路径，重新构建即可。

### Q3：模考刷新后为什么只恢复了一场？切卷会怎样？

设计上 `zkhx:mock-session:v1` 只保存**一场**进行中的模考；刷新 / 离开后回到原试卷可「继续答卷」，若开考另一套卷（另一 `paperId`）会覆盖旧会话。`index` 版本号不匹配的会话会被忽略（`loadMockSession` 返回 null）。

### Q4：点了「清空」但草稿纸还在？

这是预期行为：清空只处理设置 / 进度 / 错题 / 模考会话，草稿纸键 `zkhx:draft:*` 保留。若需要连草稿一起清，可在浏览器手动删除这些键（或后续扩展 `resetAllData` 并同步更新测试与文档）。

### Q5：新增图示后文字重叠 / 手机整页横向溢出？

- 检查 `<text>` 坐标、`font-size` 与 `text-anchor`，不要假设中文字符宽度；用包围盒检查脚本实测。
- 确认 `.lesson-figure figcaption` 没被改成 flex；`.lesson-article` / 侧栏网格项有 `min-width: 0`；`.lesson-figure__canvas` 保留 `overflow-x: auto`；图框不要设固定宽度撑破容器。

### Q6：`astro check` 的 23 条 hints 需要处理吗？

不是错误，不影响构建与运行：来自 Astro 内置 zod 的 `z` 弃用提示与 React 19 的 `FormEvent` 类型弃用提示。未来升级依赖时可把 `FormEvent` 改为 `React.FormEvent` 等新类型，或等 Astro 更新 schema API 后消除；当前保持 0 errors / 0 warnings 即可。

### Q7：改了题量 / 图示数后哪里会报红？

- `content.test.ts`：960 / 1002 / 每模块 120 与 60-30-15-15、20 篇、55 张图、30 条公式等硬断言。
- `diagrams.test.ts`：20 篇、≥40 且 ≤60 张、无闲置 / 重复。
- `paperGen.test.ts`：200 套结构、模板、两两不同、频次均衡。
- 对外文案与测试断言需要一起改；建议按 4.5 的清单 grep 旧数字。

### Q8：如何查看 200 套组卷里每道题被用了几次？

在测试或临时脚本中调用 `questionUsage()`（`src/lib/paperGen.ts`），返回 `Map<questionId, usageCount>`；`listPaperSets()` 返回 200 套的元数据（套号、卷型、题量、侧重模块）。注意正式测试不应打印调试输出，临时脚本用完删除。

### Q9：为什么 `astro check` / 构建提示 `markdown.remarkPlugins` 弃用？

Astro 7.5 对旧式 `markdown.remarkPlugins` 配置给出弃用提示（当前仍可用），不属于失败；若升级 Astro 时该配置被移除，需要按新版 MDX 集成文档迁移 KaTeX 插件配置。构建 exit 0 即通过。

## 8. 交接清单

- [x] 代码、内容、样式、脚本全部在 `D:\Users\rhyth\GithubProjects\zhongkao-chemistry-baodian`。
- [x] 四份文档：`DESIGN.md`、`PROGRESS.md`、`README.md`、`HANDOFF.md`。
- [x] 最终验证通过：`check` 0 errors / 0 warnings / 23 hints；Vitest 11 文件 108 条；默认与子路径构建 36 页 + 200 JSON、Pagefind 33 页 14731 词；爬虫 132 URL；浏览器全流程、三档响应式、55 图包围盒检查。
- [x] 本地 Git 已初始化并提交到 `main`。
- [ ] 配置远程仓库并推送 `main`（例如 `git remote add origin <url> && git push -u origin main`）。
- [ ] 在 GitHub 仓库 Settings → Pages 启用 GitHub Actions，确认线上部署与搜索 / canonical / OG 正常。
- [ ] （可选，P1）按地区补充仿真卷模板；为公式补典型例题；扩充高频易错点变式题。
- [ ] （可选，P2）引入 Playwright 冒烟测试；逐题计时与题型维度失分归因；图示截图回归基线。

**最常改动的文件速查**：站点文案 `src/data/site.ts`；模块与知识点 `src/data/modules.ts`；题库 `src/data/questions/*.ts`；公式 `src/data/formulas.ts`；试卷结构 `src/data/papers.ts`；图示 `src/components/diagrams/*.ts`；微课 `src/content/lessons/*.mdx`；颜色与首页装饰 `src/styles/chemistry.css`；组卷 `src/lib/paperGen.ts`；存储 `src/lib/storage.ts`。
