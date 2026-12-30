<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/banner-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/banner-light.svg" />
  <img src="./docs/assets/banner-dark.svg" alt="repo-mastery-html — Zero-to-Mastery Interactive Source Learning HTML Generator" width="100%" />
</picture>

<br />

<p>
  <a href="./README.md">简体中文</a> &nbsp;|&nbsp; <b>English</b>
</p>

<p>
  <a href="https://github.com/Frank-zhu2000/repo-mastery-html/actions/workflows/ci.yml">
    <img src="https://github.com/Frank-zhu2000/repo-mastery-html/actions/workflows/ci.yml/badge.svg" alt="CI Status" />
  </a>
  <a href="https://github.com/Frank-zhu2000/repo-mastery-html/stargazers">
    <img src="https://img.shields.io/github/stars/Frank-zhu2000/repo-mastery-html?style=flat-square&color=38bdf8&label=Stars" alt="GitHub Stars" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-818cf8?style=flat-square" alt="License: MIT" />
  </a>
  <img src="https://img.shields.io/badge/Node.js-%3E%3D20-38bdf8?style=flat-square" alt="Node.js >= 20" />
  <img src="https://img.shields.io/badge/npm_deps-0-34d399?style=flat-square" alt="Zero npm Dependencies" />
  <img src="https://img.shields.io/badge/Agents-Antigravity%20%C2%B7%20Claude%20Code%20%C2%B7%20Codex%20%C2%B7%20Gemini-a78bfa?style=flat-square" alt="Supported Agents" />
</p>

<p>
  <b>🎮 <a href="https://frank-zhu2000.github.io/repo-mastery-html/">Live Mastery Demo</a></b>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <b>🕹️ <a href="https://frank-zhu2000.github.io/repo-mastery-html/live-tour.html">3-Col Live Tour Sandbox</a></b>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-showcase">Showcase</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-why-repo-mastery-html">Why This Skill</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-30-second-quick-start">Quick Start</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-4-interactive-views--11-core-capabilities">Features</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="#-%EF%B8%8F-7-phase-pipeline--cli">Pipeline & CLI</a>
</p>

</div>

---

## ✨ Showcase

> **Try it zero-install in your browser**: [**🎮 Open Live Interactive Demo**](https://frank-zhu2000.github.io/repo-mastery-html/) — showcasing one real-world output generated from [`Tencent/WeKnora`](https://github.com/Tencent/WeKnora). `repo-mastery-html` adapts cleanly to **any language and open-source archetype** (Web/Backend, Frontend/UI, CLI/Compiler, or SDK/AI Engine across **18+ languages**). Note: generated study notes and per-line annotations are crafted in Simplified Chinese (`zh-CN`).

<div align="center">
  <img src="./docs/assets/demo-walkthrough.gif" alt="Latest Interactive Walkthrough: 4 Blueprints + Bidirectional Return Tracks + Live 3-Col Scenario Walkthrough + Linked Panoramic Directory + 6-Dim Dossiers + Ctrl+K + Sticky Directory Tab + Module Flows" width="100%" />
  <p><sub><b>Latest Full Interactive Walkthrough:</b> 4 overview blueprints (<code>①/↩/⚡/∥/◇</code> execution order &amp; bidirectional return dual-tracks) synced with the right Panoramic Directory → <b><code>🎬 Scenario Dock</code> Cross-View Relay</b> (100% verbatim <code>Input === prev.Output</code> + colorized line diff + auto-drill into Auth/RAG sub-flowcharts &amp; line-by-line annotated code, returning cleanly to Overview) → Fullscreen 6-dim dossiers → View 2 code / sticky directory dual-tab ↔ light theme.</sub></p>
</div>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/01-overview-dataflow.png" alt="Map 1: Full-Chain Dataflow Grid with Return Tracks and Panoramic Directory Sync" width="100%" />
      <br />
      <sub><b>Map 1 · Full-Chain Dataflow + Return Track + Panoramic Directory</b><br />Stage × Flow lanes with neighbor highlighting, <code>↩</code> sync return tracks &amp; live right-side source tree sync</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/11-overview-layeredarch.png" alt="Map 4: L1-LN Layered Architecture with Cross-Layer Right Bypass and Directory Sync" width="100%" />
      <br />
      <sub><b>Map 4 · L1–LN Layered Architecture &amp; Protocol Routing</b><br />Adaptive 3–6 horizontal layer bands, wide <code>colSpan</code> cards, right-gutter cross-layer bypass &amp; per-layer filters</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/13-overview-scenario-stage.png" alt="Live End-to-End Scenario Dock (Overview): 100% Verbatim Chain + Colorized Line Diff + Synced Directory" width="100%" />
      <br />
      <sub><b>🎬 Live Scenario Dock (Overview Mode)</b><br />Enforces verbatim <code>Input === prev.Output</code> + <code>+green/~amber/-rose</code> line diff + round-trip wave + auto-jumping source directory</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/14-scenario-submodule-drilldown.png" alt="Cross-View Sub-Module Auto-Drill: Annotated Source Code + Module Sub-Flowchart + Persistent 3-Col Diff Dock" width="100%" />
      <br />
      <sub><b>🔍 Cross-View Sub-Module Auto-Drill Relay</b><br />Automatically zooms into View 3 sub-flowcharts + 100% per-line annotated code for complex internals while keeping the 3-col Diff Dock live</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/07-overview-dossier-deck.png" alt="Inline 2-Column 6-Dimension Dossier Deck" width="100%" />
      <br />
      <sub><b>View 1 · Inline 6-Dimension Dossier Deck</b><br />Collapsible 2-column encyclopedia: Role/Principles/Anchors + P0/P1 outage simulation + Neighbor jumps + Q&amp;A self-test</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/08-overview-dossier-modal.png" alt="Fullscreen Dossier Reading Modal" width="100%" />
      <br />
      <sub><b>View 1 · Fullscreen Dossier Modal</b><br />Smooth <code>←/→</code> keyboard &amp; button roaming, expand/collapse interview answers &amp; <code>Esc</code> modal close</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/03-station-code-notes.png" alt="Station-by-Station Learning Studio: Verbatim Code with Per-line Notes vs Pain Point & Micro-Flow" width="100%" />
      <br />
      <sub><b>View 2 · Station-by-Station Studio</b><br />100% per-line annotated source on the left (below / inline / hidden toggles) ↔ STEP 1 Analogy + STEP 2 Micro-Flow</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/12-station-dirtree-tab.png" alt="View 2 Sticky Left Panoramic Directory Tree Dual-Tab" width="100%" />
      <br />
      <sub><b>View 2 · Sticky Left Panoramic Directory Dual-Tab</b><br />Stays on <code>🗂️ Panoramic Directory</code> and jumps the current-file highlight cleanly when stepping through micro-flow nodes or stations</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/04-station-io-contract.png" alt="STEP 3 Concrete I/O Data Contracts" width="100%" />
      <br />
      <sub><b>STEP 3 · Concrete I/O Data Contracts</b><br />Entering struct/parameter tables → core transforms → exiting schema &amp; concrete payloads</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/05-workbench-drilldown.png" alt="Annotated Directory Tree and Module Drill-Down" width="100%" />
      <br />
      <sub><b>View 3 · Directory Tree ↔ Module Flows</b><br />Full annotated project directory tree linked 1-to-1 with zoomable drill-down diagrams</sub>
    </td>
  </tr>
</table>

<details open>
<summary>🕹️ Companion 3-Column Interactive Live Tour Simulator (Client ↔ HTTP/SSE Particle Lanes ↔ Backend Stack ↔ Infra)</summary>
<br />
<div align="center">
  <img src="./docs/assets/15-live-tour-simulator.png" alt="WeKnora Companion 3-Column Interactive Live Tour Simulator with Stop and Redis Stream Resume" width="100%" />
  <p><sub><b>Companion Live Tour HTML (<code>build-tour</code> + <code>verify-tour</code>):</b> 3 data-driven left-panel skins (<code>chat / console / cli</code>), manual role/session/stop/resume sandbox, Auto/Step/Speed controls, click-to-inspect real source anchors, and 1-click hash deep-links into the Mastery HTML.</sub></p>
</div>
</details>

<details>
<summary>🏛️ Map 2 · Tech Architecture Boundaries, Execution Timing &amp; Bidirectional Return Tracks</summary>
<br />
<div align="center">
  <img src="./docs/assets/09-overview-techarch.png" alt="Map 2: Tech Architecture Boundaries with Multi-Exit Execution Sequence and Return Tracks" width="100%" />
</div>
</details>

<details>
<summary>🧭 Map 3 · End-to-End Business Swimlanes + Linked Panoramic Directory Preview</summary>
<br />
<div align="center">
  <img src="./docs/assets/02-overview-businessflow.png" alt="Map 3: End-to-End Business Swimlanes with Linked Panoramic Directory" width="100%" />
</div>
</details>

<details>
<summary>🎯 View 4 · Interview Sprint &amp; Mastery Exam Preview (3-Min Teleprompter + Skip Guide + Exam)</summary>
<br />
<div align="center">
  <img src="./docs/assets/10-interview-exam.png" alt="View 4: 3-Minute Interview Teleprompter, Peripheral Skip Guide, and Mastery Exam" width="100%" />
</div>
</details>

<details>
<summary>🌞 Light Theme Fullscreen Dossier Modal Preview (one-click Dark / Light toggle inside the HTML)</summary>
<br />
<div align="center">
  <img src="./docs/assets/06-light-theme.png" alt="Light Theme Fullscreen Dossier Modal Preview" width="100%" />
</div>
</details>

---

## 💡 Why `repo-mastery-html`?

| Dimension | Manual Code Reading | Generic AI Chat Summary | **`repo-mastery-html`** |
| :--- | :--- | :--- | :--- |
| **Big-Picture & Timing** | Easy to get lost in thousands of files | Static bullet lists or disconnected prose | **4 Interactive Overview Blueprints** (Dataflow + Tech Boundaries + Business Swimlanes + **L1–LN Layered Architecture**) + **Unified Execution Order & Bidirectional Return Dual-Tracks (`① / ↩ / ⚡ / ∥ / ◇`)** + **Linked Panoramic Source Directory Dock** + **Full-Node 6-Dim Dossiers** |
| **Line-by-Line Clarity** | Sparse comments, missing context | High-level handwaving disconnected from real lines | **100% Per-Line Source Annotations** (`MISSING=0` build gate) + **View 2 Sticky `Station Source ↔ Panoramic Directory` Dual-Tab** |
| **Live Data Evolution** | Must mentally trace struct mutations | Usually omits concrete payloads & parameter tables | **Persistent Cross-View `🎬 Scenario Dock`**: enforces **100% verbatim `Step[k].Input === Step[k-1].Output`** with line-level `+green/~amber/-rose` diff highlighting, seamlessly auto-drills into **View 3 sub-flowcharts + annotated source code** for complex modules, and returns to Overview cleanly |
| **Source Authenticity** | Slow manual cross-referencing | AI often hallucinates line numbers or symbols | **Verbatim slicing at build time** — out-of-range slices, missing line notes, missing scenarios, or broken handoff chains fail the build immediately |
| **Retention & Interviews** | Quickly forgotten after reading | Zero active recall or progress tracking | Built-in **quizzes with completion sync + 3-min interview teleprompter + skip guide + `Ctrl+K` search** |
| **Visual QA** | N/A | Diagrams frequently clip or overlap labels | Zero-dep **Headless Edge/Chrome CDP verification** asserting `0` SVG `getBBox()` collisions + **25 interactive checks + 13 screenshots** |

---

## 🚀 30-Second Quick Start

### 1. One-Line Global Install (Recommended)

```bash
npx skills@latest add Frank-zhu2000/repo-mastery-html -g
```

<details>
<summary>📦 Alternative: Manual git clone for your Agent CLI</summary>

```bash
# Antigravity (global)
git clone https://github.com/Frank-zhu2000/repo-mastery-html.git ~/.gemini/config/skills/repo-mastery-html

# Claude Code (global)
git clone https://github.com/Frank-zhu2000/repo-mastery-html.git ~/.claude/skills/repo-mastery-html

# Codex (global)
git clone https://github.com/Frank-zhu2000/repo-mastery-html.git ~/.agents/skills/repo-mastery-html

# Gemini CLI (global)
git clone https://github.com/Frank-zhu2000/repo-mastery-html.git ~/.gemini/skills/repo-mastery-html
```

</details>

### 2. Trigger with One Natural-Language Prompt

Once installed, simply ask your AI coding agent:

- **Analyze any GitHub repository**:
  > "Use the `repo-mastery-html` skill to generate an interactive zero-to-mastery HTML learning system for `https://github.com/langgenius/dify`."
- **Analyze your current local workspace**:
  > "Use `repo-mastery-html` to build a full-chain interactive source-code learning HTML for the current repository."

---

## 🎯 4 Interactive Views · 11 Core Capabilities

| View | Modules | Interactive Experience |
| :--- | :--- | :--- |
| **🏛️ View 1<br />Architecture & Flows** | **4 Blueprints + Cross-View Scenario Dock + Panoramic Directory + 6-Dim Dossiers** | **Maps 1–4** (Dataflow · Tech Boundaries · Business Swimlanes · `L1–LN` Layered Architecture with right-gutter bypass); unified `①/↩/⚡/∥/◇` execution timing & bidirectional return dual-tracks, top-right **`▶ Ordered Replay`** & **`🎬 Scenario Walkthrough`** (100% verbatim `Input === prev.Output` + colorized line diff + auto-drill into View 3 sub-flowcharts & line-by-line source code), live right directory sync & 6-dim dossiers |
| **🚆 View 2<br />Station-by-Station Studio** | **Metro Progress Bar + Sticky Source/Directory Dual-Tab + 5-STEP Studio** | Left pane toggles **`📄 Station Source ↔ 🗂️ Panoramic Directory`** (stays on the directory tab and jumps highlight cleanly when clicking right-side micro-flow nodes or switching stations) with 100% per-line annotations; right pane delivers **STEP 1** (Analogy) → **STEP 2** (Micro-Flow & Pitfalls) → **STEP 3** (I/O Contracts) → **STEP 4** (Quiz) → **STEP 5** (30s Pitch) |
| **🗂️ View 3<br />Directory & Module Maps** | **Annotated Directory Tree ↔ 1-to-1 Drill-Down Diagrams** | Filterable, copyable project tree ↔ overview cards that drill down into zoomable, pannable, animated sub-flow diagrams paired with Flow Stations |
| **🎯 View 4 & Global** | **Interview Exam · `Ctrl+K` Search · Dual Themes · Non-Overwrite** | 3-min structured pitch + peripheral skip guide + mastery exam; **`Ctrl+K` global search (incl. Map 2 components & Map 4 layered modules)**, **18+ language syntax highlighting + `plain` fallback**, 3 annotation display modes, Dark/Light themes & version-safe output |

---

## ⚙️ 7-Phase Pipeline & CLI

```mermaid
flowchart LR
    S0["0. Version Guard<br/>Preserve prior HTML versions"] --> S1["1. scan<br/>Local scan or shallow clone"]
    S1 --> S2["2. Blueprint Design<br/>4 maps + adaptive scale & layers"]
    S2 --> S3["3. curriculum + verify-dossiers + verify-scenarios<br/>5-STEP + 4-map dossiers + 4-gate zero-skip scenarios"]
    S3 --> S4["4. prepare-notes<br/>Balanced batches + parallel annotators"]
    S4 --> S5["5. verify-notes<br/>Enforce MISSING=0 coverage"]
    S5 --> S6["6. build<br/>Hydrate verbatim code to single HTML"]
    S6 --> S7["7. verify-html<br/>Headless CDP 0-overflow + 25 checks + 13 shots"]
```

### Run the Zero-Dependency 9-Command CLI Directly (`Node.js >= 20`)

```bash
# 1. Scan a local workspace or shallow-clone a GitHub URL into scan.json
node scripts/repo_mastery_cli.mjs scan --github https://github.com/owner/repo --clone-dir ./repo --output ./out/scan.json

# 2. Verify all View 1 per-node 6-dimension dossiers across all 4 maps (inline or --dossiers-dir, enforcing unique roles)
node scripts/repo_mastery_cli.mjs verify-dossiers --curriculum ./out/curriculum.json --dossiers-dir ./out/dossiers --output ./out/dossiers_report.json

# 3. Verify zero-skip cross-view scenarios (inline or --scenarios-file <.json|.mjs>; enforces verbatim chain, drillTarget floor, returnLabel floor & dir_tree match)
node scripts/repo_mastery_cli.mjs verify-scenarios --curriculum ./out/curriculum.json --scenarios-file ./out/scenarios.mjs --output ./out/scenarios_report.json

# 4. Deduplicate code slices from curriculum.json into balanced annotation batches
node scripts/repo_mastery_cli.mjs prepare-notes --repo ./repo --curriculum ./out/curriculum.json --out-dir ./out/work --batches 8

# 5. Verify 100% non-empty source line annotation coverage (exits non-zero if MISSING > 0)
node scripts/repo_mastery_cli.mjs verify-notes --repo ./repo --curriculum ./out/curriculum.json --annotations-dir ./out/annotations --output ./out/notes_report.json

# 6. Build standalone offline Mastery HTML (supports --dossiers-dir, --scenarios-file & --live-tour-href cross-link)
node scripts/repo_mastery_cli.mjs build --repo ./repo --curriculum ./out/curriculum.json --dossiers-dir ./out/dossiers --scenarios-file ./out/scenarios.mjs --live-tour-href ./project-live-tour-v1.html --annotations-dir ./out/annotations --output ./out/project-mastery-v1.html

# 7. Run Headless Edge/Chrome CDP verification (0 console errors, 0 SVG overflow, 25 interactive checks) & capture 13 screenshots
node scripts/repo_mastery_cli.mjs verify-html --html ./out/project-mastery-v1.html --shots-dir ./out/screenshots --port 9345 --output ./out/cdp_report.json

# 8. Build companion 3-Column Interactive Live Tour HTML (chat/console/cli skins, real sourcePath & flow ID checks, standalone or cross-linked)
node scripts/repo_mastery_cli.mjs build-tour --repo ./repo --tour ./out/tour.json --mastery-href ./project-mastery-v1.html --output ./out/project-live-tour-v1.html

# 9. Run Headless Edge/Chrome CDP Live Tour verification (5/5 interactive checks incl. identity/run/stop->resume/source peek/dark mode) & capture 4 screenshots
node scripts/repo_mastery_cli.mjs verify-tour --html ./out/project-live-tour-v1.html --shots-dir ./out/tour_shots --port 9376 --output ./out/tour_cdp_report.json
```

---

## 📁 Project Structure

```text
repo-mastery-html/
├── SKILL.md                                # Agent Skill instruction manual (7-phase workflow)
├── README.md                               # 简体中文主说明文档
├── README.en.md                            # Full English Documentation
├── LICENSE                                 # MIT License
├── .github/workflows/ci.yml                # GitHub Actions automated smoke & Headless CDP CI
├── docs/
│   ├── index.html                          # Live Interactive Mastery Demo served on GitHub Pages
│   ├── live-tour.html                      # Companion 3-Column Interactive Live Tour Sandbox Demo
│   ├── .nojekyll                           # Bypass Jekyll so standalone HTML serves cleanly
│   └── assets/                             # Adaptive Dark/Light SVG banners & showcase PNGs
├── scripts/
│   ├── repo_mastery_cli.mjs                # Zero-dependency 9-command CLI (incl. build-tour & verify-tour)
│   ├── render_template.mjs                 # Mastery HTML renderer (4 maps + cross-view scenario dock + hash deep-links + 18+ langs)
│   └── render_tour_template.mjs            # Companion 3-column Live Tour renderer (chat/console/cli skins + stop/resume + source peek)
├── references/
│   ├── schema_spec.md                      # Complete curriculum.json, layeredArch, overviewDossiers, scenarios[] & 4-archetype schema
│   ├── tour_schema_spec.md                 # Companion 3-column Live Tour tour.json specification & 3-skin DSL
│   ├── tour_author_prompt.md               # Live Tour authoring & real sourcePath verification protocol
│   ├── v7_parity_checklist.md              # Zero-omission 11-pillar acceptance checklist
│   ├── dossier_author_prompt.md            # Parallel 4-map dossier_author subagent protocol
│   ├── scenario_author_prompt.md           # Zero-skip scenario_author protocol (chained .mjs template + 4 hard gates)
│   └── annotator_prompt.md                 # Parallel code_annotator subagent protocol
├── examples/
│   ├── minimal_curriculum.example.json     # Minimal runnable 3-station + 3-layer Map 4 + round-trip edges + live scenario + 13-dossier example
│   └── minimal_tour.example.json           # Minimal runnable 3-column Live Tour reference example
└── tests/
    └── smoke_test.mjs                      # Zero-dependency end-to-end smoke & CDP regression suite
```

---

## Requirements

- **Node.js `>= 20`**: uses built-in `fetch` and `WebSocket` (zero npm dependencies)
- **Git**: used by `scan --github` shallow clone and commit metadata extraction
- **Microsoft Edge or Google Chrome**: required only when running `verify-html` automated CDP checks; the generated `.html` output runs 100% offline in any modern browser

## License

[MIT](./LICENSE)
