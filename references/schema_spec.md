# `curriculum.json` Complete Schema Specification

Every project analyzed by `repo-mastery-html` produces one canonical `curriculum.json` file that feeds `prepare-notes`, `verify-notes`, and `build`. All line slices MUST be read verbatim from the target repository by the CLI (never pasted or fabricated inside `curriculum.json`, except the human-authored Chinese directory tree `virtualLines`).

## Top-Level Structure

```json
{
  "meta": { ... },
  "stages": [ ... ],
  "flows": [ ... ],
  "techArch": { ... },
  "dataFlow": { ... },
  "businessFlow": { ... },
  "layeredArch": { ... },
  "overviewDossiers": {
    "dataflow": { "<station_id>": { ... } },
    "techarch": { "<comp_id>": { ... } },
    "businessflow": { "<biz_node_id>": { ... } },
    "layeredarch": { "<la_node_id>": { ... } }
  },
  "stations": [ ... ],
  "workbenchModules": [ ... ],
  "scenarios": [ ... ],
  "pitch": [ ... ],
  "skipGuide": [ ... ],
  "exam": [ ... ]
}
```
> **Note for Large Repos**: For large codebases (e.g., 40–65+ total blueprint nodes), `overviewDossiers` may alternatively be authored externally in four parallel files under `--dossiers-dir <dir>`: `dataflow.json`, `techarch.json`, `businessflow.json`, and `layeredarch.json`, then validated via `verify-dossiers` and merged automatically during `build`.

## 1. `meta`
| Field | Type | Required | Description |
| :--- | :--- | :---: | :--- |
| `projectName` | string | Yes | Display name (e.g. `"WeKnora"`, `"Dify"`, `"vLLM"`) |
| `logoChar` | string | No | Single character shown in top-left square badge (e.g. `"链"`) |
| `version` | string | Yes | Release tag or branch (e.g. `"v0.9.0"`, `"main"`) |
| `commit` | string | Yes | Short git SHA (`git rev-parse --short=9 HEAD`) |
| `storageKey` | string | Yes | Unique `localStorage` key (e.g. `"repo_mastery_dify_v1"`) |
| `title` | string | No | Browser `<title>` |
| `heroKicker` | string | No | Top hero pill kicker text |
| `heroTitle` | string | No | Main H1 title on Overview |
| `heroSubtitle` | string | No | Subtitle under H1 (supports `**bold**` and `` `code` ``) |
| `workbenchNavLabel` | string | No | Tab 3 label (defaults to `🗂️ 3. 目录与 N 模块图谱`) |
| `workbenchBtnLabel` | string | No | Hero secondary CTA button label |
| `searchPlaceholder` | string | No | `Ctrl+K` modal search input placeholder |

## 2. `stages` & `flows` & `dataFlow` (Map 1: Full-Chain Dataflow)
- **Adaptive Scale**:
  - Large repos (e.g. WeKnora, Dify, Kubernetes): `5 stages × 3 flows = 15 stations`
  - Medium repos: `4 stages × 2–3 flows = 8–12 stations`
  - Small repos / libraries: `3–4 stages × 2 flows = 6–8 stations`
- `stages[]`: `[{ "idx": 0, "label": "Stage 1 · 接入与入口" }, ...]`
- `flows[]`:
  ```json
  {
    "id": "flow_main",
    "badge": "主线一 · 推荐首学",
    "name": "请求进入 → 结果返回（在线核心全链路）",
    "shortName": "💬 在线核心全链路 (5站)",
    "chipLabel": "💬 在线核心",
    "filterLabel": "💬 请求进入→结果返回",
    "color": "accent",
    "summary": "一句话概括本主线端到端职责",
    "stationIds": ["q1", "q2", "q3", "q4", "q5"]
  }
  ```
  `color`: `"accent"` | `"emerald"` | `"rose"`.
- `dataFlow`:
  ```json
  {
    "flows": [
      { "id": "df_1", "from": "df_node_a", "to": "df_node_b", "label": "流向短标签", "variant": "emphasis", "execMode": "sync", "seq": 1 }
    ]
  }
  ```
  `from` / `to` match `station.dfNodeId`. `variant`: `"emphasis"` | `"security"` | `"dashed"` | `"default"`. Optional `label` is rendered inside upstream/downstream neighbor pills in View 1's dossier deck.
  - **Execution Order & Concurrency Fields (Shared Across All 4 Overview Maps)**:
    - `execMode` (optional, enum): `"sync"` (同步顺序 · solid line) | `"async"` (异步派发 · amber dashed `⚡`) | `"parallel"` (并发同时 · teal twin-dot `∥`) | `"conditional"` (条件/守卫/异常 · rose dotted `◇`). When omitted, inferred from `variant` (`dashed -> async`, `security -> conditional`, else `sync`).
    - `seq` (optional, positive integer `>= 1`): Per-node outgoing execution step order from `from`. Multiple edges sharing the same `seq` with `execMode: "parallel"` execute simultaneously and light up together during `▶ 按序演示`. When a node has `>= 2` outgoing edges, circled sequence badges (`①`, `②∥`, `③⚡`, `④◇`) automatically render on the SVG canvas and in the Dossier's ordered execution timeline.
    - `returnLabel` (optional, string): Declares synchronous request-response return data flowing back `to → from` (e.g. `"Principal+KB范围"`). Automatically renders a parallel offset dashed emerald return track (`↩`) with return arrowhead on all 4 maps, displays the return data pill when active, and runs a 2-phase **forward (`A→B`) → return (`B→A`)** pulse wave before advancing to Step `②` during `▶ 按序演示` and `🎬 场景演示`!

## 3. `techArch` (Map 2: Tech Architecture & Boundaries)
- Directly compatible with `archify` architecture `candidate.json`!
- `components[]`:
  ```json
  {
    "id": "gateway",
    "type": "security",
    "label": "网关与鉴权",
    "sublabel": "JWT · API Key · RBAC",
    "tag": "核心门禁",
    "pos": [295, 60],
    "size": [188, 74]
  }
  ```
  - `type`: `"frontend"` | `"backend"` | `"database"` | `"security"` | `"messagebus"` | `"cloud"` | `"external"`.
  - Keep `label` ≤ 10 CJK chars (or ≤ 18 ASCII chars), `sublabel` ≤ 22 ASCII/12 CJK chars, `tag` ≤ 5 CJK / 10 ASCII chars to guarantee `0` SVG overflow!
  - Organize `pos` onto a clean grid (e.g. 3–4 columns × 2–4 rows); `render_template.mjs` auto-normalizes column/row spacing cleanly!
- `boundaries[]`: `[{ "kind": "security-group" | "region", "label": "边界名称", "wraps": ["comp_id_1", ...] }]`
- `connections[]`: `[{ "id": "c1", "from": "comp_a", "to": "comp_b", "label": "HTTPS", "variant": "emphasis", "execMode": "sync" | "async" | "parallel" | "conditional", "seq": 1 }]`
- `compToStation`: `{ "<comp_id>": { "stationId": "q1", "role": "该组件在全链路中的职责说明" } }`

## 4. `businessFlow` (Map 3: End-to-End Business Swimlane Workflow)
- Directly compatible with `archify` workflow `candidate.json`!
- `lanes[]`: `[{ "id": "lane_id", "label": "泳道全名", "shortLabel": "泳道短名", "variant": "default" | "exception" }]` (2–4 lanes)
- `phases[]`: `[{ "id": "p1", "label": "阶段名", "fromCol": 0, "toCol": 1, "variant": "default" | "emphasis" | "dashed" }]`
- `groups[]`: `[{ "id": "g1", "label": "分组框名", "lane": "lane_id", "fromCol": 0, "toCol": 2, "variant": "dashed" | "emphasis" | "security" }]`
- `mainPath`: `["node_1", "node_2", ...]` (highlighted when user clicks the `main` filter pill)
- `nodes[]`:
  ```json
  {
    "id": "route_mode",
    "lane": "rag_agent",
    "col": 3,
    "type": "backend",
    "label": "模式路由与规划",
    "sublabel": "快速 RAG / ReAct",
    "tag": "分流枢纽",
    "sources": [
      { "path": "internal/service/qa.go", "line": 200, "end_line": 242, "label": "装配入口" }
    ]
  }
  ```
  Keep `label` ≤ 8 CJK chars, `sublabel` ≤ 20 ASCII/11 CJK chars, `tag` ≤ 5 CJK chars (card width `166px`).
- `edges[]`: `[{ "id": "e1", "from": "n1", "to": "n2", "label": "流向说明", "variant": "emphasis" | "security" | "dashed" | "default", "execMode": "sync" | "async" | "parallel" | "conditional", "seq": 1, "via": [[x,y], ...] (optional) }]`
- `nodeToLearn`:
  ```json
  {
    "route_mode": {
      "stationId": "q4",
      "altStationId": "a4",
      "wbModuleId": "agent",
      "tracks": ["main", "guard"],
      "role": "该业务节点的中文说明"
    }
  }
  ```
- `trackFilters[]`: `[{ "id": "all", "label": "全部业务流 (N 节点)" }, { "id": "main", "label": "⚡ 主干路径" }, ...]`

## 5. `layeredArch` (Map 4: L1–LN Layered Architecture & Protocol Routing)
Unlike Map 2 (`techArch`, which groups modules by runtime/security deployment boundaries), Map 4 presents an intuitive **top-to-bottom horizontal layered architecture (`L1 .. LN`)** with clean protocol routing — inspired by classic layered systems diagrams:
- **Adaptive Layer Count (`3–6` layers)**: Choose the natural layer count from real source code (never force fake empty layers):
  - e.g. Large Web/AI Platform (`L1` 渠道与多端接入层 → `L2` 网关与鉴权编排层 → `L3` 核心领域与流水线层 → `L4` 外部能力与知识引擎层 → `L5` 持久化存储底座)
  - e.g. Small Library / CLI (`L1` 入口接入层 → `L2` 核心编排引擎层 → `L3` 输出与存储层)
- Schema:
  ```json
  {
    "layers": [
      { "id": "L1", "code": "L1", "label": "展示与多端接入层", "variant": "emphasis" },
      { "id": "L2", "code": "L2", "label": "网关鉴权与编排层", "variant": "security" },
      { "id": "L3", "code": "L3", "label": "核心领域服务与流水线层", "variant": "default" },
      { "id": "L4", "code": "L4", "label": "外部引擎与生态适配层", "variant": "default" },
      { "id": "L5", "code": "L5", "label": "持久化存储与缓存层", "variant": "dashed" }
    ],
    "nodes": [
      {
        "id": "la_pg",
        "layerId": "L5",
        "col": 1,
        "colSpan": 2,
        "type": "database",
        "label": "PostgreSQL + pgvector",
        "sublabel": "主库 · HNSW 向量 · 进度",
        "tag": "权威底座",
        "sources": [{ "path": "internal/infrastructure/docparser/...", "line": 1, "end_line": 40 }]
      }
    ],
    "edges": [
      { "id": "le_1", "from": "la_gw", "to": "la_pg", "label": "SQL / 审计", "variant": "dashed", "channel": "auto", "execMode": "async", "seq": 2 }
    ],
    "nodeToLearn": {
      "la_pg": { "stationId": "d3", "altStationId": "q3", "wbModuleId": "m_infra", "role": "兜底简介（无 dossier 时显示）" }
    }
  }
  ```
- **Layout & Routing Rules**:
  - `col` is 0-based (`0..3`); `colSpan` defaults to `1` and can be `2+` for wide shared infrastructure cards (e.g., a database spanning 2 columns).
  - Adjacent-layer edges route orthogonally through the inter-layer corridor with automatic anchor spreading and label collision avoidance.
  - Cross-layer skip edges (`|dstLayer - srcLayer| > 1` or `"channel": "right"`) automatically route cleanly along a dedicated **right-side bypass corridor** so lines never slice across intermediate layer cards!
  - Card width is `286px` (3-col) / `224px` (4-col) / `340px` (2-col), `h = 74px`: keep `label` ≤ 10 CJK chars (or ≤ 18 ASCII chars), `sublabel` ≤ 24 ASCII / 14 CJK chars, `tag` ≤ 5 CJK chars to guarantee `0` SVG `getBBox()` overflow!

## 6. `overviewDossiers` (View 1: Full-Node 6-Dimension Deep Dossiers across All 4 Maps)
Every node across all 4 View 1 blueprints MUST have an independent, non-duplicated 6-dimension dossier entry:
- `overviewDossiers.dataflow`: keyed by **every** `station.id` (1-to-1 exact match, 0 missing, 0 orphan keys)
- `overviewDossiers.techarch`: keyed by **every** `techArch.components[].id` (1-to-1 exact match)
- `overviewDossiers.businessflow`: keyed by **every** `businessFlow.nodes[].id` (1-to-1 exact match)
- `overviewDossiers.layeredarch`: keyed by **every** `layeredArch.nodes[].id` (1-to-1 exact match; legacy 3-map JSON may opt out via `--allow-legacy-3maps`)

### Strict Perspective Separation (Zero Copy-Paste Rule)
Even when two nodes across different maps touch the same underlying subsystem, their dossiers **MUST NEVER** copy-paste or share identical `role` / prose:
| Map | Key Space | Mandatory Perspective & Prefix Convention |
| :--- | :--- | :--- |
| **图一 · `dataflow`** | `station.id` | Focus on **data payload transformation, field evolution, serialization & protocol handoffs** (e.g. `【数据流 1-1 站】...`) |
| **图二 · `techarch`** | `component.id` | Focus on **runtime deployment topology, trust boundaries & outage blast radius** (e.g. `【技术组件 · ...】...`) |
| **图三 · `businessflow`** | `bizNode.id` | Focus on **swimlane ownership, user-facing SLA/symptoms & exception routing branches** (e.g. `【<泳道名> · Phase N】...`) |
| **图四 · `layeredarch`** | `layeredNode.id` | Focus on **layer responsibility (`L1–LN`), upward/downward protocol contracts & anti-bypass layering discipline** (e.g. `【L2 网关鉴权层 · ...】...`) |

### Multi-Archetype Mapping Guide (4-Archetype Open-Source Adaptation)
To ensure `repo-mastery-html` works seamlessly across ANY open-source project (not just backend web services), adapt the terminology of Maps 1–4, `io` contracts, and `P0 / P1` failure scenarios to the target repository's archetype:

| Archetype (Examples) | Map 1 · `dataflow` (Data Evolution) | Map 2 · `techarch` (Trust Boundaries) | Map 3 · `businessflow` (Caller Lanes) | Map 4 · `layeredarch` (`L1→LN` Layers) | Typical `P0 / P1` Failure Semantics |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Web / Backend Service**<br/>(API · 微服务 · RAG · DB) | HTTP/gRPC/MQ 入参 → Context/DTO → 计算 → 落库/SSE | 运行域 / 安全边界 / 多副本一致性半径 | 前端/调用端 → 路由鉴权 → 核心处理 → 异常泳道 | `L1` 多端接入 → `L2` 网关鉴权 → `L3` 核心编排 → `L4` 外部引擎/队列 → `L5` 存储底座 | **P0**: 越权泄漏、主链路 500、数据损坏<br/>**P1**: 缓存穿透、降级超时、队列积压 |
| **Frontend Framework / UI**<br/>(React · Vue · Editor · State) | Props/Event → VDOM/AST → Fiber/Diff → DOM Commit | 编译期 / 运行时调度 / 渲染器适配边界 | 用户事件 → 状态派生/Diff → 帧提交 → ErrorBoundary | `L1` DSL/JSX 声明 → `L2` 编译与响应式 → `L3` 调度与 Reconciler → `L4` 宿主渲染器/DOM | **P0**: 白屏崩溃、状态死循环、XSS 注入<br/>**P1**: 掉帧卡顿、水合不一致、内存泄漏 |
| **CLI / Compiler / Build Tool**<br/>(Vite · esbuild · CLI · Linter) | CLI Flags/源文件 → Lexer/AST/IR → 优化/Bundle → 产物 | CLI 入口 / 插件沙箱 / 编译器与磁盘缓存边界 | 命令行触发 → 配置合并 → 核心编译 → 报错清理 | `L1` CLI/配置层 → `L2` 插件与解析管线 → `L3` AST/IR 转换优化 → `L4` 代码生成与磁盘缓存 | **P0**: 静默产出错误代码、破坏源码、退出码失真<br/>**P1**: 增量缓存失效、源码映射偏移、报错模糊 |
| **SDK / Algorithm / AI Engine**<br/>(vLLM · PyTorch · Client · Crypto) | Raw Tensor/Byte → Batch/Schedule → Kernel → Output | Public API 门面 / 内存池 / FFI 与硬件边界 | 调用方初始化 → 调度与显存分配 → 计算 → 降级 | `L1` Public API/Client → `L2` 批调度与路由 → `L3` 核心算子/执行引擎 → `L4` 硬件/KV Cache/传输底座 | **P0**: OOM 崩溃、数值错乱/NaN、并发竞争损坏<br/>**P1**: 尾延迟抖动、连接/显存碎片化、降级退化 |

### Per-Node Dossier Schema & Hard Thresholds (`verify-dossiers` & `build` enforced)
```json
{
  "role": "全局唯一的一句话模块定位与职责（严禁跨三图任何节点重复，支持 **加粗** 与 `代码`）",
  "whyNeed": "为什么架构/链路/业务上必须独立存在这个模块？如果删掉或耦合进其他层会发生什么系统性问题？",
  "problemsSolved": [
    "重点解决的 **工程痛点 1**（至少 2 条非空条目）",
    "重点解决的 **工程痛点 2**"
  ],
  "principles": [
    {
      "title": "核心实现机制 1（至少 3 条）",
      "detail": "紧扣源码内部结构、算法、锁/并发策略或状态机流转的深度解释。",
      "anchor": "path/to/file.go:L10-L45"
    },
    { "title": "核心实现机制 2", "detail": "...", "anchor": "path/to/file2.go:L20-L60" },
    { "title": "核心实现机制 3", "detail": "...", "anchor": "path/to/file3.go:L5-L35" }
  ],
  "failureScenarios": [
    {
      "severity": "P0",
      "trigger": "典型故障诱因（P0 致命阻断/安全事故，固定 2 组）",
      "prodImpact": "上线后的真实故障表象、影响面与 SLA/爆炸半径",
      "fallbackOrCheck": "线上兜底策略、熔断保护与一线日志/指标排查入口"
    },
    {
      "severity": "P1",
      "trigger": "典型故障诱因（P1 降级/积压/局部异常）",
      "prodImpact": "降级表现与受影响边界",
      "fallbackOrCheck": "降级回退与定位排查方式"
    }
  ],
  "io": {
    "inSummary": "一句话总结传入结构/请求/事件",
    "inFields": [
      { "name": "field_a", "type": "string", "desc": "传入字段含义（至少 2 个字段）" },
      { "name": "field_b", "type": "object", "desc": "传入字段含义" }
    ],
    "transform": "概括本模块对输入到输出的加工转换核心动作",
    "outSummary": "一句话总结传出结构/产物/响应",
    "outFields": [
      { "name": "out_a", "type": "string", "desc": "传出字段含义（至少 2 个字段）" },
      { "name": "out_b", "type": "int", "desc": "传出字段含义" }
    ]
  },
  "examPoints": [
    "高频考点标签1（严格 3–5 个）",
    "高频考点标签2",
    "高频考点标签3"
  ],
  "interviewQuestions": [
    {
      "q": "面试官高频追问 1（固定 2 道）",
      "focus": "考察的核心工程/架构能力维度",
      "a": "结构化、有源码与指标依据的高分参考答法（UI 默认折叠，点击展开自测）"
    },
    {
      "q": "面试官高频追问 2",
      "focus": "考察维度",
      "a": "高分参考答法"
    }
  ]
}
```
> **Validation Rules Summary**:
> - `role`: non-empty string, **100% globally unique across all 4 maps**
> - `whyNeed`: non-empty string
> - `problemsSolved[]`: length `>= 2`
> - `principles[]`: length `>= 3`, each with non-empty `title`, `detail`, `anchor`
> - `failureScenarios[]`: exact length `2`, each with `severity` in `["P0", "P1"]` and non-empty `trigger`, `prodImpact`, `fallbackOrCheck`
> - `io`: non-empty `inSummary`, `transform`, `outSummary`, `inFields.length >= 2`, `outFields.length >= 2`
> - `examPoints[]`: length `3..5`
> - `interviewQuestions[]`: exact length `2`, each with non-empty `q`, `focus`, `a`

## 7. `stations[]` (View 2: Progressive Station-by-Station Studio)
Every station MUST include ALL of the following fields (strictly validated by `build`):
```json
{
  "id": "q1",
  "codeLabel": "1-1",
  "flowId": "flow_qa",
  "stage": 0,
  "row": 1,
  "dfNodeId": "user_query",
  "dfLabel": "多端提问请求",
  "dfSublabel": "Web · CLI · MCP",
  "dfTag": "问答入口",
  "nodeType": "frontend",
  "title": "多端提问接入：一条消息是怎么发进系统的？",
  "duration": "15 分钟",
  "stars": 5,
  "techCompIds": ["clients", "gateway"],
  "wbTarget": { "moduleId": "m_router", "nodeId": "r_entry" },
  "inputSpec": "简明一句话：上一站传来的输入",
  "outputSpec": "简明一句话：加工后吐给下一站",
  "analogy": "简明类比摘要",
  "whyBlock": {
    "painPoint": "❓ 解决什么真实痛点（线上事故/工程矛盾）",
    "analogy": "🧠 0 基础生活化类比（支持 **加粗** 和 `代码`）",
    "avoidRabbitHole": "🛑 新手防偏提示（指明必看文件与先跳过的外围胶水）"
  },
  "ioContract": {
    "inType": "进入协议 / 结构体名",
    "inFields": [
      { "name": "field_name", "type": "string", "desc": "字段含义" }
    ],
    "inSample": "真实、具体的 JSON / HTTP / Struct / SQL 进入报文样例",
    "transformSteps": [
      "第 1 步核心变换说明",
      "第 2 步核心变换说明",
      "第 3 步核心变换说明"
    ],
    "outType": "传出协议 / 结构体名",
    "outFields": [
      { "name": "out_field", "type": "object", "desc": "输出字段含义" }
    ],
    "outSample": "真实、具体的 JSON / SSE / Struct / SQL 传出报文样例"
  },
  "files": [
    {
      "id": "f1",
      "label": "router.go",
      "path": "internal/router/router.go",
      "syntax": "go", // optional; auto-inferred: go, py, ts/tsx, js/jsx, rs, java, kt, cpp/c, rb, php, cs, swift, proto, html/vue/svelte, css/scss, sql, yaml, sh, toml, makefile, or plain
      "sliceStart": 174,
      "sliceEnd": 211
    }
  ],
  "steps": [
    {
      "id": "q1_s1",
      "order": 1,
      "label": "短标题(≤8字)",
      "sublabel": "短副标题(≤18字符)",
      "tag": "短标签(≤5字)",
      "type": "frontend",
      "edgeLabel": "短边标(≤4字)",
      "fileId": "f1",
      "startLine": 174,
      "endLine": 195,
      "explain": "🔍 本步源码精讲",
      "pitfall": "⚠️ 线上避坑与事故边界"
    }
  ],
  "quiz": {
    "question": "基于真实源码设计的 1 题闯关自测",
    "options": ["选项A", "选项B", "选项C", "选项D"],
    "correctIndex": 1,
    "explanation": "解析说明"
  },
  "interviewQ": "面试官高频追问",
  "interviewA": "30 秒高分口述模板"
}
```
> **SVG Sizing Guardrails** (`0` overflow guarantee):
> - Station card in Map 1 (`w=196`): `dfLabel` ≤ 8 CJK chars, `dfSublabel` ≤ 22 ASCII/12 CJK chars, `dfTag` ≤ 5 CJK chars.
> - Micro-step card in View 2 (`w=204`): `label` ≤ 8 CJK chars, `sublabel` ≤ 22 ASCII/12 CJK chars, `tag` ≤ 5 CJK chars.

## 8. `workbenchModules[]` (View 3: Annotated Directory Tree + Module Drill-Down)
- Module `0` (`id: "dir_tree"`, `kind: "tree"`, `pinnedTab: true`):
  - Single file with `syntax: "tree"` and `virtualLines: [...]` — the complete Chinese-annotated project directory tree (with `# 中文说明` on every directory, file, and key HTTP/CLI route!).
  - `nodes[]`: 5–9 overview module cards arranged in a clean 3-column grid (`w=228, h=86`, `x: 34 / 316 / 598`, `y: 44 / 194 / 344`, `viewBox: [860, 474]`), each mapping a line range (`startLine..endLine`) in `virtualLines` AND holding `jumpTo: { moduleId, nodeId, label }` for 1-click drill-down!
- Modules `1..K` (dedicated flow diagrams for each overview module):
  - `parentOverviewNodeId`: matching overview card ID so `← 返回全景` re-focuses it.
  - `stationId`: paired Flow Station ID for the `🚆 配套全链路第 X-Y 站` top-bar bridge.
  - `files[]`: real verbatim source slices (`path`, `sliceStart`, `sliceEnd`, `syntax`) — automatically hydrated AND annotated line-by-line in Chinese!
  - `nodes[]` & `edges[]`: clean orthogonal flow diagram (`node.w = 228, node.h = 86`), each node having `deepDive`, `pitfall`, `interviewQ`, `interviewA`.

## 9. `scenarios[]` (Required by Default · Zero-Skip Cross-View Live Scenario Walkthrough)
Author 1–3 realistic domain scenarios grounded in the target repository's real use cases, tracing how a concrete request/input payload evolves step-by-step from entry to completion with **ZERO skipped steps** and **100% strict verbatim handoff continuity**, while automatically syncing the right-side Panoramic Directory Dock (`#ovDirDock`) on macro steps AND seamlessly drilling into View 3 Module Sub-Flowcharts (+ 100% per-line Chinese source code) or View 2 Station Micro-Flows when walking through multi-step internals of a complex module!
- **Build & `verify-scenarios` 4 Mandatory Hard Gates** (enforced **by default**; external authoring supported via `--scenarios-file <path.json|mjs>` — see [scenario_author_prompt.md](./scenario_author_prompt.md)):
  1. **100% Strict Verbatim Handoff Continuity**: For every step `k >= 1`, `trim(steps[k].inPayload) === trim(steps[k - 1].outPayload)` is strictly enforced (build fails immediately on any mismatch or skipped transformation). Always use consistent pretty-printed JSON across steps (or chained `const P = o => JSON.stringify(o, null, 2)` inside `.mjs`) so the renderer's automatic line-level diff (`+` green added / `~` amber modified / `-` rose removed) and `🔗 承接自 Step N-1 传出` chain badge illuminate every single field change!
  2. **Adaptive Zero-Skip & Sub-Module `drillTarget` Floor**: Every scenario requires `>= 1` valid `drillTarget` (`view: "workbench"` with existing `moduleId` & optional `nodeId`, OR `view: "station"` with existing `stationId` & optional `stepId`). For medium/large repos (`stations.length >= 8`), the primary scenario (`scenarios[0]`) requires **`>= 6` steps** AND **`>= 2` sub-module `drillTarget` hops**; small repos require `>= 3` steps and `>= 1` drill-down.
  3. **Bidirectional `returnLabel` Floor Across All 4 Maps**: Across Maps 1–4, synchronous request-response edges must annotate `returnLabel` (`>= 1` for small repos, `>= 3` for repos with `>= 8` stations) so emerald dashed `↩` return tracks render cleanly.
  4. **`sourcePath` ↔ Panoramic Directory Tree Match Gate**: Every step's `sourcePath` must match an entry inside `workbenchModules[0]` (`dir_tree.virtualLines`), guaranteeing the right-side Panoramic Directory Dock never misses a jump.
  5. Legacy JSONs may opt out via `--allow-legacy-scenarios`.

### 4-Archetype `scenarios[]` & `returnLabel` Design Guide
| Archetype | Recommended Concrete Scenario (`scenarios[]`) | Typical `returnLabel` Bidirectional Edges (All 4 Maps) | Typical `diffs[]` Payload Evolution & Sub-Module Drill-Downs |
| :--- | :--- | :--- | :--- |
| **Web / Backend / RAG** | Real user API/QA request or async document ingestion pipeline end-to-end | Auth middleware → `Principal + TenantScope`; Cache/Vector lookup → `TopK Candidates`; Reranker → `Scored Docs`; DB/Tx → `RowID / Ack` | `+ X-Request-ID` / `🔒 TenantScope` / `~ Query→RewrittenQueries` / `↩ CitedAnswer`; drill into `auth` & `rag` sub-flowcharts |
| **Frontend Framework / UI** | Real user click/input event → state update → reconciler diff → DOM paint | Selector/Store read → `Snapshot`; Virtual DOM Diff → `PatchList`; Layout/Measure → `DOMRect` | `+ SyntheticEvent` / `~ State→FiberTree` / `🔒 BailoutCheck` / `↩ CommitPatches`; drill into `reconciler` sub-flowchart |
| **CLI / Compiler / Bundler** | Real CLI build/dev command transforming an entry file + plugin hook into bundle output | Resolver → `ResolvedId`; Plugin `load/transform` → `AST / Code+Map`; Disk Cache → `CacheHit / Miss` | `+ ParsedFlags` / `~ Source→AST→IR` / `🔒 Type/LintGuard` / `↩ Chunk+SourceMap`; drill into `parser`/`bundler` sub-flowchart |
| **SDK / Algorithm / AI Engine** | Real client call or concurrent batch inference request through scheduler & kernel | Memory/KV Allocator → `BlockTable`; Scheduler → `BatchPlan`; Kernel/FFI → `Logits / Tensor` | `+ RequestSlot` / `~ Tokens→KVBlocks` / `🔒 Shape/OOMGuard` / `↩ DecodedStream`; drill into `scheduler`/`kernel` sub-flowchart |

```json
{
  "id": "sc_main_e2e",
  "title": "🎬 真实端到端场景标题（贴合目标项目领域）",
  "badge": "主线全流程 (N步·含子模块钻入)",
  "summary": "一句话说明本场景从入口到落盘/返回的端到端目标",
  "steps": [
    {
      "stepNo": 1,
      "stepLabel": "1",
      "title": "入口解析与安全上下文装配",
      "kind": "roundtrip",
      "nodes": { "dataflow": "q1", "techarch": "gateway", "businessflow": "req_in", "layeredarch": "la_gateway" },
      "activeEdge": { "dataflow": "df_1", "techarch": "c1", "businessflow": "e1", "layeredarch": "le_1" },
      "sourcePath": "src/entry/router.ts",
      "sourceAnchor": "src/entry/router.ts:L18-L62",
      "inTitle": "原始进入结构标题",
      "inPayload": "{\n  \"query\": \"...\"\n}",
      "diffs": [
        { "op": "add", "field": "trace_id", "note": "字段新增说明" }
      ],
      "returnNote": "（可选）同步往返返回给上游的数据结构摘要",
      "outTitle": "传出数据标题",
      "outPayload": "{\n  \"trace_id\": \"req_01\",\n  \"query\": \"...\"\n}"
    },
    {
      "stepNo": 2,
      "stepLabel": "2.1",
      "title": "子模块内部关键变换步骤",
      "kind": "roundtrip",
      "drillTarget": { "view": "workbench", "moduleId": "m_core", "nodeId": "n_parse", "label": "核心引擎 · 解析节点" },
      "nodes": { "dataflow": "q2", "techarch": "core", "businessflow": "proc_1", "layeredarch": "la_core" },
      "activeEdge": { "dataflow": "df_2", "techarch": "c2", "businessflow": "e2", "layeredarch": "le_2" },
      "sourcePath": "src/core/parser.ts",
      "sourceAnchor": "src/core/parser.ts:L10-L45",
      "inTitle": "严格承接 Step 1 传出",
      "inPayload": "{\n  \"trace_id\": \"req_01\",\n  \"query\": \"...\"\n}",
      "diffs": [
        { "op": "guard", "field": "auth_scope", "note": "校验/裁剪说明" },
        { "op": "ret", "field": "verified", "note": "同步往返返回给上游的数据说明" }
      ],
      "returnNote": "（可选）往返说明",
      "outTitle": "加工后传出数据",
      "outPayload": "{\n  \"trace_id\": \"req_01\",\n  \"query\": \"...\",\n  \"verified\": true\n}"
    }
  ]
}
```
> - `stepLabel` (optional string): Hierarchical step badge rendered in the stepper (e.g. `"1"`, `"2.1"`, `"2.2"`, `"3"`).
> - `drillTarget` (optional object): `{ "view": "workbench", "moduleId": "<id>", "nodeId": "<id>", "label": "..." }` or `{ "view": "station", "stationId": "<id>", "stepId": "<id>", "label": "..." }`. When present and `🔍 自动钻入: 开` is active, stepping onto this step seamlessly switches the upper workspace into that sub-module while keeping `#globalScenarioDock` live at the bottom!
> - `diffs[].op`: `"add"` (`+ 新增`) | `"mod"` (`~ 变换`) | `"guard"` (`🔒 校验`) | `"ret"` (`↩ 返回`).

## 10. `pitch[]`, `skipGuide[]`, `exam[]` (View 4: Interview Sprint)
- `pitch[]`: 4 structured cards (`step`, `title`, `time`, `goal`, `script`) covering a 3-minute project overview.
- `skipGuide[]`: 3–6 rows (`module`, `skip`, `keep`) telling learners which peripheral glue code to skip vs which core abstractions/stations to master.
- `exam[]`: 6–10 mastery exam questions (`id`, `q`, `a`, `stationId`) with 1-click jump back to the exact station!
