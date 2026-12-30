// Generic Standalone Single-File Interactive Live Tour HTML Renderer (repo-mastery-html)
// 100% repo-agnostic: faithful 3-column interactive simulator (Left Client <-> Middle Backend/Sub-Modules <-> Right Infra)
// Supports 3 data-driven left-panel skins: 'chat' | 'console' | 'cli', Light (default) & Dark themes,
// automatic/step-by-step/speed playback, mid-flight Stop & Checkpoint Resume, click-to-inspect source anchors,
// and 1-click hash deep-linking to the companion Mastery HTML.

function escapeScriptJson(obj) {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function escapeHtmlAttr(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderLiveTourHtml(TOUR) {
  const title = escapeHtmlAttr(TOUR.meta?.title || `${TOUR.meta?.projectName || 'Project'} · 项目总览动态导览`);
  const payloadJSON = escapeScriptJson(TOUR);

  return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="light">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${title}</title>
<style>
  :root {
    --bg: #f4f6fa;
    --bg-card: #ffffff;
    --bg-app: #fbfcfe;
    --bg-soft: #f4f6fa;
    --bg-hover: #eef4fc;
    --bg-panel: #fbfaff;
    --text: #2b3445;
    --text-strong: #1c2536;
    --text-muted: #6b7590;
    --text-dim: #8a94ab;
    --border: #d5dbe8;
    --border-soft: #e2e7f0;
    --border-panel: #cfd4e8;
    --fe-head: #2b6cb0;
    --fe-head-hover: #2c5282;
    --be-head: #7c5cbf;
    --be-title: #44337a;
    --inf-head: #2f855a;
    --hl-amber: #ffb020;
    --hl-amber-bg: #fff8e8;
    --hl-blue: #3182ce;
    --track-bg: #dfe4ee;
    --track-on: #ffd166;
    --dot-fwd: #d69e2e;
    --dot-back: #38a169;
    --log-bg: #1e2433;
    --log-text: #c7d2e5;
    --code-bg: #eef1f7;
    --th-bg: #f0f3f9;
    --uid-bg: #fff8e8; --uid-bd: #eccf9f; --uid-tx: #b7791f;
    --perm-bg: #f2fbf5; --perm-bd: #d8ecdf; --perm-tx: #2f855a;
    --citem-act-bg: #e3edfb; --citem-act-bd: #9dc2ee;
    --tool-bg: #f7fbf8; --tool-bd: #b7d8c4; --tool-tx: #276749;
    --chip-bg: #f7f9fc; --chip-bd: #cdd5e3;
    --cli-bg: #181e2c; --cli-text: #e2e8f0; --cli-prompt: #6ee7a0;
    /* Infra pastel card palettes */
    --inf-indigo-bg: #e8eaf6; --inf-indigo-bd: #9fa8da; --inf-indigo-tx: #283593;
    --inf-green-bg:  #e8f5e9; --inf-green-bd:  #a5d6a7; --inf-green-tx:  #1b5e20;
    --inf-orange-bg: #fff3e0; --inf-orange-bd: #ffcc80; --inf-orange-tx: #e65100;
    --inf-pink-bg:   #fce4ec; --inf-pink-bd:   #f48fb1; --inf-pink-tx:   #ad1457;
    --inf-teal-bg:   #e0f2f1; --inf-teal-bd:   #80cbc4; --inf-teal-tx:   #00695c;
    --inf-blue-bg:   #e3f2fd; --inf-blue-bd:   #90caf9; --inf-blue-tx:   #1565c0;
    --inf-slate-bg:  #eceff1; --inf-slate-bd:  #b0bec5; --inf-slate-tx:  #37474f;
  }

  [data-theme="dark"] {
    --bg: #0c1220;
    --bg-card: #131c2e;
    --bg-app: #0f1726;
    --bg-soft: #172236;
    --bg-hover: #1c2a44;
    --bg-panel: #161f33;
    --text: #dce5f2;
    --text-strong: #f3f7fc;
    --text-muted: #98a8c2;
    --text-dim: #7c8ca8;
    --border: #253450;
    --border-soft: #1f2d45;
    --border-panel: #2b3c5c;
    --fe-head: #1d4ed8;
    --fe-head-hover: #1e40af;
    --be-head: #6d28d9;
    --be-title: #c4b5fd;
    --inf-head: #047857;
    --hl-amber: #fbbf24;
    --hl-amber-bg: #2a2212;
    --hl-blue: #38bdf8;
    --track-bg: #253450;
    --track-on: #f59e0b;
    --dot-fwd: #fbbf24;
    --dot-back: #34d399;
    --log-bg: #080d17;
    --log-text: #cbd5e1;
    --code-bg: #1c2840;
    --th-bg: #182338;
    --uid-bg: #2a2212; --uid-bd: #854d0e; --uid-tx: #fde68a;
    --perm-bg: #0c261d; --perm-bd: #14532d; --perm-tx: #6ee7b7;
    --citem-act-bg: #172e52; --citem-act-bd: #3b82f6;
    --tool-bg: #0e241c; --tool-bd: #15803d; --tool-tx: #86efac;
    --chip-bg: #162238; --chip-bd: #2f4366;
    --cli-bg: #090e1a; --cli-text: #e2e8f0; --cli-prompt: #34d399;
    --inf-indigo-bg: #1a2140; --inf-indigo-bd: #5c6bc0; --inf-indigo-tx: #c5cae9;
    --inf-green-bg:  #10291b; --inf-green-bd:  #43a047; --inf-green-tx:  #a5d6a7;
    --inf-orange-bg: #2e1d0d; --inf-orange-bd: #fb8c00; --inf-orange-tx: #ffcc80;
    --inf-pink-bg:   #2d1322; --inf-pink-bd:   #ec407a; --inf-pink-tx:   #f8bbd0;
    --inf-teal-bg:   #0d2726; --inf-teal-bd:   #26a69a; --inf-teal-tx:   #80cbc4;
    --inf-blue-bg:   #10243d; --inf-blue-bd:   #42a5f5; --inf-blue-tx:   #90caf9;
    --inf-slate-bg:  #192231; --inf-slate-bd:  #64748b; --inf-slate-tx:  #cbd5e1;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }
  body {
    font-family: "Microsoft YaHei", "PingFang SC", -apple-system, BlinkMacSystemFont, sans-serif;
    background: var(--bg); color: var(--text); padding: 20px 14px 48px;
    transition: background 0.18s, color 0.18s;
  }
  .wrap { max-width: 1320px; margin: 0 auto; }

  .top-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 5px; }
  h1 { font-size: 21px; color: var(--text-strong); line-height: 1.3; }
  .top-actions { display: flex; align-items: center; gap: 7px; flex-shrink: 0; }
  .subtitle { color: var(--text-muted); font-size: 13px; margin-bottom: 12px; line-height: 1.68; }
  .subtitle b { color: var(--text-strong); }
  .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; }

  .ctl { display: flex; gap: 8px; align-items: center; margin-bottom: 11px; flex-wrap: wrap; }
  button.play, a.btn-link {
    background: var(--fe-head); color: #fff; border: none; border-radius: 8px;
    padding: 6px 14px; font-size: 12.5px; font-weight: 700; cursor: pointer;
    text-decoration: none; display: inline-flex; align-items: center; gap: 5px;
  }
  button.play:hover, a.btn-link:hover { background: var(--fe-head-hover); }
  button.ghost, a.ghost-link {
    background: var(--bg-card); color: var(--fe-head); border: 1.5px solid #9db4d4;
    border-radius: 8px; padding: 5px 12px; font-size: 12.2px; font-weight: 600;
    cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; gap: 5px;
    transition: background 0.14s, border-color 0.14s;
  }
  [data-theme="dark"] button.ghost, [data-theme="dark"] a.ghost-link { color: #7dd3fc; border-color: #36507a; }
  button.ghost:hover, a.ghost-link:hover { background: var(--bg-hover); }
  button.ghost.on { background: var(--fe-head); color: #fff; border-color: var(--fe-head); }
  button.ghost:disabled { opacity: 0.45; cursor: not-allowed; }
  .q { font-size: 12px; color: var(--text-muted); line-height: 1.55; }
  .q b { color: var(--text-strong); }
  .q code { font-family: Consolas, monospace; background: var(--code-bg); padding: 0 4px; border-radius: 4px; font-size: 11px; }

  /* ===== 3-Column Stage ===== */
  .stage { display: flex; align-items: stretch; gap: 0; }
  .colhead { font-size: 12.5px; font-weight: 700; text-align: center; padding: 7px 0; border-radius: 9px 9px 0 0; }
  .col { display: flex; flex-direction: column; min-width: 0; }
  .col .body { background: var(--bg-card); border: 1.5px solid var(--border); border-top: none; border-radius: 0 0 12px 12px; flex: 1; }

  /* Left Column: Interactive Client Simulator */
  .col-fe { width: 420px; flex: none; }
  .fe-h { background: var(--fe-head); color: #fff; }
  .col-fe .app { background: var(--bg-app); display: flex; flex-direction: column; height: 655px; flex: none; overflow: hidden; }
  .app-top { display: flex; align-items: center; gap: 7px; padding: 8px 11px; background: var(--bg-card); border-bottom: 1px solid var(--border-soft); }
  .app-title { font-size: 12.5px; font-weight: 700; color: var(--text-strong); flex: 1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .uid {
    font-size: 10px; font-family: Consolas, monospace; background: var(--uid-bg);
    border: 1px solid var(--uid-bd); color: var(--uid-tx); padding: 2px 6px; border-radius: 6px;
    display: none; white-space: nowrap; max-width: 145px; overflow: hidden; text-overflow: ellipsis;
  }
  .uid.show { display: inline-block; }
  select {
    font-size: 11.5px; padding: 4px 7px; border: 1px solid var(--border);
    border-radius: 7px; background: var(--bg-card); color: var(--text); max-width: 112px;
  }
  select.warn { border-color: #e53e3e; box-shadow: 0 0 0 2px rgba(229,62,62,0.28); }
  .perm {
    font-size: 10px; color: var(--perm-tx); background: var(--perm-bg);
    border-bottom: 1px solid var(--perm-bd); padding: 4px 11px; display: none;
    font-family: Consolas, monospace; line-height: 1.45;
  }
  .perm.show { display: block; }
  .app-main { display: flex; flex: 1; min-height: 0; overflow: hidden; }
  .conv { width: 122px; border-right: 1px solid var(--border-soft); background: var(--bg-soft); padding: 8px 6px; overflow-y: auto; flex: none; }
  .newc {
    width: 100%; font-size: 11px; padding: 5px 0; border: 1px dashed #9db4d4;
    background: var(--bg-card); color: var(--fe-head); border-radius: 7px; cursor: pointer; margin-bottom: 8px; font-weight: 600;
  }
  [data-theme="dark"] .newc { color: #7dd3fc; border-color: #3b598a; }
  .newc:hover { background: var(--bg-hover); }
  .citem {
    position: relative; font-size: 10.5px; line-height: 1.45; padding: 6px 7px;
    border-radius: 7px; color: var(--text-muted); margin-bottom: 5px; cursor: pointer; border: 1px solid transparent;
  }
  .citem:hover { background: var(--bg-hover); }
  .citem b { display: block; font-size: 11px; color: var(--text-strong); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-right: 13px; }
  .citem small { color: var(--text-dim); font-size: 9.5px; display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .citem.active { background: var(--citem-act-bg); border-color: var(--citem-act-bd); }
  .citem .del { position: absolute; right: 3px; top: 5px; display: none; color: var(--text-dim); font-size: 13px; padding: 0 4px; line-height: 1; }
  .citem:hover .del { display: block; }
  .citem .del:hover { color: #e53e3e; }
  .spin {
    display: inline-block; width: 7px; height: 7px; border: 1.5px solid #d69e2e;
    border-top-color: transparent; border-radius: 50%; animation: rot .8s linear infinite; margin-left: 3px;
  }
  @keyframes rot { to { transform: rotate(360deg); } }

  .chat { flex: 1; min-height: 0; overflow-y: auto; padding: 11px 10px 8px; }
  .app.skin-cli .chat { background: var(--cli-bg); color: var(--cli-text); font-family: Consolas, monospace; }
  .welcome { text-align: center; color: var(--text-dim); font-size: 11.5px; padding: 56px 14px 0; line-height: 1.9; }
  .msgs-stack { display: flex; flex-direction: column; align-items: flex-start; gap: 8px; width: 100%; }
  .msg { max-width: 93%; border-radius: 11px; padding: 7px 10px; font-size: 12px; line-height: 1.6; word-break: break-word; }
  .msg.user { background: var(--fe-head); color: #fff; align-self: flex-end; border-bottom-right-radius: 3px; }
  .app.skin-cli .msg.user { background: #1e293b; color: var(--cli-prompt); border: 1px solid #334155; align-self: stretch; max-width: 100%; border-radius: 7px; font-size: 11.5px; }
  .app.skin-console .msg.user { background: #1e4e8c; border-radius: 8px; align-self: stretch; max-width: 100%; font-size: 11.5px; }
  .msg.ai { background: var(--bg-card); border: 1px solid var(--border-soft); border-bottom-left-radius: 3px; width: 93%; }
  .app.skin-cli .msg.ai { background: #111827; border-color: #263248; color: #e2e8f0; width: 100%; max-width: 100%; border-radius: 7px; font-size: 11.2px; }
  .msg.tool { background: var(--tool-bg); border: 1px dashed var(--tool-bd); color: var(--tool-tx); border-bottom-left-radius: 3px; width: 92%; font-size: 11px; }
  .msg.tool b { display: block; font-size: 10px; color: #38a169; font-family: Consolas, monospace; margin-bottom: 2px; }
  .msg.sys { background: var(--uid-bg); border: 1px dashed var(--uid-bd); color: var(--uid-tx); font-size: 11px; max-width: 96%; }
  .msg.ai.old { opacity: 0.8; }
  .blk { margin: 2px 0; }
  .bdg { display: inline-block; font-size: 9px; padding: 0 5px; border-radius: 999px; margin-right: 5px; vertical-align: 1px; font-family: "Microsoft YaHei", sans-serif; white-space: nowrap; flex-shrink: 0; }
  .bdg.s { background: #e3f2e9; color: #2f855a; border: 1px solid #a9d6b8; }
  .bdg.n { background: #fdf3e0; color: #b7791f; border: 1px solid #eccf9f; }
  .bdg.i { background: #fde8e8; color: #c53030; border: 1px solid #f5b5b5; }
  [data-theme="dark"] .bdg.s { background: #0d2b1f; color: #6ee7b7; border-color: #166534; }
  [data-theme="dark"] .bdg.n { background: #2c200d; color: #fde68a; border-color: #854d0e; }
  [data-theme="dark"] .bdg.i { background: #331419; color: #fda4af; border-color: #9f1239; }
  .think { color: var(--text-dim); font-size: 11px; background: var(--bg-soft); border-radius: 7px; padding: 5px 7px; display: none; margin-bottom: 4px; }
  .app.skin-cli .think { background: #0b1120; color: #94a3b8; }
  .think.show { display: block; }
  .text { color: var(--text); display: none; }
  .text.show { display: block; }
  .app.skin-cli .text { color: #e2e8f0; }
  .chip { background: var(--chip-bg); border: 1px solid var(--chip-bd); border-left: 3px solid var(--be-head); border-radius: 7px; padding: 4px 7px; margin: 4px 0; font-size: 11px; }
  .chip b { color: var(--be-head); font-family: Consolas, monospace; }
  [data-theme="dark"] .chip b { color: #c4b5fd; }
  .chip .arg { color: var(--text-dim); font-family: Consolas, monospace; font-size: 10px; }
  .att {
    display: inline-flex; align-items: center; gap: 6px; background: var(--bg-card);
    border: 1.5px solid var(--fe-head); color: var(--fe-head); border-radius: 8px;
    padding: 5px 10px; font-size: 11.5px; margin-top: 5px; cursor: pointer; font-weight: 600;
  }
  [data-theme="dark"] .att { color: #7dd3fc; border-color: #38bdf8; }
  .att:hover { background: var(--bg-hover); }
  .wait { color: var(--text-dim); font-size: 11.5px; padding: 4px 2px; align-self: flex-start; }
  .wait i { font-style: normal; animation: blink 1s infinite; }
  @keyframes blink { 50% { opacity: 0.15; } }
  .inputbar { display: flex; gap: 6px; padding: 8px 10px; border-top: 1px solid var(--border-soft); background: var(--bg-card); align-items: center; }
  .cli-prefix { font-family: Consolas, monospace; font-weight: 800; color: var(--inf-head); font-size: 13px; display: none; }
  .app.skin-cli .cli-prefix { display: inline; }
  .inputbar input { flex: 1; min-width: 0; font-size: 12px; padding: 6px 9px; border: 1px solid var(--border); border-radius: 8px; background: var(--bg-card); color: var(--text); }
  .inputbar input:disabled { background: var(--bg-soft); opacity: 0.72; }
  .inputbar button { background: var(--fe-head); color: #fff; border: none; border-radius: 8px; padding: 6px 12px; font-size: 12px; font-weight: 600; cursor: pointer; min-width: 58px; white-space: nowrap; }
  .inputbar button.stop { background: #c53030; }
  .inputbar button.resume { display: none; background: var(--bg-card); color: var(--fe-head); border: 1.5px solid #9db4d4; min-width: auto; }
  [data-theme="dark"] .inputbar button.resume { color: #7dd3fc; border-color: #3b598a; }

  /* Gap 1: Transport Lanes */
  .pipe { width: 130px; display: flex; flex-direction: column; justify-content: center; gap: 44px; padding: 0 7px; flex: none; }
  .lane .lab { font-size: 10.5px; text-align: center; color: var(--text-dim); margin-bottom: 5px; white-space: nowrap; }
  .lane .track { height: 4px; background: var(--track-bg); border-radius: 2px; position: relative; }
  .lane .dot { position: absolute; top: -4px; left: 0; width: 12px; height: 12px; border-radius: 50%; background: #c2cadb; opacity: 0; }
  .lane.on .track { background: var(--track-on); }
  .lane.on .lab { color: var(--uid-tx); font-weight: 700; }
  .lane.on .dot { opacity: 1; background: var(--dot-fwd); animation: fly 1.05s linear infinite; }
  .lane.back.on .dot { animation: flyBack 1.05s linear infinite; background: var(--dot-back); }
  @keyframes fly { from { left: 0; } to { left: calc(100% - 12px); } }
  @keyframes flyBack { from { left: calc(100% - 12px); } to { left: 0; } }

  /* Middle Column: Backend Architecture & Sub-Modules */
  .col-be { flex: 1; min-width: 400px; }
  .be-h { background: var(--be-head); color: #fff; }
  .be-body { padding: 14px 12px; display: flex; flex-direction: column; gap: 0; justify-content: space-evenly; }
  .be-panel {
    background: var(--bg-panel); border: 1.5px solid var(--border-panel); border-radius: 9px;
    padding: 9px 12px; transition: all 0.3s; position: relative; cursor: pointer;
  }
  .be-panel:hover { border-color: var(--be-head); }
  .be-panel h4 { font-size: 12.5px; color: var(--be-title); margin-bottom: 3px; }
  .be-panel p { font-size: 10.5px; color: var(--text-muted); line-height: 1.52; }
  .be-panel p b { color: var(--text-strong); }
  .be-panel .tag {
    position: absolute; top: -8px; right: 8px; font-size: 9px; background: var(--text-dim);
    color: #fff; padding: 1px 7px; border-radius: 999px; font-weight: 600;
  }
  .be-panel.hl { box-shadow: 0 0 0 3px var(--hl-amber); border-color: var(--hl-amber); background: var(--hl-amber-bg); }
  .be-panel.inspected { outline: 2px solid var(--fe-head); outline-offset: 2px; }
  .stage.playing .be-panel { opacity: 0.32; }
  .stage.playing .be-panel.hl { opacity: 1; }
  .connector { text-align: center; color: var(--text-dim); font-size: 11px; line-height: 1.35; user-select: none; }
  .be-subs { display: grid; gap: 8px; margin: 6px 0; }
  .be-subs .be-panel { padding: 9px 9px 8px; }
  .be-subs .be-panel h4 { font-size: 11.2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .be-subs .be-panel p { font-size: 9.8px; }
  .tone-emerald h4 { color: #2f855a; } [data-theme="dark"] .tone-emerald h4 { color: #6ee7b7; }
  .tone-amber h4   { color: #c05621; } [data-theme="dark"] .tone-amber h4   { color: #fbbf24; }
  .tone-blue h4    { color: #2b6cb0; } [data-theme="dark"] .tone-blue h4    { color: #7dd3fc; }
  .tone-purple h4  { color: #6b46c1; } [data-theme="dark"] .tone-purple h4  { color: #c4b5fd; }
  .tone-rose h4    { color: #c53030; } [data-theme="dark"] .tone-rose h4    { color: #fda4af; }
  .sst {
    position: absolute; top: -8px; right: 5px; font-size: 8.5px; padding: 1px 6px;
    border-radius: 999px; background: var(--border-soft); color: var(--text-muted); font-family: Consolas, monospace; font-weight: 700;
  }
  .sst.running { background: #fdf3e0; color: #b7791f; border: 1px solid #eccf9f; }
  .sst.completed { background: #e3f2e9; color: #2f855a; border: 1px solid #a9d6b8; }
  .sst.failed { background: #fde8e8; color: #c53030; border: 1px solid #f5b5b5; }
  [data-theme="dark"] .sst.running { background: #2c200d; color: #fde68a; border-color: #854d0e; }
  [data-theme="dark"] .sst.completed { background: #0d2b1f; color: #6ee7b7; border-color: #166534; }
  [data-theme="dark"] .sst.failed { background: #331419; color: #fda4af; border-color: #9f1239; }

  /* Gap 2: Infra Protocol Labels */
  .pipe2 { width: 82px; flex: none; display: flex; flex-direction: column; justify-content: space-around; padding: 0 3px; }
  .plink { font-size: 9.5px; color: var(--text-dim); text-align: center; line-height: 1.4; }

  /* Right Column: External Infrastructure */
  .col-inf { width: 244px; flex: none; }
  .inf-h { background: var(--inf-head); color: #fff; }
  .inf-body { padding: 10px 10px; display: flex; flex-direction: column; justify-content: space-around; gap: 8px; }
  .infcard {
    border-radius: 9px; padding: 10px 10px; font-size: 10.6px; line-height: 1.52;
    border: 1.5px solid; transition: all 0.3s; cursor: pointer;
  }
  .infcard b { display: block; font-size: 11.5px; margin-bottom: 1px; }
  .s-indigo { background: var(--inf-indigo-bg); border-color: var(--inf-indigo-bd); color: var(--inf-indigo-tx); }
  .s-green  { background: var(--inf-green-bg);  border-color: var(--inf-green-bd);  color: var(--inf-green-tx); }
  .s-orange { background: var(--inf-orange-bg); border-color: var(--inf-orange-bd); color: var(--inf-orange-tx); }
  .s-pink   { background: var(--inf-pink-bg);   border-color: var(--inf-pink-bd);   color: var(--inf-pink-tx); }
  .s-teal   { background: var(--inf-teal-bg);   border-color: var(--inf-teal-bd);   color: var(--inf-teal-tx); }
  .s-blue   { background: var(--inf-blue-bg);   border-color: var(--inf-blue-bd);   color: var(--inf-blue-tx); }
  .s-slate  { background: var(--inf-slate-bg);  border-color: var(--inf-slate-bd);  color: var(--inf-slate-tx); }
  .infcard.hl { box-shadow: 0 0 0 3px var(--hl-blue); transform: translateX(-4px); }
  .infcard.inspected { outline: 2px solid var(--fe-head); outline-offset: 2px; }
  .stage.playing .infcard { opacity: 0.4; }
  .stage.playing .infcard.hl { opacity: 1; }

  /* Compact Click-to-Inspect Source Anchor Strip */
  .peek-bar {
    display: none; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
    margin-top: 10px; padding: 7px 12px; border-radius: 9px;
    background: var(--bg-card); border: 1.5px solid var(--hl-blue); font-size: 12px;
  }
  .peek-bar.show { display: flex; }
  .peek-left { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; min-width: 0; }
  .peek-code {
    font-family: Consolas, monospace; font-size: 11px; padding: 2px 7px; border-radius: 5px;
    background: var(--code-bg); color: var(--fe-head); font-weight: 700;
  }
  [data-theme="dark"] .peek-code { color: #7dd3fc; }

  /* Event Log & Bottom Reference Notes */
  .log {
    margin-top: 11px; background: var(--log-bg); color: var(--log-text); border-radius: 10px;
    padding: 11px 12px; font-family: Consolas, monospace; font-size: 11.4px;
    height: 148px; overflow-y: auto; line-height: 1.68; white-space: pre-wrap;
    border: 1px solid var(--border);
  }
  .log .ev-info { color: #8fb6f0; }
  .log .ev-ok   { color: #6ee7a0; }
  .log .ev-warn { color: #ffd166; }
  .log .ev-dim  { color: #6e7d9b; }
  .log .ev-err  { color: #ff8a8a; }

  .notes { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px; }
  .note { background: var(--bg-card); border: 1.5px solid var(--border); border-radius: 12px; padding: 14px; }
  .note h2 { font-size: 14px; color: var(--text-strong); margin-bottom: 8px; }
  .note table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
  .note th, .note td { border: 1px solid var(--border-soft); padding: 4px 7px; text-align: left; line-height: 1.45; }
  .note th { background: var(--th-bg); color: var(--text-strong); }
  .note ul { font-size: 12px; line-height: 1.78; padding-left: 18px; }
  .note li { margin-bottom: 3px; }
  .note code { font-family: Consolas, monospace; background: var(--code-bg); padding: 0 4px; border-radius: 4px; font-size: 10.5px; }

  .nav { display: flex; gap: 7px; flex-wrap: wrap; align-items: center; margin-top: 14px; font-size: 12px; color: var(--text-muted); }
  .nav a {
    text-decoration: none; background: var(--bg-card); border: 1px solid var(--border);
    color: var(--fe-head); padding: 5px 10px; border-radius: 7px; font-weight: 600;
  }
  [data-theme="dark"] .nav a { color: #7dd3fc; }
  .nav a:hover { background: var(--bg-hover); border-color: #9db4d4; }
</style>
</head>
<body>
<div class="wrap" id="appRoot"></div>

<script>
const TOUR = ${payloadJSON};

const $ = (id) => document.getElementById(id);
function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const LP = TOUR.leftPanel || {};
const SKIN = (LP.mode === 'console' || LP.mode === 'cli') ? LP.mode : 'chat';
const USERS_MAP = {};
(TOUR.identities || []).forEach(u => { USERS_MAP[String(u.id)] = u; });

const state = {
  curUser: null,
  curItem: null,
  itemSeq: Math.max(100, ...(TOUR.initialItems || []).map(x => Number(x.id) || 0)) + 1,
  items: (TOUR.initialItems || []).map(x => ({ ...x, running: false })),
  bubble: null,
  queue: [],
  running: false,
  sending: false,
  stepMode: false,
  waitingStep: false,
  speedMult: 1,
  runTimer: null,
  typers: [],
  delayedTimers: [],
  lastInput: LP.sampleInput || '',
  inspectedId: null,
};

function renderShell() {
  const m = TOUR.meta || {};
  const lanes = TOUR.lanes || {};
  const be = TOUR.backend || {};
  const inf = TOUR.infra || {};
  const notes = TOUR.notes || {};
  const layers = be.layers || [];
  const subgrid = be.subgrid || [];
  const subAfter = be.subgridAfterLayerId || (layers[Math.min(2, layers.length - 1)]?.id || '');

  const beLayersHtml = layers.map((ly, idx) => {
    const connBefore = idx > 0 ? '<div class="connector">▼</div>' : '';
    const card = \`<div class="be-panel" id="\${esc(ly.id)}" data-card-id="\${esc(ly.id)}">
      \${ly.tag ? \`<span class="tag">\${esc(ly.tag)}</span>\` : ''}
      <h4>\${esc(ly.title)}</h4>
      <p>\${ly.desc || ''}</p>
    </div>\`;
    let subsHtml = '';
    if (subgrid.length && ly.id === subAfter) {
      const cols = Math.min(4, Math.max(2, subgrid.length));
      subsHtml = \`<div class="be-subs" style="grid-template-columns:repeat(\${cols}, minmax(0, 1fr))">\${subgrid.map(sg => \`
        <div class="be-panel tone-\${esc(sg.tone || 'blue')}" id="\${esc(sg.id)}" data-card-id="\${esc(sg.id)}">
          <span class="sst" id="ss-\${esc(sg.id)}">\${esc(sg.initialStatus || 'idle')}</span>
          <h4>\${esc(sg.title)}</h4>
          <p>\${sg.desc || ''}</p>
        </div>\`).join('')}</div>\`;
    }
    return connBefore + card + subsHtml;
  }).join('');

  const infLinksHtml = (lanes.infraLinks || ['读写 ↘', '检索 ↘', '查询 ↘']).map(l => \`<div class="plink">\${esc(l)}</div>\`).join('');
  const infCardsHtml = (inf.cards || []).map(c => \`
    <div class="infcard s-\${esc(c.tone || 'indigo')}" id="\${esc(c.id)}" data-card-id="\${esc(c.id)}">
      <b>\${esc(c.title)}</b>\${c.desc || ''}
    </div>\`).join('');

  const identOpts = (TOUR.identities || []).map(u => \`<option value="\${esc(u.id)}">\${esc(u.name)}</option>\`).join('');
  const actionRows = (notes.actionTable || []).map(r => \`<tr><td>\${r[0] || ''}</td><td><code>\${esc(r[1] || '')}</code></td><td>\${r[2] || ''}</td></tr>\`).join('');
  const bulletRows = (notes.designBullets || []).map(b => \`<li>\${b}</li>\`).join('');
  const bottomLinksHtml = (TOUR.bottomLinks || []).length
    ? \`<div class="nav"><span>直达源码精读：</span>\${TOUR.bottomLinks.map(l => \`<a href="\${esc(l.href)}" \${l.newTab ? 'target="_blank"' : ''}>\${esc(l.label)}</a>\`).join('')}</div>\`
    : '';
  const masteryLinkBtn = m.masteryHref
    ? \`<a class="btn-link" href="\${esc(m.masteryHref)}">\${esc(m.masteryLabel || '📖 打开源码精读系统')}</a>\`
    : '';

  $('appRoot').innerHTML = \`
    <div class="top-row">
      <h1>\${esc(m.title || '项目总览动态导览')}</h1>
      <div class="top-actions">
        \${masteryLinkBtn}
        <button class="ghost" id="btnTheme" title="切换深浅色主题">🌙 深色</button>
      </div>
    </div>
    <div class="subtitle">\${m.subtitle || ''}</div>

    <div class="ctl">
      <button class="ghost" id="btnAuto">▶ 自动演示一遍</button>
      <button class="ghost" id="btnStepMode" title="开启后每步自动暂停，按「下一步 ▶」逐帧细看">⏭ 单步模式</button>
      <button class="play" id="btnStepNext" style="display:none">下一步 ▶</button>
      <button class="ghost" id="btnSpeed" title="切换演示速度">⏱ 1×</button>
      <button class="ghost" id="btnReset">↺ 清空重来</button>
      \${m.ctlHint ? \`<span class="q">\${m.ctlHint}</span>\` : ''}
    </div>

    <div class="stage" id="stage">
      <div class="col col-fe">
        <div class="colhead fe-h">\${esc(LP.columnTitle || '🖥 前端页面（浏览器）')}</div>
        <div class="body app skin-\${SKIN}" id="feApp">
          <div class="app-top">
            <span class="app-title">\${esc(LP.appTitle || (m.projectName || '交互沙盘'))}</span>
            <span class="uid" id="uidBadge"></span>
            <select id="userSel">
              <option value="">\${esc(LP.identityPlaceholder || '选择身份…')}</option>
              \${identOpts}
            </select>
          </div>
          <div class="perm" id="permLine"></div>
          <div class="app-main">
            <div class="conv" id="convList"></div>
            <div class="chat" id="chat">
              <div class="welcome" id="welcome">\${(LP.welcomeLines || []).map(esc).join('<br>')}</div>
              <div class="msgs-stack" id="msgs"></div>
            </div>
          </div>
          <div class="inputbar">
            <span class="cli-prefix">$</span>
            <input id="inp" placeholder="\${esc(LP.inputPlaceholder || '输入指令或问题，回车发送…')}">
            <button id="btnResume" class="resume">\${esc(LP.resumeLabel || '↻ 继续执行')}</button>
            <button id="btnSend">\${esc(LP.sendLabel || '发送')}</button>
          </div>
        </div>
      </div>

      <div class="pipe">
        <div class="lane" id="laneHttp">
          <div class="lab">\${esc(lanes.forwardLabel || 'HTTP 请求 ▶')}</div>
          <div class="track"><div class="dot"></div></div>
        </div>
        <div class="lane back" id="laneSse">
          <div class="lab">\${esc(lanes.backwardLabel || '◀ SSE 事件流')}</div>
          <div class="track"><div class="dot"></div></div>
        </div>
      </div>

      <div class="col col-be">
        <div class="colhead be-h">\${esc(be.columnTitle || '⚙ 后端架构处理链')}</div>
        <div class="body be-body">\${beLayersHtml}</div>
      </div>

      <div class="pipe2">\${infLinksHtml}</div>

      <div class="col col-inf">
        <div class="colhead inf-h">\${esc(inf.columnTitle || '🗄 外部基础设施')}</div>
        <div class="body inf-body">\${infCardsHtml}</div>
      </div>
    </div>

    <div class="peek-bar" id="sourcePeekBar">
      <div class="peek-left">
        <strong id="peekTitle">—</strong>
        <span class="peek-code" id="peekSource">—</span>
      </div>
      <div style="display:flex;gap:6px;align-items:center">
        <a class="btn-link" id="peekJumpLink" href="#" style="display:none;padding:4px 10px;font-size:11.5px">↗ 去源码精读</a>
        <button class="ghost" id="btnClosePeek" style="padding:3px 9px;font-size:11px">✕</button>
      </div>
    </div>

    <div class="log" id="log"><span class="ev-dim">// 事件日志：你在左边做的每一步，中间调了哪个模块、右边碰了哪个存储，都记在这里……</span></div>

    <div class="notes">
      <div class="note">
        <h2>\${esc(notes.actionTitle || '页面动作 ↔ 接口 ↔ 存储')}</h2>
        <table>
          <tr>\${(notes.actionHeaders || ['左列动作', '接口', '右边碰到']).map(h => \`<th>\${esc(h)}</th>\`).join('')}</tr>
          \${actionRows}
        </table>
      </div>
      <div class="note">
        <h2>\${esc(notes.designTitle || '核心贯穿设计 · 事件协议')}</h2>
        <ul>\${bulletRows}</ul>
      </div>
    </div>
    \${bottomLinksHtml}
  \`;
}

// ===== Card Source Inspection =====
const CARD_LOOKUP = {};
(TOUR.backend?.layers || []).forEach(c => { CARD_LOOKUP[c.id] = c; });
(TOUR.backend?.subgrid || []).forEach(c => { CARD_LOOKUP[c.id] = c; });
(TOUR.infra?.cards || []).forEach(c => { CARD_LOOKUP[c.id] = c; });

function inspectCard(cardId) {
  const card = CARD_LOOKUP[cardId];
  if (!card) return;
  document.querySelectorAll('.inspected').forEach(el => el.classList.remove('inspected'));
  const el = $(cardId);
  if (el) el.classList.add('inspected');
  state.inspectedId = cardId;
  $('peekTitle').textContent = card.title || cardId;
  $('peekSource').textContent = card.sourceAnchor || card.sourcePath || '架构组件';
  const link = $('peekJumpLink');
  if (TOUR.meta?.masteryHref && card.masteryHash) {
    link.href = TOUR.meta.masteryHref + card.masteryHash;
    link.style.display = 'inline-flex';
  } else if (TOUR.meta?.masteryHref) {
    link.href = TOUR.meta.masteryHref;
    link.style.display = 'inline-flex';
  } else {
    link.style.display = 'none';
  }
  $('sourcePeekBar').classList.add('show');
}

// ===== Template Variable Interpolation =====
function tpl(str, ctx = {}) {
  const u = USERS_MAP[String(ctx.userId ?? state.curUser ?? '')] || {};
  const it = itemById(ctx.itemId ?? state.curItem) || {};
  const inp = String(ctx.input ?? state.lastInput ?? LP.sampleInput ?? '');
  const map = {
    userId: String(ctx.userId ?? state.curUser ?? '?'),
    userName: u.name || '',
    userRole: u.role || '',
    userScope: u.scope || '',
    itemId: String(ctx.itemId ?? state.curItem ?? '?'),
    itemTitle: it.title || '',
    input: inp,
    inputShort: inp.length > 16 ? inp.slice(0, 16) + '…' : inp,
  };
  return String(str || '').replace(/\\{\\{(\\w+)\\}\\}/g, (_, k) => (k in map ? map[k] : ''));
}

// ===== UI Primitives =====
function pushLog(t, cls) {
  const d = document.createElement('div');
  if (cls) d.className = cls;
  d.textContent = t;
  $('log').appendChild(d);
  $('log').scrollTop = $('log').scrollHeight;
}
function scrollChat() { const c = $('chat'); if (c) c.scrollTop = c.scrollHeight; }
function hlEl(id) { const e = $(id); if (e) e.classList.add('hl'); }
function clearHl() {
  document.querySelectorAll('.be-panel.hl, .infcard.hl').forEach(el => el.classList.remove('hl'));
  $('laneHttp')?.classList.remove('on');
  $('laneSse')?.classList.remove('on');
}
function showResume() { const b = $('btnResume'); if (b && (TOUR.flows?.onResume || []).length) b.style.display = 'inline-block'; }
function hideResume() { const b = $('btnResume'); if (b) b.style.display = 'none'; }
function setSubStatus(id, st) {
  const e = $('ss-' + id);
  if (!e) return;
  e.className = 'sst ' + (st === 'idle' ? '' : st);
  e.textContent = st;
}
function hideWelcome() { const w = $('welcome'); if (w) w.style.display = 'none'; }
function showWelcome(html) { const w = $('welcome'); if (w) { w.style.display = ''; w.innerHTML = html; } }
function showWait() {
  hideWait();
  const d = document.createElement('div');
  d.className = 'wait'; d.id = 'waitEl';
  d.innerHTML = esc(LP.waitText || '正在处理') + '<i>…</i>';
  $('msgs').appendChild(d); scrollChat();
}
function hideWait() { const w = $('waitEl'); if (w) w.remove(); }
function addUserBubble(t) {
  const d = document.createElement('div');
  d.className = 'msg user';
  d.textContent = SKIN === 'cli' ? '$ ' + t : t;
  $('msgs').appendChild(d); scrollChat();
}
function newAiBubble() {
  const w = document.createElement('div');
  w.className = 'msg ai';
  w.innerHTML = '<div class="blk think"><span class="bdg s">流式</span><span class="tk"></span></div>'
    + '<div class="blk text"><span class="bdg s">流式</span><span class="tx"></span></div>'
    + '<div class="chips"></div>';
  $('msgs').appendChild(w); scrollChat();
  state.bubble = {
    w,
    th: w.querySelector('.tk'),
    thBox: w.querySelector('.think'),
    tx: w.querySelector('.tx'),
    txBox: w.querySelector('.text'),
    chips: w.querySelector('.chips'),
  };
  return state.bubble;
}
function typeInto(boxEl, spanEl, text, speed, cb) {
  boxEl.classList.add('show');
  let i = 0;
  const ms = Math.max(6, Math.round((speed || 22) / state.speedMult));
  const iv = setInterval(() => {
    spanEl.textContent += text.charAt(i);
    i++; scrollChat();
    if (i >= text.length) {
      clearInterval(iv);
      const idx = state.typers.indexOf(iv);
      if (idx >= 0) state.typers.splice(idx, 1);
      if (cb) cb();
    }
  }, ms);
  state.typers.push(iv);
}
function typeInput(text, cb) {
  const inp = $('inp'); inp.value = '';
  let i = 0;
  const ms = Math.max(12, Math.round(38 / state.speedMult));
  const iv = setInterval(() => {
    inp.value += text.charAt(i);
    i++;
    if (i >= text.length) {
      clearInterval(iv);
      const idx = state.typers.indexOf(iv);
      if (idx >= 0) state.typers.splice(idx, 1);
      if (cb) scheduleDelay(cb, 260);
    }
  }, ms);
  state.typers.push(iv);
}
function scheduleDelay(fn, ms) {
  const t = setTimeout(() => {
    const idx = state.delayedTimers.indexOf(t);
    if (idx >= 0) state.delayedTimers.splice(idx, 1);
    fn();
  }, Math.max(40, Math.round(ms / state.speedMult)));
  state.delayedTimers.push(t);
}
function addChip(box, name, arg) {
  if (!box) box = newAiBubble().chips;
  const d = document.createElement('div');
  d.className = 'chip';
  d.innerHTML = '<span class="bdg n">非流式</span>🔧 调用 <b>' + esc(name) + '</b> <span class="arg">' + esc(arg || '') + '</span>';
  box.appendChild(d); scrollChat();
}
function addToolResult(name, text) {
  const d = document.createElement('div');
  d.className = 'msg tool';
  d.innerHTML = '<span class="bdg n">非流式</span><b>role=tool · ' + esc(name) + '</b>' + esc(text);
  $('msgs').appendChild(d); scrollChat();
}
function addSysNotice(text) {
  const d = document.createElement('div');
  d.className = 'msg sys';
  d.textContent = text;
  $('msgs').appendChild(d); scrollChat();
}
function addAttachment(box, name, downloadLog) {
  if (!box) box = newAiBubble().chips;
  const d = document.createElement('div');
  d.className = 'att';
  d.innerHTML = '⬇ ' + esc(name) + ' <span class="bdg n">非流式</span>';
  d.addEventListener('click', () => {
    pushLog(tpl(downloadLog || ('[前端] 下载产物 → ' + name)), 'ev-info');
  });
  box.appendChild(d); scrollChat();
}

// ===== Sidebar Items =====
function itemById(id) { return state.items.find(x => String(x.id) === String(id)) || null; }
function renderItems() {
  const kind = LP.itemKindLabel || '会话';
  let html = \`<button class="newc" id="btnNewItem">\${esc(LP.newItemLabel || '＋ 新建会话')}</button>\`;
  state.items.forEach(c => {
    const act = String(state.curItem) === String(c.id) ? ' active' : '';
    html += \`<div class="citem\${act}" data-open-item="\${esc(c.id)}">
      <span class="del" data-del-item="\${esc(c.id)}">×</span>
      <b>\${esc(c.title)}</b>
      <small>\${esc(kind)} \${esc(c.id)} · \${esc(c.time || '')}\${c.running ? '<i class="spin"></i> 运行中' : ''}</small>
    </div>\`;
  });
  $('convList').innerHTML = html;
  $('btnNewItem')?.addEventListener('click', onNewItem);
  $('convList').querySelectorAll('[data-open-item]').forEach(el => {
    el.addEventListener('click', () => onOpenItem(el.dataset.openItem));
  });
  $('convList').querySelectorAll('[data-del-item]').forEach(el => {
    el.addEventListener('click', (e) => { e.stopPropagation(); onDeleteItem(el.dataset.delItem); });
  });
}
function markItemRunning(id, on) { const c = itemById(id); if (c) { c.running = on; renderItems(); } }
function markItemTitle(id, title, time, onlyIfDefault) {
  const c = itemById(id);
  if (!c) return;
  if (onlyIfDefault && c.title !== (LP.newItemDefaultTitle || '新对话')) return;
  c.title = title;
  if (time) c.time = time;
  renderItems();
}

// ===== Declarative UI Action Interpreter =====
function runUiActions(actions, ctx) {
  (actions || []).forEach(a => {
    if (!a || !a.type) return;
    const t = a.type;
    if (t === 'showIdentityBadge') {
      const u = USERS_MAP[String(ctx.userId ?? state.curUser ?? '')];
      if (u) {
        const b = $('uidBadge');
        b.textContent = (LP.identityHeaderName || 'X-User-ID') + ': ' + u.id + ' · ' + u.name;
        b.classList.add('show');
      }
    } else if (t === 'showPermLine') {
      const u = USERS_MAP[String(ctx.userId ?? state.curUser ?? '')];
      if (u) {
        const p = $('permLine');
        p.textContent = u.permText || ('当前角色 ' + u.role + ' · 范围：' + u.scope);
        p.classList.add('show');
      }
    } else if (t === 'createItemReady') {
      renderItems(); $('msgs').innerHTML = ''; state.bubble = null;
      showWelcome(esc(LP.newItemWelcome || '新会话已建立，直接输入即可开始'));
      scrollChat();
    } else if (t === 'openItemHistory') {
      const c = itemById(ctx.itemId ?? state.curItem);
      $('msgs').innerHTML = ''; state.bubble = null; hideWelcome();
      if (c && c.history) {
        const d = document.createElement('div'); d.className = 'msg ai old'; d.textContent = c.history;
        $('msgs').appendChild(d);
      }
      scrollChat();
    } else if (t === 'removeItemDone') {
      const delId = String(ctx.itemId ?? '');
      state.items = state.items.filter(x => String(x.id) !== delId);
      if (String(state.curItem) === delId) {
        state.curItem = null; $('msgs').innerHTML = ''; state.bubble = null; hideResume();
        showWelcome((LP.welcomeLines || []).map(esc).join('<br>'));
      }
      renderItems();
    } else if (t === 'userBubble') {
      hideWelcome(); addUserBubble(tpl(a.text || '{{input}}', ctx));
    } else if (t === 'showWait') {
      showWait();
    } else if (t === 'hideWait') {
      hideWait();
    } else if (t === 'newAiBubble') {
      newAiBubble();
    } else if (t === 'typeThinking') {
      const b = state.bubble || newAiBubble();
      typeInto(b.thBox, b.th, tpl(a.text || '', ctx), a.speed || 20);
    } else if (t === 'typeText') {
      const b = state.bubble || newAiBubble();
      typeInto(b.txBox, b.tx, tpl(a.text || '', ctx), a.speed || 20, () => {
        if (a.afterChip) {
          scheduleDelay(() => addChip(b.chips, tpl(a.afterChip.name, ctx), tpl(a.afterChip.arg || '', ctx)), a.afterChip.delay || 200);
        }
      });
    } else if (t === 'toolChip') {
      const exec = () => {
        const b = state.bubble || newAiBubble();
        addChip(b.chips, tpl(a.name, ctx), tpl(a.arg || '', ctx));
      };
      if (a.delay) scheduleDelay(exec, a.delay); else exec();
    } else if (t === 'toolResult') {
      const exec = () => {
        addToolResult(tpl(a.name, ctx), tpl(a.text, ctx));
        if (a.subStatusAfter) setSubStatus(a.subStatusAfter.id, a.subStatusAfter.status);
      };
      if (a.delay) scheduleDelay(exec, a.delay); else exec();
    } else if (t === 'sysNotice') {
      addSysNotice(tpl(a.text, ctx));
    } else if (t === 'attachment') {
      const b = state.bubble || newAiBubble();
      addAttachment(b.chips, tpl(a.name, ctx), a.downloadLog);
    } else if (t === 'setSubStatus') {
      setSubStatus(a.id, a.status);
    } else if (t === 'updateItemTitle') {
      markItemTitle(ctx.itemId ?? state.curItem, tpl(a.title, ctx), tpl(a.time || '', ctx), Boolean(a.onlyIfDefault));
    } else if (t === 'finishRun') {
      markItemRunning(ctx.itemId ?? state.curItem, false);
      state.sending = false;
      $('btnSend').textContent = LP.sendLabel || '发送';
      $('btnSend').classList.remove('stop');
      $('inp').disabled = false;
      hideResume();
    }
  });
}

// ===== Queue Engine (Supports Auto & Step-by-Step + Speed) =====
function enqueueSteps(rawSteps, ctx = {}) {
  const mapped = (rawSteps || []).map(s => ({ ...s, _ctx: { ...ctx } }));
  state.queue = state.queue.concat(mapped);
  if (!state.running && !state.waitingStep) nextStep();
}

function nextStep() {
  if (!state.queue.length) {
    state.running = false;
    state.waitingStep = false;
    $('btnStepNext').style.display = 'none';
    $('stage').classList.remove('playing');
    clearHl();
    if (state.sending) {
      state.sending = false;
      $('btnSend').textContent = LP.sendLabel || '发送';
      $('btnSend').classList.remove('stop');
      $('inp').disabled = false;
      markItemRunning(state.curItem, false);
    }
    return;
  }
  state.running = true;
  state.waitingStep = false;
  $('btnStepNext').style.display = 'none';
  $('stage').classList.add('playing');
  const s = state.queue.shift();
  clearHl();
  (s.be || []).forEach(hlEl);
  (s.inf || []).forEach(hlEl);
  if (s.lane === 'forward' || s.lane === 'http') $('laneHttp').classList.add('on');
  if (s.lane === 'backward' || s.lane === 'sse') $('laneSse').classList.add('on');
  if (s.subStatus) Object.entries(s.subStatus).forEach(([k, v]) => setSubStatus(k, v));
  if (s.ui) runUiActions(s.ui, s._ctx);
  if (s.act) s.act();
  if (s.log) pushLog(tpl(s.log, s._ctx), s.c || 'ev-info');

  clearTimeout(state.runTimer);
  if (state.stepMode && state.queue.length > 0) {
    state.waitingStep = true;
    $('btnStepNext').style.display = 'inline-flex';
  } else {
    const dur = Math.max(260, Math.round((s.dur || 1400) / state.speedMult));
    state.runTimer = setTimeout(nextStep, dur);
  }
}

// ===== User Event Handlers =====
function warnPickUser() {
  $('userSel').classList.add('warn');
  pushLog(LP.identityWarnLog || '[提示] 请先选择身份再操作', 'ev-err');
}
function onUserChange() {
  const v = $('userSel').value;
  if (!v) return;
  $('userSel').classList.remove('warn');
  state.curUser = v;
  enqueueSteps(TOUR.flows?.onIdentity || [], { userId: v });
}
function onNewItem() {
  if (state.sending) { pushLog('[提示] 运行中，请先点击停止再切换', 'ev-warn'); return; }
  if (LP.requireIdentity !== false && !state.curUser) { warnPickUser(); return; }
  hideResume();
  const id = state.itemSeq++;
  state.items.push({ id, title: LP.newItemDefaultTitle || '新对话', time: '刚刚', running: false, history: '' });
  state.curItem = id;
  enqueueSteps(TOUR.flows?.onCreate || [], { userId: state.curUser, itemId: id });
}
function onOpenItem(id) {
  if (state.sending) { pushLog('[提示] 运行中，请先点击停止再切换', 'ev-warn'); return; }
  hideResume();
  state.curItem = id;
  renderItems();
  enqueueSteps(TOUR.flows?.onOpen || [], { userId: state.curUser, itemId: id });
}
function onDeleteItem(id) {
  if (state.sending && String(state.curItem) === String(id)) { pushLog('[提示] 该项正在运行中，请先按停止再删除', 'ev-warn'); return; }
  enqueueSteps(TOUR.flows?.onDelete || [], { userId: state.curUser, itemId: id });
}
function onSendClick() { if (state.sending) onStop(); else onSend(); }
function onSend() {
  if (LP.requireIdentity !== false && !state.curUser) { warnPickUser(); return; }
  if (state.sending) return;
  if (!state.curItem) { pushLog('[提示] 请先新建或点开左侧条目', 'ev-warn'); return; }
  const q = $('inp').value.trim() || LP.sampleInput || '';
  $('inp').value = '';
  doRun(q);
}
function doRun(q) {
  state.lastInput = q;
  state.sending = true;
  hideResume();
  $('btnSend').textContent = LP.stopLabel || '■ 停止';
  $('btnSend').classList.add('stop');
  $('inp').disabled = true;
  markItemRunning(state.curItem, true);
  enqueueSteps(TOUR.flows?.onRun || [], { userId: state.curUser, itemId: state.curItem, input: q });
}
function onStop() {
  if (!state.sending) return;
  clearTimeout(state.runTimer);
  state.typers.forEach(clearInterval); state.typers = [];
  state.delayedTimers.forEach(clearTimeout); state.delayedTimers = [];
  state.queue = []; state.running = false; state.waitingStep = false; state.sending = false;
  $('btnStepNext').style.display = 'none';
  hideWait();
  const stCfg = TOUR.flows?.onStop || {};
  if (state.bubble && state.bubble.th && !state.bubble.thBox.querySelector('.intr')) {
    const s = document.createElement('span');
    s.className = 'bdg i intr';
    s.textContent = stCfg.interruptedBadge || 'interrupted';
    state.bubble.thBox.appendChild(s);
  }
  addSysNotice(tpl(stCfg.sysText || '⏹ 已停止执行（interrupted）', { itemId: state.curItem }));
  markItemRunning(state.curItem, false);
  $('btnSend').textContent = LP.sendLabel || '发送';
  $('btnSend').classList.remove('stop');
  $('inp').disabled = false;
  $('stage').classList.remove('playing');
  clearHl();
  if (stCfg.enableResume !== false && (TOUR.flows?.onResume || []).length) showResume();
  pushLog(tpl(stCfg.log || '[前端] 点击停止 → 中断当前执行并回收租约', { itemId: state.curItem, userId: state.curUser }), 'ev-err');
}
function onResumeClick() {
  if (state.sending || !state.curItem) return;
  const resumeSteps = TOUR.flows?.onResume || [];
  if (!resumeSteps.length) return;
  hideResume();
  state.sending = true;
  $('btnSend').textContent = LP.stopLabel || '■ 停止';
  $('btnSend').classList.add('stop');
  $('inp').disabled = true;
  markItemRunning(state.curItem, true);
  enqueueSteps(resumeSteps, { userId: state.curUser, itemId: state.curItem, input: state.lastInput });
}

function autoDemo() {
  resetAll();
  const demoUid = String(LP.autoDemoIdentityId || (TOUR.identities?.[0]?.id || ''));
  if (demoUid && USERS_MAP[demoUid]) {
    $('userSel').value = demoUid;
    state.curUser = demoUid;
    enqueueSteps(TOUR.flows?.onIdentity || [], { userId: demoUid });
  }
  if (LP.autoDemoCreateItem !== false) {
    const id = state.itemSeq++;
    state.items.push({ id, title: LP.newItemDefaultTitle || '新对话', time: '刚刚', running: false, history: '' });
    state.curItem = id;
    enqueueSteps(TOUR.flows?.onCreate || [], { userId: state.curUser, itemId: id });
  } else if (state.items.length) {
    state.curItem = state.items[0].id;
    renderItems();
  }
  const sample = LP.sampleInput || '';
  enqueueSteps([{
    dur: 1700,
    be: [TOUR.backend?.layers?.[0]?.id].filter(Boolean),
    inf: [],
    lane: 'forward',
    act: () => { typeInput(sample, () => doRun(sample)); },
    log: '[前端] 输入：' + sample,
  }], { userId: state.curUser, itemId: state.curItem, input: sample });
}

function resetAll() {
  clearTimeout(state.runTimer);
  state.typers.forEach(clearInterval); state.typers = [];
  state.delayedTimers.forEach(clearTimeout); state.delayedTimers = [];
  state.queue = []; state.running = false; state.waitingStep = false; state.sending = false;
  $('btnStepNext').style.display = 'none';
  $('stage').classList.remove('playing');
  clearHl();
  $('log').innerHTML = '<div class="ev-dim">// 已清空，重新开始：选身份 → 新建/选择条目 → 发起操作</div>';
  $('msgs').innerHTML = '';
  state.bubble = null;
  showWelcome((LP.welcomeLines || []).map(esc).join('<br>'));
  $('userSel').value = '';
  $('userSel').classList.remove('warn');
  $('uidBadge').classList.remove('show');
  $('permLine').classList.remove('show');
  $('permLine').textContent = '';
  $('inp').value = '';
  $('inp').disabled = false;
  $('btnSend').textContent = LP.sendLabel || '发送';
  $('btnSend').classList.remove('stop');
  hideResume();
  (TOUR.backend?.subgrid || []).forEach(sg => setSubStatus(sg.id, sg.initialStatus || 'idle'));
  state.curUser = null;
  state.curItem = null;
  state.items = (TOUR.initialItems || []).map(x => ({ ...x, running: false }));
  state.itemSeq = Math.max(100, ...state.items.map(x => Number(x.id) || 0)) + 1;
  renderItems();
  if (LP.readyLog) pushLog(LP.readyLog, 'ev-dim');
}

// ===== Boot & Bindings =====
renderShell();
renderItems();
if (LP.readyLog) pushLog(LP.readyLog, 'ev-dim');

$('userSel').addEventListener('change', onUserChange);
$('inp').addEventListener('keydown', (e) => { if (e.key === 'Enter') onSend(); });
$('btnSend').addEventListener('click', onSendClick);
$('btnResume').addEventListener('click', onResumeClick);
$('btnAuto').addEventListener('click', autoDemo);
$('btnReset').addEventListener('click', resetAll);
$('btnStepMode').addEventListener('click', () => {
  state.stepMode = !state.stepMode;
  $('btnStepMode').classList.toggle('on', state.stepMode);
  if (!state.stepMode && state.waitingStep) nextStep();
});
$('btnStepNext').addEventListener('click', () => { if (state.waitingStep) nextStep(); });
$('btnSpeed').addEventListener('click', () => {
  state.speedMult = state.speedMult === 1 ? 1.5 : (state.speedMult === 1.5 ? 2 : 1);
  $('btnSpeed').textContent = '⏱ ' + state.speedMult + '×';
});
$('btnTheme').addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme') || 'light';
  const next = cur === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  $('btnTheme').textContent = next === 'light' ? '🌙 深色' : '☀ 浅色';
});
$('btnClosePeek').addEventListener('click', () => {
  $('sourcePeekBar').classList.remove('show');
  document.querySelectorAll('.inspected').forEach(el => el.classList.remove('inspected'));
  state.inspectedId = null;
});
document.querySelectorAll('[data-card-id]').forEach(el => {
  el.addEventListener('click', () => inspectCard(el.dataset.cardId));
});
</script>
</body>
</html>
`;
}
