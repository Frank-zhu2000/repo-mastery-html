# `tour.json` Schema Specification (3-Column Interactive Live Tour HTML)

`repo-mastery-html` generates an optional companion standalone single-file HTML (`<slug>-live-tour-v1.html`) via `build-tour` and verifies it via `verify-tour`. It provides an **interactive 3-column full-stack product simulator** (Left Interactive Client ↔ Animated Transport Lanes ↔ Middle Layered Backend & Sub-Modules ↔ Right Infrastructure Storage + Bottom Dark Event Console + Reference Cheat-Sheet), paired with `<slug>-mastery-v1.html` via 1-click hash deep-links.

## Top-Level Structure

```json
{
  "meta": {
    "projectName": "ProjectName",
    "title": "项目总览：前端交互 ↔ 后端架构 ↔ 基础设施",
    "subtitle": "左边可手动操作或点「▶ 自动演示一遍」——每做一步，中间和右边实时联动高亮并输出真实协议日志。",
    "masteryHref": "./project-mastery-v1.html",
    "masteryLabel": "📖 打开源码精读系统",
    "ctlHint": "角色/模式说明（支持 <b> 与 <code>）"
  },
  "leftPanel": {
    "mode": "chat",
    "columnTitle": "🖥 前端页面（浏览器）",
    "appTitle": "📊 交互助手",
    "identityPlaceholder": "选择身份…",
    "identityHeaderName": "X-User-ID",
    "identityWarnLog": "[提示] 请先选择身份",
    "requireIdentity": true,
    "newItemLabel": "＋ 新建会话",
    "itemKindLabel": "会话",
    "newItemDefaultTitle": "新对话",
    "newItemWelcome": "新会话已建立，直接提问即可",
    "welcomeLines": ["① 右上角选身份", "② 左侧新建或点开会话", "③ 输入问题，点发送"],
    "inputPlaceholder": "输入分析问题，回车发送…",
    "sampleInput": "默认示例提问或命令",
    "sendLabel": "发送",
    "stopLabel": "■ 停止",
    "resumeLabel": "↻ 继续执行",
    "waitText": "正在思考",
    "autoDemoIdentityId": "1",
    "autoDemoCreateItem": true,
    "readyLog": "[就绪] 系统初始化完成"
  },
  "identities": [
    { "id": "1", "name": "管理员", "role": "admin", "scope": "全量权限", "permText": "当前角色 admin · 范围：全量" }
  ],
  "initialItems": [
    { "id": 101, "title": "历史条目示例", "time": "活跃", "history": "点开后展示的历史结果摘要" }
  ],
  "lanes": {
    "forwardLabel": "HTTP 请求 ▶",
    "backwardLabel": "◀ SSE 事件流",
    "infraLinks": ["读写 ↘", "检索 ↘", "查询 ↘"]
  },
  "backend": {
    "columnTitle": "⚙ 后端架构处理链",
    "layers": [
      {
        "id": "be-api",
        "title": "接口层",
        "desc": "核心路由与协议说明",
        "tag": "API 入口",
        "sourcePath": "src/api.go",
        "sourceAnchor": "src/api.go:L1-L80",
        "masteryHash": "#station=q1"
      }
    ],
    "subgridAfterLayerId": "be-core",
    "subgrid": [
      {
        "id": "be-sub1",
        "title": "子模块 / 子图 1",
        "desc": "核心职责短语",
        "tone": "emerald",
        "initialStatus": "idle",
        "sourcePath": "src/sub1.go",
        "sourceAnchor": "src/sub1.go:L10-L60",
        "masteryHash": "#wb=m_core:n1"
      }
    ]
  },
  "infra": {
    "columnTitle": "🗄 外部基础设施",
    "cards": [
      {
        "id": "st-db",
        "title": "PostgreSQL",
        "desc": "主库 · 会话 · 检查点",
        "tone": "indigo",
        "sourcePath": "migrations/001.sql",
        "sourceAnchor": "migrations/001.sql:L1-L40",
        "masteryHash": "#station=s3"
      }
    ]
  },
  "flows": {
    "onIdentity": [ ... ],
    "onCreate": [ ... ],
    "onOpen": [ ... ],
    "onDelete": [ ... ],
    "onRun": [ ... ],
    "onStop": { "sysText": "⏹ 已停止执行", "interruptedBadge": "interrupted", "enableResume": true, "log": "..." },
    "onResume": [ ... ]
  },
  "notes": {
    "actionTitle": "页面动作 ↔ 接口 ↔ 存储",
    "actionHeaders": ["左列动作", "接口 / 命令", "右边碰到"],
    "actionTable": [["选身份", "GET /users", "PG 身份库"]],
    "designTitle": "核心贯穿设计 · 事件协议",
    "designBullets": ["<b>设计点 1</b>——说明"]
  },
  "bottomLinks": [
    { "label": "01 入口与鉴权", "href": "./project-mastery-v1.html#station=q1" }
  ]
}
```

## 3 Left-Panel Simulator Skins (`leftPanel.mode`)
| Mode | Best For | Visual & Interaction Personality |
| :--- | :--- | :--- |
| **`chat`** | AI Assistants, Multi-Agent Systems, RAG Platforms (`dataagent-mini`, `WeKnora`, `Dify`) | Identity dropdown + permission banner, session sidebar (`+ 新建会话` / open / `×` delete), streaming `thinking` / `text` typewriter bubbles, non-streaming `tool_call` chips, `role=tool` dashed bubbles, attachment download, mid-flight **Stop → `interrupted` → Resume** |
| **`console`** | Web APIs, SaaS Dashboards, Knowledge/Data Consoles, Workflow Engines | Tenant/Role dropdown + scope bar, resource/job list sidebar (`+ 新建任务/上传`), full-width request action cards, streaming pipeline status + artifact download, **Stop → Retry/Resume** |
| **`cli`** | CLIs, Compilers, Bundlers, SDKs, Inference Engines (`Vite`, `esbuild`, `vLLM`) | Profile/Flag dropdown + active config bar, preset command sidebar, dark `$ ` interactive terminal output, stdout/stderr/artifact chips, **Ctrl+C Interrupt → Resume** |

## Declarative Step & UI Action DSL (`flows.*[]`)
Each step object inside `onIdentity`, `onCreate`, `onOpen`, `onDelete`, `onRun`, `onResume`:
- `dur`: milliseconds (auto-scaled by `1× / 1.5× / 2×` speed toggle; paused in Step Mode)
- `be[]`: array of backend layer or subgrid IDs to illuminate with amber focus halo (validated against `backend`)
- `inf[]`: array of infra card IDs to illuminate with blue ring + `-4px` nudge (validated against `infra`)
- `lane`: `"forward"` (or `"http"`) | `"backward"` (or `"sse"`) | `null`
- `subStatus`: optional `{ "<subgrid_id>": "idle" | "running" | "completed" | "failed" }`
- `log`: dark console event log line (supports template variables `{{userId}}`, `{{userName}}`, `{{userRole}}`, `{{userScope}}`, `{{itemId}}`, `{{itemTitle}}`, `{{input}}`, `{{inputShort}}`), optional `c`: `"ev-info"` | `"ev-ok"` | `"ev-warn"` | `"ev-dim"` | `"ev-err"`
- `ui[]`: declarative left-panel updates:
  - `showIdentityBadge`, `showPermLine`
  - `createItemReady`, `openItemHistory`, `removeItemDone`
  - `userBubble` (`{ text }`), `showWait`, `hideWait`, `newAiBubble`
  - `typeThinking` (`{ text, speed? }`), `typeText` (`{ text, speed?, afterChip?: { name, arg, delay? } }`)
  - `toolChip` (`{ name, arg?, delay? }`), `toolResult` (`{ name, text, delay?, subStatusAfter?: { id, status } }`)
  - `sysNotice` (`{ text }`), `attachment` (`{ name, downloadLog? }`)
  - `setSubStatus` (`{ id, status }`), `updateItemTitle` (`{ title, time?, onlyIfDefault? }`), `finishRun`

## Hash Deep-Linking (`masteryHash`)
When `meta.masteryHref` points to the companion Mastery HTML (`./index.html` or `./<slug>-mastery-v1.html`), clicking any backend/infra card or bottom nav pill opens the exact target via URL hash:
- `#station=<stationId>` -> opens View 2 at that exact station
- `#wb=<moduleId>` or `#wb=<moduleId>:<nodeId>` -> opens View 3 at that exact sub-flowchart node
- `#map=<dataflow|techarch|businessflow|layeredarch>[:<nodeId>]` -> opens View 1 on that exact blueprint & node
- `#interview` -> opens View 4 Interview Sprint

## CLI Grounding Gates (`build-tour` & `verify-tour`)
1. **Real Source Path Check**: When `--repo` is supplied to `build-tour`, every `sourcePath` on `backend.layers[]`, `backend.subgrid[]`, and `infra.cards[]` MUST exist on disk under `--repo` (missing paths block build!).
2. **ID Reference Integrity**: Every `be[]`, `inf[]`, and `subStatus` ID inside every flow step MUST match a declared card/subgrid ID.
3. **Headless CDP Gate (`verify-tour`)**: Asserts `ConsoleErrors === 0`, 3-column 0-overflow layout, identity selection, create+run live highlighting, mid-flight Stop→Resume, card click source peek, step mode, dark theme toggle, and captures 4 PNG screenshots.
