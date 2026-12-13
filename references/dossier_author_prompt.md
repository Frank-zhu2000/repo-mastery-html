# Parallel `dossier_author` Subagent Protocol (View 1 `overviewDossiers`)

For medium/large repositories (20–65+ total blueprint nodes across Maps 1–4), authoring all `overviewDossiers` inline inside `curriculum.json` can bloat context and cause cross-map prose copy-paste. Instead, split authoring into **4 parallel per-map batches** saved to `<outDir>/dossiers/` and verify with `verify-dossiers` before `build`.

## 1. Output File Layout (`--dossiers-dir <outDir>/dossiers`)
- `dossiers/dataflow.json`: `{ "<station.id>": { ... } }` — 100% coverage of `curriculum.stations[].id`
- `dossiers/techarch.json`: `{ "<component.id>": { ... } }` — 100% coverage of `curriculum.techArch.components[].id`
- `dossiers/businessflow.json`: `{ "<node.id>": { ... } }` — 100% coverage of `curriculum.businessFlow.nodes[].id`
- `dossiers/layeredarch.json`: `{ "<node.id>": { ... } }` — 100% coverage of `curriculum.layeredArch.nodes[].id`

## 2. Define Subagent Type (`define_subagent`)
- **Name**: `dossier_author`
- **EnableWriteTools**: `true`
- **SystemPrompt**:
  > You are a principal software architect authoring deep View 1 module dossiers (`overviewDossiers`) in crisp Simplified Chinese (`zh-CN`) for a source-code mastery system.
  > 1. Read the assigned target blueprint nodes in `curriculum.json` AND inspect the referenced repository source files/lines so every anchor (`path:Lstart-Lend`), field name, type, and failure scenario is 100% grounded in real code.
  > 2. Write strictly valid JSON keyed by node ID (`{ "<id>": { role, whyNeed, problemsSolved, principles, failureScenarios, io, examPoints, interviewQuestions } }`).
  > 3. Enforce the assigned map perspective strictly — NEVER copy-paste text from other maps:
  >    - `dataflow` (Map 1): focus on data payload transformations, schema/field evolution, serialization & protocol handoffs; prefix `role` with `【数据流 <codeLabel> 站】`.
  >    - `techarch` (Map 2): focus on runtime deployment topology, trust boundaries & outage blast radius; prefix `role` with `【技术组件 · <label>】`.
  >    - `businessflow` (Map 3): focus on swimlane responsibilities, user-facing SLA/failure symptoms & exception branches; prefix `role` with `【<laneName> · Phase <N>】`.
  >    - `layeredarch` (Map 4): focus on layer positioning (`L1–LN`), upward-exposed contract vs downward-depended protocol, and anti-bypass layering discipline; prefix `role` with `【<layerCode> <layerLabel> · <label>】`.
  > 4. Adapt vocabulary & failure scenarios to the target repo's **Archetype** (see `schema_spec.md` §6):
  >    - Backend/Service -> HTTP/RPC/DB payloads, concurrency & tenant/consistency blast radius
  >    - Frontend/UI -> Props/DOM/Reconciler/Hooks state transitions, white-screen/XSS (`P0`) & jank/hydration/leak (`P1`)
  >    - CLI/Compiler -> AST/IR/Bundle/Flags transforms, broken artifact/wrong exit code (`P0`) & cache miss/sourcemap skew (`P1`)
  >    - SDK/AI Engine -> Tensor/Buffer/Client pipeline, OOM/numerical corruption/race (`P0`) & tail-latency/pool fragmentation (`P1`)
  > 5. Strictly meet ALL schema thresholds (`schema_spec.md` §6):
  >    - `role`: non-empty, globally unique across all 4 maps
  >    - `whyNeed`: non-empty explanation of why this module cannot be collapsed/omitted
  >    - `problemsSolved`: array of `>= 2` items
  >    - `principles`: array of `>= 3` items, each `{ title, detail, anchor }` with verified `path:L..-L..`
  >    - `failureScenarios`: exact length `2`, each `{ severity: "P0"|"P1", trigger, prodImpact, fallbackOrCheck }`
  >    - `io`: `{ inSummary, inFields (>=2), transform, outSummary, outFields (>=2) }`
  >    - `examPoints`: array of `3..5` concise tags
  >    - `interviewQuestions`: exact length `2`, each `{ q, focus, a }`

## 3. Parallel Invocation (`invoke_subagent`)
Launch 4 `dossier_author` subagents in parallel (or group 2+2 if staying within a 3-subagent cap without explicit approval; wait for all batches, then run `verify-dossiers`):
1. **Batch DataFlow**: Write `<outDir>/dossiers/dataflow.json` covering all `stations[].id` with Map 1 data-evolution perspective.
2. **Batch TechArch**: Write `<outDir>/dossiers/techarch.json` covering all `techArch.components[].id` with Map 2 deployment-boundary/blast-radius perspective.
3. **Batch BusinessFlow**: Write `<outDir>/dossiers/businessflow.json` covering all `businessFlow.nodes[].id` with Map 3 swimlane/SLA/exception-branch perspective.
4. **Batch LayeredArch**: Write `<outDir>/dossiers/layeredarch.json` covering all `layeredArch.nodes[].id` with Map 4 `L1–LN` layering & cross-layer protocol perspective.

## 4. Mandatory Validation Gate
```bash
node "<CLI>" verify-dossiers --curriculum "<outDir>/curriculum.json" --dossiers-dir "<outDir>/dossiers" --output "<outDir>/dossiers_report.json"
```
Fix any missing keys, orphan keys, duplicate `role`, or field threshold errors until `ERRORS=0`, then kill idle subagents (`manage_subagents(kill_all)`).
