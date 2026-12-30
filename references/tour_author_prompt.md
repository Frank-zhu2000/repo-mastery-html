# `tour_author` Protocol — Authoring a 3-Column Interactive Live Tour (`tour.json`)

Use this protocol whenever generating the companion **Live Interactive Tour HTML** (`<slug>-live-tour-v1.html`) alongside `<slug>-mastery-v1.html` (or standalone via `build-tour` + `verify-tour`).

## 1. Choose the Right Left-Panel Skin (`leftPanel.mode`)
Inspect the target repository first (`scan.json` + entrypoints):
- **AI Chat / Multi-Agent / RAG App** -> `"mode": "chat"` (role/identity picker + session sidebar + streaming thinking/answer + tool chips + mid-flight Stop & Checkpoint Resume).
- **Web API / Admin Dashboard / Knowledge Console** -> `"mode": "console"` (tenant/role picker + resource/job list + action request cards + streaming pipeline stages + Stop & Retry).
- **CLI / Compiler / Bundler / SDK / AI Inference Engine** -> `"mode": "cli"` (profile/flag picker + command preset list + dark `$ ` terminal stream + Ctrl+C Interrupt & Resume).

## 2. Ground Every Card in Real Source Files (Zero Hallucination)
1. **Middle Column (`backend.layers[]` + optional `backend.subgrid[]`)**:
   - Author **3–5 vertical layers** matching the real request/execution stack (e.g., Entry/API → Orchestrator/Run Service → Core Engine/Planner → Output/Projection).
   - If the repo delegates to parallel/specialized workers, sub-agents, plugins, or stages, place **2–4 horizontal cards** in `backend.subgrid[]` with live status badges (`idle` → `running` → `completed`).
   - Every layer & subgrid card MUST carry a real `sourcePath` verified against the repository (plus optional `sourceAnchor` and `masteryHash` like `#station=q2` or `#wb=rag:qa_pipe`).
2. **Right Column (`infra.cards[]`)**:
   - Author **2–6 pastel cards** (`tone`: `indigo` | `green` | `orange` | `pink` | `teal` | `blue` | `slate`) representing real external dependencies (DBs, Vector/Search engines, Cache/Queues, Sandboxes/Docker, External LLMs, Filesystem/Disk Cache).
   - Bind each infra card's `sourcePath` to the repo's real client/adapter/migration/compose file.

## 3. Author Playable Interactive Flows (`flows.*`)
- **`onIdentity` (≥1 step)**: Show identity badge (`showIdentityBadge`), then real RBAC/auth lookup log & permission scope bar (`showPermLine`).
- **`onCreate` / `onOpen` / `onDelete`**: Make the left sidebar genuinely interactive (`createItemReady`, `openItemHistory`, `removeItemDone`) while lighting up the real API/DB panels and printing authentic SQL/HTTP logs!
- **`onRun` (6–10 steps recommended)**:
  - Start with `userBubble` + `showWait`, highlight entry layer + `lane: "forward"`.
  - Walk step-by-step through every real backend layer, flipping `subStatus` (`running` → `completed`) on subgrid cards, lighting up each touched `infra` card (`inf: ["st-..."]`), and switching `lane: "backward"` for streaming responses (`typeThinking`, `typeText`, `toolChip`, `toolResult`, `attachment`).
  - End with `finishRun` and an `"ev-ok"` summary log line.
- **`onStop` + `onResume` (Strongly Recommended!)**:
  - When a user clicks Stop mid-run, show authentic interruption semantics (e.g., Redis lease release / `AbortController` cancel / checkpoint saved) and reveal the `↻ 继续执行` button.
  - Clicking Resume runs `flows.onResume[]` from the real recovery point (e.g., Postgres checkpointer `StateSnapshot.next` or Redis Stream `ContinueStream` cursor!) to completion.

## 4. Build & Verify Gate
```bash
# Build (validates schema, flow IDs, and every sourcePath exists in --repo)
node "<CLI>" build-tour --repo "<repoPath>" --tour "<outDir>/tour.json" --mastery-href "./<slug>-mastery-v1.html" --output "<outDir>/<slug>-live-tour-v1.html"

# Headless CDP verification + 4 screenshots (Light idle / running / stop->resume / Dark complete)
node "<CLI>" verify-tour --html "<outDir>/<slug>-live-tour-v1.html" --shots-dir "<outDir>/tour_shots" --port 9376 --output "<outDir>/tour_cdp_report.json"
```
Inspect all 4 screenshots via `read_file` to verify zero clipping, crisp lighting, and authentic log output.
