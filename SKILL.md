---
name: repo-mastery-html
description: >-
  Generates a standalone, offline, interactive "Zero-to-Mastery" single-file HTML
  source-code learning system for any GitHub open-source repository (local directory
  or GitHub URL). Builds a complete 4-view interactive learning architecture: 4 interactive
  overview blueprints (Full-Chain Dataflow, Tech Architecture Boundaries, End-to-End
  Business Swimlanes, and L1-LN Layered Architecture with Cross-Layer Protocol Routing)
  featuring unified execution order (sync/async/parallel/conditional), bidirectional
  round-trip return tracks (returnLabel), top-right ordered replay & cross-view live
  3-column scenario data-evolution walkthroughs (scenarios[] enforcing 100% verbatim
  Step[k].inPayload === Step[k-1].outPayload handoff continuity with line-level colorized
  diffs and seamless auto-drill into View 3 module sub-flowcharts + line-by-line annotated
  source code), a right-side linked panoramic source directory dock, and full-node
  6-dimension dossiers (inline 2-column deck + fullscreen modal, anti-misclick navigation,
  neighbor capsule jumps, keyboard roaming, collapsible interview Q&As); progressive
  station-by-station studio with sticky left Source/Panoramic-Directory dual-tab, "Why
  This Code Exists" pedagogy, concrete Input/Transform/Output contracts, 100% per-line
  Chinese source annotations, Chinese directory tree with module drill-down diagrams,
  interview exam, global search, dark/light themes, and 25-check / 13-shot Headless CDP
  0-overflow verification; PLUS an optional companion 3-column Interactive Live Tour HTML
  (`<slug>-live-tour-v1.html`, built via `build-tour` & verified via `verify-tour`) featuring
  a playable Left Client simulator (3 data-driven skins: `chat` / `console` / `cli`, role
  selector, session CRUD, streaming typewriter + tool chips, mid-flight Stop & Checkpoint
  Resume) synced with glowing HTTP/SSE particle lanes, Middle Backend layers & live sub-module
  status badges, Right pastel Infrastructure cards, dark Event Console, click-to-inspect real
  source paths, and 1-click hash deep-links into the Mastery HTML. Use when the user asks to
  create an interactive HTML learning guide, live project tour simulator, zero-to-mastery
  tutorial, or code-linked architecture workbench for any GitHub repo or codebase.
---

# Repo Mastery HTML — 开源项目 0 基础到精通交互式学习系统生成器

将任意 GitHub 开源仓库（本地目录或 GitHub URL，任意编程语言与项目规模）转化为**单文件离线、可双向交互、全源码 100% 逐行中文精注**的「从 0 基础到精通」HTML 学习系统（完整覆盖 4 大视图、11 大核心学习支柱，零遗漏）。

## Dependencies & Prerequisites
- **Runtime**: Node.js `>= 20`（零外部 npm 依赖，使用内置 `fetch` 与 `WebSocket` 进行 Headless CDP 校验）。
- **Headless Browser**: 本机 Microsoft Edge 或 Google Chrome（用于 `verify-html` 渲染测绘与截图目检）。
- **Optional Synergy Skill**: `archify`（若目标项目尚未生成架构/数据流/业务泳道/分层蓝图，可优先结合 `archify` 生成并复用其 `candidate.json`，或直接按 [schema_spec.md](./references/schema_spec.md) 产出四张蓝图数据）。

## Core References (Read Before Authoring)
- 完整数据结构、四图视角分工与 SVG 防溢出字数规范：[references/schema_spec.md](./references/schema_spec.md)
- v7 零遗漏 11 大支柱验收清单：[references/v7_parity_checklist.md](./references/v7_parity_checklist.md)
- 并行 `dossier_author` 4 路子代理视角编写规范（中大型仓库推荐）：[references/dossier_author_prompt.md](./references/dossier_author_prompt.md)
- 零跳过 `scenario_author` 跨视图场景编写规范（`scenarios.mjs` 链式模板 + 4 项硬门禁）：[references/scenario_author_prompt.md](./references/scenario_author_prompt.md)
- 并行 `code_annotator` 子代理逐行中文注释规范：[references/annotator_prompt.md](./references/annotator_prompt.md)
- **配套 3 列交互式动态导览 HTML 规范**：[references/tour_schema_spec.md](./references/tour_schema_spec.md) 与 [references/tour_author_prompt.md](./references/tour_author_prompt.md)（3 套左列沙盘皮肤 `chat` / `console` / `cli` + 停止/断点续跑 + 源码锚点与双 HTML 互跳）
- 最小可运行示例：`examples/minimal_curriculum.example.json` 与 `examples/minimal_tour.example.json`

## Utility CLI (`scripts/repo_mastery_cli.mjs`)
所有构建、拆包、校验与 CDP 自动化测试均由统一 9 命令 CLI 执行（默认文件输出，stdout 仅输出精简状态，避免撑爆上下文）：

```bash
# Relative to this skill directory (e.g. <SKILL_DIR>/scripts/repo_mastery_cli.mjs)
CLI="<SKILL_DIR>/scripts/repo_mastery_cli.mjs"

# 1. 扫描本地仓库或浅克隆 GitHub URL -> 输出结构化 scan.json
node "$CLI" scan --repo "<repoPath>" --output "<outDir>/scan.json"
# 或从 GitHub URL 浅克隆：
node "$CLI" scan --github "https://github.com/owner/repo" --clone-dir "<cloneDir>" --output "<outDir>/scan.json"

# 2. 校验 View 1 四图全节点 6 维深度档案（支持内联或外部 --dossiers-dir 4 路合并，强制 role 全局唯一；旧版三图可传 --allow-legacy-3maps）
node "$CLI" verify-dossiers --curriculum "<outDir>/curriculum.json" --dossiers-dir "<outDir>/dossiers" --output "<outDir>/dossiers_report.json"

# 3. 校验零跳过全链路场景（支持内联或 --scenarios-file <file.json|mjs>；强校验 100% 字面承接 + 规模自适应 drillTarget 下限 + returnLabel 下限 + dir_tree 目录命中）
node "$CLI" verify-scenarios --curriculum "<outDir>/curriculum.json" --scenarios-file "<outDir>/scenarios.mjs" --output "<outDir>/scenarios_report.json"

# 4. 按 curriculum.json 真实切片去重，拆分为 N 个均衡批次供并行逐行注释
node "$CLI" prepare-notes --repo "<repoPath>" --curriculum "<outDir>/curriculum.json" --out-dir "<outDir>/work" --batches 8

# 5. 合并并严格校验 100% 非空源码行中文备注覆盖（MISSING=0 方可通过）
node "$CLI" verify-notes --repo "<repoPath>" --curriculum "<outDir>/curriculum.json" --annotations-dir "<outDir>/annotations" --output "<outDir>/notes_report.json"

# 6. 编译生成单文件离线源码精读 HTML（内置防覆盖保护；支持 --dossiers-dir、--scenarios-file 与 --live-tour-href 互跳入口；兼容旧版可传 --allow-legacy-*）
node "$CLI" build --repo "<repoPath>" --curriculum "<outDir>/curriculum.json" --dossiers-dir "<outDir>/dossiers" --scenarios-file "<outDir>/scenarios.mjs" --live-tour-href "./<slug>-live-tour-v1.html" --annotations-dir "<outDir>/annotations" --output "<outDir>/<slug>-mastery-v1.html"

# 7. Headless Edge/Chrome CDP 全量校验 + 13 张深浅色截图采集（含双向往返连线、100% 字面承接校验、跨视图子模块自动钻入演示、右侧全景目录联动与 View 2 粘滞目录双页签断言）
node "$CLI" verify-html --html "<outDir>/<slug>-mastery-v1.html" --shots-dir "<outDir>/screenshots" --port 9345 --output "<outDir>/cdp_report.json"

# 8. 编译配套「3 列交互式项目流程动态导览 HTML」（可伴生互跳，也可独立使用；强制校验每张卡片 sourcePath 在 --repo 中真实存在及流程引用合法）
node "$CLI" build-tour --repo "<repoPath>" --tour "<outDir>/tour.json" --mastery-href "./<slug>-mastery-v1.html" --output "<outDir>/<slug>-live-tour-v1.html"

# 9. Headless Edge/Chrome CDP 动态导览交互校验 + 4 张截图采集（选身份→新建→流式运行→中途停止/续跑→点击看源码锚点→深浅色）
node "$CLI" verify-tour --html "<outDir>/<slug>-live-tour-v1.html" --shots-dir "<outDir>/tour_shots" --port 9376 --output "<outDir>/tour_cdp_report.json"
```

---

## 7-Phase Production Workflow (STRICT — Zero Omissions)

### Phase 0: 输出目录与版本留存规则
1. **绝不修改目标仓库的任何上游业务代码**；所有产物统一放入独立输出目录（默认 `<repo>/.repo-mastery/<slug>-mastery-v1/`，或若项目已使用 `.archify/` 可对齐放入 `<repo>/.archify/<slug>-mastery-v1/`，亦可由用户指定路径）。
2. **版本留存铁律**：如果目录下已存在旧版 HTML，升级时必须新建版本号目录/文件名（如 `-v2.html`），绝不覆盖旧版（`build` 命令默认拒绝覆盖已存在 HTML）。

### Phase 1: 仓库采集与全域摸底 (`scan`)
1. 若用户提供 GitHub URL，先用 `scan --github <url>` 自动浅克隆（`git clone --depth 1`）；若为本地仓库，直接 `scan --repo <path>`。
2. 阅读输出的 `scan.json`、仓库 `README`、构建配置（`go.mod` / `package.json` / `pyproject.toml` / `Cargo.toml` / `pom.xml` / `build.gradle` / `CMakeLists.txt` / `Gemfile` / `composer.json` / `Package.swift` / `docker-compose.yml`）与核心入口源码，判断项目所属**工程原型（Web 后端 / 前端 UI / CLI 编译器 / SDK 与 AI 引擎）**并参照 [schema_spec.md](./references/schema_spec.md) §6 多类型映射指南，精准识别：
   - 项目的 **2–3 条核心端到端主线**（例如：在线请求主线、离线生产/构建主线、安全/异步/插件扩展主线）
   - 项目的 **核心运行域与安全信任边界**（用于图二）
   - 项目的 **跨角色/跨模块业务泳道与异常分支**（用于图三）
   - 项目的 **自上而下 `L1–LN` 工程分层与跨层协议调用**（用于图四，通常 3–6 层，按真实源码决定层数）
   - 项目的 **核心代码目录结构**（用于 View 3 中文备注目录树 ↔ 5–9 大模块下钻图谱）

### Phase 2: 蓝图架构设计与规模自适应
1. 依据项目体量自适应站点规模（能力 100% 对齐 v7 11 大核心支柱，绝不删减模块；蓝图视角按 [schema_spec.md](./references/schema_spec.md) §6「4 类开源原型映射指南」适配目标仓库）：
   - **中大型仓库**：`5 阶段 × 3 主线 = 15 站` + `L1–L5` 分层图 + `9 大目录模块` + `10 题总考`
   - **中型仓库**：`4 阶段 × 2–3 主线 = 8–12 站` + `L1–L4` 分层图 + `6–9 大目录模块` + `8–10 题总考`
   - **小型库/工具**：`3–4 阶段 × 2 主线 = 6–8 站` + `L1–L3` 分层图 + `4–6 大目录模块` + `6–8 题总考`
2. 若目标仓库已有 `.archify/` 下生成的架构图 / 数据流图 / 业务泳道图 `candidate.json`，**直接对齐复用其节点、边界与连线**；否则通过阅读真实源码先敲定四大蓝图坐标与源码锚点（行号必须实测核实，严禁编造！）。
3. **四图执行时序、双向往返与端到端真实场景规划（通用强制）**：
   - 遍历四张图所有连线，基于真实源码标注 `execMode`（`sync` / `async` / `parallel` / `conditional`）与出边顺序 `seq`（并发调用共享同一 `seq`）；凡属**同步请求-返回（需要拿到上游返回数据再推进下一步）**的关键调用边，必须补充简洁清晰的 `returnLabel`（≤ 16 字符），让画布自动绘制平行偏移回程线 `↩` 并执行去程→回程双波演示。
   - 结合目标项目所属原型（参照 [schema_spec.md](./references/schema_spec.md) §9「4 类开源原型 `scenarios[]` 与 `returnLabel` 设计指南」），设计 **1–3 条零跳过、细粒度的端到端真实场景 `scenarios[]`**（每条 ≥ 3 步；中大型项目核心场景建议拆到 8–12 步，把模块内部的意图改写、并行召回、融合重排、Prompt 组装、流持久化等关键转换全部补齐，绝不跳步）：
     - **100% 严格字面承接铁律**：从第 2 步起，每一步的 `inPayload` 必须与上一步 `outPayload` **逐字完全一致**（`build` 强制校验，不一致立即阻断），让初学者一眼追踪每个字段的诞生、变化与裁剪；
     - **跨视图子模块接力钻入（`drillTarget`）**：当宏观全景图一个节点内部包含多步精细加工时，为对应子步骤配置层级编号 `stepLabel`（如 `2.1`, `3.1..3.5`）与 `drillTarget`（`{ view: "workbench", moduleId, nodeId }` 或 `{ view: "station", stationId, stepId }`），播放时顶部主画布自动钻入对应 View 3 模块子流程图 + 左栏逐行中文源码，底部 3 栏 Diff 场景坞常驻不断线，跑完子模块自动回到 View 1 全景继续往下走。

### Phase 3: 编写完整 `curriculum.json` 与 `overviewDossiers`（严格对照 v7 11 大支柱）
严格依照 [references/schema_spec.md](./references/schema_spec.md) 与 [references/v7_parity_checklist.md](./references/v7_parity_checklist.md) 编写 `<outDir>/curriculum.json`（及可选 `<outDir>/dossiers/`），确保以下 **11 项核心内容零遗漏**：
1. **View 1 四大交互蓝图 + 执行时序 + 右侧全景目录联动栏**：
   - `dataFlow` + `stages` + `flows`（图一：全链路数据流网格 + 主线筛选 + 选中节点上下游连线高亮与无关淡化）
   - `techArch`（图二：组件 + 虚线安全/运行域边界 + 正交连线 + `compToStation` 映射）
   - `businessFlow`（图三：阶段 + 泳道 + 分组 + `mainPath` + 业务连线 + `nodeToLearn` 含主/次站点与模块图谱跳转）
   - `layeredArch`（图四：自上而下 `L1–LN` 水平分层容器 + 宽卡 `colSpan` + 跨层右侧外通道绕行 + 按层筛选 + 语义图例 + `nodeToLearn`）
   - **四图统一执行顺序、双向往返与并发/异步语义**：所有四张图的连线均基于真实源码标注 `execMode`（`sync` / `async` / `parallel` / `conditional`）、`seq`（节点出边顺序 `1, 2, 3...`）与 **`returnLabel`**（同步请求-返回的数据说明，自动绘制平行偏移回程返回线 `↩` 并在演示中先跑去程 `A→B` 再跑回程 `B→A` 后才触发下一步）。
   - **右上角一键「▶ 按序演示」+「🎬 场景演示」跨视图无缝接力（强烈推荐按 [references/scenario_author_prompt.md](./references/scenario_author_prompt.md) 独立编写 `<outDir>/scenarios.mjs` 并跑 `verify-scenarios`）**：必须配置 ≥ 1 条零跳过真实场景（中大型 ≥8 站仓库主场景须 ≥6 步且 ≥2 处子模块 `drillTarget` 钻入，四图同步往返 `returnLabel` ≥3 条；小型仓库 ≥3 步、≥1 处钻入、≥1 条 `returnLabel`；第 `k ≥ 2` 步 `inPayload` **100% 严格字面等于**第 `k-1` 步 `outPayload`；每步 `sourcePath` 必须真实命中 `dir_tree.virtualLines`），底部全局常驻 3 栏 Diff 场景坞自动对输入/输出做逐行 `+绿/~黄/-红` 标色并显示 `🔗 承接自 Step N-1 传出`，配 `🔍 自动钻入 / 🏛️ 仅留全景` 开关。
   - **左侧架构图 ↔ 右侧全景源码目录双向联动**：View 1 默认展开可拖拽/可一键收起的右侧全景源码目录栏（完全依赖通用缩进目录树解析，零硬编码目录前提），点左侧任意模块或播放场景步骤自动高亮并滚动到对应源码文件，点右侧目录反向高亮左侧架构节点，行尾按钮/双击直达精读。
2. **View 1 四图全节点 6 维独立深度档案（`overviewDossiers`）**：
   - 必须 1-to-1 覆盖图一全站点（`dataflow`）、图二全架构组件（`techarch`）、图三全业务泳道节点（`businessflow`）与图四全分层模块（`layeredarch`）。
   - **视角严格独立、严禁套壳复用**：图一聚焦「数据流加工与字段演化」、图二聚焦「运行域与信任边界/宕机爆炸半径」、图三聚焦「业务泳道职责/用户体验与 SLA 故障表象」、图四聚焦「`L1–LN` 分层职责/向上下游协议契约/跨层防耦合红线」；所有节点 `role` 必须跨四图全局互不重复。
   - 每个节点包含 6 大维度：`role` + `whyNeed` + `problemsSolved[]`（≥2）+ `principles[]`（≥3，含真实源码 `anchor`）+ `failureScenarios[]`（固定 2 组 `P0/P1`：`trigger`/`prodImpact`/`fallbackOrCheck`）+ `io`（`inSummary/inFields(≥2)/transform/outSummary/outFields(≥2)`）+ `examPoints[]`（3–5）+ `interviewQuestions[]`（2 题含 `q/focus/a`）。
   - **规模自适应编写策略**：小型仓库（总节点 ≤ 18）可直接内联写入 `curriculum.json`；**中大型仓库（如 40–60+ 节点）建议按 [references/dossier_author_prompt.md](./references/dossier_author_prompt.md) 拆分为 4 份独立文件** `dossiers/dataflow.json`、`dossiers/techarch.json`、`dossiers/businessflow.json`、`dossiers/layeredarch.json`，再跑 `verify-dossiers` 强制校验 `ERRORS=0`。
3. **View 2 每站 5-STEP 完整内容 + 左侧「📄 本站源码 ↔ 🗂️ 全景目录」粘滞双页签**（逐站检查，缺一不可）：
   - 左侧代码区内置双页签切换；当学习者切至「🗂️ 全景目录」后，点击右侧 STEP 2 微流转节点或地铁上下站导航时**自动保持停留在全景目录页签**，直接将绿色 `📍 当前文件` 高亮跳转到新文件，点本站文件切回源码、点其他文件直跳对应站点。
   - `whyBlock`：**STEP 1 痛点引导**（`painPoint` 真实痛点 + `analogy` 0基础生活化类比 + `avoidRabbitHole` 新手防偏提示）
   - `files` + `steps`：**STEP 2 源码切片与 2–4 步微流转图**（每个 `sliceStart..sliceEnd` 必须通过真实读取核对，`explain` 精讲 + `pitfall` 线上避坑）
   - `ioContract`：**STEP 3 完整数据流转契约**（`inType` + `inFields[]` 参数表 + `inSample` 真实进入报文 + `transformSteps[]` 加工变化 + `outType` + `outFields[]` 参数表 + `outSample` 真实传出报文）
   - `quiz`：**STEP 4 闯关自测**（1 题 4 选 1 + 解析，答对自动点亮全站绿灯）
   - `interviewQ` / `interviewA`：**STEP 5 面试官高频追问 & 30 秒口述模板**
4. **View 3 全景中文目录树 ↔ 模块下钻图谱** (`workbenchModules`)：
   - 第 0 项为 `dir_tree`（`kind: "tree"`，`virtualLines` 每一行目录/文件/关键接口均有中文 `# ...` 备注，右侧 5–9 张模块卡片均配置 `jumpTo` 一键下钻）
   - 第 1..K 项为各核心模块专属流程图（均配置 `parentOverviewNodeId` 返回聚焦、`stationId` 双向穿梭至全链路站点、以及真实源码切片与节点三卡精讲）
5. **View 4 面试总考与避坑**：
   - `pitch`（3 分钟 4 段式提词器）+ `skipGuide`（外围胶水红黑榜）+ `exam`（6–10 题结业总考，每题绑定 `stationId` 一键跳回对应站点复习）

### Phase 4: 全源码 100% 逐行中文备注（并行子代理流水线）
1. 运行 `prepare-notes` 将 View 2 + View 3 全部非目录树源码切片去重拆分为均衡批次 `work/batch_1.json .. batch_N.json`。
2. 严格按 [references/annotator_prompt.md](./references/annotator_prompt.md) 定义 `code_annotator` 子代理并**单轮并行启动全部批次**（`Model: "flash"`），为**每一行非空代码（含原注释翻译与 `}` 结束说明）**撰写精准、语义化的中文备注，输出至 `annotations/batch_k.json`。
3. 所有批次完成后运行 `verify-notes` 强制校验 **`MISSING=0`**，随后清理已完成子代理（`manage_subagents(kill_all)`）。

### Phase 5: 构建离线单文件 HTML (`build`)
运行 `build` 子命令（如使用外部 4 路档案目录与外挂场景文件，请传 `--dossiers-dir <outDir>/dossiers --scenarios-file <outDir>/scenarios.mjs`）：
- 自动校验 `curriculum.json` 必填字段完整性（缺失 `whyBlock` / `ioContract` / `quiz` 立即阻断报错）
- 默认强制校验 `layeredArch`、`overviewDossiers`（四图全节点覆盖率、全部字段阈值与跨四图 `role` 全局唯一性）与 **4 项场景/往返硬门禁**（① 相邻步 `inPayload === prev.outPayload` 100% 字面承接；② 每条场景必含真实存在的 `drillTarget` 且 ≥8 站仓库主场景 ≥6 步、≥2 处子模块钻入；③ 四图同步往返 `returnLabel` 达到规模下限；④ 每步 `sourcePath` 真实命中 `dir_tree.virtualLines`），并在构建摘要输出 `Scenarios`（含 `drill-downs` 计数）与 `ReturnEdges` 计数（若确需重编历史 JSON，可按需传 `--allow-legacy-3maps` / `--allow-legacy-overview` / `--allow-legacy-scenarios`）
- 自动逐字从 `--repo` 读取真实源码（绝不伪造代码）
- 自动校验 100% 非空源码行中文注释覆盖率（缺失 1 行即阻断构建）
- 生成零依赖单文件 HTML（支持四大全景蓝图、四图执行顺序与双向往返双轨 `↩`、右上角 `▶ 按序演示` 与 `🎬 场景演示` 3 栏实时数据演化舞台、View 1 右侧全景源码目录双向联动、View 2 粘滞左栏源码/目录双页签、图下常驻 2 列可收起导读 + `⛶ 全屏深读` 弹层、防误触单击/双击、键盘 `←/→/Esc` 漫游、上下游胶囊跳转、`💬 行下备注 / 行尾 / 隐藏` 三模式、18+ 语言语法高亮与 `plain` 回退、深浅色主题、`Ctrl+K` 全域搜索含图二组件与图四分层模块考点检索、`localStorage` 进度持久化）

### Phase 6: Headless CDP 自动化校验 + 强制截图目检 (`verify-html`)
1. 运行 `verify-html` 执行全自动 Headless Edge/Chrome CDP 检查：
   - 断言 `ConsoleErrors === 0`
   - 断言全部 SVG（图一 + 图二 + 图三 + **图四** + 所有站微流转图 + 所有工作台模块图）`getBBox()` **`0` 文本溢出 / `0` 标签碰撞**
   - 断言 View 1 & View 2 & View 3 全部交互与视觉契约（**25/25**）：图一 `单击看详解` 与上下游连线高亮、四图二次单击防误跳、四图执行模式/顺序标号 + 双向往返返回轨 `↩` + 右上角 `▶ 按序演示` 与全局常驻 `🎬 场景演示` 坞（校验 100% 字面 `outPayload === next.inPayload` 承接、逐行 Diff 高亮、以及遇到 `drillTarget` 自动钻入 View 3 子流程图 + 逐行中文源码并一键切回 View 1 全景）、View 2 左侧 `📄 本站源码 ↔ 🗂️ 全景目录` 双页签与点击右侧微流转/地铁站时保持目录页签粘滞跳转、双形态导读与 `#dossierModal` 全屏弹层、`←/→/Esc` 键盘漫游、`Ctrl+K` 检索图二与图四直达
   - 断言所有站点的 `STEP 1` 痛点卡、`STEP 3` 完整 I/O 数据契约、100% 逐行中文备注、图三全部业务节点跳转、`dir_tree` 以外所有工作台模块逐行备注与浅色主题均正常
2. **强制视觉目检**：使用 `read_file` 逐张查看 `screenshots/` 下生成的 **13 张 PNG 截图**（含 **`shot_10_dark_layeredarch`**、**`shot_11_dark_station_dirtree`**、**`shot_12_dark_scenario_stage`**、**`shot_13_dark_scenario_drilldown`**）。若发现任何边标签拥挤、卡片重叠、对比度异常或文本截断，必须修正后重跑 `build` + `verify-html` 直至视觉无瑕！

### Phase 7 (Companion Deliverable): 生成配套「3 列交互式动态导览 HTML」(`build-tour` + `verify-tour`)
当用户需要直观「上手玩一遍系统前后端联动」（默认伴生产出，或单独请求动态导览时可直接跳过 Phase 3–6 独立产出）：
1. 按 [references/tour_schema_spec.md](./references/tour_schema_spec.md) 与 [references/tour_author_prompt.md](./references/tour_author_prompt.md) 根据项目原型选择左列皮肤（`chat` / `console` / `cli`），编写 `<outDir>/tour.json`（每张中列/右列卡片均绑定仓库内真实存在的 `sourcePath` 与可选 `masteryHash` 深链接如 `#station=q2` / `#wb=rag:qa_pipe`）。
2. 运行 `build-tour --repo <repoPath> --tour <outDir>/tour.json --mastery-href "./<slug>-mastery-v1.html" --output <outDir>/<slug>-live-tour-v1.html`（若已同步生成 `mastery.html`，在 `build` 时传入 `--live-tour-href "./<slug>-live-tour-v1.html"` 实现双 HTML 顶部一键互跳）。
3. 运行 `verify-tour` 断言 `ConsoleErrors === 0`、`Checks === 5/5`（0 横向溢出 + 选身份/权限条 + 新建并运行高亮 + 中途停止/断点续跑 + 点击卡片看源码锚点与深浅色切换），并用 `read_file` 目检全部 **4 张截图**（`tour_01_light_idle` .. `tour_04_dark_complete`）。

---

## Common Pitfalls & Guardrails
- **禁止编造源码与行号**：所有 `sliceStart..sliceEnd` 与图三 `sources` 必须来自实际读取过的仓库文件；`build` 会在行号越界时直接失败。
- **严防 SVG 文本碰撞**：严格遵守 `schema_spec.md` 的卡片字符长度上限（主标题 ≤ 8–10 中文字，Tag ≤ 5 中文字），并在 `verify-html` 报 `overflow` 或 `collides` 时缩短文案而非跳过测试。
- **严禁使用粗糙正则凑逐行注释**：务必通过 `prepare-notes` + 并行 `code_annotator` 子代理产出贴合项目真实业务的中文逐行注释，并用 `verify-notes` 保证 `MISSING=0`。
- **Windows PowerShell 命令分隔**：在 PowerShell 5.x 中使用 `;` 连接多条命令，勿使用 `&&`；单行脚本含复杂引号时优先使用单引号 here-string `@' ... '@ | node --input-type=module`。
