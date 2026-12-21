# Zero-Skip `scenario_author` Protocol (`scenarios[]` & `--scenarios-file`)

To guarantee that ANY open-source repository analyzed by `repo-mastery-html` delivers the exact same **zero-skip, 100% verbatim-chained, cross-view sub-module drill-down** scenario walkthrough experience for zero-foundation learners, author scenarios in a dedicated external `.mjs` (recommended) or `.json` file and gate them with `verify-scenarios` before `build`.

---

## 1. Why Author in `<outDir>/scenarios.mjs` (`--scenarios-file`)?
Hand-typing 8–18 multi-line escaped JSON strings inside `curriculum.json` causes escaping errors and accidental field drift between `Step[k-1].outPayload` and `Step[k].inPayload`. Authoring an ES module `<outDir>/scenarios.mjs` with a chained `P(obj)` helper makes **100% verbatim handoff mathematically guaranteed**:

```js
// <outDir>/scenarios.mjs (passed via --scenarios-file)
const P = (obj) => JSON.stringify(obj, null, 2);

const S0_IN  = P({ /* real domain input */ });
const S1_OUT = P({ /* Step 1 transformed payload */ });
const S2_OUT = P({ /* Step 2 transformed payload */ });
// ...

export default [
  {
    id: 'sc_primary_e2e',
    title: '🎬 <Concrete Domain Scenario Title>',
    badge: '<Short Tab Label> (N步·含子模块钻入)',
    summary: '<One-sentence end-to-end story>',
    steps: [
      {
        stepNo: 1,
        stepLabel: '1',                 // Macro step (stays on View 1 Overview + Panoramic Dir)
        title: '入口解析与追踪头注入',
        kind: 'roundtrip',              // roundtrip | parallel | async | deliver
        nodes: { dataflow: '...', techarch: '...', businessflow: '...', layeredarch: '...' },
        activeEdge: { dataflow: '...', techarch: '...', businessflow: '...', layeredarch: '...' },
        sourcePath: 'src/entry/router.ts',         // MUST match workbenchModules[0] dir_tree!
        sourceAnchor: 'src/entry/router.ts:L18-L62',
        inTitle: '原始进入请求',
        inPayload: S0_IN,
        diffs: [
          { op: 'add', field: 'trace_id', note: '注入全链路追踪号' },
        ],
        returnNote: '本步建立的同步调用链将在最后一步闭合返回结果。',
        outTitle: '标准化入口报文',
        outPayload: S1_OUT,
      },
      {
        stepNo: 2,
        stepLabel: '2.1',               // Child step -> auto-drills into View 3 sub-flowchart!
        title: '子模块内部核心处理',
        kind: 'roundtrip',
        drillTarget: {
          view: 'workbench',            // 'workbench' (preferred) | 'station'
          moduleId: 'm_core',           // MUST exist in curriculum.workbenchModules[]
          nodeId: 'n_parse',            // MUST exist in module.nodes[]
          label: '核心子模块 · 词法/权限解析',
        },
        nodes: { dataflow: '...', techarch: '...', businessflow: '...', layeredarch: '...' },
        activeEdge: { dataflow: '...', techarch: '...', businessflow: '...', layeredarch: '...' },
        sourcePath: 'src/core/parser.ts',
        sourceAnchor: 'src/core/parser.ts:L10-L48',
        inTitle: '承接 Step 1 传出',
        inPayload: S1_OUT,              // 100% IDENTICAL reference to S1_OUT!
        diffs: [
          { op: 'guard', field: 'scope', note: '校验边界并剔除非法输入' },
          { op: 'ret', field: 'verified_ctx', note: '向主流程返回可信上下文' },
        ],
        returnNote: '返回校验后的可信结构，进入下一步。',
        outTitle: '加工后可信结构',
        outPayload: S2_OUT,
      },
      // ... continue without skipping ANY intermediate transformation until final delivery!
    ],
  },
];
```

---

## 2. Four Mandatory Quality Hard Gates (`verify-scenarios` & `build` Enforced)
Every target repository MUST pass all 4 gates (exit code `0`, `ERRORS=0`):
1. **100% Verbatim Handoff Continuity**: For every scenario and every step `k >= 1`, `trim(steps[k].inPayload) === trim(steps[k - 1].outPayload)`. NEVER let a new field (e.g., `rewritten_queries`, `ast_nodes`, `kv_blocks`) magically appear in `Step[k].inPayload` without an explicit preceding step that produced it!
2. **Adaptive Zero-Skip Granularity & Sub-Module `drillTarget` Floor**:
   - **Small repos (`< 8` stations)**: Primary scenario `>= 3` steps & `>= 1` valid `drillTarget`.
   - **Medium / Large repos (`>= 8` stations)**: Primary scenario `>= 6` steps (recommended **8–12 steps**) & `>= 2` valid `drillTarget` hops; every additional scenario `>= 3` steps & `>= 1` `drillTarget`.
   - **Rule of Thumb for Macro vs Sub-Module**:
     - Use **Macro steps** (`stepLabel: "1"`, `"4"`, `"6"`, no `drillTarget`) at external entry, cross-layer boundary hops (e.g. Core → External LLM/DB), and final closed-loop delivery so learners keep macro orientation on View 1 + Right Panoramic Directory.
     - Use **Sub-Module steps** (`stepLabel: "2.1"`, `"2.2"`, `"3.1".."3.5"`, with `drillTarget`) whenever one coarse Overview box hides ≥2 internal transformations, seamlessly drilling into View 3's module sub-flowchart + left 100% line-by-line Chinese annotated source code!
3. **Bidirectional `returnLabel` Floor Across All 4 Overview Maps**:
   - Synchronous request-response edges across Maps 1–4 MUST carry concise `returnLabel` strings (`>= 1` for small repos, `>= 3` for repos with `>= 8` stations) so emerald dashed `↩` return tracks and 2-phase forward→return animations render across all blueprints.
4. **`sourcePath` ↔ Panoramic Directory Tree Match**:
   - Every step's `sourcePath` MUST resolve to an entry inside `workbenchModules[0]` (`dir_tree.virtualLines`), guaranteeing the right-side Panoramic Source Directory Dock highlights and scrolls on every single step without misses.

---

## 3. 4-Archetype Zero-Skip Decomposition Blueprints
Choose concrete, relatable real-world inputs matching the target repository's domain:

| Archetype | Primary Scenario Story | Recommended Macro → Sub-Module Drill-Down Chain |
| :--- | :--- | :--- |
| **Web / Backend / RAG** | Real end-user API/QA request (e.g., after-sales query, order checkout) + optional async ingest pipeline | `1` Entry/Headers (Overview) → `2.1..2.2` Auth/RBAC (`workbench: m_auth`) → `3.1..3.5` Rewrite/Search/Fusion/Rerank (`workbench: rag/core`) → `4` External LLM/Upstream (Overview) → `5.1` Stream/Cache (`workbench`) → `6` SSE/HTTP Delivery (Overview) |
| **Frontend Framework / UI** | Real user click/input toggling a stateful list/modal through render & DOM commit | `1` DOM Event Capture (Overview) → `2.1..2.2` State Queue & Reactivity (`workbench: reactivity/store`) → `3.1..3.3` Render/Fiber Diff/Effect List (`workbench: reconciler`) → `4` Host Renderer Commit & Paint (Overview) |
| **CLI / Compiler / Bundler** | Real `build`/`dev` command compiling an entry file with a plugin hook & sourcemap | `1` CLI Flags & Config Merge (Overview) → `2.1..2.2` Module Resolve & Plugin Load (`workbench: resolver/plugins`) → `3.1..3.3` Lex/AST/Transform/Optimize (`workbench: compiler`) → `4` Chunk Emit & Cache Write (Overview) |
| **SDK / Algorithm / AI Engine** | Real client batch inference / RPC call through scheduler, memory pool & kernel | `1` Public Client Request (Overview) → `2.1..2.2` Queueing & Batch/KV Allocation (`workbench: scheduler`) → `3.1..3.2` Kernel/FFI Execution & Sampling (`workbench: engine`) → `4` Streaming Detokenize & Response (Overview) |

---

## 4. Optional `scenario_author` Subagent Prompt
When authoring scenarios for medium/large repositories in parallel with dossiers:
- **Name**: `scenario_author` (`EnableWriteTools: true`)
- **SystemPrompt**:
  > You are a principal software educator authoring zero-skip end-to-end live walkthrough scenarios in `<outDir>/scenarios.mjs` in crisp Simplified Chinese (`zh-CN`).
  > 1. Read `curriculum.json` (`stations`, `techArch`, `businessFlow`, `layeredArch`, `workbenchModules` including `dir_tree.virtualLines`) and inspect real repository source lines so every field name, JSON structure, `sourcePath`, `sourceAnchor`, and `drillTarget` is 100% grounded in real code.
  > 2. Use `const P = (obj) => JSON.stringify(obj, null, 2);` and chained constants (`S0_IN`, `S1_OUT`, `S2_OUT`, ...) so `Step[k].inPayload` is ALWAYS strictly identical to `Step[k-1].outPayload` with ZERO skipped transformations.
  > 3. Use hierarchical `stepLabel` (`"1"`, `"2.1"`, `"2.2"`, `"3.1"`, ...) and assign `drillTarget: { view: "workbench", moduleId, nodeId, label }` whenever stepping inside complex modules, returning cleanly to Macro Overview steps at entry, external boundaries, and final delivery.
  > 4. Run `node <CLI> verify-scenarios --curriculum <outDir>/curriculum.json --scenarios-file <outDir>/scenarios.mjs` and fix every error until `ERRORS=0`.

## 5. Mandatory Validation Gate
```bash
node "<CLI>" verify-scenarios --curriculum "<outDir>/curriculum.json" --scenarios-file "<outDir>/scenarios.mjs" --output "<outDir>/scenarios_report.json"
```
Fix all continuity breaks, missing drill-downs, unmatched `sourcePath`, or missing `returnLabel` edges until `ERRORS=0`, then pass `--scenarios-file "<outDir>/scenarios.mjs"` to `build`.
