// Generic v6 Single-File Interactive Mastery HTML Renderer
// Zero external dependencies. Supports any GitHub repository, any scale, and 11+ languages.

export function renderMasteryHtml(PAYLOAD) {
  const payloadJSON = JSON.stringify(PAYLOAD).replace(/<\//g, '<\\/');
  const meta = PAYLOAD.meta || {};
  const projectName = meta.projectName || 'OpenSource Repo';
  const logoChar = meta.logoChar || projectName.slice(0, 1).toUpperCase();
  const version = meta.version || 'main';
  const commit = meta.commit || '';
  const badgeText = commit ? `${version} · ${commit}` : version;
  const pageTitle = meta.title || `${projectName} 架构驱动 · 全链路源码学习系统 (${badgeText})`;
  const nav3Label = meta.workbenchNavLabel || `🗂️ 3. 目录与 ${Math.max(1, (PAYLOAD.workbenchModules?.length || 2) - 1)} 模块图谱`;
  const liveTourHref = meta.liveTourHref ? String(meta.liveTourHref).replace(/"/g, '&quot;') : '';
  const liveTourLabel = meta.liveTourLabel || '🎬 动态导览';
  const searchPlaceholder = meta.searchPlaceholder || `搜索 ${PAYLOAD.stations?.length || 0} 站全链路站点、${PAYLOAD.techArch?.components?.length || 0} 个架构组件、${PAYLOAD.businessFlow?.nodes?.length || 0} 个业务节点、高频考点或源码关键词 (Ctrl+K)...`;

  return `<!DOCTYPE html>
<html lang="zh-CN" data-theme="dark">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${pageTitle}</title>
<style>
  :root {
    --bg: #080d16;
    --bg-elev: #0e1625;
    --bg-panel: #121c2e;
    --bg-card: #10192a;
    --bg-hover: #1a2740;
    --border: #1d2b44;
    --border-strong: #2e4369;
    --text: #eaf1fb;
    --text-muted: #92a6c4;
    --text-dim: #647999;
    --accent: #38bdf8;
    --accent-2: #818cf8;
    --accent-soft: rgba(56, 189, 248, 0.14);
    --accent-ring: rgba(56, 189, 248, 0.45);
    --emerald: #34d399;
    --emerald-soft: rgba(52, 211, 153, 0.14);
    --amber: #fbbf24;
    --amber-soft: rgba(251, 191, 36, 0.14);
    --rose: #fb7185;
    --rose-soft: rgba(251, 113, 133, 0.14);
    --code-bg: #070b12;
    --gutter-bg: #0b111c;
    --line-hl: rgba(56, 189, 248, 0.15);
    --line-hover: rgba(148, 163, 184, 0.08);
    --canvas-dot: rgba(148, 163, 184, 0.13);

    --c-frontend-bg: #0c2638; --c-frontend-bd: #38bdf8; --c-frontend-tx: #bae6fd;
    --c-backend-bg:  #14203b; --c-backend-bd:  #60a5fa; --c-backend-tx:  #dbeafe;
    --c-database-bg: #0b2b24; --c-database-bd: #34d399; --c-database-tx: #d1fae5;
    --c-security-bg: #321322; --c-security-bd: #fb7185; --c-security-tx: #ffe4e6;
    --c-messagebus-bg:#2f200c;--c-messagebus-bd:#fbbf24;--c-messagebus-tx:#fef3c7;
    --c-cloud-bg:    #22163b; --c-cloud-bd:    #a78bfa; --c-cloud-tx:    #ede9fe;
    --c-external-bg: #1e293b; --c-external-bd: #94a3b8; --c-external-tx: #e2e8f0;

    --syn-kw: #c084fc; --syn-ty: #38bdf8; --syn-fn: #60a5fa;
    --syn-str: #34d399; --syn-num: #fbbf24; --syn-cmt: #64748b;
  }

  [data-theme="light"] {
    --bg: #f3f6fb;
    --bg-elev: #ffffff;
    --bg-panel: #f8fafd;
    --bg-card: #ffffff;
    --bg-hover: #edf2fa;
    --border: #dce4f0;
    --border-strong: #c0cde0;
    --text: #0f172a;
    --text-muted: #475569;
    --text-dim: #73849c;
    --accent: #0284c7;
    --accent-2: #4f46e5;
    --accent-soft: rgba(2, 132, 199, 0.10);
    --accent-ring: rgba(2, 132, 199, 0.35);
    --emerald: #059669;
    --emerald-soft: rgba(5, 150, 105, 0.11);
    --amber: #d97706;
    --amber-soft: rgba(217, 119, 6, 0.11);
    --rose: #e11d48;
    --rose-soft: rgba(225, 29, 72, 0.10);
    --code-bg: #ffffff;
    --gutter-bg: #f8fafc;
    --line-hl: rgba(2, 132, 199, 0.11);
    --line-hover: rgba(15, 23, 42, 0.04);
    --canvas-dot: rgba(15, 23, 42, 0.09);

    --c-frontend-bg: #e0f2fe; --c-frontend-bd: #0284c7; --c-frontend-tx: #075985;
    --c-backend-bg:  #eff6ff; --c-backend-bd:  #2563eb; --c-backend-tx:  #1e40af;
    --c-database-bg: #ecfdf5; --c-database-bd: #059669; --c-database-tx: #065f46;
    --c-security-bg: #fff1f2; --c-security-bd: #e11d48; --c-security-tx: #9f1239;
    --c-messagebus-bg:#fffbeb;--c-messagebus-bd:#d97706;--c-messagebus-tx:#92400e;
    --c-cloud-bg:    #f5f3ff; --c-cloud-bd:    #7c3aed; --c-cloud-tx:    #5b21b6;
    --c-external-bg: #f1f5f9; --c-external-bd: #64748b; --c-external-tx: #334155;

    --syn-kw: #7c3aed; --syn-ty: #0369a1; --syn-fn: #1d4ed8;
    --syn-str: #047857; --syn-num: #b45309; --syn-cmt: #64748b;
  }

  * { box-sizing: border-box; }
  ::-webkit-scrollbar { width: 7px; height: 7px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 999px; }

  html, body {
    margin: 0; padding: 0; height: 100%; overflow: hidden;
    background: var(--bg); color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
    font-size: 13.5px; line-height: 1.55;
  }

  .app { display: flex; flex-direction: column; height: 100vh; width: 100vw; }

  /* Top Bar */
  .topbar {
    height: 52px; padding: 0 12px; flex-shrink: 0; z-index: 40;
    background: var(--bg-elev); border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
  }
  .brand { display: flex; align-items: center; gap: 8px; min-width: 0; overflow: hidden; }
  .brand-logo {
    width: 28px; height: 28px; border-radius: 8px; flex-shrink: 0;
    background: linear-gradient(135deg, #0ea5e9, #6366f1);
    display: grid; place-items: center; color: #fff; font-weight: 800; font-size: 13px;
  }
  .brand-title { font-weight: 800; font-size: 13.5px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .brand-badge {
    font-size: 10px; padding: 2px 6px; border-radius: 999px; white-space: nowrap; flex-shrink: 0;
    background: var(--accent-soft); color: var(--accent); border: 1px solid var(--accent-ring);
    font-family: ui-monospace, Consolas, monospace;
  }

  .nav-tabs {
    display: flex; align-items: center; gap: 2px; flex-shrink: 0;
    background: var(--bg); padding: 3px; border-radius: 9px; border: 1px solid var(--border);
  }
  .nav-tab {
    border: none; background: transparent; color: var(--text-muted);
    padding: 5px 10px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600;
    white-space: nowrap; transition: all 0.15s;
  }
  .nav-tab:hover { color: var(--text); background: var(--bg-hover); }
  .nav-tab.active { background: var(--accent); color: #fff; box-shadow: 0 2px 8px rgba(56,189,248,0.28); }

  .top-right { display: flex; align-items: center; gap: 6px; flex-shrink: 0; }
  .rank-pill {
    display: inline-flex; align-items: center; gap: 5px; padding: 4px 9px;
    border-radius: 999px; font-size: 11px; font-weight: 700;
    background: var(--emerald-soft); color: var(--emerald); border: 1px solid rgba(52,211,153,0.35);
    white-space: nowrap; cursor: pointer;
  }
  .btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 4px;
    padding: 5px 9px; border-radius: 7px; font-size: 11.8px; font-weight: 600;
    background: var(--bg-panel); color: var(--text); border: 1px solid var(--border);
    cursor: pointer; transition: all 0.14s; white-space: nowrap;
  }
  .btn:hover { background: var(--bg-hover); border-color: var(--border-strong); }
  .btn.cta {
    background: linear-gradient(135deg, #0284c7, #4f46e5); color: #fff; border: none;
    padding: 8px 16px; font-size: 13px; font-weight: 700; border-radius: 9px;
    box-shadow: 0 4px 14px rgba(56,189,248,0.26);
  }
  .btn.cta:hover { filter: brightness(1.08); transform: translateY(-1px); }
  .btn.primary { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-ring); }
  .btn.success { background: var(--emerald-soft); color: var(--emerald); border-color: rgba(52,211,153,0.45); }
  .btn.success.done { background: var(--emerald); color: #052e16; border-color: var(--emerald); }
  .btn.active-toggle { background: var(--accent); color: #fff; border-color: var(--accent); }

  /* Main Stage */
  .stage { flex: 1; min-height: 0; overflow-y: auto; padding: 18px 24px 48px; }
  .stage.full-bleed { padding: 0; overflow: hidden; display: flex; flex-direction: column; }
  .view { display: none; max-width: 1240px; margin: 0 auto; }
  .view#viewOverview { max-width: 1500px; }
  .view.active { display: block; }
  .view.full-view { max-width: none; margin: 0; height: 100%; width: 100%; }
  .view.full-view.active { display: flex; flex-direction: column; }

  /* ===== VIEW 1: OVERVIEW (TECH ARCH + DATAFLOW + 3-FLOW SYLLABUS) ===== */
  .hero {
    background: linear-gradient(135deg, rgba(56,189,248,0.12), rgba(99,102,241,0.12));
    border: 1px solid var(--accent-ring); border-radius: 15px; padding: 18px 22px;
    margin-bottom: 16px; display: flex; justify-content: space-between; align-items: center; gap: 18px; flex-wrap: wrap;
  }
  .hero-left { flex: 1; min-width: 320px; }
  .hero-kicker {
    display: inline-flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700;
    color: var(--accent); background: var(--accent-soft); padding: 2px 10px; border-radius: 999px; margin-bottom: 6px;
  }
  .hero h1 { margin: 0 0 6px; font-size: 20px; line-height: 1.3; }
  .hero p { margin: 0 0 12px; color: var(--text-muted); font-size: 13px; max-width: 720px; }
  .hero-actions { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }

  .flow-progress-row { display: flex; gap: 8px; flex-wrap: wrap; }
  .fp-chip {
    background: var(--bg-elev); border: 1px solid var(--border); border-radius: 10px;
    padding: 8px 12px; min-width: 145px; cursor: pointer; transition: all 0.14s;
  }
  .fp-chip:hover { border-color: var(--accent); }
  .fp-top { display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; margin-bottom: 4px; }
  .fp-bar { height: 5px; background: var(--bg); border-radius: 999px; overflow: hidden; }
  .fp-fill { height: 100%; background: linear-gradient(90deg, var(--accent), var(--emerald)); }

  .blueprint-card {
    background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px;
    overflow: hidden; margin-bottom: 16px;
  }
  .bp-header {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    padding: 10px 14px; background: var(--bg-panel); border-bottom: 1px solid var(--border); flex-wrap: wrap;
  }
  .bp-tabs { display: flex; gap: 5px; align-items: center; flex-wrap: wrap; }
  .bp-tab {
    border: 1px solid var(--border); background: var(--bg-elev); color: var(--text-muted);
    padding: 6px 12px; border-radius: 8px; cursor: pointer; font-size: 12.5px; font-weight: 700; transition: all 0.14s;
  }
  .bp-tab:hover { color: var(--text); border-color: var(--border-strong); }
  .bp-tab.active { background: var(--accent); color: #fff; border-color: var(--accent); }

  .bp-filters { display: flex; gap: 5px; align-items: center; flex-wrap: wrap; }
  .flt-pill {
    border: 1px solid var(--border); background: var(--bg-elev); color: var(--text-muted);
    padding: 4px 10px; border-radius: 999px; cursor: pointer; font-size: 11.5px; font-weight: 600; transition: all 0.14s;
  }
  .flt-pill:hover { color: var(--text); }
  .flt-pill.active { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-ring); }

  .bp-split { display: flex; align-items: stretch; min-height: 0; position: relative; }
  .bp-main { flex: 1; min-width: 0; display: flex; flex-direction: column; min-height: 430px; }
  .bp-canvas {
    flex: 1; padding: 10px 12px; background: var(--bg);
    background-image: radial-gradient(var(--canvas-dot) 1px, transparent 1px);
    background-size: 20px 20px; display: flex; align-items: center; justify-content: center;
  }
  .bp-svg { width: 100%; height: auto; display: block; user-select: none; }
  .bp-exec-legend {
    display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
    padding: 6px 12px; background: var(--bg-panel); border-top: 1px solid var(--border);
    font-size: 11px; color: var(--text-muted);
  }
  .bp-exec-legend-items { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
  .ex-leg-item { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
  .ex-leg-line { display: inline-block; width: 20px; height: 0; border-top: 2px solid #38bdf8; }
  .ex-leg-line.async { border-top-style: dashed; border-top-color: #f59e0b; }
  .ex-leg-line.parallel { border-top-color: #14b8a6; }
  .ex-leg-line.cond { border-top-style: dotted; border-top-color: #fb7185; }
  .ex-leg-line.ret { border-top-style: dashed; border-top-color: #34d399; }
  .bp-hdr-actions { display: inline-flex; align-items: center; gap: 5px; flex-wrap: wrap; }
  .flt-pill.play-pill { background: var(--emerald-soft); color: var(--emerald); border-color: rgba(52,211,153,0.45); font-weight: 700; }
  .flt-pill.play-pill:hover { background: var(--emerald); color: #052e16; }
  .flt-pill.play-pill.active-toggle { background: var(--emerald); color: #052e16; border-color: var(--emerald); }
  .flt-pill.sc-pill { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-ring); font-weight: 700; }
  .flt-pill.sc-pill:hover, .flt-pill.sc-pill.active { background: var(--accent); color: #fff; border-color: var(--accent); }

  /* Live End-to-End Scenario Walkthrough Persistent Cross-View Dock (3-Column Input / Diff / Output) */
  .sc-dock {
    display: none; flex-shrink: 0; z-index: 30;
    background: var(--bg-panel); border-top: 2px solid var(--accent-ring);
    box-shadow: 0 -8px 26px rgba(0,0,0,0.28);
  }
  .sc-dock.open { display: block; }
  body.scenario-active #viewWorkbench .wb-inspector { display: none; }
  body.scenario-active #viewStation .station-foot { display: none; }
  body.scenario-active #viewOverview .bp-main { min-height: 350px; }
  body.scenario-active #viewOverview .blueprint-card { margin-bottom: 10px; }
  .sc-stage {
    background: var(--bg-panel); display: flex; flex-direction: column;
  }
  .sc-head {
    display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: nowrap;
    padding: 5px 12px; background: linear-gradient(90deg, rgba(56,189,248,0.11), rgba(52,211,153,0.08));
    border-bottom: 1px solid var(--border);
  }
  .sc-head-left { display: flex; align-items: center; gap: 6px; flex-wrap: nowrap; min-width: 0; flex: 1; overflow: hidden; }
  .sc-title-txt {
    font-size: 12px; font-weight: 800; color: var(--text);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 60px; flex: 1;
  }
  .sc-tabs { display: inline-flex; gap: 4px; flex-shrink: 0; }
  .sc-tab {
    border: 1px solid var(--border); background: var(--bg-elev); color: var(--text-muted);
    padding: 2px 7px; border-radius: 6px; cursor: pointer; font-size: 10.8px; font-weight: 700; white-space: nowrap;
  }
  .sc-tab:hover { color: var(--text); border-color: var(--border-strong); }
  .sc-tab.active { background: var(--accent); color: #fff; border-color: var(--accent); }
  .sc-view-pill {
    display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px; border-radius: 999px;
    font-size: 10.2px; font-weight: 800; white-space: nowrap; flex-shrink: 0;
    background: var(--accent-soft); color: var(--accent); border: 1px solid var(--accent-ring);
  }
  .sc-view-pill.sub {
    background: rgba(167,139,250,0.16); color: var(--accent-2); border-color: rgba(167,139,250,0.48);
  }
  .sc-controls { display: inline-flex; align-items: center; gap: 4px; flex-shrink: 0; }
  .sc-controls .btn { padding: 3px 8px; font-size: 11px; }
  .sc-stepper {
    display: flex; align-items: center; gap: 4px; overflow-x: auto;
    padding: 5px 14px; background: var(--bg-card); border-bottom: 1px solid var(--border);
  }
  .sc-step-btn {
    display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 999px;
    border: 1px solid var(--border); background: var(--bg-elev); color: var(--text-muted);
    cursor: pointer; font-size: 10.8px; font-weight: 700; white-space: nowrap; transition: all 0.14s;
  }
  .sc-step-btn.sub {
    border-style: dashed; border-color: rgba(167,139,250,0.42); background: rgba(167,139,250,0.06);
    padding: 2px 8px; font-size: 10.4px;
  }
  .sc-step-btn:hover { color: var(--text); border-color: var(--border-strong); }
  .sc-step-btn.passed { border-color: rgba(52,211,153,0.42); color: var(--emerald); }
  .sc-step-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); border-style: solid; box-shadow: 0 2px 8px rgba(56,189,248,0.28); }
  .sc-step-btn.sub.active { background: linear-gradient(135deg, #6366f1, #0ea5e9); border-color: #818cf8; }
  .sc-step-arrow { color: var(--text-dim); font-size: 10px; user-select: none; }
  .sc-grid {
    display: grid; grid-template-columns: 1fr 1.02fr 1fr; gap: 9px;
    padding: 8px 14px 10px; background: var(--bg-card);
  }
  .sc-col {
    background: var(--bg-panel); border: 1px solid var(--border); border-radius: 9px;
    padding: 7px 9px; display: flex; flex-direction: column; gap: 5px; min-width: 0;
  }
  .sc-col.in { border-left: 3px solid var(--accent); }
  .sc-col.diff { border-left: 3px solid var(--accent-2); }
  .sc-col.out { border-left: 3px solid var(--emerald); }
  .sc-col-head {
    display: flex; align-items: center; justify-content: space-between; gap: 6px;
    font-size: 11px; font-weight: 800; color: var(--text); flex-wrap: wrap;
  }
  .sc-col-sub { font-size: 10.2px; color: var(--text-muted); font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 56%; }
  .sc-chain-pill {
    display: inline-flex; align-items: center; gap: 3px; padding: 1px 6px; border-radius: 999px;
    font-size: 9.8px; font-weight: 800; background: var(--emerald-soft); color: var(--emerald);
    border: 1px solid rgba(52,211,153,0.45); white-space: nowrap;
  }
  .sc-delta-pills { display: inline-flex; align-items: center; gap: 4px; flex-wrap: nowrap; }
  .sc-dpill {
    font-family: ui-monospace, Consolas, monospace; font-size: 9.8px; font-weight: 800;
    padding: 0 5px; border-radius: 4px; white-space: nowrap;
  }
  .sc-dpill.add { background: var(--emerald-soft); color: var(--emerald); }
  .sc-dpill.mod { background: var(--amber-soft); color: var(--amber); }
  .sc-dpill.del { background: var(--rose-soft); color: var(--rose); }
  .sc-pre {
    margin: 0; padding: 5px 6px; border-radius: 7px; background: var(--code-bg);
    border: 1px solid var(--border); font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 10.5px; line-height: 1.42; color: var(--text); overflow: auto; max-height: 122px;
    white-space: pre; tab-size: 2;
  }
  .sc-line { display: block; padding: 0 4px; border-radius: 3px; min-height: 15px; }
  .sc-line-sign { display: inline-block; width: 13px; user-select: none; font-weight: 800; opacity: 0.72; }
  .sc-line.same { opacity: 0.84; }
  .sc-line.add { background: rgba(52,211,153,0.16); color: var(--text); }
  .sc-line.add .sc-line-sign { color: var(--emerald); opacity: 1; }
  .sc-line.mod { background: rgba(251,191,36,0.16); color: var(--text); }
  .sc-line.mod .sc-line-sign { color: var(--amber); opacity: 1; }
  .sc-line.del { background: rgba(251,113,133,0.16); color: var(--text); }
  .sc-line.del .sc-line-sign { color: var(--rose); opacity: 1; }
  [data-theme="light"] .sc-line.add { background: rgba(5,150,105,0.12); }
  [data-theme="light"] .sc-line.mod { background: rgba(217,119,6,0.12); }
  [data-theme="light"] .sc-line.del { background: rgba(225,29,72,0.11); }
  .sc-diff-list { display: flex; flex-direction: column; gap: 4px; overflow-y: auto; max-height: 122px; }
  .sc-diff-item {
    display: flex; align-items: flex-start; gap: 6px; font-size: 11.2px; line-height: 1.44;
    padding: 4px 7px; border-radius: 6px; background: var(--bg-elev); border: 1px solid var(--border);
  }
  .sc-diff-op {
    flex-shrink: 0; font-family: ui-monospace, Consolas, monospace; font-size: 10px; font-weight: 800;
    padding: 1px 5px; border-radius: 4px;
  }
  .sc-diff-op.add { background: var(--emerald-soft); color: var(--emerald); }
  .sc-diff-op.mod { background: var(--accent-soft); color: var(--accent); }
  .sc-diff-op.guard { background: var(--rose-soft); color: var(--rose); }
  .sc-diff-op.ret { background: var(--amber-soft); color: var(--amber); }
  .sc-diff-item code {
    font-family: ui-monospace, Consolas, monospace; font-size: 10.5px;
    background: var(--bg); padding: 0 4px; border-radius: 4px; color: var(--accent); border: 1px solid var(--border);
  }
  .sc-ret-banner {
    font-size: 11px; line-height: 1.42; padding: 5px 8px; border-radius: 6px;
    background: var(--emerald-soft); border: 1px dashed rgba(52,211,153,0.48); color: var(--text);
  }
  .sc-ret-banner strong { color: var(--emerald); }
  .bp-dir-dock {
    width: 33%; min-width: 260px; max-width: 52%; position: relative;
    background: var(--code-bg); flex-shrink: 0;
  }
  .bp-dir-inner {
    position: absolute; inset: 0; display: flex; flex-direction: column; min-height: 0;
  }
  .ldir-head {
    display: flex; align-items: center; justify-content: space-between; gap: 6px;
    padding: 6px 10px; background: var(--bg-panel); border-bottom: 1px solid var(--border); flex-shrink: 0;
  }
  .ldir-title { font-size: 12px; font-weight: 800; color: var(--text); display: flex; align-items: center; gap: 6px; min-width: 0; }
  .ldir-hit-pill {
    font-family: ui-monospace, Consolas, monospace; font-size: 10px; font-weight: 700;
    padding: 1px 6px; border-radius: 999px; background: var(--emerald-soft); color: var(--emerald);
    border: 1px solid rgba(52,211,153,0.4); white-space: nowrap;
  }
  .ldir-sec-tabs {
    display: flex; gap: 4px; overflow-x: auto; padding: 5px 8px;
    background: var(--bg-panel); border-bottom: 1px solid var(--border); flex-shrink: 0;
  }
  .ldir-sec-tab {
    border: 1px solid var(--border); background: var(--bg-elev); color: var(--text-muted);
    padding: 2px 7px; border-radius: 6px; cursor: pointer; font-size: 10.5px; font-weight: 600;
    white-space: nowrap; transition: all 0.14s;
  }
  .ldir-sec-tab:hover { color: var(--text); border-color: var(--border-strong); }
  .ldir-sec-tab.active { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-ring); font-weight: 700; }
  .ldir-filter-row {
    display: flex; align-items: center; gap: 6px; padding: 5px 8px;
    background: var(--gutter-bg); border-bottom: 1px solid var(--border); flex-shrink: 0;
  }
  .ldir-filter-input {
    flex: 1; min-width: 0; padding: 3px 8px; border-radius: 6px; font-size: 11.5px;
    background: var(--code-bg); color: var(--text); border: 1px solid var(--border-strong); outline: none;
  }
  .ldir-filter-input:focus { border-color: var(--accent); }
  .ldir-scroll { flex: 1; min-height: 0; overflow: auto; padding: 4px 0 28px; }
  .ldir-table { font-size: 11.4px; line-height: 1.54; }
  .ldir-table .ln-cell { width: 38px; min-width: 38px; padding: 0 6px 0 4px; font-size: 10.5px; }
  .ldir-table .code-cell { padding: 0 8px; }
  .code-row.dir-clickable { cursor: pointer; }
  .code-row.dir-clickable:hover { background: var(--line-hover); }
  .code-row.dir-sec-hit { background: rgba(56,189,248,0.055); }
  .code-row.dir-file-hit { background: rgba(56,189,248,0.14); }
  .code-row.dir-file-hit .ln-cell { border-left-color: var(--accent); color: var(--accent); font-weight: 700; }
  .code-row.dir-primary-hit { background: rgba(52,211,153,0.18) !important; }
  .code-row.dir-primary-hit .ln-cell { border-left-color: var(--emerald) !important; color: var(--emerald) !important; font-weight: 800; }
  .dir-row-badge {
    display: inline-flex; align-items: center; margin-left: 7px; padding: 0 5px; border-radius: 4px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
    font-size: 10px; font-weight: 700; background: var(--emerald-soft); color: var(--emerald);
    border: 1px solid rgba(52,211,153,0.4); vertical-align: middle;
  }
  .dir-row-badge.sec { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-ring); }
  .dir-row-go {
    display: inline-flex; align-items: center; margin-left: 6px; padding: 0 6px; border-radius: 4px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
    font-size: 10px; font-weight: 700; background: var(--bg-elev); color: var(--accent);
    border: 1px solid var(--accent-ring); cursor: pointer; vertical-align: middle;
  }
  .dir-row-go:hover { background: var(--accent); color: #fff; }
  .bp-detail-bar {
    display: flex; align-items: center; justify-content: space-between; gap: 12px;
    padding: 10px 16px; background: var(--bg-panel); border-top: 1px solid var(--border); flex-wrap: wrap;
  }

  /* ===== v6 Overview Module Dossier Deck & Fullscreen Modal ===== */
  .dos-deck { border-top: 1px solid var(--border); background: var(--bg-panel); }
  .dos-head {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    padding: 11px 16px; background: var(--bg-panel); border-bottom: 1px solid var(--border); flex-wrap: wrap;
  }
  .dos-head-left { display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1; }
  .dos-title-row { display: flex; align-items: center; gap: 7px; flex-wrap: wrap; }
  .dos-mode-badge {
    font-size: 10.5px; font-weight: 800; padding: 2px 8px; border-radius: 999px;
    background: var(--accent-soft); color: var(--accent); border: 1px solid var(--accent-ring); white-space: nowrap;
  }
  .dos-idx-pill {
    font-family: ui-monospace, Consolas, monospace; font-size: 10.5px; font-weight: 700;
    padding: 1px 7px; border-radius: 6px; background: var(--bg-elev); color: var(--text-muted);
    border: 1px solid var(--border); white-space: nowrap;
  }
  .dos-title-txt { font-size: 14px; font-weight: 800; color: var(--text); }
  .dos-sub-txt { font-size: 11.5px; color: var(--text-muted); }
  .dos-nav-grp { display: inline-flex; align-items: center; gap: 4px; }
  .dos-head-actions { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; flex-shrink: 0; }
  .dos-collapsed-bar {
    padding: 9px 16px; background: var(--bg-card); font-size: 12px; color: var(--text-muted);
    display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;
  }
  .dos-collapsed-bar code {
    font-family: ui-monospace, Consolas, monospace; font-size: 11px;
    background: var(--bg); padding: 1px 4px; border-radius: 4px; color: var(--accent); border: 1px solid var(--border);
  }
  .dos-body {
    display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px;
    padding: 14px 16px 16px; background: var(--bg-card);
  }
  .dos-card {
    background: var(--bg-panel); border: 1px solid var(--border); border-radius: 11px;
    padding: 12px 14px; display: flex; flex-direction: column; gap: 9px; min-width: 0;
  }
  .dos-card.full { grid-column: 1 / -1; }
  .dos-card-head {
    display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
    padding-bottom: 6px; border-bottom: 1px solid var(--border);
  }
  .dos-card-title { font-size: 12.5px; font-weight: 800; color: var(--text); display: flex; align-items: center; gap: 6px; }
  .dos-card-sub { font-size: 11px; color: var(--text-dim); }
  .dos-deck code, .dos-modal-box code {
    font-family: ui-monospace, Consolas, monospace; font-size: 11px;
    background: var(--bg); padding: 1px 4px; border-radius: 4px; color: var(--accent); border: 1px solid var(--border);
  }
  .dos-role-box {
    background: var(--bg-elev); border: 1px solid var(--border); border-left: 3px solid var(--accent);
    border-radius: 8px; padding: 8px 11px; font-size: 12.2px; line-height: 1.56; color: var(--text);
  }
  .dos-why-box {
    background: var(--bg-elev); border: 1px solid var(--border); border-left: 3px solid var(--accent-2);
    border-radius: 8px; padding: 8px 11px; font-size: 12px; line-height: 1.55; color: var(--text-muted);
  }
  .dos-sub-lbl { font-size: 11px; font-weight: 800; color: var(--text-muted); margin-bottom: 3px; }
  .dos-problem-list { margin: 0; padding-left: 17px; font-size: 12px; line-height: 1.54; color: var(--text); }
  .dos-problem-list li { margin-bottom: 4px; }
  .dos-prin-item {
    background: var(--bg-elev); border: 1px solid var(--border); border-radius: 8px;
    padding: 8px 10px; display: flex; flex-direction: column; gap: 4px;
  }
  .dos-prin-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
  .dos-prin-title { font-size: 12px; font-weight: 700; color: var(--text); }
  .dos-anchor-badge {
    font-family: ui-monospace, Consolas, monospace; font-size: 10.5px; padding: 1px 6px; border-radius: 5px;
    background: var(--accent-soft); color: var(--accent); border: 1px solid var(--accent-ring);
    max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .dos-prin-detail { font-size: 11.8px; color: var(--text-muted); line-height: 1.52; }
  .dos-incident {
    background: var(--bg-elev); border: 1px solid var(--border); border-radius: 9px;
    padding: 9px 11px; display: flex; flex-direction: column; gap: 5px;
  }
  .dos-incident.sev-p0 { border-left: 3px solid var(--rose); }
  .dos-incident.sev-p1 { border-left: 3px solid var(--amber); }
  .dos-sev-badge {
    display: inline-flex; align-items: center; gap: 4px; padding: 1px 7px; border-radius: 999px;
    font-family: ui-monospace, Consolas, monospace; font-size: 10.5px; font-weight: 800;
  }
  .dos-sev-badge.p0 { background: var(--rose-soft); color: var(--rose); border: 1px solid rgba(251,113,133,0.42); }
  .dos-sev-badge.p1 { background: var(--amber-soft); color: var(--amber); border: 1px solid rgba(251,191,36,0.42); }
  .dos-inc-line { font-size: 11.8px; line-height: 1.5; color: var(--text); }
  .dos-inc-tag { font-weight: 800; color: var(--text-muted); margin-right: 4px; }
  .dos-neighbors-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
  .dos-nb-lbl { font-size: 11px; font-weight: 700; color: var(--text-muted); white-space: nowrap; }
  .dos-neighbor-chip {
    display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 999px;
    border: 1px solid var(--border-strong); background: var(--bg-elev); color: var(--text);
    font-size: 11px; font-weight: 600; cursor: pointer; transition: all 0.14s;
  }
  .dos-neighbor-chip:hover { border-color: var(--accent); background: var(--accent-soft); color: var(--accent); }
  .dos-neighbor-chip .nb-edge { font-size: 10px; color: var(--text-dim); }
  .dos-neighbor-chip:hover .nb-edge { color: var(--accent); }
  .dos-seq-box {
    background: var(--bg-elev); border: 1px solid var(--border); border-radius: 8px;
    padding: 7px 9px; display: flex; flex-direction: column; gap: 6px;
  }
  .dos-seq-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
  .dos-seq-list { display: flex; flex-direction: column; gap: 5px; }
  .dos-seq-row {
    display: flex; align-items: center; gap: 6px; flex-wrap: wrap;
    padding: 4px 7px; border-radius: 7px; background: var(--bg-panel);
    border: 1px solid var(--border); transition: border-color 0.15s, background 0.15s;
  }
  .dos-seq-row.playing { border-color: var(--accent); background: var(--accent-soft); }
  .dos-seq-step {
    font-family: ui-monospace, Consolas, monospace; font-size: 10.5px; font-weight: 800;
    padding: 1px 6px; border-radius: 5px; background: var(--accent-soft); color: var(--accent);
    white-space: nowrap;
  }
  .dos-mode-pill {
    font-size: 10px; font-weight: 700; padding: 1px 6px; border-radius: 999px; white-space: nowrap;
    background: var(--bg-elev); color: var(--text-muted); border: 1px solid var(--border);
  }
  .dos-mode-pill.sync { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-ring); }
  .dos-mode-pill.async { background: var(--amber-soft); color: var(--amber); border-color: rgba(251,191,36,0.42); }
  .dos-mode-pill.parallel { background: var(--emerald-soft); color: var(--emerald); border-color: rgba(52,211,153,0.42); }
  .dos-mode-pill.conditional { background: var(--rose-soft); color: var(--rose); border-color: rgba(251,113,133,0.42); }
  .dos-io-box {
    background: var(--bg-elev); border: 1px solid var(--border); border-radius: 8px; padding: 8px 10px;
  }
  .dos-io-box.in { border-left: 3px solid var(--accent); }
  .dos-io-box.out { border-left: 3px solid var(--emerald); }
  .dos-io-sum { font-size: 11.8px; font-weight: 700; color: var(--text); margin-bottom: 6px; }
  .dos-io-tbl { width: 100%; border-collapse: collapse; font-size: 11.3px; }
  .dos-io-tbl th, .dos-io-tbl td { padding: 4px 6px; border-top: 1px solid var(--border); text-align: left; vertical-align: top; }
  .dos-io-tbl th { border-top: none; color: var(--text-dim); font-size: 10.3px; background: var(--bg-panel); }
  .dos-io-transform {
    background: var(--accent-soft); border: 1px dashed var(--accent-ring); border-radius: 8px;
    padding: 7px 10px; font-size: 11.7px; color: var(--text); line-height: 1.5;
  }
  .dos-tag-row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
  .dos-exam-tag {
    display: inline-flex; align-items: center; padding: 2px 9px; border-radius: 999px;
    font-size: 11px; font-weight: 700; background: var(--emerald-soft); color: var(--emerald);
    border: 1px solid rgba(52,211,153,0.38);
  }
  .dos-qa-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .dos-qa-item {
    background: var(--bg-elev); border: 1px solid var(--border); border-radius: 9px;
    padding: 10px 12px; display: flex; flex-direction: column; gap: 7px;
  }
  .dos-qa-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
  .dos-qa-focus { font-size: 11px; color: var(--amber); font-weight: 700; }
  .dos-qa-q { font-size: 12.4px; font-weight: 700; color: var(--text); line-height: 1.5; }
  .dos-qa-ans {
    display: none; padding: 8px 10px; border-radius: 7px; background: var(--bg-panel);
    border-left: 3px solid var(--emerald); font-size: 12px; color: var(--text-muted); line-height: 1.58;
  }
  .dos-qa-ans.open { display: block; }

  /* Fullscreen Module Dossier Modal */
  .dos-modal {
    position: fixed; inset: 0; z-index: 210; display: none; align-items: center; justify-content: center;
    padding: 20px; background: rgba(4, 8, 16, 0.68); backdrop-filter: blur(4px);
  }
  .dos-modal.open { display: flex; }
  .dos-modal-box {
    width: 1140px; max-width: 94vw; max-height: 88vh; display: flex; flex-direction: column;
    border-radius: 14px; overflow: hidden; border: 1px solid var(--border-strong);
    background: var(--bg-card); box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
  }
  .dos-modal-scroll { flex: 1; min-height: 0; overflow-y: auto; }

  /* Blueprint SVG styles */
  .stage-band-bg { fill: var(--bg-elev); fill-opacity: 0.45; stroke: var(--border); stroke-width: 1; rx: 8; }
  .stage-band-tx { fill: var(--text-muted); font-size: 11px; font-weight: 800; text-anchor: middle; }
  .row-lane-lbl { fill: var(--text-dim); font-size: 10.5px; font-weight: 800; }
  .boundary-rect { fill: rgba(56,189,248,0.035); stroke: var(--border-strong); stroke-width: 1.5; stroke-dasharray: 6 4; rx: 12; }
  .boundary-rect.sec { fill: rgba(251,113,133,0.045); stroke: rgba(251,113,133,0.45); }
  .boundary-lbl { fill: var(--text-muted); font-size: 11px; font-weight: 700; }
  .wf-phase-bg { fill: var(--bg-elev); stroke: var(--border-strong); stroke-width: 1; rx: 6; }
  .wf-phase-bg.emphasis { fill: var(--accent-soft); stroke: var(--accent-ring); }
  .wf-phase-bg.dashed { stroke-dasharray: 5 3; }
  .wf-phase-tx { fill: var(--text); font-size: 11px; font-weight: 800; text-anchor: middle; dominant-baseline: central; }
  .wf-lane-bg { fill: var(--bg-elev); fill-opacity: 0.36; stroke: var(--border); stroke-width: 1; rx: 10; }
  .wf-lane-bg.exception { fill: rgba(251,113,133,0.04); stroke: rgba(251,113,133,0.32); }
  .wf-lane-hdr { fill: var(--bg-panel); stroke: var(--border-strong); stroke-width: 1; rx: 8; }
  .wf-lane-hdr.exception { fill: var(--rose-soft); stroke: rgba(251,113,133,0.45); }
  .wf-lane-tx { fill: var(--text); font-size: 11px; font-weight: 800; text-anchor: middle; }
  .wf-lane-tx.exception { fill: var(--rose); }
  .wf-grp-rect { fill: rgba(56,189,248,0.03); stroke: var(--border-strong); stroke-width: 1.3; stroke-dasharray: 5 4; rx: 10; }
  .wf-grp-rect.emphasis { fill: rgba(56,189,248,0.055); stroke: rgba(56,189,248,0.45); stroke-dasharray: none; }
  .wf-grp-rect.security { fill: rgba(251,113,133,0.055); stroke: rgba(251,113,133,0.45); }
  .wf-grp-lbl { fill: var(--text-muted); font-size: 10px; font-weight: 700; }
  .la-band-bg { fill: var(--bg-elev); fill-opacity: 0.38; stroke: var(--border-strong); stroke-width: 1.25; rx: 12; transition: opacity 0.2s, stroke 0.15s; }
  .la-band-bg.emphasis { fill: rgba(56,189,248,0.055); stroke: rgba(56,189,248,0.44); }
  .la-band-bg.security { fill: rgba(251,113,133,0.055); stroke: rgba(251,113,133,0.44); }
  .la-band-bg.dashed { stroke-dasharray: 6 4; }
  .la-band-bg.dimmed { opacity: 0.3; }
  .la-band-pill { fill: var(--bg-panel); stroke: var(--border-strong); stroke-width: 1; rx: 6; }
  .la-band-pill.emphasis { fill: var(--accent-soft); stroke: var(--accent-ring); }
  .la-band-pill.security { fill: var(--rose-soft); stroke: rgba(251,113,133,0.45); }
  .la-band-code { fill: var(--accent); font-family: ui-monospace, Consolas, monospace; font-size: 10px; font-weight: 800; }
  .la-band-code.security { fill: var(--rose); }
  .la-band-title { fill: var(--text); font-size: 11px; font-weight: 800; }
  .la-band-group.dimmed { opacity: 0.34; }
  .la-legend-lbl { fill: var(--text-muted); font-size: 10.5px; font-weight: 600; }
  .src-chip-inline {
    display: inline-flex; align-items: center; gap: 4px; padding: 1px 6px; border-radius: 5px;
    font-family: ui-monospace, Consolas, monospace; font-size: 10.5px;
    background: var(--bg); border: 1px solid var(--border); color: var(--accent); margin-right: 5px;
  }

  .arch-node { cursor: pointer; transition: opacity 0.18s; }
  .arch-node .node-box { stroke-width: 1.5; transition: stroke-width 0.15s, filter 0.15s; }
  .arch-node:hover .node-box { stroke-width: 2.5; filter: drop-shadow(0 4px 12px rgba(56,189,248,0.28)); }
  .arch-node.active .node-box { stroke-width: 2.8; filter: drop-shadow(0 0 16px rgba(56,189,248,0.46)); }
  .arch-node.dimmed { opacity: 0.32; }
  .arch-node.peek .node-box { stroke-width: 2.6; stroke-dasharray: 5 3; }
  .arch-node .node-pulse { fill: none; stroke: var(--accent); stroke-width: 2; opacity: 0; pointer-events: none; }
  .arch-node.active .node-pulse { opacity: 0.8; animation: ringPulse 1.8s ease-out infinite; }
  @keyframes ringPulse { 0% { stroke-width: 2.5; opacity: 0.85; } 100% { stroke-width: 9; opacity: 0; } }
  .arch-node .node-title { font-size: 12.5px; font-weight: 700; pointer-events: none; }
  .arch-node .node-sub { font-size: 10px; opacity: 0.86; pointer-events: none; }
  .arch-node .node-src-chip { font-size: 9px; font-family: ui-monospace, Consolas, monospace; opacity: 0.82; pointer-events: none; }
  .arch-node .node-tag-bg { opacity: 0.22; pointer-events: none; }
  .arch-node .node-tag-tx { font-size: 9.2px; font-weight: 700; pointer-events: none; }
  .arch-node .node-step-badge { font-size: 9.5px; font-weight: 800; pointer-events: none; }

  .arch-edge { cursor: pointer; transition: opacity 0.2s; }
  .arch-edge .edge-hit { fill: none; stroke: transparent; stroke-width: 14; }
  .arch-edge .edge-path { fill: none; stroke-width: 1.8; transition: stroke-width 0.15s; }
  .arch-edge.variant-emphasis .edge-path { stroke: #38bdf8; stroke-width: 2.1; }
  .arch-edge.variant-security .edge-path { stroke: #fb7185; stroke-width: 2.1; }
  .arch-edge.variant-dashed .edge-path { stroke: #94a3b8; stroke-dasharray: 5 4; }
  .arch-edge.variant-default .edge-path { stroke: #64748b; }
  .arch-edge.exec-async .edge-path { stroke: #f59e0b; stroke-dasharray: 6 4; }
  .arch-edge.exec-parallel .edge-path { stroke: #14b8a6; stroke-width: 2.1; }
  .arch-edge.exec-conditional .edge-path { stroke: #fb7185; stroke-dasharray: 3 3; stroke-width: 2.0; }
  .arch-edge.active .edge-path, .arch-edge:hover .edge-path { stroke-width: 3; }
  .arch-edge.dimmed { opacity: 0.2; }
  .arch-edge.seq-dim { opacity: 0.14 !important; }
  .arch-edge.seq-playing { opacity: 1 !important; }
  .arch-edge.seq-playing .edge-path { stroke-width: 3.6 !important; filter: drop-shadow(0 0 6px rgba(56,189,248,0.65)); }
  .arch-edge .edge-return-path { fill: none; stroke: #34d399; stroke-width: 1.4; stroke-dasharray: 4 3; opacity: 0.52; transition: opacity 0.16s, stroke-width 0.16s; }
  .arch-edge.active .edge-return-path, .arch-edge:hover .edge-return-path { opacity: 0.92; stroke-width: 1.9; }
  .arch-edge.dimmed .edge-return-path { opacity: 0.16; }
  .arch-edge.seq-playing-fwd { opacity: 1 !important; }
  .arch-edge.seq-playing-fwd .edge-path { stroke-width: 3.6 !important; filter: drop-shadow(0 0 6px rgba(56,189,248,0.72)); }
  .arch-edge.seq-playing-fwd .edge-return-path { opacity: 0.25; }
  .arch-edge.seq-playing-ret { opacity: 1 !important; }
  .arch-edge.seq-playing-ret .edge-path { opacity: 0.4; }
  .arch-edge.seq-playing-ret .edge-return-path { opacity: 1 !important; stroke: #34d399; stroke-width: 3.2 !important; filter: drop-shadow(0 0 6px rgba(52,211,153,0.75)); }
  .edge-label-bg { fill: var(--bg); stroke: var(--border); stroke-width: 1; rx: 4; }
  .edge-label-bg.exec-async { stroke: rgba(245,158,11,0.62); }
  .edge-label-bg.exec-parallel { stroke: rgba(20,184,166,0.68); }
  .edge-label-bg.exec-conditional { stroke: rgba(251,113,133,0.65); }
  .edge-label-bg.exec-return { stroke: rgba(52,211,153,0.68); }
  .edge-label-tx { fill: var(--text-muted); font-size: 9.5px; font-weight: 700; text-anchor: middle; dominant-baseline: central; pointer-events: none; }
  .edge-label-tx.exec-async { fill: var(--amber); }
  .edge-label-tx.exec-parallel { fill: var(--emerald); }
  .edge-label-tx.exec-conditional { fill: var(--rose); }
  .edge-label-tx.exec-return { fill: var(--emerald); font-size: 9px; }
  .flow-dot { fill: #38bdf8; pointer-events: none; }
  .flow-dot.security, .flow-dot.conditional { fill: #fb7185; }
  .flow-dot.dashed, .flow-dot.async { fill: #fbbf24; }
  .flow-dot.parallel { fill: #2dd4bf; }
  .flow-dot.return { fill: #34d399; }
  body.still-motion .flow-dot { display: none; }

  /* 3-Flow Syllabus Table Section */
  .syllabus-flow {
    background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px;
    padding: 14px 16px; margin-bottom: 14px;
  }
  .sf-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 10px; flex-wrap: wrap; }
  .sf-badge {
    font-size: 10.5px; font-weight: 800; padding: 2px 9px; border-radius: 999px;
    background: var(--accent-soft); color: var(--accent); border: 1px solid var(--accent-ring);
  }
  .sf-badge.emerald { background: var(--emerald-soft); color: var(--emerald); border-color: rgba(52,211,153,0.4); }
  .sf-badge.rose { background: var(--rose-soft); color: var(--rose); border-color: rgba(251,113,133,0.4); }
  .sf-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
  .sf-table th, .sf-table td { padding: 9px 10px; border-top: 1px solid var(--border); text-align: left; vertical-align: middle; }
  .sf-table th { color: var(--text-dim); font-size: 11px; font-weight: 700; border-top: none; background: var(--bg-panel); }
  .sf-row { cursor: pointer; transition: background 0.12s; }
  .sf-row:hover { background: var(--bg-hover); }
  .st-code {
    display: inline-flex; align-items: center; justify-content: center;
    padding: 2px 8px; border-radius: 6px; font-family: ui-monospace, Consolas, monospace;
    font-size: 11px; font-weight: 800; background: var(--accent-soft); color: var(--accent);
  }
  .st-code.done { background: var(--emerald); color: #052e16; }

  /* ===== VIEW 2: STATION-BY-STATION PROGRESSIVE STUDIO (METRO + LEFT CODE <-> RIGHT FLOW) ===== */
  .metro-bar {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    padding: 8px 14px; background: var(--bg-elev); border-bottom: 1px solid var(--border);
    flex-shrink: 0; flex-wrap: wrap;
  }
  .metro-flow-tabs { display: flex; gap: 4px; }
  .metro-flow-btn {
    border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-muted);
    padding: 4px 10px; border-radius: 7px; cursor: pointer; font-size: 11.5px; font-weight: 700;
  }
  .metro-flow-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }

  .metro-track { display: flex; align-items: center; gap: 4px; flex: 1; justify-content: center; flex-wrap: wrap; }
  .metro-stop {
    display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 999px;
    border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-muted);
    cursor: pointer; font-size: 11.5px; font-weight: 600; transition: all 0.14s;
  }
  .metro-stop:hover { color: var(--text); border-color: var(--border-strong); }
  .metro-stop.active { background: var(--accent-soft); color: var(--accent); border-color: var(--accent); font-weight: 800; }
  .metro-stop.done { border-color: rgba(52,211,153,0.45); color: var(--emerald); }
  .metro-arrow { color: var(--text-dim); font-size: 11px; user-select: none; }

  .station-context {
    display: grid; grid-template-columns: 1fr 1.35fr 1fr; gap: 10px;
    padding: 10px 14px; background: var(--bg-panel); border-bottom: 1px solid var(--border); flex-shrink: 0;
  }
  .ctx-box { background: var(--bg-elev); border: 1px solid var(--border); border-radius: 9px; padding: 8px 11px; }
  .ctx-box.in { border-left: 3px solid var(--accent); }
  .ctx-box.mid { border-left: 3px solid var(--emerald); }
  .ctx-box.out { border-left: 3px solid var(--amber); }
  .ctx-lbl { font-size: 10.5px; font-weight: 800; color: var(--text-muted); margin-bottom: 3px; display: flex; justify-content: space-between; align-items: center; }
  .ctx-txt { font-size: 12px; color: var(--text); line-height: 1.48; }
  .ctx-txt code, .exp-body code, .quiz-exp code, .ins-body code, .pitch-script code, .exam-ans code {
    font-family: ui-monospace, Consolas, monospace; font-size: 11px;
    background: var(--bg); padding: 1px 4px; border-radius: 4px; color: var(--accent); border: 1px solid var(--border);
  }

  .station-split { display: flex; flex: 1; min-height: 0; overflow: hidden; }
  .st-left {
    width: 50%; min-width: 340px; display: flex; flex-direction: column;
    background: var(--code-bg); border-right: 1px solid var(--border); min-height: 0;
  }
  .st-right {
    flex: 1; min-width: 340px; display: flex; flex-direction: column;
    background: var(--bg); min-height: 0; overflow-y: auto; padding: 12px 14px 20px;
  }

  .st-code-head {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    padding: 6px 10px; background: var(--bg-panel); border-bottom: 1px solid var(--border); flex-shrink: 0;
  }
  .st-pane-switch {
    display: inline-flex; align-items: center; gap: 2px; flex-shrink: 0;
    background: var(--bg); padding: 2px; border-radius: 7px; border: 1px solid var(--border);
  }
  .st-pane-tab {
    border: none; background: transparent; color: var(--text-muted);
    padding: 3px 9px; border-radius: 5px; cursor: pointer; font-size: 11.5px; font-weight: 700; white-space: nowrap;
  }
  .st-pane-tab:hover { color: var(--text); }
  .st-pane-tab.active { background: var(--accent); color: #fff; }
  .st-file-tabs { display: flex; gap: 4px; overflow-x: auto; flex: 1; min-width: 0; }
  .st-file-tab {
    border: 1px solid transparent; background: transparent; color: var(--text-muted);
    padding: 4px 9px; border-radius: 6px; cursor: pointer; font-size: 11.5px;
    font-family: ui-monospace, Consolas, monospace; white-space: nowrap;
  }
  .st-file-tab:hover { background: var(--bg-hover); color: var(--text); }
  .st-file-tab.active { background: var(--code-bg); color: var(--accent); border-color: var(--border-strong); font-weight: 700; }

  .st-path-bar {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    padding: 4px 12px; background: var(--gutter-bg); border-bottom: 1px solid var(--border);
    font-size: 11px; color: var(--text-muted); flex-shrink: 0; font-family: ui-monospace, Consolas, monospace;
  }
  .st-path-bar > span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .st-code-scroll { flex: 1; overflow: auto; padding-bottom: 36px; }

  .code-table { width: 100%; border-collapse: collapse; font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12.2px; line-height: 1.58; }
  .code-row.mapped { cursor: pointer; }
  .code-row.mapped:hover { background: var(--line-hover); }
  .code-row.active-line { background: var(--line-hl) !important; }
  .ln-cell {
    width: 50px; min-width: 50px; text-align: right; padding: 0 9px 0 6px;
    color: var(--text-dim); user-select: none; background: var(--gutter-bg);
    border-left: 3px solid transparent; position: sticky; left: 0;
  }
  .code-row.mapped .ln-cell { border-left-color: rgba(56,189,248,0.35); color: var(--text-muted); }
  .code-row.active-line .ln-cell { border-left-color: var(--accent); color: var(--accent); font-weight: 800; }
  .code-cell { padding: 0 12px 0 10px; white-space: pre; tab-size: 4; color: var(--text); }
  .syn-kw { color: var(--syn-kw); font-weight: 500; }
  .syn-ty { color: var(--syn-ty); }
  .syn-fn { color: var(--syn-fn); }
  .syn-str { color: var(--syn-str); }
  .syn-num { color: var(--syn-num); }
  .syn-cmt { color: var(--syn-cmt); font-style: italic; }

  /* Per-line Chinese Code Annotations (v5) */
  .note-mode-group {
    display: inline-flex; align-items: center; gap: 2px; flex-shrink: 0;
    background: var(--bg); padding: 2px; border-radius: 6px; border: 1px solid var(--border);
  }
  .note-mode-btn {
    border: none; background: transparent; color: var(--text-muted);
    padding: 2px 7px; border-radius: 4px; cursor: pointer; font-size: 10.5px; font-weight: 700; white-space: nowrap;
  }
  .note-mode-btn:hover { color: var(--text); }
  .note-mode-btn.active { background: var(--emerald-soft); color: var(--emerald); }
  .code-note-inline {
    margin-left: 14px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
    font-size: 11px; color: var(--emerald); opacity: 0.88; font-style: normal; user-select: none;
  }
  .code-note-row td { padding-top: 0; padding-bottom: 3px; }
  .code-note-row.mapped { cursor: pointer; }
  .code-note-row.active-line { background: var(--line-hl) !important; }
  .code-note-ln {
    width: 50px; min-width: 50px; background: var(--gutter-bg);
    border-left: 3px solid transparent; position: sticky; left: 0;
  }
  .code-note-row.mapped .code-note-ln { border-left-color: rgba(56,189,248,0.22); }
  .code-note-row.active-line .code-note-ln { border-left-color: var(--accent); }
  .code-note-cell {
    padding: 0 12px 2px 10px; white-space: pre-wrap; word-break: break-word;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif;
    font-size: 11px; line-height: 1.38; color: var(--emerald); opacity: 0.88;
  }
  .code-note-indent { font-family: ui-monospace, Consolas, monospace; white-space: pre; opacity: 0.45; }

  /* STEP 1: Why This Code Exists (v2 Pedagogy brought into v5) */
  .why-panel {
    background: var(--bg-card); border: 1px solid var(--border); border-radius: 11px;
    padding: 11px 13px; margin-bottom: 10px;
  }
  .why-head {
    display: flex; align-items: center; justify-content: space-between; gap: 8px;
    margin-bottom: 9px;
  }
  .step-pill {
    display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 999px;
    font-family: ui-monospace, Consolas, monospace; font-size: 10px; font-weight: 800;
    background: var(--accent-soft); color: var(--accent); border: 1px solid var(--accent-ring);
    margin-right: 6px;
  }
  .why-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .why-box {
    background: var(--bg-panel); border: 1px solid var(--border); border-radius: 9px;
    padding: 9px 11px;
  }
  .why-box.pain { border-left: 3px solid var(--accent); }
  .why-box.analogy { border-left: 3px solid var(--emerald); }
  .why-box-title { font-size: 11px; font-weight: 800; margin-bottom: 4px; }
  .why-box.pain .why-box-title { color: var(--accent); }
  .why-box.analogy .why-box-title { color: var(--emerald); }
  .why-box-body { font-size: 12px; color: var(--text); line-height: 1.54; }
  .why-avoid {
    margin-top: 8px; padding: 8px 11px; border-radius: 8px; font-size: 11.8px; line-height: 1.5;
    background: var(--amber-soft); border: 1px solid rgba(251,191,36,0.36); color: var(--text);
  }
  .why-avoid strong { color: var(--amber); }
  .why-box-body code, .why-avoid code, .io-transform-list code, .io-table code {
    font-family: ui-monospace, Consolas, monospace; font-size: 11px;
    background: var(--bg); padding: 1px 4px; border-radius: 4px; color: var(--accent); border: 1px solid var(--border);
  }
  .why-panel.collapsed .why-body-wrap { display: none; }
  .why-panel.collapsed .why-head { margin-bottom: 0; }

  /* STEP 3: Concrete Input / Transform / Output Data Contract Inspector (v5) */
  .io-tabs { display: flex; gap: 4px; flex-wrap: wrap; }
  .io-tab {
    border: 1px solid var(--border); background: var(--bg-panel); color: var(--text-muted);
    padding: 3px 9px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 700;
  }
  .io-tab:hover { color: var(--text); }
  .io-tab.active { background: var(--accent-soft); color: var(--accent); border-color: var(--accent-ring); }
  .io-block {
    margin-top: 8px; background: var(--bg-panel); border: 1px solid var(--border);
    border-radius: 9px; padding: 9px 11px;
  }
  .io-block.in { border-left: 3px solid var(--accent); }
  .io-block.tr { border-left: 3px solid var(--accent-2); }
  .io-block.out { border-left: 3px solid var(--emerald); }
  .io-block-head {
    display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;
    margin-bottom: 6px;
  }
  .io-block-title { font-size: 11.5px; font-weight: 800; }
  .io-block.in .io-block-title { color: var(--accent); }
  .io-block.tr .io-block-title { color: var(--accent-2); }
  .io-block.out .io-block-title { color: var(--emerald); }
  .io-type-badge {
    font-family: ui-monospace, Consolas, monospace; font-size: 10.5px; padding: 2px 7px;
    border-radius: 5px; background: var(--bg); border: 1px solid var(--border); color: var(--text-muted);
  }
  .io-table { width: 100%; border-collapse: collapse; font-size: 11.3px; margin-bottom: 7px; }
  .io-table th, .io-table td { padding: 4px 7px; border-top: 1px solid var(--border); text-align: left; vertical-align: top; }
  .io-table th { color: var(--text-dim); font-size: 10.5px; border-top: none; background: var(--bg-elev); }
  .io-transform-list { margin: 0; padding-left: 18px; font-size: 11.8px; line-height: 1.56; color: var(--text); }
  .io-transform-list li { margin-bottom: 3px; }
  .io-pre {
    margin: 0; padding: 8px 10px; border-radius: 7px;
    background: var(--code-bg); border: 1px solid var(--border);
    font-family: ui-monospace, Consolas, monospace; font-size: 11px; line-height: 1.48;
    white-space: pre-wrap; word-break: break-word; overflow-x: auto;
  }
  .io-pre.in { color: var(--accent); }
  .io-pre.out { color: var(--emerald); }
  .ctx-jump-link {
    border: none; background: transparent; color: var(--accent); cursor: pointer;
    font-size: 10.5px; font-weight: 700; padding: 0; text-decoration: underline;
  }
  .ctx-box.out .ctx-jump-link { color: var(--amber); }

  .mini-panel {
    background: var(--bg-card); border: 1px solid var(--border); border-radius: 11px;
    padding: 11px 13px; margin-bottom: 10px;
  }
  .mp-title { font-size: 12.5px; font-weight: 800; margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; gap: 8px; }
  .st-mini-svg { width: 100%; height: auto; display: block; user-select: none; background: var(--bg); border-radius: 8px; border: 1px solid var(--border); }
  .exp-grid { display: grid; grid-template-columns: 1.2fr 1fr; gap: 8px; margin-top: 9px; }
  .exp-box { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 8px; padding: 8px 10px; }
  .exp-box.info { border-left: 3px solid var(--accent); }
  .exp-box.warn { border-left: 3px solid var(--rose); }
  .exp-head { font-size: 10.5px; font-weight: 800; color: var(--accent); margin-bottom: 3px; }
  .exp-box.warn .exp-head { color: var(--rose); }
  .exp-body { font-size: 12px; color: var(--text); line-height: 1.5; }
  .packet-pre {
    margin: 5px 0 0; padding: 7px 10px; border-radius: 7px;
    background: var(--code-bg); border: 1px solid var(--border);
    font-family: ui-monospace, Consolas, monospace; font-size: 11px; color: var(--emerald);
    white-space: pre-wrap; word-break: break-word;
  }

  .quiz-opts { display: grid; gap: 6px; }
  .quiz-opt {
    width: 100%; text-align: left; padding: 7px 11px; border-radius: 8px;
    border: 1px solid var(--border-strong); background: var(--bg-panel); color: var(--text);
    cursor: pointer; font-size: 12px; display: flex; align-items: flex-start; gap: 8px;
  }
  .quiz-opt:hover { border-color: var(--accent); background: var(--bg-hover); }
  .quiz-opt.correct { background: var(--emerald-soft); border-color: var(--emerald); font-weight: 600; }
  .quiz-opt.wrong { background: var(--rose-soft); border-color: var(--rose); }
  .opt-letter {
    width: 19px; height: 19px; border-radius: 50%; flex-shrink: 0;
    display: grid; place-items: center; font-size: 10.5px; font-weight: 800;
    background: var(--bg-elev); border: 1px solid var(--border-strong); color: var(--text-muted);
  }
  .quiz-opt.correct .opt-letter { background: var(--emerald); color: #052e16; border-color: var(--emerald); }
  .quiz-opt.wrong .opt-letter { background: var(--rose); color: #fff; border-color: var(--rose); }
  .quiz-exp {
    margin-top: 8px; padding: 8px 11px; border-radius: 8px; font-size: 12px; display: none;
    background: var(--emerald-soft); border: 1px solid rgba(52,211,153,0.4);
  }
  .quiz-exp.show { display: block; }
  .quiz-exp.fail { background: var(--rose-soft); border-color: rgba(251,113,133,0.4); }

  .station-foot {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    padding: 7px 14px; background: var(--bg-elev); border-top: 1px solid var(--border); flex-shrink: 0;
  }

  /* ===== VIEW 3: INTEGRATED PANORAMIC WORKBENCH ===== */
  .wb-subbar {
    display: flex; align-items: center; justify-content: space-between; gap: 10px;
    padding: 6px 12px; background: var(--bg-panel); border-bottom: 1px solid var(--border); flex-shrink: 0;
  }
  .wb-nav-left { display: flex; align-items: center; gap: 6px; }
  .wb-module-tabs { display: flex; align-items: center; gap: 3px; background: var(--bg); padding: 2px; border-radius: 8px; border: 1px solid var(--border); }
  .wb-module-tab { border: none; background: transparent; color: var(--text-muted); padding: 4px 9px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600; white-space: nowrap; }
  .wb-module-tab:hover { color: var(--text); background: var(--bg-hover); }
  .wb-module-tab.active { background: var(--accent); color: #fff; }
  .wb-picker { position: relative; }
  .wb-picker-btn { border: 1px solid var(--border-strong); background: var(--bg-elev); color: var(--text); padding: 4px 10px; border-radius: 7px; cursor: pointer; font-size: 12px; font-weight: 600; white-space: nowrap; }
  .wb-picker-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }
  .wb-menu { display: none; position: absolute; top: calc(100% + 6px); left: 0; z-index: 140; width: 280px; background: var(--bg-elev); border: 1px solid var(--border-strong); border-radius: 10px; box-shadow: 0 16px 40px rgba(0,0,0,0.48); padding: 6px; }
  .wb-menu.open { display: block; }
  .wb-menu-item { width: 100%; border: none; background: transparent; color: var(--text); text-align: left; padding: 6px 8px; border-radius: 6px; cursor: pointer; display: flex; justify-content: space-between; font-size: 12px; }
  .wb-menu-item:hover { background: var(--bg-hover); }
  .wb-menu-item.active { background: var(--accent-soft); color: var(--accent); font-weight: 700; }

  .wb-split { display: flex; flex: 1; min-height: 0; overflow: hidden; }
  .wb-pane-code { width: 48%; min-width: 320px; display: flex; flex-direction: column; background: var(--code-bg); border-right: 1px solid var(--border); min-height: 0; }
  .wb-code-header { display: flex; padding: 5px 10px; background: var(--bg-panel); border-bottom: 1px solid var(--border); flex-shrink: 0; }
  .wb-file-tabs { display: flex; gap: 4px; overflow-x: auto; flex: 1; }
  .wb-file-tab { border: 1px solid transparent; background: transparent; color: var(--text-muted); padding: 4px 9px; border-radius: 6px; cursor: pointer; font-size: 11.5px; font-family: ui-monospace, Consolas, monospace; white-space: nowrap; }
  .wb-file-tab.active { background: var(--code-bg); color: var(--text); border-color: var(--border-strong); font-weight: 700; }
  .wb-file-tab.peek { border-color: var(--accent); color: var(--accent); }
  .wb-tree-toolbar { display: none; align-items: center; gap: 6px; padding: 6px 10px; background: var(--gutter-bg); border-bottom: 1px solid var(--border); flex-shrink: 0; }
  .wb-tree-toolbar.visible { display: flex; }
  .wb-tree-filter { flex: 1; padding: 4px 9px; border-radius: 6px; font-size: 12px; background: var(--code-bg); color: var(--text); border: 1px solid var(--border-strong); outline: none; }
  .wb-path-bar { display: flex; justify-content: space-between; gap: 10px; padding: 4px 12px; background: var(--gutter-bg); border-bottom: 1px solid var(--border); font-size: 11px; color: var(--text-muted); flex-shrink: 0; font-family: ui-monospace, Consolas, monospace; }
  .wb-path-bar > span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .wb-code-scroll { flex: 1; overflow: auto; padding: 6px 0 48px; }
  .region-banner-row td { padding: 6px 12px 3px 10px; background: var(--code-bg); }
  .region-pill { display: inline-flex; align-items: center; gap: 5px; padding: 3px 9px; border-radius: 999px; font-size: 11px; font-weight: 600; background: var(--accent-soft); color: var(--accent); border: 1px solid var(--accent-ring); cursor: pointer; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif; }
  .region-pill.active, .region-pill:hover { background: var(--accent); color: #fff; }
  .jump-chip { display: inline-flex; align-items: center; gap: 4px; margin-left: 6px; padding: 2px 8px; border-radius: 999px; font-size: 11px; font-weight: 600; background: var(--emerald-soft); color: var(--emerald); border: 1px solid rgba(52,211,153,0.42); cursor: pointer; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif; }
  .jump-chip:hover { background: var(--emerald); color: #052e16; }
  .code-row.filter-hidden, .region-banner-row.filter-hidden { display: none; }
  .tree-branch { color: var(--text-dim); }
  .tree-dir { color: var(--accent); font-weight: 700; }
  .tree-route { color: var(--syn-num); font-weight: 600; }
  .tree-file { color: var(--text); }
  .tree-cmt { color: var(--syn-str); font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif; font-size: 12px; }

  .splitter { width: 6px; cursor: col-resize; background: var(--bg); border-left: 1px solid var(--border); border-right: 1px solid var(--border); flex-shrink: 0; }
  .splitter:hover, .splitter.dragging { background: var(--accent); }

  .wb-pane-diagram { flex: 1; min-width: 320px; display: flex; flex-direction: column; background: var(--bg); min-height: 0; }
  .wb-diag-header { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 6px 12px; background: var(--bg-panel); border-bottom: 1px solid var(--border); flex-shrink: 0; }
  .wb-diag-left { display: flex; align-items: center; gap: 8px; min-width: 0; flex: 1; }
  .wb-back-btn { display: none; padding: 4px 9px; border-radius: 7px; font-size: 11.5px; font-weight: 700; background: var(--accent-soft); color: var(--accent); border: 1px solid var(--accent-ring); cursor: pointer; white-space: nowrap; }
  .wb-back-btn.visible { display: inline-flex; }
  .wb-canvas-wrap { flex: 1; position: relative; overflow: hidden; cursor: grab; background-image: radial-gradient(var(--canvas-dot) 1px, transparent 1px); background-size: 20px 20px; }
  .wb-canvas-svg { width: 100%; height: 100%; display: block; user-select: none; }
  .icon-btn { padding: 4px 8px; border-radius: 5px; border: 1px solid var(--border); background: var(--bg-elev); color: var(--text-muted); cursor: pointer; font-size: 11.5px; white-space: nowrap; }
  .icon-btn.on { color: var(--accent); border-color: var(--accent-ring); background: var(--accent-soft); }
  .wb-inspector { flex-shrink: 0; background: var(--bg-elev); border-top: 1px solid var(--border); }
  .wb-ins-bar { display: flex; justify-content: space-between; align-items: center; padding: 5px 14px; border-bottom: 1px solid var(--border); background: var(--bg-panel); }
  .wb-ins-grid { display: grid; grid-template-columns: 1.2fr 1fr 1.2fr; gap: 10px; padding: 9px 14px; max-height: 138px; overflow-y: auto; }
  .wb-inspector.collapsed .wb-ins-grid { display: none; }
  .ins-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 8px; padding: 8px 11px; }
  .ins-body { font-size: 12px; line-height: 1.5; color: var(--text-muted); }

  /* ===== VIEW 4: INTERVIEW ===== */
  .card { background: var(--bg-card); border: 1px solid var(--border); border-radius: 14px; padding: 16px 18px; margin-bottom: 14px; }
  .card-head { display: flex; justify-content: space-between; align-items: center; padding-bottom: 9px; margin-bottom: 12px; border-bottom: 1px solid var(--border); }
  .pitch-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .pitch-card { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 11px; padding: 12px 14px; }
  .pitch-script { font-size: 12.5px; line-height: 1.6; margin-top: 6px; padding-top: 6px; border-top: 1px dashed var(--border); }
  .skip-table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
  .skip-table th, .skip-table td { padding: 9px 11px; border-bottom: 1px solid var(--border); text-align: left; }
  .skip-table th { background: var(--bg-panel); color: var(--text-muted); font-size: 11.5px; }
  .exam-list { display: grid; gap: 8px; }
  .exam-item { background: var(--bg-panel); border: 1px solid var(--border); border-radius: 10px; padding: 10px 14px; }
  .exam-item.checked { border-color: rgba(52,211,153,0.45); }
  .exam-ans { display: none; margin-top: 8px; padding: 8px 12px; border-radius: 8px; background: var(--bg-elev); border-left: 3px solid var(--emerald); font-size: 12.5px; color: var(--text-muted); }
  .exam-ans.open { display: block; }

  /* Search Modal */
  .search-modal { position: fixed; inset: 0; background: rgba(0,0,0,0.58); z-index: 200; display: none; align-items: flex-start; justify-content: center; padding-top: 9vh; }
  .search-modal.open { display: flex; }
  .search-box { width: 600px; max-width: 92vw; background: var(--bg-elev); border: 1px solid var(--border-strong); border-radius: 12px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
  .search-input { width: 100%; padding: 12px 15px; border: none; outline: none; background: transparent; color: var(--text); font-size: 14px; border-bottom: 1px solid var(--border); }
  .search-results { max-height: 380px; overflow-y: auto; padding: 6px; }
  .search-item { padding: 8px 11px; border-radius: 7px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 10px; }
  .search-item:hover { background: var(--bg-hover); }

  @media (max-width: 980px) {
    .station-context, .exp-grid, .pitch-grid, .wb-ins-grid, .dos-body, .dos-qa-grid, .sc-grid { grid-template-columns: 1fr; }
    .station-split, .wb-split, .bp-split { flex-direction: column; }
    .bp-dir-dock { width: 100% !important; max-width: none; border-left: none; border-top: 1px solid var(--border); }
    .bp-dir-inner { position: static; max-height: 360px; }
    .st-left, .wb-pane-code { width: 100% !important; height: 45%; border-right: none; border-bottom: 1px solid var(--border); }
    .splitter { display: none; }
    .brand-badge { display: none; }
  }
</style>
</head>
<body>
<div class="app">
  <!-- Top Bar -->
  <header class="topbar">
    <div class="brand">
      <div class="brand-logo">${logoChar}</div>
      <div class="brand-title">${projectName} 架构驱动 · 全链路源码学习系统</div>
      <span class="brand-badge">${badgeText}</span>
    </div>

    <nav class="nav-tabs" id="navTabs">
      <button class="nav-tab active" data-view="overview">🏛️ 1. 架构与全链路总览</button>
      <button class="nav-tab" data-view="station">🚆 2. 沿链路循序精读</button>
      <button class="nav-tab" data-view="workbench">${nav3Label}</button>
      <button class="nav-tab" data-view="interview">🎯 4. 面试总考与避坑</button>
    </nav>

    <div class="top-right">
      ${liveTourHref ? `<a class="btn primary" id="btnLiveTourLink" href="${liveTourHref}" style="text-decoration:none" title="打开配套 3 列交互式动态导览沙盘">${liveTourLabel}</a>` : ''}
      <span class="rank-pill" id="rankPill" title="查看全链路通关进度">已通关 0 / ${PAYLOAD.stations?.length || 0} 站</span>
      <button class="btn" id="btnSearch" title="全局搜索 (Ctrl+K)">🔍 搜索</button>
      <button class="btn" id="btnTheme" title="切换深浅色主题">☀ 浅色</button>
    </div>
  </header>

  <main class="stage" id="stage">
    <!-- VIEW 1: ARCHITECTURE + 3-FLOW DATAFLOW OVERVIEW + SYLLABUS -->
    <section class="view active" id="viewOverview"></section>

    <!-- VIEW 2: STATION-BY-STATION PROGRESSIVE LEARNING STUDIO (METRO + LEFT CODE <-> RIGHT FLOW) -->
    <section class="view full-view" id="viewStation"></section>

    <!-- VIEW 3: INTEGRATED FULL-SCREEN DIRECTORY TREE + 9-MODULE WORKBENCH -->
    <section class="view full-view" id="viewWorkbench">
      <div class="wb-subbar">
        <div class="wb-nav-left">
          <div class="wb-module-tabs" id="wbModuleTabs"></div>
          <div class="wb-picker" id="wbPicker">
            <button class="wb-picker-btn" id="wbBtnPicker">📂 全部模块 ▾</button>
            <div class="wb-menu" id="wbMenu"></div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <button class="btn success" id="wbBtnGoStation">🚆 回到对应链路站点</button>
          <button class="btn" id="wbBtnPrev">◀ 上一步</button>
          <span style="font-family:ui-monospace,Consolas,monospace;font-size:11px;color:var(--text-muted)" id="wbStepCounter">1/9</span>
          <button class="btn primary" id="wbBtnNext">下一步 ▶</button>
          <button class="btn" id="wbBtnPlay">▶ 自动演练</button>
        </div>
      </div>
      <div class="wb-split">
        <section class="wb-pane-code" id="wbPaneCode">
          <div class="wb-code-header" style="align-items:center;justify-content:space-between;gap:8px">
            <div class="wb-file-tabs" id="wbFileTabs"></div>
            <div class="note-mode-group" id="wbNoteModeGroup" style="display:none" title="切换源码中文逐行备注展示方式">
              <button class="note-mode-btn active" data-nmode="below">💬 行下备注</button>
              <button class="note-mode-btn" data-nmode="inline">行尾</button>
              <button class="note-mode-btn" data-nmode="off">隐藏</button>
            </div>
          </div>
          <div class="wb-tree-toolbar" id="wbTreeToolbar">
            <input class="wb-tree-filter" id="wbTreeFilter" placeholder="过滤目录、文件名、路由或中文备注..." />
            <button class="icon-btn" id="wbBtnCopyTree">📋 复制目录树</button>
          </div>
          <div class="wb-path-bar"><span id="wbActiveFilePath">—</span><span id="wbCodeLinkStatus">双向点击定位</span></div>
          <div class="wb-code-scroll" id="wbCodeScroll"><table class="code-table" id="wbCodeTable"></table></div>
        </section>
        <div class="splitter" id="wbSplitter" title="拖动调整左右宽度"></div>
        <section class="wb-pane-diagram">
          <div class="wb-diag-header">
            <div class="wb-diag-left">
              <button class="wb-back-btn" id="wbBtnBackOverview">← 返回全景</button>
              <div style="min-width:0">
                <div style="font-weight:700;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" id="wbDiagramTitle">—</div>
                <div style="font-size:11px;color:var(--text-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis" id="wbDiagramSub">—</div>
              </div>
            </div>
            <div style="display:flex;gap:4px;align-items:center">
              <button class="icon-btn on" id="wbBtnOverviewMode" style="display:none">🚀 点击进图</button>
              <button class="icon-btn" id="wbBtnZoomOut">−</button>
              <button class="icon-btn" id="wbBtnZoomReset">适配</button>
              <button class="icon-btn" id="wbBtnZoomIn">+</button>
              <button class="icon-btn on" id="wbBtnMotion">⚡ 动效</button>
              <button class="icon-btn" id="wbBtnClearFocus">全部</button>
            </div>
          </div>
          <div class="wb-canvas-wrap" id="wbCanvasWrap">
            <svg class="wb-canvas-svg" id="wbSvg" xmlns="http://www.w3.org/2000/svg"></svg>
          </div>
        </section>
      </div>
      <footer class="wb-inspector" id="wbInspector">
        <div class="wb-ins-bar">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <strong id="wbInsNodeName" style="font-size:13px">—</strong>
            <span style="font-family:ui-monospace,Consolas,monospace;font-size:11px;padding:2px 7px;border-radius:5px;background:var(--accent-soft);color:var(--accent);cursor:pointer" id="wbInsLoc">—</span>
            <button class="jump-chip" id="wbInsJumpBtn" style="display:none">↗ 进入流程图</button>
          </div>
          <button class="icon-btn" id="wbBtnToggleIns">收起精讲 ▾</button>
        </div>
        <div class="wb-ins-grid">
          <div class="ins-card"><div style="font-size:11px;font-weight:700;color:var(--accent);margin-bottom:4px">⚙ 核心源码机制</div><div class="ins-body" id="wbInsDeepDive"></div></div>
          <div class="ins-card"><div style="font-size:11px;font-weight:700;color:var(--amber);margin-bottom:4px">⚠ 线上避坑与边界</div><div class="ins-body" id="wbInsPitfall"></div></div>
          <div class="ins-card"><div style="font-size:11px;font-weight:700;color:var(--rose);margin-bottom:4px">🎯 面试高频追问与答法</div><div class="ins-body" id="wbInsInterview"></div></div>
        </div>
      </footer>
    </section>

    <!-- VIEW 4: INTERVIEW SPRINT & 10-QUESTION EXAM -->
    <section class="view" id="viewInterview"></section>
  </main>

  <!-- PERSISTENT CROSS-VIEW LIVE SCENARIO WALKTHROUGH DOCK -->
  <section class="sc-dock" id="globalScenarioDock"></section>
</div>

<!-- Search Modal -->
<div class="search-modal" id="searchModal">
  <div class="search-box">
    <input class="search-input" id="searchInput" placeholder="${searchPlaceholder}" />
    <div class="search-results" id="searchResults"></div>
  </div>
</div>

<!-- Overview Module Fullscreen Dossier Modal -->
<div class="dos-modal" id="dossierModal">
  <div class="dos-modal-box" id="dossierModalBox"></div>
</div>

<script>
const DATA = ${payloadJSON};
const WB_MODULES = DATA.workbenchModules || [];
const FIRST_STATION_ID = (DATA.flows?.[0]?.stationIds?.[0]) || (DATA.stations?.[0]?.id) || '';
const STORAGE_KEY = (DATA.meta && DATA.meta.storageKey) || ('repo_mastery_' + String(DATA.meta?.projectName || 'repo').toLowerCase().replace(/[^a-z0-9]+/g, '_') + '_v1');

const TYPE_VAR = {
  frontend: 'frontend', backend: 'backend', database: 'database',
  security: 'security', messagebus: 'messagebus', cloud: 'cloud', external: 'external',
};

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    currentStationId: FIRST_STATION_ID,
    completed: [],
    quizChoice: {},
    quizPassed: {},
    examChecked: {},
  };
}
const progress = loadProgress();
function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch {}
}

const ui = {
  view: 'overview', // overview | station | workbench | interview
  blueprintMode: 'dataflow', // dataflow | techarch | businessflow | layeredarch
  flowFilter: 'all',
  bizFilter: 'all',
  layeredFilter: 'all',
  selectedTechCompId: (DATA.techArch?.components?.[0]?.id) || '',
  selectedDfStationId: FIRST_STATION_ID,
  selectedBizNodeId: (DATA.businessFlow?.nodes?.[0]?.id) || '',
  selectedLayeredNodeId: (DATA.layeredArch?.nodes?.[0]?.id) || '',
  dossierCollapsed: false,
  dossierModalOpen: false,
  dossierOpenAns: {},
  ovDirOpen: true,
  ovDirWidthPct: 33,
  ovDirFilter: '',
  stLeftTab: 'code', // code | tree
  stDirFilter: '',
  seqReplayTimers: [],
  seqReplayActive: false,
  scenarioOpen: false,
  scenarioId: '',
  scenarioStepIdx: 0,
  scenarioPlaying: false,
  scenarioTimer: null,
  scenarioSpeedMs: 2600,
  scenarioAutoDrill: true,
  activeStepId: null,
  activeFileId: null,
  noteMode: 'below', // below | inline | off
  ioTab: 'all', // all | in | tr | out
  whyCollapsed: false,
};

const wb = {
  moduleIdx: 0, activeFileId: null, activeNodeId: null, activeEdgeId: null,
  playing: false, playTimer: null, motionOn: true,
  zoom: 1, panX: 0, panY: 0, treeFilter: '',
  overviewClickMode: 'drill', lastOverviewNodeId: (WB_MODULES[0]?.nodes?.[0]?.id) || null, initialized: false,
};

const $ = (id) => document.getElementById(id);
function escapeHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function formatInline(s) {
  return escapeHtml(s)
    .replace(/\\*\\*([^\\*]+)\\*\\*/g, '<strong>$1</strong>')
    .replace(/\`([^\`]+)\`/g, '<code>$1</code>');
}
function textUnits(s) {
  let u = 0; for (const ch of s) u += ch.charCodeAt(0) > 127 ? 1.85 : 1.0; return u;
}

// ===== Shared Multi-language Syntax Highlighter (18+ Languages + Plain Fallback) =====
const GO_KW = new Set(['package','import','func','return','if','else','for','range','switch','case','default','type','struct','interface','map','chan','go','defer','select','break','continue','const','var']);
const GO_TY = new Set(['string','int','int64','uint64','float64','bool','byte','rune','error','any','nil','true','false']);
const PY_KW = new Set(['def','class','return','if','elif','else','for','in','while','try','except','finally','with','as','import','from','yield','raise','pass','and','or','not','is','lambda','async','await','match','case']);
const PY_TY = new Set(['None','True','False','str','int','float','bool','dict','list','tuple','bytes','Optional','Any','Union','Callable']);
const TS_KW = new Set(['import','export','from','type','interface','const','let','var','function','async','await','return','if','else','for','of','in','new','try','catch','finally','throw','switch','case','default','class','extends','implements','private','public','readonly','typeof','keyof','as']);
const TS_TY = new Set(['string','number','boolean','any','void','null','undefined','true','false','Record','Array','Promise','Map','Set','Partial']);
const RS_KW = new Set(['fn','let','mut','pub','use','mod','struct','enum','impl','trait','for','in','if','else','match','loop','while','return','async','await','move','ref','where','type','const','static','unsafe','crate','self','Self']);
const RS_TY = new Set(['String','str','usize','isize','i32','i64','u32','u64','f32','f64','bool','Option','Result','Some','None','Ok','Err','Vec','Box','Arc','true','false']);
const JAVA_KW = new Set(['package','import','public','private','protected','class','interface','extends','implements','static','final','void','return','if','else','for','while','switch','case','default','new','try','catch','finally','throw','throws','this','super','synchronized','abstract','record','var']);
const JAVA_TY = new Set(['String','int','long','double','float','boolean','byte','char','Integer','Long','Boolean','List','Map','Set','Optional','Object','null','true','false']);
const CPP_KW = new Set(['include','define','namespace','using','class','struct','public','private','protected','template','typename','virtual','override','const','constexpr','auto','return','if','else','for','while','switch','case','default','new','delete','try','catch','throw','sizeof','static','extern','inline','enum']);
const CPP_TY = new Set(['void','int','long','double','float','bool','char','size_t','uint32_t','uint64_t','int64_t','std','string','vector','map','unique_ptr','shared_ptr','nullptr','true','false']);
const RB_KW = new Set(['def','class','module','end','do','if','elsif','else','unless','case','when','while','until','for','in','return','yield','begin','rescue','ensure','raise','require','require_relative','include','extend','attr_reader','attr_accessor','attr_writer','self','super','and','or','not','then']);
const RB_TY = new Set(['nil','true','false','String','Integer','Float','Array','Hash','Symbol','Object']);
const PHP_KW = new Set(['namespace','use','class','interface','trait','extends','implements','public','private','protected','static','final','abstract','function','fn','return','if','elseif','else','foreach','for','while','switch','case','default','match','new','try','catch','finally','throw','const','echo','as','yield']);
const PHP_TY = new Set(['string','int','float','bool','array','object','mixed','void','null','true','false','self','parent']);
const CS_KW = new Set(['namespace','using','public','private','protected','internal','class','struct','record','interface','enum','static','readonly','const','sealed','abstract','virtual','override','async','await','return','if','else','for','foreach','in','while','switch','case','default','new','try','catch','finally','throw','var','get','set','init','this','base']);
const CS_TY = new Set(['void','string','int','long','double','float','decimal','bool','byte','char','object','Task','List','Dictionary','IEnumerable','null','true','false']);
const SWIFT_KW = new Set(['import','struct','class','enum','protocol','extension','actor','func','init','deinit','let','var','public','private','fileprivate','internal','open','static','final','override','async','await','throws','rethrows','try','catch','throw','return','if','else','guard','for','in','while','switch','case','default','where','self','Self','super','typealias']);
const SWIFT_TY = new Set(['String','Int','Double','Float','Bool','Array','Dictionary','Set','Optional','Result','Void','Any','nil','true','false']);
const PROTO_KW = new Set(['syntax','edition','package','import','public','option','message','enum','service','rpc','returns','stream','oneof','map','repeated','optional','required','reserved','extensions','extend','to','max']);
const PROTO_TY = new Set(['string','bytes','bool','int32','int64','uint32','uint64','sint32','sint64','fixed32','fixed64','float','double','google']);
const SH_KW = new Set(['if','then','else','elif','fi','for','do','done','while','case','esac','in','function','return','export','local','set','exit','echo','cd','trap']);
const SH_TY = new Set(['true','false']);
const SQL_KW = new Set(['CREATE','TABLE','IF','NOT','EXISTS','PRIMARY','KEY','NULL','DEFAULT','UNIQUE','INDEX','ON','WHERE','IS','AND','OR','SELECT','FROM','JOIN','LEFT','INNER','ORDER','BY','GROUP','HAVING','CASE','WHEN','THEN','ELSE','END','LIMIT','INSERT','INTO','VALUES','UPDATE','SET','DELETE','ALTER','ADD','COLUMN','CONCURRENTLY','USING']);
const SQL_TY = new Set(['VARCHAR','BIGINT','TEXT','JSONB','TIMESTAMPTZ','DATETIME','INTEGER','BOOLEAN','SERIAL','UUID','VECTOR','HALFVEC','FLOAT','REAL','BLOB']);

function highlightGeneric(raw, cmt2, cmt1, kwSet, tySet, allowBacktick, ci) {
  let out = '', i = 0, n = raw.length;
  while (i < n) {
    if (cmt2 && raw[i] === cmt2[0] && raw[i + 1] === cmt2[1]) { out += '<span class="syn-cmt">' + escapeHtml(raw.slice(i)) + '</span>'; break; }
    if (cmt1 && raw[i] === cmt1) { out += '<span class="syn-cmt">' + escapeHtml(raw.slice(i)) + '</span>'; break; }
    if (raw[i] === '"' || raw[i] === "'" || (allowBacktick && raw[i] === '\`')) {
      const q = raw[i]; let j = i + 1;
      while (j < n) { if (q !== '\`' && raw[j] === '\\\\') { j += 2; continue; } if (raw[j] === q) { j++; break; } j++; }
      out += '<span class="syn-str">' + escapeHtml(raw.slice(i, j)) + '</span>'; i = j; continue;
    }
    if (/[0-9]/.test(raw[i]) && (i === 0 || !/[A-Za-z0-9_]/.test(raw[i - 1]))) {
      let j = i; while (j < n && /[0-9a-fA-FxX._]/.test(raw[j])) j++;
      out += '<span class="syn-num">' + escapeHtml(raw.slice(i, j)) + '</span>'; i = j; continue;
    }
    if (/[A-Za-z_]/.test(raw[i])) {
      let j = i; while (j < n && /[A-Za-z0-9_]/.test(raw[j])) j++;
      const w = raw.slice(i, j), cmp = ci ? w.toUpperCase() : w;
      if (kwSet.has(cmp)) out += '<span class="syn-kw">' + w + '</span>';
      else if (tySet.has(cmp)) out += '<span class="syn-ty">' + w + '</span>';
      else if (!ci && raw[j] === '(') out += '<span class="syn-fn">' + w + '</span>';
      else out += w;
      i = j; continue;
    }
    out += escapeHtml(raw[i]); i++;
  }
  return out || ' ';
}
function highlightYaml(raw) {
  if (raw.trim().startsWith('#')) return '<span class="syn-cmt">' + escapeHtml(raw) + '</span>';
  const m = raw.match(/^(\\s*-?\\s*)([A-Za-z0-9_.-]+)(:)(.*)$/);
  if (!m) return escapeHtml(raw) || ' ';
  const rest = m[4], hi = rest.indexOf(' #');
  const vp = hi >= 0 ? rest.slice(0, hi) : rest;
  const cp = hi >= 0 ? '<span class="syn-cmt">' + escapeHtml(rest.slice(hi)) + '</span>' : '';
  const vt = vp.trim();
  let vh = escapeHtml(vp);
  if (/^(true|false|null)$/i.test(vt)) vh = '<span class="syn-kw">' + escapeHtml(vp) + '</span>';
  else if (/^[0-9]+(\\.[0-9]+)?(h|m|s)?$/.test(vt)) vh = '<span class="syn-num">' + escapeHtml(vp) + '</span>';
  else if (vt.startsWith('"') || vt.startsWith("'")) vh = '<span class="syn-str">' + escapeHtml(vp) + '</span>';
  return escapeHtml(m[1]) + '<span class="syn-ty">' + escapeHtml(m[2]) + '</span>:' + vh + cp;
}
function highlightTree(raw) {
  const hashIdx = raw.indexOf('#');
  const left = hashIdx >= 0 ? raw.slice(0, hashIdx) : raw;
  const comment = hashIdx >= 0 ? raw.slice(hashIdx) : '';
  const m = left.match(/^([│├└─\\s]*)(.*)$/);
  const branch = m ? m[1] : '', body = m ? m[2] : left, trimmed = body.trim();
  let bodyHtml = '';
  if (/^(GET|POST|PUT|PATCH|DELETE)\\s+\\//.test(trimmed)) bodyHtml = '<span class="tree-route">' + escapeHtml(body) + '</span>';
  else if (/\\/(\\s|$)/.test(trimmed) || trimmed.endsWith('/')) bodyHtml = '<span class="tree-dir">' + escapeHtml(body) + '</span>';
  else bodyHtml = '<span class="tree-file">' + escapeHtml(body) + '</span>';
  return '<span class="tree-branch">' + escapeHtml(branch) + '</span>' + bodyHtml + (comment ? '<span class="tree-cmt">' + escapeHtml(comment) + '</span>' : '');
}
function highlightMarkup(raw) {
  let out = '', i = 0, n = raw.length;
  while (i < n) {
    if (raw.startsWith('<!--', i)) {
      const end = raw.indexOf('-->', i + 4);
      const j = end >= 0 ? end + 3 : n;
      out += '<span class="syn-cmt">' + escapeHtml(raw.slice(i, j)) + '</span>';
      i = j; continue;
    }
    if (raw[i] === '<') {
      let j = i + 1;
      if (raw[j] === '/') j++;
      let t = j;
      while (t < n && /[A-Za-z0-9_:-]/.test(raw[t])) t++;
      out += escapeHtml(raw.slice(i, j)) + (t > j ? '<span class="syn-kw">' + escapeHtml(raw.slice(j, t)) + '</span>' : '');
      i = t;
      while (i < n && raw[i] !== '>') {
        if (raw[i] === '"' || raw[i] === "'") {
          const q = raw[i]; let k = i + 1;
          while (k < n && raw[k] !== q) k++;
          if (k < n) k++;
          out += '<span class="syn-str">' + escapeHtml(raw.slice(i, k)) + '</span>';
          i = k; continue;
        }
        if (/[A-Za-z_@:.]/.test(raw[i])) {
          let k = i; while (k < n && /[A-Za-z0-9_@:.-]/.test(raw[k])) k++;
          out += '<span class="syn-ty">' + escapeHtml(raw.slice(i, k)) + '</span>';
          i = k; continue;
        }
        out += escapeHtml(raw[i]); i++;
      }
      if (i < n && raw[i] === '>') { out += escapeHtml('>'); i++; }
      continue;
    }
    out += escapeHtml(raw[i]); i++;
  }
  return out || ' ';
}
function highlightCss(raw) {
  let out = '', i = 0, n = raw.length;
  while (i < n) {
    if (raw[i] === '/' && raw[i + 1] === '*') {
      const end = raw.indexOf('*/', i + 2);
      const j = end >= 0 ? end + 2 : n;
      out += '<span class="syn-cmt">' + escapeHtml(raw.slice(i, j)) + '</span>';
      i = j; continue;
    }
    if (raw[i] === '/' && raw[i + 1] === '/') {
      out += '<span class="syn-cmt">' + escapeHtml(raw.slice(i)) + '</span>';
      break;
    }
    if (raw[i] === '"' || raw[i] === "'") {
      const q = raw[i]; let j = i + 1;
      while (j < n && raw[j] !== q) j++;
      if (j < n) j++;
      out += '<span class="syn-str">' + escapeHtml(raw.slice(i, j)) + '</span>';
      i = j; continue;
    }
    if (raw[i] === '@' || raw[i] === '.') {
      let j = i + 1; while (j < n && /[A-Za-z0-9_-]/.test(raw[j])) j++;
      out += '<span class="' + (raw[i] === '@' ? 'syn-kw' : 'syn-fn') + '">' + escapeHtml(raw.slice(i, j)) + '</span>';
      i = j; continue;
    }
    if (raw[i] === '#' && /[0-9a-fA-F]/.test(raw[i + 1] || '')) {
      let j = i + 1; while (j < n && /[0-9a-fA-F]/.test(raw[j])) j++;
      out += '<span class="syn-num">' + escapeHtml(raw.slice(i, j)) + '</span>';
      i = j; continue;
    }
    if (/[0-9]/.test(raw[i]) && (i === 0 || !/[A-Za-z_-]/.test(raw[i - 1]))) {
      let j = i; while (j < n && /[0-9.%a-zA-Z]/.test(raw[j])) j++;
      out += '<span class="syn-num">' + escapeHtml(raw.slice(i, j)) + '</span>';
      i = j; continue;
    }
    if (/[A-Za-z-]/.test(raw[i])) {
      let j = i; while (j < n && /[A-Za-z0-9_-]/.test(raw[j])) j++;
      const w = raw.slice(i, j);
      if (raw[j] === ':') out += '<span class="syn-ty">' + escapeHtml(w) + '</span>';
      else out += escapeHtml(w);
      i = j; continue;
    }
    out += escapeHtml(raw[i]); i++;
  }
  return out || ' ';
}
function highlightLine(raw, syntax) {
  const s = (syntax || 'plain').toLowerCase();
  if (s === 'tree') return highlightTree(raw);
  if (s === 'go' || s === 'golang') return highlightGeneric(raw, '//', null, GO_KW, GO_TY, true, false);
  if (s === 'py' || s === 'python') return highlightGeneric(raw, null, '#', PY_KW, PY_TY, false, false);
  if (s === 'ts' || s === 'tsx' || s === 'js' || s === 'jsx' || s === 'mjs' || s === 'cjs' || s === 'json') return highlightGeneric(raw, '//', null, TS_KW, TS_TY, true, false);
  if (s === 'rs' || s === 'rust') return highlightGeneric(raw, '//', null, RS_KW, RS_TY, false, false);
  if (s === 'java' || s === 'kt' || s === 'kotlin') return highlightGeneric(raw, '//', null, JAVA_KW, JAVA_TY, false, false);
  if (s === 'cpp' || s === 'c' || s === 'cc' || s === 'cxx' || s === 'h' || s === 'hpp') return highlightGeneric(raw, '//', null, CPP_KW, CPP_TY, false, false);
  if (s === 'rb' || s === 'ruby') return highlightGeneric(raw, null, '#', RB_KW, RB_TY, false, false);
  if (s === 'php') return highlightGeneric(raw, '//', '#', PHP_KW, PHP_TY, false, false);
  if (s === 'cs' || s === 'csharp') return highlightGeneric(raw, '//', null, CS_KW, CS_TY, false, false);
  if (s === 'swift') return highlightGeneric(raw, '//', null, SWIFT_KW, SWIFT_TY, false, false);
  if (s === 'proto' || s === 'protobuf') return highlightGeneric(raw, '//', null, PROTO_KW, PROTO_TY, false, false);
  if (s === 'html' || s === 'xml' || s === 'vue' || s === 'svelte') return highlightMarkup(raw);
  if (s === 'css' || s === 'scss' || s === 'less') return highlightCss(raw);
  if (s === 'sh' || s === 'bash' || s === 'zsh' || s === 'dockerfile' || s === 'toml' || s === 'makefile') return highlightGeneric(raw, null, '#', SH_KW, SH_TY, true, false);
  if (s === 'sql') return highlightGeneric(raw, '--', null, SQL_KW, SQL_TY, false, true);
  if (s === 'yaml' || s === 'yml') return highlightYaml(raw);
  return escapeHtml(raw) || ' ';
}

// ===== Helpers =====
function getStation(id) { return DATA.stations.find(s => s.id === id) || DATA.stations[0]; }
function getFlow(id) { return DATA.flows.find(f => f.id === id) || DATA.flows[0]; }
function isDone(id) { return progress.completed.includes(id); }

function getOrderedStations() {
  const ids = (DATA.flows || []).flatMap(f => f.stationIds || []);
  const seen = new Set(), out = [];
  ids.forEach(id => { if (!seen.has(id)) { seen.add(id); const st = DATA.stations.find(x => x.id === id); if (st) out.push(st); } });
  DATA.stations.forEach(st => { if (!seen.has(st.id)) { seen.add(st.id); out.push(st); } });
  return out;
}
function getNextStation() {
  for (const s of getOrderedStations()) if (!isDone(s.id)) return s;
  return getStation(progress.currentStationId || FIRST_STATION_ID);
}
function updateRankPill() {
  $('rankPill').textContent = \`已通关 \${progress.completed.length} / \${DATA.stations.length} 站\`;
}
function toggleStationDone(stationId, force) {
  const idx = progress.completed.indexOf(stationId);
  if (force === true) { if (idx < 0) progress.completed.push(stationId); }
  else if (force === false) { if (idx >= 0) progress.completed.splice(idx, 1); }
  else { if (idx >= 0) progress.completed.splice(idx, 1); else progress.completed.push(stationId); }
  saveProgress();
  updateRankPill();
  if (ui.view === 'overview') renderOverview();
  if (ui.view === 'station') renderStation(false);
}

function setView(v, opts = {}) {
  wbStopPlay();
  stopSeqReplay();
  if (!opts.keepScenario) stopScenarioPlay();
  if (v === 'interview' && ui.scenarioOpen) {
    ui.scenarioOpen = false;
    syncGlobalScenarioDock();
  }
  if (v !== 'overview' && ui.dossierModalOpen) closeDossierModal();
  ui.view = v;
  document.querySelectorAll('.nav-tab').forEach(b => b.classList.toggle('active', b.dataset.view === v));
  const map = { overview: 'viewOverview', station: 'viewStation', workbench: 'viewWorkbench', interview: 'viewInterview' };
  Object.entries(map).forEach(([k, id]) => $(id).classList.toggle('active', k === v));
  const fullBleed = v === 'station' || v === 'workbench';
  $('stage').classList.toggle('full-bleed', fullBleed);

  if (v === 'overview') renderOverview();
  if (v === 'station') renderStation(true);
  if (v === 'workbench') {
    if (!wb.initialized) { wb.initialized = true; wbLoadModule(0); }
    else wbRenderDiagram();
  }
  if (v === 'interview') renderInterview();
  if (!fullBleed && !opts.preserveScroll) $('stage').scrollTop = 0;
  if (ui.scenarioOpen && !opts.skipDockSync) syncGlobalScenarioDock();
}

function openStation(stationId, opts = {}) {
  progress.currentStationId = stationId;
  saveProgress();
  const st = getStation(stationId);
  let targetFile = null;
  if (opts.fileId) targetFile = st.files.find(f => f.id === opts.fileId) || null;
  if (!targetFile && opts.filePath) {
    const norm = String(opts.filePath).replace(/\\\\/g, '/').replace(/^\\.\\//, '').toLowerCase();
    targetFile = st.files.find(f => {
      const fp = String(f.path || '').replace(/\\\\/g, '/').replace(/^\\.\\//, '').toLowerCase();
      return fp === norm || fp.endsWith('/' + norm) || norm.endsWith('/' + fp);
    }) || null;
  }
  const targetStep = targetFile
    ? (st.steps.find(s => s.fileId === targetFile.id) || st.steps[0])
    : st.steps[0];
  ui.activeStepId = targetStep.id;
  ui.activeFileId = targetFile ? targetFile.id : targetStep.fileId;
  if (!opts.preserveLeftTab) ui.stLeftTab = opts.leftTab || 'code';
  setView('station');
}

function openWorkbenchAt(moduleId, nodeId) {
  if (!WB_MODULES.length) return;
  setView('workbench');
  wbJumpToModuleNode(moduleId || WB_MODULES[0].id, nodeId);
}

// =========================================================================
// EXECUTION ORDER & CONCURRENCY/ASYNC SEMANTICS (SHARED ACROSS ALL 4 MAPS)
// =========================================================================
const EXEC_CIRCLED = ['', '①', '②', '③', '④', '⑤', '⑥', '⑦', '⑧', '⑨', '⑩'];
const EXEC_MODE_META = {
  sync: { label: '同步顺序', short: '同步', sym: '' },
  async: { label: '异步派发', short: '⚡ 异步', sym: '⚡' },
  parallel: { label: '并行同时', short: '∥ 并行', sym: '∥' },
  conditional: { label: '条件/守卫', short: '◇ 条件', sym: '◇' },
};
function execCircled(n) {
  return (n >= 1 && n < EXEC_CIRCLED.length) ? EXEC_CIRCLED[n] : \`#\${n}\`;
}
function inferExecMode(edge) {
  const m = String(edge?.execMode || '').toLowerCase();
  if (m === 'sync' || m === 'async' || m === 'parallel' || m === 'conditional') return m;
  if (edge?.variant === 'dashed') return 'async';
  if (edge?.variant === 'security') return 'conditional';
  return 'sync';
}
function normalizeExecEdges(edges) {
  const byFrom = new Map();
  (edges || []).forEach((e, idx) => {
    const k = e.from || '';
    if (!byFrom.has(k)) byFrom.set(k, []);
    byFrom.get(k).push({ e, idx, ek: e.id ?? idx });
  });
  const metaMap = new Map();
  byFrom.forEach((group) => {
    const multi = group.length >= 2;
    let autoSeq = 1;
    const usedSeqs = new Set();
    group.forEach(({ e }) => { if (Number.isInteger(e.seq) && e.seq > 0) usedSeqs.add(e.seq); });
    group.forEach(({ e, ek }) => {
      const mode = inferExecMode(e);
      let seq = (Number.isInteger(e.seq) && e.seq > 0) ? e.seq : 0;
      if (!seq) {
        while (usedSeqs.has(autoSeq)) autoSeq++;
        seq = autoSeq++;
        usedSeqs.add(seq);
      }
      const showSeq = multi || (Number.isInteger(e.seq) && e.seq > 1);
      const sym = EXEC_MODE_META[mode].sym;
      const prefix = showSeq ? \`\${execCircled(seq)}\${sym}\` : sym;
      const cleanLabel = String(e.label || '').replace(/\\s+/g, '');
      const fullLabel = prefix ? (cleanLabel ? \`\${prefix} \${cleanLabel}\` : prefix) : cleanLabel;
      const compactBadge = prefix || '';
      metaMap.set(ek, { ek, mode, seq, showSeq, sym, prefix, cleanLabel, fullLabel, compactBadge });
    });
  });
  return metaMap;
}
function execMarkerKey(variant, mode) {
  if (mode === 'async') return 'async';
  if (mode === 'parallel') return 'parallel';
  if (mode === 'conditional') return 'conditional';
  return variant || 'default';
}
function execDotClass(variant, mode) {
  if (mode === 'parallel') return 'flow-dot parallel';
  if (mode === 'async') return 'flow-dot async';
  if (mode === 'conditional') return 'flow-dot conditional';
  return variant === 'security' ? 'flow-dot security' : (variant === 'dashed' ? 'flow-dot dashed' : 'flow-dot');
}
function execDotsMarkup(pid, variant, mode, dur, showDot) {
  if (!showDot) return '';
  const cls = execDotClass(variant, mode);
  if (mode === 'parallel') {
    const d1 = Number(dur).toFixed(2);
    const half = (Number(dur) / 2).toFixed(2);
    return \`<circle class="\${cls}" r="2.7"><animateMotion dur="\${d1}s" repeatCount="indefinite"><mpath href="#\${pid}" /></animateMotion></circle>
      <circle class="\${cls}" r="2.3" opacity="0.82"><animateMotion dur="\${d1}s" begin="\${half}s" repeatCount="indefinite"><mpath href="#\${pid}" /></animateMotion></circle>\`;
  }
  return \`<circle class="\${cls}" r="2.7"><animateMotion dur="\${Number(dur).toFixed(2)}s" repeatCount="indefinite"><mpath href="#\${pid}" /></animateMotion></circle>\`;
}
function execSvgExtraMarkers(prefix) {
  return \`<marker id="\${prefix}-arr-async" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#f59e0b"/></marker>
    <marker id="\${prefix}-arr-parallel" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#14b8a6"/></marker>
    <marker id="\${prefix}-arr-conditional" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#fb7185"/></marker>
    <marker id="\${prefix}-arr-return" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#34d399"/></marker>\`;
}
function buildReturnTrackFromPath(d, offset = 10, fwdLx = 0, fwdLy = 0, fwdLw = 46, retLw = 46) {
  const nums = (String(d || '').match(/-?\\d+(?:\\.\\d+)?/g) || []).map(Number);
  const pts = [];
  for (let i = 0; i + 1 < nums.length; i += 2) pts.push([nums[i], nums[i + 1]]);
  if (pts.length < 2) return null;
  const rev = pts.slice().reverse();
  const n = rev.length;
  const rpts = rev.map(p => [p[0], p[1]]);
  if (n === 2) {
    const horiz = Math.abs(rev[1][1] - rev[0][1]) <= 1;
    if (horiz) {
      rpts[0][1] += offset;
      rpts[1][1] += offset;
      const lx = Math.round((rpts[0][0] + rpts[1][0]) / 2);
      const ly = Math.round(rpts[0][1] + 12);
      return { d: \`M\${rpts[0][0]} \${rpts[0][1]} L\${rpts[1][0]} \${rpts[1][1]}\`, lx, ly };
    }
    rpts[0][0] += offset;
    rpts[1][0] += offset;
    // Place return pill side-by-side to the right of forward pill inside the empty inter-layer/row corridor!
    const ly = fwdLy ? Math.round(fwdLy) : Math.round((rpts[0][1] + rpts[1][1]) / 2);
    const lx = fwdLx
      ? Math.round(fwdLx + fwdLw / 2 + retLw / 2 + 8)
      : Math.round(rpts[0][0] + retLw / 2 + 6);
    return { d: \`M\${rpts[0][0]} \${rpts[0][1]} L\${rpts[1][0]} \${rpts[1][1]}\`, lx, ly };
  }
  // Multi-segment orthogonal polyline: offset each interior segment perpendicularly
  const segHoriz = [];
  for (let i = 0; i < n - 1; i++) segHoriz.push(Math.abs(rev[i + 1][1] - rev[i][1]) <= 1);
  for (let i = 0; i < n; i++) {
    if (i === 0) {
      if (segHoriz[0]) rpts[0][1] += offset;
      else rpts[0][0] += offset;
    } else if (i === n - 1) {
      if (segHoriz[n - 2]) rpts[i][1] += offset;
      else rpts[i][0] += offset;
    } else {
      rpts[i][0] += offset;
      rpts[i][1] += offset;
    }
  }
  let bestLen = -1, lx = rpts[0][0], ly = rpts[0][1];
  for (let i = 0; i < n - 1; i++) {
    const len = Math.hypot(rpts[i + 1][0] - rpts[i][0], rpts[i + 1][1] - rpts[i][1]);
    if (len > bestLen) {
      bestLen = len;
      lx = Math.round((rpts[i][0] + rpts[i + 1][0]) / 2);
      ly = Math.round((rpts[i][1] + rpts[i + 1][1]) / 2);
    }
  }
  if (fwdLx && fwdLy && Math.abs(lx - fwdLx) < (fwdLw + retLw) / 2 + 6 && Math.abs(ly - fwdLy) < 18) ly += 18;
  const rd = rpts.map((p, i) => (i === 0 ? 'M' : 'L') + Math.round(p[0]) + ' ' + Math.round(p[1])).join(' ');
  return { d: rd, lx, ly };
}
function renderReturnTrackMarkup(pid, d, returnLabel, markerPrefix, isAct, fwdLx, fwdLy, fwdLw = 46) {
  const cleanRet = String(returnLabel || '').trim();
  if (!cleanRet) return { hasRet: false, markup: '' };
  const retTxt = cleanRet.startsWith('↩') ? cleanRet : \`↩ \${cleanRet}\`;
  const rlw = Math.max(42, Math.round(textUnits(retTxt) * 4.9 + 11));
  const ret = buildReturnTrackFromPath(d, 10, fwdLx, fwdLy, fwdLw, rlw);
  if (!ret) return { hasRet: false, markup: '' };
  const rpid = \`\${pid}-ret\`;
  const markup = \`<path id="\${rpid}" class="edge-return-path" d="\${ret.d}" marker-end="url(#\${markerPrefix}-arr-return)" />
    \${isAct ? \`<circle class="flow-dot return" r="2.4"><animateMotion dur="2.1s" begin="0.85s" repeatCount="indefinite"><mpath href="#\${rpid}" /></animateMotion></circle>
    <g class="edge-ret-label">
      <rect class="edge-label-bg exec-return" x="\${ret.lx - rlw / 2}" y="\${ret.ly - 7.5}" width="\${rlw}" height="15" />
      <text class="edge-label-tx exec-return" x="\${ret.lx}" y="\${ret.ly}">\${escapeHtml(retTxt)}</text>
    </g>\` : ''}\`;
  return { hasRet: true, markup };
}
function stopSeqReplay() {
  (ui.seqReplayTimers || []).forEach(t => clearTimeout(t));
  ui.seqReplayTimers = [];
  ui.seqReplayActive = false;
  document.querySelectorAll('.bp-svg .arch-edge').forEach(el => el.classList.remove('seq-playing', 'seq-playing-fwd', 'seq-playing-ret', 'seq-dim'));
  document.querySelectorAll('.dos-seq-row.playing').forEach(el => el.classList.remove('playing'));
  document.querySelectorAll('[data-dos-play-seq], #btnHeaderPlaySeq').forEach(btn => { btn.textContent = '▶ 按序演示'; btn.classList.remove('active-toggle'); });
}
function playActiveNodeSeqReplay() {
  if (ui.seqReplayActive) { stopSeqReplay(); return; }
  const ctx = getActiveOverviewContext();
  if (!ctx || !ctx.downstream || !ctx.downstream.length) return;
  const svgId = ui.blueprintMode === 'dataflow' ? 'dfBlueprintSvg'
    : (ui.blueprintMode === 'techarch' ? 'techArchSvg'
    : (ui.blueprintMode === 'layeredarch' ? 'layeredArchSvg' : 'businessFlowSvg'));
  const svg = $(svgId);
  if (!svg) return;
  const fromMatch = ui.blueprintMode === 'dataflow' ? (ctx.station?.dfNodeId || ctx.id) : ctx.id;
  const groupsMap = new Map();
  ctx.downstream.forEach(item => {
    const s = item.seq || 1;
    if (!groupsMap.has(s)) groupsMap.set(s, []);
    groupsMap.get(s).push(item);
  });
  const orderedSeqs = [...groupsMap.keys()].sort((a, b) => a - b);
  if (!orderedSeqs.length) return;

  stopSeqReplay();
  ui.seqReplayActive = true;
  document.querySelectorAll('[data-dos-play-seq], #btnHeaderPlaySeq').forEach(btn => { btn.textContent = '⏹ 停止演示'; btn.classList.add('active-toggle'); });

  const allEdges = [...svg.querySelectorAll('.arch-edge')];
  let cursorMs = 0;
  orderedSeqs.forEach((stepSeq) => {
    const stepItems = groupsMap.get(stepSeq) || [];
    const keySet = new Set(stepItems.map(it => String(it.edgeKey)));
    const hasRoundTrip = stepItems.some(it => Boolean(it.returnLabel));
    const fwdAt = cursorMs;
    const tFwd = setTimeout(() => {
      if (!ui.seqReplayActive) return;
      allEdges.forEach(el => {
        const hit = el.dataset.from === String(fromMatch) && keySet.has(String(el.dataset.edgeKey));
        el.classList.toggle('seq-playing', hit && !hasRoundTrip);
        el.classList.toggle('seq-playing-fwd', hit && hasRoundTrip);
        el.classList.remove('seq-playing-ret');
        el.classList.toggle('seq-dim', !hit);
        if (hit) {
          el.querySelectorAll('animateMotion').forEach(am => { try { am.beginElement(); } catch {} });
        }
      });
      document.querySelectorAll('.dos-seq-row').forEach(row => {
        row.classList.toggle('playing', row.dataset.seqStep === String(stepSeq));
      });
    }, fwdAt);
    ui.seqReplayTimers.push(tFwd);

    if (hasRoundTrip) {
      const retAt = fwdAt + 720;
      const tRet = setTimeout(() => {
        if (!ui.seqReplayActive) return;
        allEdges.forEach(el => {
          const hit = el.dataset.from === String(fromMatch) && keySet.has(String(el.dataset.edgeKey)) && el.dataset.hasReturn === '1';
          if (hit) {
            el.classList.remove('seq-playing-fwd');
            el.classList.add('seq-playing-ret');
            el.querySelectorAll('circle.return animateMotion').forEach(am => { try { am.beginElement(); } catch {} });
          }
        });
      }, retAt);
      ui.seqReplayTimers.push(tRet);
      cursorMs += 1450;
    } else {
      cursorMs += 950;
    }
  });
  const endTimer = setTimeout(() => { stopSeqReplay(); }, cursorMs + 750);
  ui.seqReplayTimers.push(endTimer);
}

// =========================================================================
// VIEW 1: INTERACTIVE DATAFLOW (15 STATIONS) + TECH ARCHITECTURE (13 COMPS)
// =========================================================================
function buildDataflowBlueprintSvg() {
  const numStages = Math.max(1, (DATA.stages || []).length);
  const numRows = Math.max(1, ...DATA.stations.map(s => (s.row ?? 0) + 1));
  const nodeW = 196, nodeH = 82, colStride = 266, rowStride = 124;
  const colX = Array.from({ length: numStages }, (_, i) => 20 + i * colStride);
  const rowY = Array.from({ length: numRows }, (_, r) => 54 + r * rowStride);
  const vbW = 20 + (numStages - 1) * colStride + nodeW + 20;
  const vbH = 54 + (numRows - 1) * rowStride + nodeH + 31;

  const byDfId = {};
  DATA.stations.forEach(st => { byDfId[st.dfNodeId] = st; });
  const execMeta = normalizeExecEdges(DATA.dataFlow?.flows || []);

  const defs = \`<defs>
    <marker id="df-arr-emphasis" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="df-arr-security" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#fb7185"/></marker>
    <marker id="df-arr-dashed" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#94a3b8"/></marker>
    <marker id="df-arr-default" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b"/></marker>
    \${execSvgExtraMarkers('df')}
  </defs>\`;

  // 5 Stage column backdrops
  let stageBands = '';
  DATA.stages.forEach((sg, idx) => {
    const x = colX[idx] - 8;
    stageBands += \`<rect class="stage-band-bg" x="\${x}" y="10" width="\${nodeW + 16}" height="\${vbH - 20}" />
      <text class="stage-band-tx" x="\${colX[idx] + nodeW / 2}" y="32">\${escapeHtml(sg.label)}</text>\`;
  });

  // Flow edges (with adjacent highlighting & execution order/mode badges)
  const filterFlow = ui.flowFilter;
  const selSt = getStation(ui.selectedDfStationId);
  const selDfId = selSt ? selSt.dfNodeId : null;
  const relDfNodes = new Set(selDfId ? [selDfId] : []);
  const relDfEdges = new Set();
  (DATA.dataFlow?.flows || []).forEach((fl, idx) => {
    const ek = fl.id ?? idx;
    if (selDfId && (fl.from === selDfId || fl.to === selDfId)) {
      relDfEdges.add(ek);
      relDfNodes.add(fl.from);
      relDfNodes.add(fl.to);
    }
  });

  const placedDfLabels = [];
  let edgesMarkup = '';
  (DATA.dataFlow?.flows || []).forEach((fl, idx) => {
    const srcSt = byDfId[fl.from], dstSt = byDfId[fl.to];
    if (!srcSt || !dstSt) return;
    const sx = colX[srcSt.stage] + nodeW, sy = rowY[srcSt.row] + nodeH / 2;
    const tx = colX[dstSt.stage], ty = rowY[dstSt.row] + nodeH / 2;
    const midX = Math.round((sx + tx) / 2);
    const d = sy === ty ? \`M\${sx} \${sy} L\${tx} \${ty}\` : \`M\${sx} \${sy} L\${midX} \${sy} L\${midX} \${ty} L\${tx} \${ty}\`;
    const variant = fl.variant || 'default';
    const ek = fl.id ?? idx;
    const em = execMeta.get(ek) || { mode: 'sync', seq: 1, compactBadge: '' };
    const mk = execMarkerKey(variant, em.mode);
    const matchFilter = filterFlow === 'all' || (srcSt.flowId === filterFlow && dstSt.flowId === filterFlow);
    const isAct = filterFlow === 'all' ? relDfEdges.has(ek) : (matchFilter && relDfEdges.has(ek));
    const isDim = filterFlow === 'all' ? (Boolean(selDfId) && !isAct) : !matchFilter;
    const showDot = filterFlow === 'all' ? (selDfId ? isAct : true) : matchFilter;
    const pid = \`dfp-\${idx}\`;
    let badgeMarkup = '';
    let bx = midX, by = sy === ty ? sy - 13 : Math.round((sy + ty) / 2);
    if (em.compactBadge) {
      const bw = Math.max(22, Math.round(textUnits(em.compactBadge) * 5.8 + 10));
      for (let t = 0; t < 3; t++) {
        const hit = placedDfLabels.find(p => Math.abs(p.x - bx) < (p.w + bw) / 2 + 4 && Math.abs(p.y - by) < 16);
        if (!hit) break;
        by += (t % 2 === 0 ? -15 : 15);
      }
      placedDfLabels.push({ x: bx, y: by, w: bw });
      badgeMarkup = \`<rect class="edge-label-bg exec-\${em.mode}" x="\${bx - bw / 2}" y="\${by - 7.5}" width="\${bw}" height="15" />
        <text class="edge-label-tx exec-\${em.mode}" x="\${bx}" y="\${by}">\${escapeHtml(em.compactBadge)}</text>\`;
    }
    const retObj = renderReturnTrackMarkup(pid, d, fl.returnLabel, 'df', isAct, bx, by);
    edgesMarkup += \`<g class="arch-edge variant-\${variant} exec-\${em.mode} \${retObj.hasRet ? 'has-return' : ''} \${isAct ? 'active' : ''} \${isDim ? 'dimmed' : ''}" data-edge-key="\${escapeHtml(String(ek))}" data-from="\${escapeHtml(fl.from)}" data-exec-mode="\${em.mode}" data-exec-seq="\${em.seq}" data-has-return="\${retObj.hasRet ? '1' : '0'}">
      <path id="\${pid}" class="edge-path" d="\${d}" marker-end="url(#df-arr-\${mk})" />
      \${execDotsMarkup(pid, variant, em.mode, (2.2 + (idx % 3) * 0.4), showDot)}
      \${badgeMarkup}
      \${retObj.markup}
    </g>\`;
  });

  // Station Nodes
  let nodesMarkup = '';
  DATA.stations.forEach((st) => {
    const x = colX[st.stage], y = rowY[st.row];
    const v = TYPE_VAR[st.nodeType] || 'backend';
    const done = isDone(st.id);
    const isAct = st.id === ui.selectedDfStationId;
    const dimmed = filterFlow === 'all' ? (Boolean(selDfId) && !relDfNodes.has(st.dfNodeId)) : (st.flowId !== filterFlow);
    const tagW = Math.max(46, Math.round(textUnits(st.dfTag) * 5.6 + 10));
    const tagX = nodeW - tagW - 8;

    nodesMarkup += \`<g class="arch-node \${isAct ? 'active' : ''} \${dimmed ? 'dimmed' : ''}" data-stid="\${st.id}" transform="translate(\${x}, \${y})">
      <rect class="node-pulse" x="-3" y="-3" width="\${nodeW + 6}" height="\${nodeH + 6}" rx="12" />
      <rect class="node-box" x="0" y="0" width="\${nodeW}" height="\${nodeH}" rx="10"
        fill="var(--c-\${v}-bg)" stroke="\${done ? '#34d399' : \`var(--c-\${v}-bd)\`}" />
      <rect x="9" y="10" width="26" height="17" rx="8.5" fill="\${done ? '#34d399' : \`var(--c-\${v}-bd)\`}" />
      <text class="node-step-badge" x="22" y="21.5" text-anchor="middle" fill="#080d16">\${done ? '✓' : st.codeLabel}</text>
      <text class="node-title" x="41" y="23" fill="var(--c-\${v}-tx)">\${escapeHtml(st.dfLabel)}</text>
      <text class="node-sub" x="10" y="45" fill="var(--c-\${v}-tx)">\${escapeHtml(st.dfSublabel)}</text>
      <text class="node-src-chip" x="10" y="68" fill="var(--c-\${v}-bd)">单击看详解</text>
      <rect class="node-tag-bg" x="\${tagX}" y="57" width="\${tagW}" height="16" rx="8" fill="var(--c-\${v}-bd)" />
      <text class="node-tag-tx" x="\${tagX + tagW / 2}" y="68" text-anchor="middle" fill="var(--c-\${v}-tx)">\${escapeHtml(st.dfTag)}</text>
    </g>\`;
  });

  return \`<svg class="bp-svg" id="dfBlueprintSvg" viewBox="0 0 \${vbW} \${vbH}" xmlns="http://www.w3.org/2000/svg">\${defs}\${stageBands}\${edgesMarkup}\${nodesMarkup}</svg>\`;
}

function buildTechArchBlueprintSvg() {
  // Generic auto-normalizing component + boundary layout: maps any component grid cleanly to 3-row cards (h=74) with 0 text/tag collisions
  const rawComps = DATA.techArch.components || [];
  const xs = [...new Set(rawComps.map(c => c.pos[0]))].sort((a, b) => a - b);
  const ys = [...new Set(rawComps.map(c => c.pos[1]))].sort((a, b) => a - b);
  const colStride = 278, rowStride = 146;
  const colMap = {}; xs.forEach((v, i) => { colMap[v] = 16 + i * colStride; });
  const rowMap = {}; ys.forEach((v, i) => { rowMap[v] = 42 + i * rowStride; });
  const comps = rawComps.map(c => ({
    ...c,
    rx: colMap[c.pos[0]] ?? c.pos[0],
    ry: rowMap[c.pos[1]] ?? c.pos[1],
    rw: Math.max(c.size?.[0] || 184, 184),
    rh: 74,
  }));
  const byId = {};
  comps.forEach(c => { byId[c.id] = c; });
  const maxRight = Math.max(820, ...comps.map(c => c.rx + c.rw));
  const maxBot = Math.max(380, ...comps.map(c => c.ry + c.rh));
  const vbW = maxRight + 32, vbH = maxBot + 28;

  const defs = \`<defs>
    <marker id="ta-arr-emphasis" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="ta-arr-security" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#fb7185"/></marker>
    <marker id="ta-arr-dashed" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#94a3b8"/></marker>
    <marker id="ta-arr-default" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b"/></marker>
    \${execSvgExtraMarkers('ta')}
  </defs>\`;

  // Compute tight bounding boxes for architecture boundaries
  let boundsMarkup = '';
  (DATA.techArch.boundaries || []).forEach((b) => {
    let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    (b.wraps || []).forEach(id => {
      const c = byId[id]; if (!c) return;
      minX = Math.min(minX, c.rx);
      minY = Math.min(minY, c.ry);
      maxX = Math.max(maxX, c.rx + c.rw);
      maxY = Math.max(maxY, c.ry + c.rh);
    });
    if (minX > maxX) return;
    const padX = 14, padTop = 26, padBot = 12;
    const isSec = b.kind === 'security-group';
    boundsMarkup += \`<rect class="boundary-rect \${isSec ? 'sec' : ''}" x="\${minX - padX}" y="\${minY - padTop}" width="\${maxX - minX + padX * 2}" height="\${maxY - minY + padTop + padBot}" />
      <text class="boundary-lbl" x="\${minX - padX + 10}" y="\${minY - 10}">\${escapeHtml(b.label)}</text>\`;
  });

  // Determine highlighted connections for selected tech component
  const selId = ui.selectedTechCompId;
  const relComps = new Set([selId]);
  const relConns = new Set();
  (DATA.techArch.connections || []).forEach((cn, idx) => {
    const ek = cn.id ?? idx;
    if (cn.from === selId || cn.to === selId) {
      relConns.add(ek); relComps.add(cn.from); relComps.add(cn.to);
    }
  });

  // Count incoming connections per target node to separate multi-entry vertical/elbow ports
  const incomingCounts = {};
  (DATA.techArch.connections || []).forEach(cn => { incomingCounts[cn.to] = (incomingCounts[cn.to] || 0) + 1; });
  const execMeta = normalizeExecEdges(DATA.techArch.connections || []);

  // Orthogonal connections with separated entry ports & execution sequence/mode pills
  let connsMarkup = '';
  (DATA.techArch.connections || []).forEach((cn, idx) => {
    const a = byId[cn.from], b = byId[cn.to];
    if (!a || !b) return;
    const ax = a.rx + a.rw / 2, ay = a.ry + a.rh / 2;
    const bx = b.rx + b.rw / 2, by = b.ry + b.rh / 2;
    let sx, sy, tx, ty, d, lx, ly;
    if (Math.abs(ay - by) < 20) {
      sx = bx > ax ? a.rx + a.rw : a.rx; sy = ay;
      tx = bx > ax ? b.rx : b.rx + b.rw; ty = by;
      d = \`M\${sx} \${sy} L\${tx} \${ty}\`; lx = (sx + tx) / 2; ly = sy - 11;
    } else if (Math.abs(ax - bx) < 35) {
      const shiftX = (typeof cn.shiftX === 'number') ? cn.shiftX : ((incomingCounts[cn.to] || 0) > 1 ? -22 : 0);
      sx = ax + shiftX; sy = by > ay ? a.ry + a.rh : a.ry;
      tx = bx + shiftX; ty = by > ay ? b.ry : b.ry + b.rh;
      d = \`M\${sx} \${sy} L\${tx} \${ty}\`;
      lx = sx;
      ly = by > ay ? sy + Math.round((ty - sy) * 0.44) : ty + Math.round((sy - ty) * 0.50);
    } else {
      const isLeft = bx < ax;
      sx = ax + (isLeft ? -36 : 36);
      sy = by > ay ? a.ry + a.rh : a.ry;
      tx = bx + (isLeft ? 34 : 0);
      ty = by > ay ? b.ry : b.ry + b.rh;
      const midY = by > ay ? sy + 24 : ty + 24;
      d = \`M\${sx} \${sy} L\${sx} \${midY} L\${tx} \${midY} L\${tx} \${ty}\`;
      lx = (sx + tx) / 2; ly = midY;
    }
    const variant = cn.variant || 'default';
    const ek = cn.id ?? idx;
    const em = execMeta.get(ek) || { mode: 'sync', seq: 1, fullLabel: cn.label || '' };
    const mk = execMarkerKey(variant, em.mode);
    const act = relConns.has(ek);
    const dim = selId && !act;
    const dispLbl = em.fullLabel || cn.label || '';
    const lw = Math.max(46, Math.round(textUnits(dispLbl) * 5.3 + 12));
    const pid = \`tap-\${idx}\`;
    const retObj = renderReturnTrackMarkup(pid, d, cn.returnLabel, 'ta', act, lx, ly, lw);
    connsMarkup += \`<g class="arch-edge variant-\${variant} exec-\${em.mode} \${retObj.hasRet ? 'has-return' : ''} \${act ? 'active' : ''} \${dim ? 'dimmed' : ''}" data-edge-key="\${escapeHtml(String(ek))}" data-from="\${escapeHtml(cn.from)}" data-exec-mode="\${em.mode}" data-exec-seq="\${em.seq}" data-has-return="\${retObj.hasRet ? '1' : '0'}">
      <path id="\${pid}" class="edge-path" d="\${d}" marker-end="url(#ta-arr-\${mk})" />
      \${execDotsMarkup(pid, variant, em.mode, 2.1, act)}
      \${dispLbl ? \`<rect class="edge-label-bg exec-\${em.mode}" x="\${lx - lw / 2}" y="\${ly - 8.5}" width="\${lw}" height="17" />
      <text class="edge-label-tx exec-\${em.mode}" x="\${lx}" y="\${ly}">\${escapeHtml(dispLbl)}</text>\` : ''}
      \${retObj.markup}
    </g>\`;
  });

  // Component Nodes (3-row cards: Row1 full-width title, Row2 sublabel, Row3 station link + tag pill)
  let nodesMarkup = '';
  comps.forEach((c) => {
    const x = c.rx, y = c.ry, w = c.rw, h = c.rh;
    const v = TYPE_VAR[c.type] || 'backend';
    const isAct = c.id === selId;
    const isDim = selId && !relComps.has(c.id);
    const mapInfo = (DATA.techArch.compToStation || {})[c.id];
    const st = mapInfo ? getStation(mapInfo.stationId) : null;
    const done = st ? isDone(st.id) : false;
    const chipTxt = st ? (done ? \`✓ 第 \${st.codeLabel} 站\` : \`→ 第 \${st.codeLabel} 站\`) : '点击查看';
    const tagTxt = c.tag || c.type || '';
    const tagW = tagTxt ? Math.max(44, Math.round(textUnits(tagTxt) * 5.4 + 10)) : 0;

    nodesMarkup += \`<g class="arch-node \${isAct ? 'active' : ''} \${isDim ? 'dimmed' : ''}" data-comp-id="\${c.id}" transform="translate(\${x}, \${y})">
      <rect class="node-pulse" x="-3" y="-3" width="\${w + 6}" height="\${h + 6}" rx="12" />
      <rect class="node-box" x="0" y="0" width="\${w}" height="\${h}" rx="10" fill="var(--c-\${v}-bg)" stroke="\${done ? '#34d399' : \`var(--c-\${v}-bd)\`}" />
      <text class="node-title" x="11" y="22" fill="var(--c-\${v}-tx)">\${escapeHtml(c.label)}</text>
      <text class="node-sub" x="11" y="41" fill="var(--c-\${v}-tx)">\${escapeHtml(c.sublabel || '')}</text>
      <text class="node-src-chip" x="11" y="62" fill="\${done ? '#34d399' : \`var(--c-\${v}-bd)\`}">\${escapeHtml(chipTxt)}</text>
      \${tagTxt ? \`<rect class="node-tag-bg" x="\${w - tagW - 8}" y="51" width="\${tagW}" height="16" rx="8" fill="var(--c-\${v}-bd)" />
        <text class="node-tag-tx" x="\${w - tagW / 2 - 8}" y="62" text-anchor="middle" fill="var(--c-\${v}-tx)">\${escapeHtml(tagTxt)}</text>\` : ''}
    </g>\`;
  });

  return \`<svg class="bp-svg" id="techArchSvg" viewBox="0 0 \${vbW} \${vbH}" xmlns="http://www.w3.org/2000/svg">\${defs}\${boundsMarkup}\${connsMarkup}\${nodesMarkup}</svg>\`;
}

function buildBusinessFlowBlueprintSvg() {
  // Generic N-lane x M-phase x K-node Business Workflow Swimlane SVG
  const bf = DATA.businessFlow || { lanes: [], phases: [], groups: [], nodes: [], edges: [], nodeToLearn: {} };
  const numCols = Math.max(1, ...(bf.nodes || []).map(n => (n.col ?? 0) + 1));
  const nodeW = 166, nodeH = 74, colStride = 244, laneH = 114, laneGap = 14;
  const colX = Array.from({ length: numCols }, (_, i) => 104 + i * colStride);
  const laneTop = {}, cardY = {}, laneIndex = {};
  (bf.lanes || []).forEach((ln, idx) => {
    laneIndex[ln.id] = idx;
    laneTop[ln.id] = 44 + idx * (laneH + laneGap);
    cardY[ln.id] = laneTop[ln.id] + 24;
  });
  const vbW = 104 + (numCols - 1) * colStride + nodeW + 20;
  const vbH = 44 + (bf.lanes || []).length * (laneH + laneGap) + 6;

  function splitLaneLabel(label) {
    if (!label) return [''];
    if (textUnits(label) <= 9) return [label];
    // Prefer splitting cleanly at spaces, '、', '与', '和', never mid-ASCII-word
    const tokens = label.match(/[A-Za-z0-9_-]+|[^A-Za-z0-9_\s-]+/g) || [label];
    let bestSplit = Math.ceil(label.length / 2), bestScore = 1e9;
    let acc = '';
    const pieces = [];
    for (const tk of tokens) {
      if (/^[A-Za-z0-9_-]+$/.test(tk)) pieces.push(tk);
      else for (const ch of tk) pieces.push(ch);
    }
    const totalU = textUnits(label);
    let left = '';
    for (let i = 0; i < pieces.length - 1; i++) {
      left += pieces[i];
      const right = pieces.slice(i + 1).join('');
      const score = Math.abs(textUnits(left) - totalU / 2) - (/[与、和·\s]$/.test(left) ? 1.5 : 0);
      if (score < bestScore) { bestScore = score; bestSplit = i + 1; }
    }
    return [pieces.slice(0, bestSplit).join('').trim(), pieces.slice(bestSplit).join('').trim()].filter(Boolean);
  }

  const posById = {};
  (bf.nodes || []).forEach((n) => {
    posById[n.id] = { x: colX[n.col ?? 0], y: cardY[n.lane] ?? 68, w: nodeW, h: nodeH, node: n, laneIdx: laneIndex[n.lane] ?? 0, col: n.col ?? 0 };
  });

  const defs = \`<defs>
    <marker id="wf-arr-emphasis" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="wf-arr-security" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#fb7185"/></marker>
    <marker id="wf-arr-dashed" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#94a3b8"/></marker>
    <marker id="wf-arr-default" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b"/></marker>
    \${execSvgExtraMarkers('wf')}
  </defs>\`;

  // 1. Top Phase header bands
  let phasesMarkup = '';
  (bf.phases || []).forEach((p, idx) => {
    const x1 = colX[p.fromCol] ?? colX[0], x2 = (colX[p.toCol] ?? colX[0]) + nodeW;
    const cls = p.variant === 'emphasis' ? 'emphasis' : (p.variant === 'dashed' ? 'dashed' : '');
    phasesMarkup += \`<rect class="wf-phase-bg \${cls}" x="\${x1}" y="8" width="\${x2 - x1}" height="24" />
      <text class="wf-phase-tx" x="\${(x1 + x2) / 2}" y="20">Phase \${idx + 1} · \${escapeHtml(p.label)}</text>\`;
  });

  // 2. Horizontal Swimlanes + Left Lane Headers
  let lanesMarkup = '';
  (bf.lanes || []).forEach((ln) => {
    const top = laneTop[ln.id];
    const isExc = ln.variant === 'exception';
    const lines = splitLaneLabel(ln.shortLabel || ln.label);
    lanesMarkup += \`<rect class="wf-lane-bg \${isExc ? 'exception' : ''}" x="96" y="\${top}" width="\${vbW - 106}" height="\${laneH}" />
      <rect class="wf-lane-hdr \${isExc ? 'exception' : ''}" x="10" y="\${top}" width="78" height="\${laneH}" />
      <text class="wf-lane-tx \${isExc ? 'exception' : ''}" x="49" y="\${top + laneH / 2 + (lines[1] ? -5 : 4)}">\${escapeHtml(lines[0])}</text>
      \${lines[1] ? \`<text class="wf-lane-tx \${isExc ? 'exception' : ''}" x="49" y="\${top + laneH / 2 + 12}">\${escapeHtml(lines[1])}</text>\` : ''}\`;
  });

  // 3. Dashed Process Groups inside lanes
  let groupsMarkup = '';
  (bf.groups || []).forEach((g) => {
    const x1 = (colX[g.fromCol] ?? colX[0]) - 8, x2 = (colX[g.toCol] ?? colX[0]) + nodeW + 8;
    const y1 = (cardY[g.lane] ?? 68) - 20, y2 = (cardY[g.lane] ?? 68) + nodeH + 8;
    const cls = g.variant === 'emphasis' ? 'emphasis' : (g.variant === 'security' ? 'security' : '');
    groupsMarkup += \`<rect class="wf-grp-rect \${cls}" x="\${x1}" y="\${y1}" width="\${x2 - x1}" height="\${y2 - y1}" />
      <text class="wf-grp-lbl" x="\${x1 + 9}" y="\${y1 + 13}">\${escapeHtml(g.label)}</text>\`;
  });

  // Filter / Selection state
  const track = ui.bizFilter;
  const selId = ui.selectedBizNodeId;
  const mainSet = new Set(bf.mainPath || []);
  const trackMatchNode = (nid) => {
    if (track === 'all') return true;
    if (track === 'main') return mainSet.has(nid);
    const info = (bf.nodeToLearn || {})[nid];
    return info && info.tracks && info.tracks.includes(track);
  };
  const relNodes = new Set([selId]);
  const relEdges = new Set();
  (bf.edges || []).forEach((e, idx) => {
    const ek = e.id ?? idx;
    if (e.from === selId || e.to === selId) {
      relEdges.add(ek); relNodes.add(e.from); relNodes.add(e.to);
    }
  });

  // 4. General clean orthogonal router (supports optional explicit edge.via or smart lane-corridor routing)
  function routeBizEdge(e) {
    const a = posById[e.from], b = posById[e.to];
    if (!a || !b) return null;
    if (Array.isArray(e.via) && e.via.length) {
      const pts = e.via;
      const d = pts.map((p, i) => (i === 0 ? 'M' : 'L') + p[0] + ' ' + p[1]).join(' ');
      const mid = pts[Math.floor(pts.length / 2)];
      return { d, lx: e.lx ?? mid[0], ly: e.ly ?? mid[1] };
    }
    if (a.laneIdx === b.laneIdx) {
      const sx = b.col >= a.col ? a.x + a.w : a.x, sy = a.y + a.h / 2;
      const tx = b.col >= a.col ? b.x : b.x + b.w, ty = b.y + b.h / 2;
      return { d: \`M\${sx} \${sy} L\${tx} \${ty}\`, lx: Math.round((sx + tx) / 2), ly: sy - 13 };
    }
    if (a.col === b.col) {
      const goingDown = b.laneIdx > a.laneIdx;
      const sx = a.x + a.w / 2, sy = goingDown ? a.y + a.h : a.y;
      const tx = b.x + b.w / 2, ty = goingDown ? b.y : b.y + b.h;
      return { d: \`M\${sx} \${sy} L\${tx} \${ty}\`, lx: sx, ly: Math.round((sy + ty) / 2) };
    }
    const goingDown = b.laneIdx > a.laneIdx;
    const goingRight = b.col > a.col;
    if (goingRight && goingDown) {
      const sx = a.x + a.w, sy = a.y + a.h / 2;
      const tx = b.x, ty = b.y + b.h / 2;
      const midX = a.x + a.w + 32;
      return { d: \`M\${sx} \${sy} L\${midX} \${sy} L\${midX} \${ty} L\${tx} \${ty}\`, lx: midX, ly: Math.round((sy + ty) / 2) };
    }
    if (goingRight && !goingDown) {
      if (b.col - a.col > 1) {
        // Long upward jump across intermediate columns: rise first to destination lane, then go right
        const sx = a.x + Math.round(a.w * 0.72), sy = a.y;
        const tx = b.x, ty = b.y + b.h / 2;
        return { d: \`M\${sx} \${sy} L\${sx} \${ty} L\${tx} \${ty}\`, lx: Math.round((sx + tx) / 2), ly: ty - 11 };
      }
      const sx = a.x + a.w, sy = a.y + a.h / 2;
      const tx = b.x + Math.round(b.w * 0.35), ty = b.y + b.h;
      return { d: \`M\${sx} \${sy} L\${tx} \${sy} L\${tx} \${ty}\`, lx: Math.round((sx + tx) / 2), ly: sy - 12 };
    }
    const sx = a.x + a.w / 2, sy = goingDown ? a.y + a.h : a.y;
    const tx = b.x + b.w / 2, ty = goingDown ? b.y : b.y + b.h;
    const midY = Math.round((sy + ty) / 2);
    return { d: \`M\${sx} \${sy} L\${sx} \${midY} L\${tx} \${midY} L\${tx} \${ty}\`, lx: Math.round((sx + tx) / 2), ly: midY };
  }

  const execMeta = normalizeExecEdges(bf.edges || []);
  let edgesMarkup = '';
  (bf.edges || []).forEach((e, idx) => {
    const geom = routeBizEdge(e);
    if (!geom) return;
    const variant = e.variant || 'default';
    const ek = e.id ?? idx;
    const em = execMeta.get(ek) || { mode: 'sync', seq: 1, fullLabel: '' };
    const mk = execMarkerKey(variant, em.mode);
    const trackOk = track === 'all' || (trackMatchNode(e.from) && trackMatchNode(e.to));
    const isAct = track === 'all' ? relEdges.has(ek) : trackOk;
    const isDim = track === 'all' ? (selId && !relEdges.has(ek)) : !trackOk;
    const dispLabel = em.fullLabel || (e.label || '').replace(/\\s+/g, '');
    const lw = Math.max(42, Math.round(textUnits(dispLabel) * 5.0 + 11));
    const pid = \`wfp-\${idx}\`;
    const retObj = renderReturnTrackMarkup(pid, geom.d, e.returnLabel, 'wf', isAct, geom.lx, geom.ly, lw);
    edgesMarkup += \`<g class="arch-edge variant-\${variant} exec-\${em.mode} \${retObj.hasRet ? 'has-return' : ''} \${isAct ? 'active' : ''} \${isDim ? 'dimmed' : ''}" data-edge-key="\${escapeHtml(String(ek))}" data-from="\${escapeHtml(e.from)}" data-exec-mode="\${em.mode}" data-exec-seq="\${em.seq}" data-has-return="\${retObj.hasRet ? '1' : '0'}">
      <path id="\${pid}" class="edge-path" d="\${geom.d}" marker-end="url(#wf-arr-\${mk})" />
      \${execDotsMarkup(pid, variant, em.mode, (2.1 + (idx % 3) * 0.35), isAct)}
      \${dispLabel ? \`<rect class="edge-label-bg exec-\${em.mode}" x="\${geom.lx - lw / 2}" y="\${geom.ly - 8}" width="\${lw}" height="16" />
      <text class="edge-label-tx exec-\${em.mode}" x="\${geom.lx}" y="\${geom.ly}">\${escapeHtml(dispLabel)}</text>\` : ''}
      \${retObj.markup}
    </g>\`;
  });

  // 5. Interactive Business Flow Cards (3-row cards, 0 overlap, synced with completion state)
  let nodesMarkup = '';
  (bf.nodes || []).forEach((n) => {
    const p = posById[n.id];
    const v = TYPE_VAR[n.type] || 'backend';
    const info = (bf.nodeToLearn || {})[n.id];
    const st = info ? getStation(info.stationId) : null;
    const done = st ? isDone(st.id) : false;
    const isAct = n.id === selId;
    const isDim = track === 'all' ? (selId && !relNodes.has(n.id)) : !trackMatchNode(n.id);
    const chipTxt = st ? (done ? \`✓ 第 \${st.codeLabel} 站\` : \`→ 第 \${st.codeLabel} 站\`) : '点击学习';
    const tagTxt = n.tag || '';
    const tagW = tagTxt ? Math.max(44, Math.round(textUnits(tagTxt) * 5.2 + 10)) : 0;

    nodesMarkup += \`<g class="arch-node \${isAct ? 'active' : ''} \${isDim ? 'dimmed' : ''}" data-biz-id="\${n.id}" transform="translate(\${p.x}, \${p.y})">
      <rect class="node-pulse" x="-3" y="-3" width="\${p.w + 6}" height="\${p.h + 6}" rx="12" />
      <rect class="node-box" x="0" y="0" width="\${p.w}" height="\${p.h}" rx="10" fill="var(--c-\${v}-bg)" stroke="\${done ? '#34d399' : \`var(--c-\${v}-bd)\`}" />
      <text class="node-title" x="10" y="22" fill="var(--c-\${v}-tx)">\${escapeHtml(n.label)}</text>
      <text class="node-sub" x="10" y="41" fill="var(--c-\${v}-tx)">\${escapeHtml(n.sublabel || '')}</text>
      <text class="node-src-chip" x="10" y="62" fill="\${done ? '#34d399' : \`var(--c-\${v}-bd)\`}">\${escapeHtml(chipTxt)}</text>
      \${tagTxt ? \`<rect class="node-tag-bg" x="\${p.w - tagW - 8}" y="51" width="\${tagW}" height="16" rx="8" fill="var(--c-\${v}-bd)" />
        <text class="node-tag-tx" x="\${p.w - tagW / 2 - 8}" y="62" text-anchor="middle" fill="var(--c-\${v}-tx)">\${escapeHtml(tagTxt)}</text>\` : ''}
    </g>\`;
  });

  return \`<svg class="bp-svg" id="businessFlowSvg" viewBox="0 0 \${vbW} \${vbH}" xmlns="http://www.w3.org/2000/svg">\${defs}\${phasesMarkup}\${lanesMarkup}\${groupsMarkup}\${edgesMarkup}\${nodesMarkup}</svg>\`;
}

function buildLayeredArchBlueprintSvg() {
  const la = DATA.layeredArch || {};
  const layers = la.layers || [];
  const rawNodes = la.nodes || [];
  const rawEdges = la.edges || [];
  if (!layers.length || !rawNodes.length) return '';

  const layerIdxById = {};
  layers.forEach((ly, idx) => { layerIdxById[ly.id] = idx; });

  const totalCols = Math.max(2, ...rawNodes.map(n => (Number(n.col) || 0) + Math.max(1, Number(n.colSpan) || 1)));
  const hasSameLayerEdge = rawEdges.some(e => {
    const na = rawNodes.find(n => n.id === e.from), nb = rawNodes.find(n => n.id === e.to);
    return na && nb && na.layerId === nb.layerId;
  });
  const colGap = hasSameLayerEdge ? 96 : 36;
  const colW = totalCols <= 2 ? 320 : (totalCols === 3 ? (hasSameLayerEdge ? 268 : 286) : (hasSameLayerEdge ? 206 : 224));
  const padX = 18, bandX = 16;
  const bandW = padX * 2 + totalCols * colW + (totalCols - 1) * colGap;
  const nodeH = 72, bandHeadH = 29, bandBotPad = 11;
  const bandH = bandHeadH + nodeH + bandBotPad;
  const layerGap = 42;
  const topMargin = 10;

  const bandTop = {};
  const bandBot = {};
  layers.forEach((ly, idx) => {
    bandTop[ly.id] = topMargin + idx * (bandH + layerGap);
    bandBot[ly.id] = bandTop[ly.id] + bandH;
  });

  const posById = {};
  const nodesByLayer = {};
  rawNodes.forEach((n) => {
    const li = layerIdxById[n.layerId] ?? 0;
    const lyId = layers[li].id;
    const c = Math.max(0, Number(n.col) || 0);
    const span = Math.max(1, Number(n.colSpan) || 1);
    const x = bandX + padX + c * (colW + colGap);
    const y = bandTop[lyId] + bandHeadH;
    const w = span * colW + (span - 1) * colGap;
    posById[n.id] = { id: n.id, li, lyId, c, span, x, y, w, h: nodeH, node: n };
    if (!nodesByLayer[li]) nodesByLayer[li] = [];
    nodesByLayer[li].push(posById[n.id]);
  });

  const isRightmostInLayer = (p) => {
    const peers = nodesByLayer[p.li] || [];
    return !peers.some(o => o.id !== p.id && o.x >= p.x + p.w - 2);
  };

  // Pre-classify edges to reserve dedicated right bypass tracks for cross-layer skips
  const rightBypassIdx = new Map();
  let rightBypassCount = 0;
  const adjCorridorMap = new Map();
  const portOutBot = new Map(), portInTop = new Map(), portOutTop = new Map(), portInBot = new Map();
  const pushPort = (map, nid, key) => {
    if (!map.has(nid)) map.set(nid, []);
    map.get(nid).push(key);
  };

  rawEdges.forEach((e, idx) => {
    const a = posById[e.from], b = posById[e.to];
    if (!a || !b) return;
    const ek = e.id ?? idx;
    const layerDiff = Math.abs(b.li - a.li);
    if (layerDiff > 1 || e.channel === 'right') {
      rightBypassIdx.set(ek, rightBypassCount++);
      if (!isRightmostInLayer(a)) pushPort(portOutBot, a.id, ek);
      if (!isRightmostInLayer(b)) pushPort(portInTop, b.id, ek);
    } else if (layerDiff === 1) {
      const ck = Math.min(a.li, b.li);
      if (!adjCorridorMap.has(ck)) adjCorridorMap.set(ck, []);
      adjCorridorMap.get(ck).push(ek);
      if (b.li > a.li) {
        pushPort(portOutBot, a.id, ek);
        pushPort(portInTop, b.id, ek);
      } else {
        pushPort(portOutTop, a.id, ek);
        pushPort(portInBot, b.id, ek);
      }
    }
  });

  const spreadX = (p, map, ek) => {
    const arr = map.get(p.id) || [ek];
    const i = Math.max(0, arr.indexOf(ek));
    const n = arr.length;
    if (n <= 1) return Math.round(p.x + p.w / 2);
    const ratio = 0.22 + (0.56 * i) / (n - 1);
    return Math.round(p.x + p.w * ratio);
  };

  const gutterW = rightBypassCount > 0 ? (48 + rightBypassCount * 92) : 16;
  const vbW = bandX + bandW + gutterW + 16;
  const lastBandBottom = layers.length ? bandBot[layers[layers.length - 1].id] : 200;

  // Compact bottom legend showing only used semantic types
  const TYPE_LEGEND_LBL = {
    frontend: '前端与接入',
    security: '网关与安全',
    backend: '核心后端服务',
    messagebus: '异步总线与流',
    cloud: 'AI 与云引擎',
    external: '外部生态源',
    database: '持久化存储',
  };
  const usedTypes = [];
  rawNodes.forEach(n => {
    const v = TYPE_VAR[n.type] || 'backend';
    if (!usedTypes.includes(v)) usedTypes.push(v);
  });
  const legendY = lastBandBottom + 20;
  const vbH = legendY + 22;

  const defs = \`<defs>
    <marker id="la-arr-emphasis" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="la-arr-security" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#fb7185"/></marker>
    <marker id="la-arr-dashed" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#94a3b8"/></marker>
    <marker id="la-arr-default" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b"/></marker>
    \${execSvgExtraMarkers('la')}
  </defs>\`;

  const layerFilter = ui.layeredFilter || 'all';
  const selId = ui.selectedLayeredNodeId || rawNodes[0]?.id || '';
  const relNodes = new Set(selId ? [selId] : []);
  const relEdges = new Set();
  const filterNodes = new Set();
  const filterEdges = new Set();

  rawEdges.forEach((e, idx) => {
    const ek = e.id ?? idx;
    if (e.from === selId || e.to === selId) {
      relEdges.add(ek);
      relNodes.add(e.from);
      relNodes.add(e.to);
    }
    if (layerFilter !== 'all') {
      const a = posById[e.from], b = posById[e.to];
      if (a && b && (a.lyId === layerFilter || b.lyId === layerFilter)) {
        filterEdges.add(ek);
        filterNodes.add(a.id);
        filterNodes.add(b.id);
      }
    }
  });
  if (layerFilter !== 'all') {
    rawNodes.forEach(n => { if (posById[n.id]?.lyId === layerFilter) filterNodes.add(n.id); });
  }

  // 1. Horizontal Layer Bands (L1 .. LN)
  let bandsMarkup = '';
  layers.forEach((ly, idx) => {
    const top = bandTop[ly.id];
    const vCls = ly.variant === 'emphasis' ? 'emphasis' : (ly.variant === 'security' ? 'security' : (ly.variant === 'dashed' ? 'dashed' : ''));
    const codeTxt = ly.code || \`L\${idx + 1}\`;
    const codeW = Math.max(28, Math.round(textUnits(codeTxt) * 6.2 + 12));
    const isBandDim = layerFilter !== 'all' && ly.id !== layerFilter;
    bandsMarkup += \`<g class="la-band-group \${isBandDim ? 'dimmed' : ''}">
      <rect class="la-band-bg \${vCls} \${isBandDim ? 'dimmed' : ''}" x="\${bandX}" y="\${top}" width="\${bandW}" height="\${bandH}" />
      <rect class="la-band-pill \${vCls}" x="\${bandX + 12}" y="\${top + 5}" width="\${codeW}" height="18" />
      <text class="la-band-code \${vCls === 'security' ? 'security' : ''}" x="\${bandX + 12 + codeW / 2}" y="\${top + 17.5}" text-anchor="middle">\${escapeHtml(codeTxt)}</text>
      <text class="la-band-title" x="\${bandX + 18 + codeW}" y="\${top + 18}">\${escapeHtml(ly.label)}</text>
    </g>\`;
  });

  // 2. Orthogonal Protocol Edges
  const placedLabels = [];
  const resolveLabelPos = (lx, ly, lw) => {
    let x = lx, y = ly;
    for (let tries = 0; tries < 4; tries++) {
      const clash = placedLabels.find(o => Math.abs(o.x - x) < (o.w + lw) / 2 + 6 && Math.abs(o.y - y) < 17);
      if (!clash) break;
      y += (tries % 2 === 0 ? -10 : 10);
    }
    placedLabels.push({ x, y, w: lw });
    return { x, y };
  };

  const execMeta = normalizeExecEdges(rawEdges);
  let edgesMarkup = '';
  rawEdges.forEach((e, idx) => {
    const a = posById[e.from], b = posById[e.to];
    if (!a || !b) return;
    const ek = e.id ?? idx;
    const variant = e.variant || 'default';
    const em = execMeta.get(ek) || { mode: 'sync', seq: 1, fullLabel: e.label || '' };
    const mk = execMarkerKey(variant, em.mode);
    const dispLabel = em.fullLabel || e.label || '';
    const lw = dispLabel ? Math.max(46, Math.round(textUnits(dispLabel) * 5.2 + 13)) : 0;

    let d = '', lx = 0, ly = 0;
    if (rightBypassIdx.has(ek)) {
      const bi = rightBypassIdx.get(ek);
      const trackX = bandX + bandW + 52 + bi * 92;
      const pts = [];
      let yStart, yEnd;
      if (isRightmostInLayer(a)) {
        const sy = Math.round(a.y + a.h * (0.35 + ((bi % 3) * 0.15)));
        pts.push([a.x + a.w, sy], [trackX, sy]);
        yStart = sy;
      } else {
        const sx = spreadX(a, portOutBot, ek);
        const cyA = bandBot[a.lyId] + 15 + (bi % 3) * 7;
        pts.push([sx, a.y + a.h], [sx, cyA], [trackX, cyA]);
        yStart = cyA;
      }
      if (isRightmostInLayer(b)) {
        const ty = Math.round(b.y + b.h * (0.35 + ((bi % 3) * 0.15)));
        pts.push([trackX, ty], [b.x + b.w, ty]);
        yEnd = ty;
      } else {
        const tx = spreadX(b, portInTop, ek);
        const cyB = bandTop[b.lyId] - 15 - (bi % 3) * 7;
        pts.push([trackX, cyB], [tx, cyB], [tx, b.y]);
        yEnd = cyB;
      }
      d = pts.map((pt, i) => (i === 0 ? 'M' : 'L') + pt[0] + ' ' + pt[1]).join(' ');
      lx = trackX;
      ly = Math.round((yStart + yEnd) / 2);
    } else if (a.li === b.li) {
      const goingRight = b.x >= a.x;
      const hasBetween = (nodesByLayer[a.li] || []).some(o => o.id !== a.id && o.id !== b.id && o.x > Math.min(a.x, b.x) && o.x < Math.max(a.x, b.x));
      if (!hasBetween) {
        const sx = goingRight ? a.x + a.w : a.x;
        const tx = goingRight ? b.x : b.x + b.w;
        const sy = Math.round(a.y + a.h / 2);
        d = \`M\${sx} \${sy} L\${tx} \${sy}\`;
        lx = Math.round((sx + tx) / 2);
        ly = sy - 13;
      } else {
        const sx = Math.round(a.x + a.w / 2);
        const tx = Math.round(b.x + b.w / 2);
        const cy = bandBot[a.lyId] + 16;
        d = \`M\${sx} \${a.y + a.h} L\${sx} \${cy} L\${tx} \${cy} L\${tx} \${b.y + b.h}\`;
        lx = Math.round((sx + tx) / 2);
        ly = cy;
      }
    } else {
      const goingDown = b.li > a.li;
      const ck = Math.min(a.li, b.li);
      const list = adjCorridorMap.get(ck) || [ek];
      const slot = Math.max(0, list.indexOf(ek));
      const cTop = bandBot[layers[ck].id];
      const midY = Math.round(cTop + 12 + ((slot + 0.5) / list.length) * (layerGap - 24));
      const sx = goingDown ? spreadX(a, portOutBot, ek) : spreadX(a, portOutTop, ek);
      const sy = goingDown ? a.y + a.h : a.y;
      const tx = goingDown ? spreadX(b, portInTop, ek) : spreadX(b, portInBot, ek);
      const ty = goingDown ? b.y : b.y + b.h;
      if (Math.abs(sx - tx) <= 6) {
        d = \`M\${sx} \${sy} L\${sx} \${ty}\`;
        lx = sx;
        ly = Math.round(cTop + layerGap / 2);
      } else {
        d = \`M\${sx} \${sy} L\${sx} \${midY} L\${tx} \${midY} L\${tx} \${ty}\`;
        lx = Math.abs(sx - tx) >= lw + 12 ? Math.round((sx + tx) / 2) : tx;
        ly = midY;
      }
    }

    const pos = dispLabel ? resolveLabelPos(lx, ly, lw) : null;
    const isAct = layerFilter === 'all' ? relEdges.has(ek) : filterEdges.has(ek);
    const isDim = layerFilter === 'all' ? (Boolean(selId) && !relEdges.has(ek)) : !filterEdges.has(ek);
    const pid = \`lap-\${idx}\`;
    const retObj = renderReturnTrackMarkup(pid, d, e.returnLabel, 'la', isAct, pos ? pos.x : lx, pos ? pos.y : ly, lw);
    edgesMarkup += \`<g class="arch-edge variant-\${variant} exec-\${em.mode} \${retObj.hasRet ? 'has-return' : ''} \${isAct ? 'active' : ''} \${isDim ? 'dimmed' : ''}" data-edge-key="\${escapeHtml(String(ek))}" data-from="\${escapeHtml(e.from)}" data-exec-mode="\${em.mode}" data-exec-seq="\${em.seq}" data-has-return="\${retObj.hasRet ? '1' : '0'}">
      <path id="\${pid}" class="edge-path" d="\${d}" marker-end="url(#la-arr-\${mk})" />
      \${execDotsMarkup(pid, variant, em.mode, (2.1 + (idx % 3) * 0.35), isAct)}
      \${dispLabel && pos ? \`<rect class="edge-label-bg exec-\${em.mode}" x="\${pos.x - lw / 2}" y="\${pos.y - 8}" width="\${lw}" height="16" />
      <text class="edge-label-tx exec-\${em.mode}" x="\${pos.x}" y="\${pos.y}">\${escapeHtml(dispLabel)}</text>\` : ''}
      \${retObj.markup}
    </g>\`;
  });

  // 3. Layered Architecture Cards (3-row cards matching inspectSvgOverflow contract)
  let nodesMarkup = '';
  rawNodes.forEach((n) => {
    const p = posById[n.id];
    const v = TYPE_VAR[n.type] || 'backend';
    const info = (la.nodeToLearn || {})[n.id];
    const st = info ? getStation(info.stationId) : null;
    const done = st ? isDone(st.id) : false;
    const isAct = n.id === selId;
    const isDim = layerFilter === 'all' ? (Boolean(selId) && !relNodes.has(n.id)) : !filterNodes.has(n.id);
    const chipTxt = st ? (done ? \`✓ 第 \${st.codeLabel} 站\` : \`→ 第 \${st.codeLabel} 站\`) : '单击看详解';
    const tagTxt = n.tag || '';
    const tagW = tagTxt ? Math.max(46, Math.round(textUnits(tagTxt) * 5.2 + 12)) : 0;

    nodesMarkup += \`<g class="arch-node \${isAct ? 'active' : ''} \${isDim ? 'dimmed' : ''}" data-la-id="\${n.id}" transform="translate(\${p.x}, \${p.y})">
      <rect class="node-pulse" x="-3" y="-3" width="\${p.w + 6}" height="\${p.h + 6}" rx="12" />
      <rect class="node-box" x="0" y="0" width="\${p.w}" height="\${p.h}" rx="10" fill="var(--c-\${v}-bg)" stroke="\${done ? '#34d399' : \`var(--c-\${v}-bd)\`}" />
      <text class="node-title" x="12" y="22" fill="var(--c-\${v}-tx)">\${escapeHtml(n.label)}</text>
      <text class="node-sub" x="12" y="40" fill="var(--c-\${v}-tx)">\${escapeHtml(n.sublabel || '')}</text>
      <text class="node-src-chip" x="12" y="61" fill="\${done ? '#34d399' : \`var(--c-\${v}-bd)\`}">\${escapeHtml(chipTxt)}</text>
      \${tagTxt ? \`<rect class="node-tag-bg" x="\${p.w - tagW - 10}" y="50" width="\${tagW}" height="16" rx="8" fill="var(--c-\${v}-bd)" />
        <text class="node-tag-tx" x="\${p.w - tagW / 2 - 10}" y="61" text-anchor="middle" fill="var(--c-\${v}-tx)">\${escapeHtml(tagTxt)}</text>\` : ''}
    </g>\`;
  });

  // 4. Compact Semantic Legend Strip
  let legendX = bandX + 4;
  let legendMarkup = \`<text class="la-legend-lbl" x="\${legendX}" y="\${legendY + 4}" font-weight="800">图例：</text>\`;
  legendX += 42;
  usedTypes.forEach((v) => {
    const lbl = TYPE_LEGEND_LBL[v] || v;
    const itemW = Math.round(textUnits(lbl) * 6.0) + 28;
    legendMarkup += \`<rect x="\${legendX}" y="\${legendY - 6}" width="12" height="12" rx="3" fill="var(--c-\${v}-bg)" stroke="var(--c-\${v}-bd)" stroke-width="1.4" />
      <text class="la-legend-lbl" x="\${legendX + 17}" y="\${legendY + 4}">\${escapeHtml(lbl)}</text>\`;
    legendX += itemW + 10;
  });

  return \`<svg class="bp-svg" id="layeredArchSvg" viewBox="0 0 \${vbW} \${vbH}" xmlns="http://www.w3.org/2000/svg">\${defs}\${bandsMarkup}\${edgesMarkup}\${nodesMarkup}\${legendMarkup}</svg>\`;
}

function getActiveOverviewContext() {
  if (ui.blueprintMode === 'dataflow') {
    const list = getOrderedStations();
    if (!list.length) return null;
    const st = getStation(ui.selectedDfStationId);
    const index = Math.max(0, list.findIndex(x => x.id === st.id));
    const prevId = list[(index - 1 + list.length) % list.length].id;
    const nextId = list[(index + 1) % list.length].id;
    const byDfId = {};
    (DATA.stations || []).forEach(s => { byDfId[s.dfNodeId] = s; });
    const dfEdges = DATA.dataFlow?.flows || [];
    const execMeta = normalizeExecEdges(dfEdges);
    const upstream = dfEdges
      .map((fl, idx) => ({ fl, ek: fl.id ?? idx }))
      .filter(({ fl }) => fl.to === st.dfNodeId)
      .map(({ fl, ek }) => {
        const src = byDfId[fl.from];
        const em = execMeta.get(ek) || { mode: 'sync', seq: 1, showSeq: false };
        return src ? { id: src.id, label: \`\${src.codeLabel} · \${src.dfLabel}\`, edgeLabel: fl.label || '', returnLabel: fl.returnLabel || '', execMode: em.mode, seq: em.seq, showSeq: em.showSeq, edgeKey: ek } : null;
      })
      .filter(Boolean);
    const downstream = dfEdges
      .map((fl, idx) => ({ fl, ek: fl.id ?? idx, idx }))
      .filter(({ fl }) => fl.from === st.dfNodeId)
      .map(({ fl, ek, idx }) => {
        const dst = byDfId[fl.to];
        const em = execMeta.get(ek) || { mode: 'sync', seq: 1, showSeq: false };
        return dst ? { id: dst.id, label: \`\${dst.codeLabel} · \${dst.dfLabel}\`, edgeLabel: fl.label || '', returnLabel: fl.returnLabel || '', execMode: em.mode, seq: em.seq, showSeq: em.showSeq, edgeKey: ek, _idx: idx } : null;
      })
      .filter(Boolean)
      .sort((a, b) => (a.seq - b.seq) || (a._idx - b._idx));
    const sources = (st.files || []).map(f => ({ path: f.path, line: f.sliceStart, end_line: f.sliceEnd, label: f.label }));
    const titleParts = String(st.title || '').split('：');
    const titleTail = titleParts.length > 1 ? titleParts.slice(1).join('：') : st.title;
    const title = titleTail && titleTail !== st.dfLabel ? \`\${st.dfLabel}（\${titleTail}）\` : st.dfLabel;
    return {
      mode: 'dataflow',
      id: st.id,
      index,
      total: list.length,
      prevId,
      nextId,
      title,
      sublabel: st.dfSublabel || '',
      badge: \`🌊 图一 · 第 \${st.codeLabel} 站\`,
      sources,
      station: st,
      altStation: null,
      wbModuleId: st.wbTarget ? st.wbTarget.moduleId : null,
      wbNodeId: st.wbTarget ? st.wbTarget.nodeId : null,
      dossier: DATA.overviewDossiers?.dataflow?.[st.id] || null,
      upstream,
      downstream,
    };
  }
  if (ui.blueprintMode === 'techarch') {
    const list = DATA.techArch?.components || [];
    if (!list.length) return null;
    const comp = list.find(c => c.id === ui.selectedTechCompId) || list[0];
    const index = Math.max(0, list.findIndex(c => c.id === comp.id));
    const prevId = list[(index - 1 + list.length) % list.length].id;
    const nextId = list[(index + 1) % list.length].id;
    const byCompId = {};
    list.forEach(c => { byCompId[c.id] = c; });
    const taConns = DATA.techArch?.connections || [];
    const execMeta = normalizeExecEdges(taConns);
    const upstream = taConns
      .map((cn, idx) => ({ cn, ek: cn.id ?? idx }))
      .filter(({ cn }) => cn.to === comp.id)
      .map(({ cn, ek }) => {
        const src = byCompId[cn.from];
        const em = execMeta.get(ek) || { mode: 'sync', seq: 1, showSeq: false };
        return src ? { id: src.id, label: src.label, edgeLabel: cn.label || '', returnLabel: cn.returnLabel || '', execMode: em.mode, seq: em.seq, showSeq: em.showSeq, edgeKey: ek } : null;
      })
      .filter(Boolean);
    const downstream = taConns
      .map((cn, idx) => ({ cn, ek: cn.id ?? idx, idx }))
      .filter(({ cn }) => cn.from === comp.id)
      .map(({ cn, ek, idx }) => {
        const dst = byCompId[cn.to];
        const em = execMeta.get(ek) || { mode: 'sync', seq: 1, showSeq: false };
        return dst ? { id: dst.id, label: dst.label, edgeLabel: cn.label || '', returnLabel: cn.returnLabel || '', execMode: em.mode, seq: em.seq, showSeq: em.showSeq, edgeKey: ek, _idx: idx } : null;
      })
      .filter(Boolean)
      .sort((a, b) => (a.seq - b.seq) || (a._idx - b._idx));
    const info = (DATA.techArch?.compToStation || {})[comp.id];
    const st = info ? getStation(info.stationId) : null;
    return {
      mode: 'techarch',
      id: comp.id,
      index,
      total: list.length,
      prevId,
      nextId,
      title: comp.label,
      sublabel: comp.sublabel || '',
      badge: \`🏛️ 图二 · \${comp.tag || '架构组件'}\`,
      sources: comp.sources || [],
      station: st,
      altStation: null,
      wbModuleId: st && st.wbTarget ? st.wbTarget.moduleId : null,
      wbNodeId: st && st.wbTarget ? st.wbTarget.nodeId : null,
      dossier: DATA.overviewDossiers?.techarch?.[comp.id] || null,
      upstream,
      downstream,
    };
  }
  if (ui.blueprintMode === 'layeredarch' && DATA.layeredArch?.nodes?.length) {
    const la = DATA.layeredArch;
    const list = la.nodes || [];
    const node = list.find(n => n.id === ui.selectedLayeredNodeId) || list[0];
    const index = Math.max(0, list.findIndex(n => n.id === node.id));
    const prevId = list[(index - 1 + list.length) % list.length].id;
    const nextId = list[(index + 1) % list.length].id;
    const byNodeId = {};
    list.forEach(n => { byNodeId[n.id] = n; });
    const laEdges = la.edges || [];
    const execMeta = normalizeExecEdges(laEdges);
    const upstream = laEdges
      .map((e, idx) => ({ e, ek: e.id ?? idx }))
      .filter(({ e }) => e.to === node.id)
      .map(({ e, ek }) => {
        const src = byNodeId[e.from];
        const em = execMeta.get(ek) || { mode: 'sync', seq: 1, showSeq: false };
        return src ? { id: src.id, label: src.label, edgeLabel: e.label || '', returnLabel: e.returnLabel || '', execMode: em.mode, seq: em.seq, showSeq: em.showSeq, edgeKey: ek } : null;
      })
      .filter(Boolean);
    const downstream = laEdges
      .map((e, idx) => ({ e, ek: e.id ?? idx, idx }))
      .filter(({ e }) => e.from === node.id)
      .map(({ e, ek, idx }) => {
        const dst = byNodeId[e.to];
        const em = execMeta.get(ek) || { mode: 'sync', seq: 1, showSeq: false };
        return dst ? { id: dst.id, label: dst.label, edgeLabel: e.label || '', returnLabel: e.returnLabel || '', execMode: em.mode, seq: em.seq, showSeq: em.showSeq, edgeKey: ek, _idx: idx } : null;
      })
      .filter(Boolean)
      .sort((a, b) => (a.seq - b.seq) || (a._idx - b._idx));
    const ly = (la.layers || []).find(l => l.id === node.layerId);
    const lyBadge = ly ? \`\${ly.code || ly.id} \${ly.label}\` : '分层模块';
    const info = (la.nodeToLearn || {})[node.id];
    const st = info ? getStation(info.stationId) : null;
    const altSt = info && info.altStationId ? getStation(info.altStationId) : null;
    return {
      mode: 'layeredarch',
      id: node.id,
      index,
      total: list.length,
      prevId,
      nextId,
      title: node.label,
      sublabel: node.sublabel || '',
      badge: \`🏗️ 图四 · \${lyBadge}\`,
      sources: node.sources || [],
      station: st,
      altStation: altSt,
      wbModuleId: info ? info.wbModuleId : (st && st.wbTarget ? st.wbTarget.moduleId : null),
      wbNodeId: st && st.wbTarget ? st.wbTarget.nodeId : null,
      dossier: DATA.overviewDossiers?.layeredarch?.[node.id] || null,
      upstream,
      downstream,
    };
  }
  const bf = DATA.businessFlow || {};
  const list = bf.nodes || [];
  if (!list.length) return null;
  const node = list.find(n => n.id === ui.selectedBizNodeId) || list[0];
  const index = Math.max(0, list.findIndex(n => n.id === node.id));
  const prevId = list[(index - 1 + list.length) % list.length].id;
  const nextId = list[(index + 1) % list.length].id;
  const byNodeId = {};
  list.forEach(n => { byNodeId[n.id] = n; });
  const bfEdges = bf.edges || [];
  const execMeta = normalizeExecEdges(bfEdges);
  const upstream = bfEdges
    .map((e, idx) => ({ e, ek: e.id ?? idx }))
    .filter(({ e }) => e.to === node.id)
    .map(({ e, ek }) => {
      const src = byNodeId[e.from];
      const em = execMeta.get(ek) || { mode: 'sync', seq: 1, showSeq: false };
      return src ? { id: src.id, label: src.label, edgeLabel: e.label || '', returnLabel: e.returnLabel || '', execMode: em.mode, seq: em.seq, showSeq: em.showSeq, edgeKey: ek } : null;
    })
    .filter(Boolean);
  const downstream = bfEdges
    .map((e, idx) => ({ e, ek: e.id ?? idx, idx }))
    .filter(({ e }) => e.from === node.id)
    .map(({ e, ek, idx }) => {
      const dst = byNodeId[e.to];
      const em = execMeta.get(ek) || { mode: 'sync', seq: 1, showSeq: false };
      return dst ? { id: dst.id, label: dst.label, edgeLabel: e.label || '', returnLabel: e.returnLabel || '', execMode: em.mode, seq: em.seq, showSeq: em.showSeq, edgeKey: ek, _idx: idx } : null;
    })
    .filter(Boolean)
    .sort((a, b) => (a.seq - b.seq) || (a._idx - b._idx));
  const lane = (bf.lanes || []).find(l => l.id === node.lane);
  const info = (bf.nodeToLearn || {})[node.id];
  const st = info ? getStation(info.stationId) : null;
  const altSt = info && info.altStationId ? getStation(info.altStationId) : null;
  return {
    mode: 'businessflow',
    id: node.id,
    index,
    total: list.length,
    prevId,
    nextId,
    title: node.label,
    sublabel: node.sublabel || '',
    badge: \`🧭 图三 · \${lane ? lane.label : '业务节点'}\`,
    sources: node.sources || [],
    station: st,
    altStation: altSt,
    wbModuleId: info ? info.wbModuleId : null,
    wbNodeId: null,
    dossier: DATA.overviewDossiers?.businessflow?.[node.id] || null,
    upstream,
    downstream,
  };
}

function selectOverviewModule(mode, id, opts = {}) {
  stopSeqReplay();
  if (ui.scenarioPlaying) stopScenarioPlay();
  ui.blueprintMode = mode;
  if (mode === 'dataflow') {
    ui.selectedDfStationId = id;
    if (ui.flowFilter !== 'all') {
      const st = getStation(id);
      if (st && st.flowId !== ui.flowFilter) ui.flowFilter = 'all';
    }
  } else if (mode === 'techarch') {
    ui.selectedTechCompId = id;
  } else if (mode === 'layeredarch') {
    ui.selectedLayeredNodeId = id;
    if (ui.layeredFilter !== 'all') {
      const node = (DATA.layeredArch?.nodes || []).find(n => n.id === id);
      if (node && node.layerId !== ui.layeredFilter) ui.layeredFilter = 'all';
    }
  } else {
    ui.selectedBizNodeId = id;
    if (ui.bizFilter !== 'all') {
      const bf = DATA.businessFlow || {};
      const mainSet = new Set(bf.mainPath || []);
      const info = (bf.nodeToLearn || {})[id];
      const matches = ui.bizFilter === 'main' ? mainSet.has(id) : (info && info.tracks && info.tracks.includes(ui.bizFilter));
      if (!matches) ui.bizFilter = 'all';
    }
  }
  if (opts.expand !== false) ui.dossierCollapsed = false;
  const stage = $('stage');
  const prevTop = stage ? stage.scrollTop : 0;
  renderOverview();
  if (stage) stage.scrollTop = prevTop;
  if (ui.dossierModalOpen) {
    renderDossierModal();
    const sc = document.querySelector('#dossierModalBox .dos-modal-scroll');
    if (sc) sc.scrollTop = 0;
  }
}

function renderDossierHeadHtml(ctx, isModal) {
  const srcChips = (ctx.sources || []).slice(0, 3).map(s => {
    const fname = String(s.path || '').split(/[\\\\/]/).pop() || s.label || 'src';
    const lineStr = (s.end_line && s.end_line !== s.line) ? \`L\${s.line}–\${s.end_line}\` : \`L\${s.line || 1}\`;
    return \`<span class="src-chip-inline">📄 \${escapeHtml(fname)}:\${lineStr}</span>\`;
  }).join('');
  const stBtnLabel = ctx.station
    ? (ctx.mode === 'dataflow'
      ? \`🚆 进入第 \${ctx.station.codeLabel} 站源码精读 →\`
      : \`🚆 去第 \${ctx.station.codeLabel} 站精读源码 →\`)
    : '';
  return \`<div class="dos-head">
    <div class="dos-head-left">
      <div class="dos-title-row">
        <span class="dos-mode-badge">\${escapeHtml(ctx.badge)}</span>
        <span class="dos-idx-pill">\${ctx.index + 1} / \${ctx.total}</span>
        <span class="dos-title-txt">\${escapeHtml(ctx.title)}</span>
        \${srcChips}
      </div>
      <div class="dos-sub-txt">\${escapeHtml(ctx.sublabel)} · 支持键盘 <kbd style="padding:0 4px;border:1px solid var(--border);border-radius:4px;font-size:10px">←</kbd> <kbd style="padding:0 4px;border:1px solid var(--border);border-radius:4px;font-size:10px">→</kbd> 切换上下模块</div>
    </div>
    <div class="dos-head-actions">
      <div class="dos-nav-grp">
        <button class="btn" data-dos-nav="prev" title="切换到上一个模块 (←)">← 上一个</button>
        <button class="btn" data-dos-nav="next" title="切换到下一个模块 (→)">下一个 →</button>
      </div>
      \${isModal
        ? '<button class="btn" data-dos-close-modal="1">✕ 关闭弹层 (Esc)</button>'
        : \`<button class="btn primary" data-dos-open-modal="1">⛶ 全屏深读</button>
           <button class="btn" data-dos-toggle-collapse="1">\${ui.dossierCollapsed ? '展开详解 ▾' : '收起面板 ▴'}</button>\`}
      \${ctx.station ? \`<button class="btn cta" data-dos-go-st="\${ctx.station.id}">\${escapeHtml(stBtnLabel)}</button>\` : ''}
      \${ctx.altStation ? \`<button class="btn primary" data-dos-go-st="\${ctx.altStation.id}">⚡ 关联第 \${ctx.altStation.codeLabel} 站</button>\` : ''}
      \${ctx.wbModuleId ? \`<button class="btn" data-dos-go-wb="\${ctx.wbModuleId}" data-dos-go-wbnode="\${ctx.wbNodeId || ''}">🗂️ 模块图谱</button>\` : ''}
    </div>
  </div>\`;
}

function renderDossierBodyHtml(ctx, isModal) {
  const d = ctx.dossier;
  if (!d) return '';
  const qaList = d.interviewQuestions || [];
  const allAnsOpen = qaList.length > 0 && qaList.every((_, i) => Boolean(ui.dossierOpenAns[\`\${ctx.mode}:\${ctx.id}:\${i}\`]));

  const renderNbChips = (items, dirLabel) => {
    if (!items.length) return \`<span class="dos-nb-lbl">\${dirLabel}：</span><span style="font-size:11px;color:var(--text-dim)">（链路起点/终点）</span>\`;
    return \`<span class="dos-nb-lbl">\${dirLabel}：</span>\` + items.map(it => {
      const mode = it.execMode || 'sync';
      const mm = EXEC_MODE_META[mode] || EXEC_MODE_META.sync;
      return \`<button class="dos-neighbor-chip" data-dos-jump-id="\${escapeHtml(it.id)}" title="点击跳转到该模块的深度档案">
        <span class="dos-mode-pill \${mode}">\${mm.short}</span>
        <span>\${escapeHtml(it.label)}</span>
        \${it.edgeLabel ? \`<span class="nb-edge">(\${escapeHtml(it.edgeLabel)})</span>\` : ''}
      </button>\`;
    }).join('');
  };

  const renderDownstreamSeq = (items) => {
    if (!items.length) {
      return \`<div class="dos-neighbors-row"><span class="dos-nb-lbl">➡️ 下游去向：</span><span style="font-size:11px;color:var(--text-dim)">（链路终点）</span></div>\`;
    }
    const groups = new Map();
    items.forEach(it => {
      const s = it.seq || 1;
      if (!groups.has(s)) groups.set(s, []);
      groups.get(s).push(it);
    });
    const orderedSeqs = [...groups.keys()].sort((a, b) => a - b);
    const rowsHtml = orderedSeqs.map(s => {
      const grp = groups.get(s);
      const modes = [...new Set(grp.map(x => x.execMode || 'sync'))];
      const primaryMode = grp.length > 1 && modes.includes('parallel') ? 'parallel' : modes[0];
      const mm = EXEC_MODE_META[primaryMode] || EXEC_MODE_META.sync;
      const stepLbl = grp.length > 1 && primaryMode === 'parallel' ? \`\${execCircled(s)} 同时并发\` : \`\${execCircled(s)} \${mm.short}\`;
      const chips = grp.map(it => {
        const m = it.execMode || 'sync';
        const showInnerMode = grp.length > 1 && m !== primaryMode;
        return \`<button class="dos-neighbor-chip" data-dos-jump-id="\${escapeHtml(it.id)}" title="点击跳转到该模块的深度档案">
          \${showInnerMode ? \`<span class="dos-mode-pill \${m}">\${(EXEC_MODE_META[m] || EXEC_MODE_META.sync).short}</span>\` : ''}
          <span>\${escapeHtml(it.label)}</span>
          \${it.edgeLabel ? \`<span class="nb-edge">(\${escapeHtml(it.edgeLabel)})</span>\` : ''}
          \${it.returnLabel ? \`<span class="dos-mode-pill parallel" style="font-size:9.5px">↩ \${escapeHtml(it.returnLabel)}</span>\` : ''}
        </button>\`;
      }).join('');
      return \`<div class="dos-seq-row" data-seq-step="\${s}">
        <span class="dos-seq-step">\${escapeHtml(stepLbl)}</span>
        <span class="dos-mode-pill \${primaryMode}">\${escapeHtml(mm.label)}</span>
        \${chips}
      </div>\`;
    }).join('');
    return \`<div class="dos-seq-box">
      <div class="dos-seq-head">
        <span class="dos-nb-lbl">➡️ 下游执行顺序（共 \${items.length} 路 · \${orderedSeqs.length} 步）</span>
        \${!isModal ? \`<button class="btn primary" style="padding:2px 9px;font-size:11px" data-dos-play-seq="1" title="在上方架构图按真实先后/并行/异步顺序逐步高亮演示">▶ 按序演示</button>\` : ''}
      </div>
      <div class="dos-seq-list">\${rowsHtml}</div>
    </div>\`;
  };

  const renderIoTable = (fields, colTitle) => \`
    <table class="dos-io-tbl">
      <thead><tr><th style="width:28%">\${colTitle}</th><th style="width:22%">类型/协议</th><th>说明</th></tr></thead>
      <tbody>\${(fields || []).map(f => \`<tr><td><code>\${escapeHtml(f.name)}</code></td><td style="color:var(--text-muted);font-family:ui-monospace,Consolas,monospace;font-size:10.5px">\${escapeHtml(f.type)}</td><td>\${formatInline(f.desc)}</td></tr>\`).join('')}</tbody>
    </table>\`;

  return \`<div class="dos-body">
    <!-- 1. Role & Why Need & Problems Solved -->
    <div class="dos-card">
      <div class="dos-card-head">
        <div class="dos-card-title">🎯 模块作用 · 为什么需要 · 解决什么问题</div>
        <span class="dos-card-sub">职责边界与痛点</span>
      </div>
      <div>
        <div class="dos-sub-lbl">模块核心作用与定位</div>
        <div class="dos-role-box">\${formatInline(d.role)}</div>
      </div>
      <div>
        <div class="dos-sub-lbl">为什么架构上必须独立存在这个模块？</div>
        <div class="dos-why-box">\${formatInline(d.whyNeed)}</div>
      </div>
      <div>
        <div class="dos-sub-lbl">重点解决的核心工程问题</div>
        <ul class="dos-problem-list">\${(d.problemsSolved || []).map(p => \`<li>\${formatInline(p)}</li>\`).join('')}</ul>
      </div>
    </div>

    <!-- 2. Principles & Anchors -->
    <div class="dos-card">
      <div class="dos-card-head">
        <div class="dos-card-title">⚙️ 核心实现原理与真实源码锚点</div>
        <span class="dos-card-sub">内部运转机制</span>
      </div>
      \${(d.principles || []).map((p, idx) => \`<div class="dos-prin-item">
        <div class="dos-prin-top">
          <span class="dos-prin-title">\${idx + 1}. \${escapeHtml(p.title)}</span>
          <span class="dos-anchor-badge" title="\${escapeHtml(p.anchor)}">\${escapeHtml(p.anchor)}</span>
        </div>
        <div class="dos-prin-detail">\${formatInline(p.detail)}</div>
      </div>\`).join('')}
    </div>

    <!-- 3. Production Failure Scenarios -->
    <div class="dos-card">
      <div class="dos-card-head">
        <div class="dos-card-title">🚨 如果这个模块出问题，上线会出现什么情况？</div>
        <span class="dos-card-sub">2 组典型故障推演</span>
      </div>
      \${(d.failureScenarios || []).map(fs => {
        const sevCls = fs.severity === 'P0' ? 'p0' : 'p1';
        const sevLbl = fs.severity === 'P0' ? 'P0 致命阻断/崩溃/安全' : 'P1 降级/边界/异常';
        return \`<div class="dos-incident sev-\${sevCls}">
          <div><span class="dos-sev-badge \${sevCls}">\${sevLbl}</span></div>
          <div class="dos-inc-line"><span class="dos-inc-tag">【故障诱因】</span>\${formatInline(fs.trigger)}</div>
          <div class="dos-inc-line"><span class="dos-inc-tag">【线上表象与影响】</span>\${formatInline(fs.prodImpact)}</div>
          <div class="dos-inc-line" style="color:var(--text-muted)"><span class="dos-inc-tag" style="color:var(--emerald)">【兜底与排查入口】</span>\${formatInline(fs.fallbackOrCheck)}</div>
        </div>\`;
      }).join('')}
    </div>

    <!-- 4. I/O Contract & Upstream/Downstream Links -->
    <div class="dos-card">
      <div class="dos-card-head">
        <div class="dos-card-title">🔄 模块传入传出契约与上下游联动</div>
        <span class="dos-card-sub">点击邻居跳转导读</span>
      </div>
      <div class="dos-neighbors-row">\${renderNbChips(ctx.upstream, '⬅️ 上游来源')}</div>
      <div class="dos-io-box in">
        <div class="dos-io-sum">📥 传入：\${formatInline(d.io?.inSummary || '')}</div>
        \${renderIoTable(d.io?.inFields, '传入字段')}
      </div>
      <div class="dos-io-transform"><strong>⚙️ 加工转换：</strong>\${formatInline(d.io?.transform || '')}</div>
      <div class="dos-io-box out">
        <div class="dos-io-sum">📤 传出：\${formatInline(d.io?.outSummary || '')}</div>
        \${renderIoTable(d.io?.outFields, '传出字段')}
      </div>
      \${renderDownstreamSeq(ctx.downstream)}
    </div>

    <!-- 5. Exam Points & Interview Questions -->
    <div class="dos-card full">
      <div class="dos-card-head">
        <div class="dos-card-title">🎓 高频考点 & 面试真题自测（先口述再展开对照）</div>
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="dos-tag-row">\${(d.examPoints || []).map(tag => \`<span class="dos-exam-tag"># \${escapeHtml(tag)}</span>\`).join('')}</div>
          <button class="btn primary" data-dos-toggle-all-qa="1">\${allAnsOpen ? '收起全部参考答法' : '展开全部参考答法'}</button>
        </div>
      </div>
      <div class="dos-qa-grid">
        \${qaList.map((qa, idx) => {
          const k = \`\${ctx.mode}:\${ctx.id}:\${idx}\`;
          const isOpen = Boolean(ui.dossierOpenAns[k]);
          return \`<div class="dos-qa-item">
            <div class="dos-qa-top">
              <span class="dos-qa-focus">🎯 考察点：\${escapeHtml(qa.focus)}</span>
              <button class="btn" data-dos-toggle-qa="\${idx}">\${isOpen ? '收起答法 ▴' : '展开高分答法 ▾'}</button>
            </div>
            <div class="dos-qa-q">Q\${idx + 1}. \${formatInline(qa.q)}</div>
            <div class="dos-qa-ans \${isOpen ? 'open' : ''}"><strong>答：</strong>\${formatInline(qa.a)}</div>
          </div>\`;
        }).join('')}
      </div>
    </div>
  </div>\`;
}

function bindDossierEvents(container, ctx, isModal) {
  if (!container || !ctx) return;
  container.querySelectorAll('[data-dos-nav]').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.dosNav === 'prev' ? ctx.prevId : ctx.nextId;
      selectOverviewModule(ctx.mode, targetId, { expand: !ui.dossierCollapsed });
    });
  });
  container.querySelectorAll('[data-dos-toggle-collapse]').forEach(btn => {
    btn.addEventListener('click', () => {
      ui.dossierCollapsed = !ui.dossierCollapsed;
      const stage = $('stage');
      const prevTop = stage ? stage.scrollTop : 0;
      renderOverview();
      if (stage) stage.scrollTop = prevTop;
    });
  });
  container.querySelectorAll('[data-dos-open-modal]').forEach(btn => {
    btn.addEventListener('click', () => openDossierModal());
  });
  container.querySelectorAll('[data-dos-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => closeDossierModal());
  });
  container.querySelectorAll('[data-dos-go-st]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (isModal) closeDossierModal();
      openStation(btn.dataset.dosGoSt);
    });
  });
  container.querySelectorAll('[data-dos-go-wb]').forEach(btn => {
    btn.addEventListener('click', () => {
      if (isModal) closeDossierModal();
      openWorkbenchAt(btn.dataset.dosGoWb, btn.dataset.dosGoWbnode || undefined);
    });
  });
  container.querySelectorAll('[data-dos-jump-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      selectOverviewModule(ctx.mode, btn.dataset.dosJumpId, { expand: true });
    });
  });
  container.querySelectorAll('[data-dos-play-seq]').forEach(btn => {
    btn.addEventListener('click', () => playActiveNodeSeqReplay());
  });
  container.querySelectorAll('[data-dos-toggle-qa]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = btn.dataset.dosToggleQa;
      const k = \`\${ctx.mode}:\${ctx.id}:\${idx}\`;
      ui.dossierOpenAns[k] = !ui.dossierOpenAns[k];
      const stage = $('stage');
      const prevTop = stage ? stage.scrollTop : 0;
      const modalSc = document.querySelector('#dossierModalBox .dos-modal-scroll');
      const prevModalTop = modalSc ? modalSc.scrollTop : 0;
      renderOverview();
      if (stage) stage.scrollTop = prevTop;
      if (ui.dossierModalOpen) {
        renderDossierModal();
        const nextModalSc = document.querySelector('#dossierModalBox .dos-modal-scroll');
        if (nextModalSc) nextModalSc.scrollTop = prevModalTop;
      }
    });
  });
  container.querySelectorAll('[data-dos-toggle-all-qa]').forEach(btn => {
    btn.addEventListener('click', () => {
      const qs = ctx.dossier ? (ctx.dossier.interviewQuestions || []) : [];
      const allOpen = qs.every((_, i) => Boolean(ui.dossierOpenAns[\`\${ctx.mode}:\${ctx.id}:\${i}\`]));
      qs.forEach((_, i) => { ui.dossierOpenAns[\`\${ctx.mode}:\${ctx.id}:\${i}\`] = !allOpen; });
      const stage = $('stage');
      const prevTop = stage ? stage.scrollTop : 0;
      const modalSc = document.querySelector('#dossierModalBox .dos-modal-scroll');
      const prevModalTop = modalSc ? modalSc.scrollTop : 0;
      renderOverview();
      if (stage) stage.scrollTop = prevTop;
      if (ui.dossierModalOpen) {
        renderDossierModal();
        const nextModalSc = document.querySelector('#dossierModalBox .dos-modal-scroll');
        if (nextModalSc) nextModalSc.scrollTop = prevModalTop;
      }
    });
  });
}

function renderDossierModal() {
  const ctx = getActiveOverviewContext();
  const box = $('dossierModalBox');
  if (!box || !ctx || !ctx.dossier) return;
  box.innerHTML = \`\${renderDossierHeadHtml(ctx, true)}<div class="dos-modal-scroll">\${renderDossierBodyHtml(ctx, true)}</div>\`;
  bindDossierEvents(box, ctx, true);
}

function openDossierModal() {
  const ctx = getActiveOverviewContext();
  if (!ctx || !ctx.dossier) return;
  ui.dossierModalOpen = true;
  renderDossierModal();
  $('dossierModal').classList.add('open');
}

function closeDossierModal() {
  ui.dossierModalOpen = false;
  $('dossierModal').classList.remove('open');
}

// =========================================================================
// SHARED PANORAMIC DIRECTORY INDEX & LINKED TREE ENGINE (VIEW 1 + VIEW 2)
// =========================================================================
let _cachedTreeIndex = undefined;
function normRelPath(p) {
  return String(p || '').trim().replace(/\\\\/g, '/').replace(/^\\.\\//, '').replace(/\\/+$/, '').toLowerCase();
}
function extractPathsFromAnchors(principles) {
  const out = [];
  (principles || []).forEach(p => {
    const raw = String(p?.anchor || '').trim();
    if (!raw) return;
    const pathPart = raw.replace(/:L?\\d+(?:[-–]L?\\d+)?$/i, '').replace(/\\s+.*$/, '').trim();
    if (pathPart && (pathPart.includes('/') || pathPart.includes('.'))) out.push(pathPart);
  });
  return out;
}
function getTreeIndex() {
  if (_cachedTreeIndex !== undefined) return _cachedTreeIndex;
  const treeMod = WB_MODULES.find(m => m.kind === 'tree') || (WB_MODULES[0]?.files?.[0]?.syntax === 'tree' ? WB_MODULES[0] : null);
  const treeFile = treeMod?.files?.[0];
  if (!treeMod || !treeFile || !Array.isArray(treeFile.lines) || !treeFile.lines.length) {
    _cachedTreeIndex = null;
    return null;
  }

  const startLine = treeFile.startLine || 1;
  const dirNodes = [...(treeMod.nodes || [])].sort((a, b) => a.stepOrder - b.stepOrder);
  const lines = [];
  const exactPathToLine = new Map();
  const dirPathToLine = new Map();
  const commentHintToLine = new Map();
  const baseNameToLines = new Map();
  const dirStack = [];

  for (let i = 0; i < treeFile.lines.length; i++) {
    const ln = startLine + i;
    const raw = String(treeFile.lines[i] || '');
    const hashIdx = raw.indexOf('#');
    const codePart = hashIdx >= 0 ? raw.slice(0, hashIdx) : raw;
    const commentPart = hashIdx >= 0 ? raw.slice(hashIdx + 1) : '';
    const m = codePart.match(/^([│├└─\\s]*)(.*)$/);
    const prefix = m ? m[1] : '';
    const body = (m ? m[2] : codePart).trim();
    const isRoute = /^(GET|POST|PUT|PATCH|DELETE)\\s+\\//i.test(body);
    const paths = [];
    let isDir = false;

    if (body && !isRoute) {
      const depth = prefix.length;
      if (depth === 0 && body.endsWith('/')) {
        dirStack.length = 0;
        isDir = true;
      } else {
        while (dirStack.length && dirStack[dirStack.length - 1].depth >= depth) dirStack.pop();
        const parentDir = dirStack.length ? dirStack[dirStack.length - 1].path : '';
        const parts = body.split(/\\s+\\/\\s+/).map(x => x.trim()).filter(Boolean);
        parts.forEach((part, pIdx) => {
          const partIsDir = part.endsWith('/');
          const clean = part.replace(/\\/+$/, '');
          if (!clean) return;
          const rel = (parentDir && !clean.startsWith(parentDir + '/')) ? \`\${parentDir}/\${clean}\` : clean;
          const norm = normRelPath(rel);
          paths.push(norm);
          if (partIsDir) {
            isDir = true;
            if (!dirPathToLine.has(norm)) dirPathToLine.set(norm, ln);
            if (pIdx === 0) dirStack.push({ depth, path: norm });
          } else {
            if (!exactPathToLine.has(norm)) exactPathToLine.set(norm, ln);
            const bn = norm.split('/').pop();
            if (bn) {
              if (!baseNameToLines.has(bn)) baseNameToLines.set(bn, []);
              baseNameToLines.get(bn).push(ln);
            }
          }
        });
      }
      // Also parse file mentions inside comments (e.g. "session/ # (stream.go 续流, steer.go)")
      const activeDir = isDir && paths[0] ? paths[0] : (dirStack.length ? dirStack[dirStack.length - 1].path : '');
      if (activeDir && commentPart) {
        const fMatches = commentPart.match(/[A-Za-z0-9_.-]+\\.(?:go|ts|tsx|js|jsx|mjs|py|rs|java|kt|cpp|c|h|rb|php|cs|swift|sql|yaml|yml|json|toml|proto|vue|svelte)/gi) || [];
        fMatches.forEach(fn => {
          const hint = normRelPath(\`\${activeDir}/\${fn}\`);
          if (!commentHintToLine.has(hint)) commentHintToLine.set(hint, ln);
        });
      }
    }

    const dirNode = dirNodes.find(n => ln >= n.startLine && ln <= n.endLine) || null;
    lines.push({ ln, raw, paths, isDir, isRoute, dirNode });
  }

  function matchPathToLine(filePath) {
    const norm = normRelPath(filePath);
    if (!norm) return null;
    if (exactPathToLine.has(norm)) return { ln: exactPathToLine.get(norm), tier: 1 };
    for (const [ep, ln] of exactPathToLine.entries()) {
      if (norm.endsWith('/' + ep) || ep.endsWith('/' + norm)) return { ln, tier: 2 };
    }
    if (commentHintToLine.has(norm)) return { ln: commentHintToLine.get(norm), tier: 3 };
    // Closest parent directory
    const segs = norm.split('/');
    for (let k = segs.length - 1; k >= 1; k--) {
      const sub = segs.slice(0, k).join('/');
      if (dirPathToLine.has(sub)) return { ln: dirPathToLine.get(sub), tier: 4 };
    }
    if (dirPathToLine.has(norm)) return { ln: dirPathToLine.get(norm), tier: 4 };
    const bn = segs[segs.length - 1];
    const bnHits = baseNameToLines.get(bn) || [];
    if (bnHits.length === 1) return { ln: bnHits[0], tier: 5 };
    return null;
  }

  // Build line -> stations lookup
  const lineToStations = new Map();
  const pushLineSt = (ln, entry) => {
    if (!lineToStations.has(ln)) lineToStations.set(ln, []);
    const arr = lineToStations.get(ln);
    if (!arr.some(x => x.stationId === entry.stationId && x.fileId === entry.fileId)) arr.push(entry);
  };
  (DATA.stations || []).forEach(st => {
    (st.files || []).forEach(f => {
      const hit = matchPathToLine(f.path);
      if (hit) pushLineSt(hit.ln, { stationId: st.id, codeLabel: st.codeLabel, fileId: f.id, filePath: f.path, tier: hit.tier });
    });
  });

  // Build dirNode -> primary station lookup
  const wbModById = new Map();
  WB_MODULES.forEach(m => wbModById.set(m.id, m));
  const dirNodeToStation = new Map();
  dirNodes.forEach(dn => {
    const jm = dn.jumpTo ? wbModById.get(dn.jumpTo.moduleId) : null;
    if (jm && jm.stationId) { dirNodeToStation.set(dn.id, jm.stationId); return; }
    for (let ln = dn.startLine; ln <= dn.endLine; ln++) {
      const sts = lineToStations.get(ln);
      if (sts && sts.length) { dirNodeToStation.set(dn.id, sts[0].stationId); break; }
    }
  });

  // Build reverse index: line & dirNode -> overview node IDs per blueprint mode
  const lineToOv = { dataflow: new Map(), techarch: new Map(), businessflow: new Map(), layeredarch: new Map() };
  const dirToOv = { dataflow: new Map(), techarch: new Map(), businessflow: new Map(), layeredarch: new Map() };
  const registerOvNode = (mode, nodeId, candidatePaths, wbModId) => {
    const dirHitCounts = new Map();
    candidatePaths.forEach(p => {
      const hit = matchPathToLine(p);
      if (hit) {
        if (!lineToOv[mode].has(hit.ln)) lineToOv[mode].set(hit.ln, nodeId);
        const lineObj = lines[hit.ln - startLine];
        if (lineObj?.dirNode) {
          const did = lineObj.dirNode.id;
          dirHitCounts.set(did, (dirHitCounts.get(did) || 0) + 1);
          if (!dirToOv[mode].has(did)) dirToOv[mode].set(did, nodeId);
        }
      }
    });
    if (wbModId) {
      const dn = dirNodes.find(n => n.jumpTo?.moduleId === wbModId);
      if (dn && !dirToOv[mode].has(dn.id)) dirToOv[mode].set(dn.id, nodeId);
    }
  };
  (DATA.stations || []).forEach(st => {
    const ps = [...(st.files || []).map(f => f.path), ...extractPathsFromAnchors(DATA.overviewDossiers?.dataflow?.[st.id]?.principles)];
    registerOvNode('dataflow', st.id, ps, st.wbTarget?.moduleId);
  });
  (DATA.techArch?.components || []).forEach(c => {
    const info = (DATA.techArch?.compToStation || {})[c.id];
    const st = info ? getStation(info.stationId) : null;
    const ps = [
      ...(c.sources || []).map(s => s.path),
      ...extractPathsFromAnchors(DATA.overviewDossiers?.techarch?.[c.id]?.principles),
      ...(st?.files || []).map(f => f.path),
    ];
    registerOvNode('techarch', c.id, ps, st?.wbTarget?.moduleId);
  });
  (DATA.businessFlow?.nodes || []).forEach(n => {
    const info = (DATA.businessFlow?.nodeToLearn || {})[n.id];
    const st = info ? getStation(info.stationId) : null;
    const ps = [
      ...(n.sources || []).map(s => s.path),
      ...extractPathsFromAnchors(DATA.overviewDossiers?.businessflow?.[n.id]?.principles),
      ...(st?.files || []).map(f => f.path),
    ];
    registerOvNode('businessflow', n.id, ps, info?.wbModuleId || st?.wbTarget?.moduleId);
  });
  (DATA.layeredArch?.nodes || []).forEach(n => {
    const info = (DATA.layeredArch?.nodeToLearn || {})[n.id];
    const st = info ? getStation(info.stationId) : null;
    const ps = [
      ...(n.sources || []).map(s => s.path),
      ...extractPathsFromAnchors(DATA.overviewDossiers?.layeredarch?.[n.id]?.principles),
      ...(st?.files || []).map(f => f.path),
    ];
    registerOvNode('layeredarch', n.id, ps, info?.wbModuleId || st?.wbTarget?.moduleId);
  });

  _cachedTreeIndex = {
    treeMod,
    treeFile,
    startLine,
    dirNodes,
    lines,
    matchPathToLine,
    lineToStations,
    dirNodeToStation,
    lineToOv,
    dirToOv,
  };
  return _cachedTreeIndex;
}

function resolveOverviewDirMatches(ctx, extraOpt = {}) {
  const tidx = getTreeIndex();
  if (!tidx || !ctx) return null;
  const candidatePaths = [
    ...(extraOpt.priorityPaths || []),
    ...(ctx.sources || []).map(s => s.path),
    ...extractPathsFromAnchors(ctx.dossier?.principles),
    ...(ctx.station?.files || []).map(f => f.path),
  ].filter(Boolean);

  const matchedLines = new Set();
  let primaryLine = null;
  let bestTier = 99;
  const matchedDirNodeIds = new Set();
  if (extraOpt.priorityPaths?.length) {
    for (const p of extraOpt.priorityPaths) {
      const hit = tidx.matchPathToLine(p);
      if (hit) {
        primaryLine = hit.ln;
        bestTier = 0;
        matchedLines.add(hit.ln);
        const lo = tidx.lines[hit.ln - tidx.startLine];
        if (lo?.dirNode) matchedDirNodeIds.add(lo.dirNode.id);
        break;
      }
    }
  }
  candidatePaths.forEach(p => {
    const hit = tidx.matchPathToLine(p);
    if (!hit) return;
    matchedLines.add(hit.ln);
    const lo = tidx.lines[hit.ln - tidx.startLine];
    if (lo?.dirNode) matchedDirNodeIds.add(lo.dirNode.id);
    if (primaryLine === null || hit.tier < bestTier) {
      primaryLine = hit.ln;
      bestTier = hit.tier;
    }
  });

  let primaryDirNodeId = null;
  if (primaryLine !== null) {
    primaryDirNodeId = tidx.lines[primaryLine - tidx.startLine]?.dirNode?.id || null;
  }
  if (!primaryDirNodeId && ctx.wbModuleId) {
    const dn = tidx.dirNodes.find(n => n.jumpTo?.moduleId === ctx.wbModuleId);
    if (dn) {
      primaryDirNodeId = dn.id;
      matchedDirNodeIds.add(dn.id);
      if (primaryLine === null) primaryLine = dn.startLine;
    }
  }
  if (!primaryDirNodeId && tidx.dirNodes.length) {
    primaryDirNodeId = tidx.dirNodes[0].id;
    if (primaryLine === null) primaryLine = tidx.dirNodes[0].startLine;
  }
  return { matchedLines, primaryLine, matchedDirNodeIds, primaryDirNodeId };
}

function highlightTreeWithExtra(raw, extraHtml) {
  if (!extraHtml) return highlightTree(raw);
  const hashIdx = raw.indexOf('#');
  if (hashIdx < 0) return highlightTree(raw) + extraHtml;
  const left = raw.slice(0, hashIdx);
  const comment = raw.slice(hashIdx);
  const m = left.match(/^([│├└─\\s]*)(.*)$/);
  const branch = m ? m[1] : '', body = m ? m[2] : left, trimmed = body.trim();
  const trimRight = body.replace(/\\s+$/, '');
  const padSpace = body.slice(trimRight.length);
  let bodyHtml = '';
  if (/^(GET|POST|PUT|PATCH|DELETE)\\s+\\//.test(trimmed)) bodyHtml = '<span class="tree-route">' + escapeHtml(trimRight) + '</span>';
  else if (/\\/(\\s|$)/.test(trimmed) || trimmed.endsWith('/')) bodyHtml = '<span class="tree-dir">' + escapeHtml(trimRight) + '</span>';
  else bodyHtml = '<span class="tree-file">' + escapeHtml(trimRight) + '</span>';
  return '<span class="tree-branch">' + escapeHtml(branch) + '</span>' + bodyHtml + extraHtml + escapeHtml(padSpace || '  ') + '<span class="tree-cmt">' + escapeHtml(comment) + '</span>';
}

function buildLinkedDirTableHtml(opts) {
  const tidx = getTreeIndex();
  if (!tidx) return '';
  const {
    mode, // 'overview' | 'station'
    bpMode,
    filterText,
    matchedLines,
    primaryLine,
    primaryDirNodeId,
    currentStationId,
    primaryBadgeText,
  } = opts;
  const kw = String(filterText || '').trim().toLowerCase();
  const startBannerByLine = new Map();
  tidx.dirNodes.forEach(n => {
    if (!startBannerByLine.has(n.startLine)) startBannerByLine.set(n.startLine, []);
    startBannerByLine.get(n.startLine).push(n);
  });

  let html = '';
  for (let i = 0; i < tidx.lines.length; i++) {
    const lo = tidx.lines[i];
    const ln = lo.ln;
    const banners = startBannerByLine.get(ln);
    if (banners) {
      const hidden = kw && !banners.some(n => {
        for (let k = n.startLine - tidx.startLine; k <= n.endLine - tidx.startLine; k++) {
          if ((tidx.lines[k]?.raw || '').toLowerCase().includes(kw)) return true;
        }
        return false;
      });
      const pills = banners.map(n => {
        const isActSec = n.id === primaryDirNodeId;
        const secStId = tidx.dirNodeToStation.get(n.id) || '';
        const ovId = bpMode ? (tidx.dirToOv[bpMode]?.get(n.id) || '') : '';
        return \`<span class="region-pill \${isActSec ? 'active' : ''}" data-ldir-sec="\${escapeHtml(n.id)}" data-ldir-ov="\${escapeHtml(ovId)}" data-ldir-st="\${escapeHtml(secStId)}" title="\${mode === 'overview' ? '点击高亮对应架构节点' : '点击定位到对应链路站点'}">↔ \${escapeHtml(n.tabLabel || n.label)}</span>\`
          + (n.jumpTo ? \`<span class="jump-chip" data-ldir-wbmod="\${escapeHtml(n.jumpTo.moduleId)}" data-ldir-wbnode="\${escapeHtml(n.jumpTo.nodeId || '')}">↗ 图谱</span>\` : '');
      }).join(' ');
      html += \`<tr class="region-banner-row \${hidden ? 'filter-hidden' : ''}" data-ldir-banner-ln="\${ln}"><td colspan="2">\${pills}</td></tr>\`;
    }

    const rowHidden = kw && !lo.raw.toLowerCase().includes(kw);
    const isPrimary = ln === primaryLine;
    const isFileHit = matchedLines && matchedLines.has(ln);
    const isSecHit = Boolean(primaryDirNodeId && lo.dirNode?.id === primaryDirNodeId);
    const rowStations = tidx.lineToStations.get(ln) || [];
    const curStHit = currentStationId ? rowStations.find(x => x.stationId === currentStationId) : null;
    const bestSt = curStHit || rowStations[0] || (lo.dirNode && tidx.dirNodeToStation.get(lo.dirNode.id) ? { stationId: tidx.dirNodeToStation.get(lo.dirNode.id), codeLabel: getStation(tidx.dirNodeToStation.get(lo.dirNode.id))?.codeLabel || '', fileId: '' } : null);
    const directSt = curStHit || rowStations[0] || null;
    const ovNodeId = bpMode ? (tidx.lineToOv[bpMode]?.get(ln) || (lo.dirNode ? tidx.dirToOv[bpMode]?.get(lo.dirNode.id) : '') || '') : '';

    const cls = ['code-row'];
    if (rowHidden) cls.push('filter-hidden');
    if (isPrimary) cls.push('dir-primary-hit');
    else if (isFileHit) cls.push('dir-file-hit');
    else if (isSecHit) cls.push('dir-sec-hit');
    if ((mode === 'overview' && (ovNodeId || lo.dirNode)) || (mode === 'station' && (directSt || bestSt))) cls.push('dir-clickable');

    let inlineExtra = '';
    if (mode === 'overview') {
      if (isPrimary) inlineExtra += \`<span class="dir-row-badge">\${escapeHtml(primaryBadgeText || '📍 当前模块')}</span>\`;
      else if (isFileHit) inlineExtra += '<span class="dir-row-badge sec">关联源码</span>';
      if (directSt && (isFileHit || isPrimary)) {
        inlineExtra += \`<button class="dir-row-go" data-ldir-go-st="\${escapeHtml(directSt.stationId)}" data-ldir-go-fid="\${escapeHtml(directSt.fileId || '')}" title="进入第 \${escapeHtml(directSt.codeLabel)} 站精读该文件源码">↗ \${escapeHtml(directSt.codeLabel)} 站</button>\`;
      }
    } else {
      if (isPrimary) inlineExtra += '<span class="dir-row-badge">📍 当前文件</span>';
      else if (isFileHit) inlineExtra += '<span class="dir-row-badge sec">📄 本站</span>';
      else if (directSt && directSt.stationId !== currentStationId) {
        inlineExtra += \`<button class="dir-row-go" data-ldir-go-st="\${escapeHtml(directSt.stationId)}" data-ldir-go-fid="\${escapeHtml(directSt.fileId || '')}" title="跳转到第 \${escapeHtml(directSt.codeLabel)} 站精读此文件">→ 第 \${escapeHtml(directSt.codeLabel)} 站</button>\`;
      }
    }

    html += \`<tr class="\${cls.join(' ')}" data-ldir-ln="\${ln}" data-ldir-sec="\${escapeHtml(lo.dirNode?.id || '')}" data-ldir-ov="\${escapeHtml(ovNodeId)}" data-ldir-st="\${escapeHtml(directSt ? directSt.stationId : (bestSt ? bestSt.stationId : ''))}" data-ldir-fid="\${escapeHtml(directSt ? (directSt.fileId || '') : '')}" data-ldir-direct="\${directSt ? '1' : '0'}">
      <td class="ln-cell">\${ln}</td>
      <td class="code-cell">\${highlightTreeWithExtra(lo.raw, inlineExtra)}</td>
    </tr>\`;
  }
  return html;
}

function scrollLinkedDirToLine(scrollEl, ln, secTabsEl) {
  if (secTabsEl) {
    const actTab = secTabsEl.querySelector('.ldir-sec-tab.active');
    if (actTab) {
      const targetLeft = Math.max(0, actTab.offsetLeft - secTabsEl.clientWidth / 2 + actTab.offsetWidth / 2);
      secTabsEl.scrollLeft = targetLeft;
    }
  }
  if (!scrollEl || !ln) return;
  const row = scrollEl.querySelector(\`tr[data-ldir-ln="\${ln}"]\`);
  if (!row) return;
  const banner = row.previousElementSibling;
  const target = (banner && banner.classList.contains('region-banner-row')) ? banner : row;
  const scrollRect = scrollEl.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const nextTop = scrollEl.scrollTop + (targetRect.top - scrollRect.top) - 42;
  scrollEl.scrollTop = Math.max(0, nextTop);
}

function renderExecLegendHtml() {
  return \`<div class="bp-exec-legend">
    <div class="bp-exec-legend-items">
      <span class="ex-leg-item"><span class="ex-leg-line"></span>同步顺序</span>
      <span class="ex-leg-item"><span class="ex-leg-line ret"></span><strong style="color:var(--emerald)">↩</strong> 同步返回</span>
      <span class="ex-leg-item"><span class="ex-leg-line async"></span><strong style="color:var(--amber)">⚡</strong> 异步派发</span>
      <span class="ex-leg-item"><span class="ex-leg-line parallel"></span><strong style="color:var(--emerald)">∥</strong> 并行同时</span>
      <span class="ex-leg-item"><span class="ex-leg-line cond"></span><strong style="color:var(--rose)">◇</strong> 条件/守卫</span>
      <span class="ex-leg-item"><strong style="color:var(--accent)">①②③</strong> 节点出边序号</span>
    </div>
    <span style="font-size:10.5px;color:var(--text-dim)">右上角可「▶ 按序演示」或「🎬 场景演示」</span>
  </div>\`;
}

// =========================================================================
// END-TO-END LIVE SCENARIO WALKTHROUGH ENGINE (WORKS ACROSS ALL 4 MAPS)
// =========================================================================
let _cachedScenarios = null;
function getEffectiveScenarios() {
  if (_cachedScenarios) return _cachedScenarios;
  if (Array.isArray(DATA.scenarios) && DATA.scenarios.length) {
    _cachedScenarios = DATA.scenarios;
    return _cachedScenarios;
  }
  // Auto-synthesize fallback end-to-end walkthrough from primary flow + station ioContracts
  const fl = (DATA.flows || [])[0];
  if (!fl || !(fl.stationIds || []).length) { _cachedScenarios = []; return _cachedScenarios; }
  const bizBySt = new Map();
  Object.entries(DATA.businessFlow?.nodeToLearn || {}).forEach(([nid, info]) => {
    if (info?.stationId && !bizBySt.has(info.stationId)) bizBySt.set(info.stationId, nid);
  });
  const laBySt = new Map();
  Object.entries(DATA.layeredArch?.nodeToLearn || {}).forEach(([nid, info]) => {
    if (info?.stationId && !laBySt.has(info.stationId)) laBySt.set(info.stationId, nid);
  });
  const steps = fl.stationIds.map((sid, idx) => {
    const st = getStation(sid);
    const io = st.ioContract || {};
    const diffs = (io.transformSteps || []).slice(0, 4).map((t, ti) => ({
      op: ti === 0 ? 'guard' : (ti === 1 ? 'add' : 'mod'),
      field: \`Step \${ti + 1}\`,
      note: t,
    }));
    return {
      stepNo: idx + 1,
      title: st.dfLabel,
      kind: 'forward',
      nodes: {
        dataflow: st.id,
        techarch: (st.techCompIds && st.techCompIds[0]) || (DATA.techArch?.components?.[0]?.id || ''),
        businessflow: bizBySt.get(st.id) || (DATA.businessFlow?.nodes?.[0]?.id || ''),
        layeredarch: laBySt.get(st.id) || (DATA.layeredArch?.nodes?.[0]?.id || ''),
      },
      sourcePath: st.files?.[0]?.path || '',
      sourceAnchor: st.files?.[0] ? \`\${st.files[0].path}:L\${st.files[0].sliceStart}-L\${st.files[0].sliceEnd}\` : '',
      inTitle: io.inType || '进入数据',
      inPayload: io.inSample || st.inputSpec || '',
      diffs,
      returnNote: '',
      outTitle: io.outType || '传出数据',
      outPayload: io.outSample || st.outputSpec || '',
    };
  });
  _cachedScenarios = [{
    id: 'sc_auto_primary',
    title: \`🚀 主线场景推演：\${fl.name}\`,
    badge: '自动生成主线推演',
    summary: fl.summary || '沿着主线逐步观察每一站传入/传出数据结构演化与对应源码位置。',
    steps,
  }];
  return _cachedScenarios;
}
function getActiveScenario() {
  const list = getEffectiveScenarios();
  if (!list.length) return null;
  const found = list.find(s => s.id === ui.scenarioId) || list[0];
  ui.scenarioId = found.id;
  return found;
}
function stopScenarioPlay() {
  if (ui.scenarioTimer) { clearInterval(ui.scenarioTimer); ui.scenarioTimer = null; }
  ui.scenarioPlaying = false;
}
function normScenarioPayload(s) {
  return String(s || '').replace(/\\r\\n/g, '\\n').trim();
}
function extractJsonPropKey(line) {
  const m = String(line || '').match(/^\\s*"([^"]+)"\\s*:/);
  return m ? m[1] : null;
}
function buildPayloadDiffHtml(inText, outText) {
  const inLines = String(inText || '').replace(/\\r\\n/g, '\\n').split('\\n');
  const outLines = String(outText || '').replace(/\\r\\n/g, '\\n').split('\\n');
  const normLine = (l) => l.trim().replace(/,\\s*$/, '');
  const a = inLines.map(normLine), b = outLines.map(normLine);
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Uint16Array(n + 1));
  for (let i = m - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? (dp[i + 1][j + 1] + 1) : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const inTag = new Array(m).fill('del');
  const outTag = new Array(n).fill('add');
  let i = 0, j = 0;
  while (i < m && j < n) {
    if (a[i] === b[j]) { inTag[i] = 'same'; outTag[j] = 'same'; i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  // Pair unmatched lines sharing the same JSON key as 'mod' (~) instead of del+add
  const outKeyIdx = new Map();
  for (let y = 0; y < n; y++) {
    if (outTag[y] !== 'add') continue;
    const k = extractJsonPropKey(outLines[y]);
    if (k) {
      if (!outKeyIdx.has(k)) outKeyIdx.set(k, []);
      outKeyIdx.get(k).push(y);
    }
  }
  for (let x = 0; x < m; x++) {
    if (inTag[x] !== 'del') continue;
    const k = extractJsonPropKey(inLines[x]);
    if (k && outKeyIdx.has(k) && outKeyIdx.get(k).length) {
      const y = outKeyIdx.get(k).shift();
      inTag[x] = 'mod';
      outTag[y] = 'mod';
    }
  }
  // Keep standalone empty lines neutral
  const stats = { add: 0, mod: 0, del: 0 };
  const signMap = { same: ' ', add: '+', mod: '~', del: '-' };
  const inHtml = inLines.map((ln, idx) => {
    const t = ln.trim() ? inTag[idx] : 'same';
    if (t === 'del') stats.del++;
    if (t === 'mod') stats.mod++;
    return \`<span class="sc-line \${t}"><span class="sc-line-sign">\${signMap[t]}</span>\${escapeHtml(ln)}</span>\`;
  }).join('');
  const outHtml = outLines.map((ln, idx) => {
    const t = ln.trim() ? outTag[idx] : 'same';
    if (t === 'add') stats.add++;
    return \`<span class="sc-line \${t}"><span class="sc-line-sign">\${signMap[t]}</span>\${escapeHtml(ln)}</span>\`;
  }).join('');
  return { inHtml, outHtml, stats };
}
function resolveDrillTargetMeta(dt) {
  if (!dt || !dt.view) return null;
  if (dt.view === 'workbench') {
    const mod = WB_MODULES.find(m => m.id === dt.moduleId);
    if (!mod) return null;
    const node = dt.nodeId ? (mod.nodes || []).find(n => n.id === dt.nodeId) : null;
    return {
      view: 'workbench',
      moduleId: mod.id,
      nodeId: node ? node.id : (mod.nodes?.[0]?.id || ''),
      label: dt.label || \`\${mod.shortTitle || mod.id}\${node ? ' · ' + node.label : ''}\`,
    };
  }
  if (dt.view === 'station') {
    const st = DATA.stations.find(s => s.id === dt.stationId);
    if (!st) return null;
    const stStep = dt.stepId ? (st.steps || []).find(x => x.id === dt.stepId) : st.steps?.[0];
    return {
      view: 'station',
      stationId: st.id,
      stepId: stStep ? stStep.id : '',
      label: dt.label || \`第 \${st.codeLabel} 站\${stStep ? ' · ' + stStep.label : ''}\`,
    };
  }
  return null;
}
function applyScenarioStep(stepIdx, opts = {}) {
  const sc = getActiveScenario();
  if (!sc || !sc.steps?.length) return;
  const clamped = Math.max(0, Math.min(sc.steps.length - 1, stepIdx));
  ui.scenarioStepIdx = clamped;
  const step = sc.steps[clamped];
  // Sync selected node across ALL 4 overview maps so switching tabs mid-scenario stays coherent
  if (step.nodes?.dataflow) { ui.selectedDfStationId = step.nodes.dataflow; ui.flowFilter = 'all'; }
  if (step.nodes?.techarch) { ui.selectedTechCompId = step.nodes.techarch; }
  if (step.nodes?.businessflow) { ui.selectedBizNodeId = step.nodes.businessflow; ui.bizFilter = 'all'; }
  if (step.nodes?.layeredarch && DATA.layeredArch?.nodes?.length) { ui.selectedLayeredNodeId = step.nodes.layeredarch; ui.layeredFilter = 'all'; }
  if (opts.openDir !== false && getTreeIndex()) ui.ovDirOpen = true;

  const drill = resolveDrillTargetMeta(step.drillTarget);
  const wantDrill = Boolean(drill && (opts.forceDrill || (ui.scenarioAutoDrill && !opts.forceOverview)));

  if (wantDrill && drill.view === 'workbench') {
    const needViewSwitch = ui.view !== 'workbench';
    if (needViewSwitch) setView('workbench', { keepScenario: true, skipDockSync: true });
    if (!wb.initialized) wb.initialized = true;
    const modIdx = WB_MODULES.findIndex(m => m.id === drill.moduleId);
    if (modIdx >= 0) {
      if (wb.moduleIdx !== modIdx) wbLoadModule(modIdx);
      if (drill.nodeId) wbSelectNode(drill.nodeId, { from: 'diagram' });
    }
    syncGlobalScenarioDock();
    requestAnimationFrame(() => wbScrollToActiveCode());
    return;
  }

  if (wantDrill && drill.view === 'station') {
    const st = getStation(drill.stationId);
    progress.currentStationId = st.id;
    const targetStep = (st.steps || []).find(s => s.id === drill.stepId) || st.steps?.[0];
    if (targetStep) {
      ui.activeStepId = targetStep.id;
      ui.activeFileId = targetStep.fileId;
    }
    ui.stLeftTab = 'code';
    setView('station', { keepScenario: true, skipDockSync: true });
    syncGlobalScenarioDock();
    return;
  }

  // Macro Overview view (4 Blueprints + Right Panoramic Directory Dock)
  const returningFromSub = ui.view !== 'overview';
  if (returningFromSub) {
    setView('overview', { keepScenario: true, skipDockSync: true, preserveScroll: true });
  } else {
    const stage = $('stage');
    const prevTop = stage ? stage.scrollTop : 0;
    renderOverview();
    if (stage) stage.scrollTop = prevTop;
  }
  syncGlobalScenarioDock();
  if (returningFromSub || opts.scrollBp) {
    const bpCard = document.querySelector('#viewOverview .blueprint-card');
    if (bpCard) bpCard.scrollIntoView({ behavior: 'instant', block: 'start' });
  }

  // Emphasize active edge (and play forward->return wave if round-trip!)
  const activeEdgeKey = step.activeEdge?.[ui.blueprintMode];
  if (activeEdgeKey) {
    const svgId = ui.blueprintMode === 'dataflow' ? 'dfBlueprintSvg'
      : (ui.blueprintMode === 'techarch' ? 'techArchSvg'
      : (ui.blueprintMode === 'layeredarch' ? 'layeredArchSvg' : 'businessFlowSvg'));
    const svg = $(svgId);
    const edgeEl = svg?.querySelector(\`.arch-edge[data-edge-key="\${activeEdgeKey}"]\`);
    if (edgeEl) {
      const hasRet = edgeEl.dataset.hasReturn === '1';
      edgeEl.classList.add(hasRet ? 'seq-playing-fwd' : 'seq-playing');
      edgeEl.querySelectorAll('animateMotion').forEach(am => { try { am.beginElement(); } catch {} });
      if (hasRet) {
        const t = setTimeout(() => {
          if (!ui.scenarioOpen || ui.scenarioStepIdx !== clamped || ui.view !== 'overview') return;
          edgeEl.classList.remove('seq-playing-fwd');
          edgeEl.classList.add('seq-playing-ret');
          edgeEl.querySelectorAll('circle.return animateMotion').forEach(am => { try { am.beginElement(); } catch {} });
        }, 780);
        ui.seqReplayTimers.push(t);
      }
    }
  }
}
function toggleScenarioPlay() {
  const sc = getActiveScenario();
  if (!sc || !sc.steps?.length) return;
  if (ui.scenarioPlaying) {
    stopScenarioPlay();
    syncGlobalScenarioDock();
    return;
  }
  ui.scenarioOpen = true;
  if (ui.scenarioStepIdx >= sc.steps.length - 1) ui.scenarioStepIdx = 0;
  ui.scenarioPlaying = true;
  applyScenarioStep(ui.scenarioStepIdx);
  ui.scenarioTimer = setInterval(() => {
    const cur = getActiveScenario();
    if (!cur || !ui.scenarioOpen || !ui.scenarioPlaying) { stopScenarioPlay(); syncGlobalScenarioDock(); return; }
    if (ui.scenarioStepIdx >= cur.steps.length - 1) {
      stopScenarioPlay();
      syncGlobalScenarioDock();
      return;
    }
    applyScenarioStep(ui.scenarioStepIdx + 1);
  }, ui.scenarioSpeedMs);
}
function openScenarioStage(autoPlay = false) {
  stopSeqReplay();
  const sc = getActiveScenario();
  if (!sc) return;
  ui.scenarioOpen = true;
  ui.dossierCollapsed = true;
  if (getTreeIndex()) ui.ovDirOpen = true;
  if (autoPlay) {
    ui.scenarioStepIdx = 0;
    toggleScenarioPlay();
  } else {
    applyScenarioStep(ui.scenarioStepIdx || 0, { scrollBp: true });
  }
}
function closeScenarioStage() {
  stopScenarioPlay();
  stopSeqReplay();
  ui.scenarioOpen = false;
  ui.dossierCollapsed = false;
  syncGlobalScenarioDock();
  if (ui.view !== 'overview') {
    setView('overview');
  } else {
    const stage = $('stage');
    const prevTop = stage ? stage.scrollTop : 0;
    renderOverview();
    if (stage) stage.scrollTop = prevTop;
  }
}
function syncGlobalScenarioDock() {
  const dock = $('globalScenarioDock');
  if (!dock) return;
  document.body.classList.toggle('scenario-active', Boolean(ui.scenarioOpen));
  dock.classList.toggle('open', Boolean(ui.scenarioOpen));
  if (!ui.scenarioOpen) {
    dock.innerHTML = '';
    return;
  }
  dock.innerHTML = renderScenarioStageHtml();
  bindScenarioDockEvents();
  const activeBtn = dock.querySelector('.sc-step-btn.active');
  if (activeBtn && activeBtn.scrollIntoView) {
    try { activeBtn.scrollIntoView({ behavior: 'instant', block: 'nearest', inline: 'center' }); } catch {}
  }
}
function bindScenarioDockEvents() {
  const stageEl = $('scenarioStage');
  if (!stageEl) return;
  stageEl.querySelectorAll('[data-sc-select]').forEach(btn => {
    btn.addEventListener('click', () => {
      stopScenarioPlay();
      ui.scenarioId = btn.dataset.scSelect;
      applyScenarioStep(0, { scrollBp: true });
    });
  });
  stageEl.querySelectorAll('[data-sc-step]').forEach(btn => {
    btn.addEventListener('click', () => {
      stopScenarioPlay();
      applyScenarioStep(Number(btn.dataset.scStep));
    });
  });
  $('btnScPrev')?.addEventListener('click', () => { stopScenarioPlay(); applyScenarioStep(ui.scenarioStepIdx - 1); });
  $('btnScNext')?.addEventListener('click', () => { stopScenarioPlay(); applyScenarioStep(ui.scenarioStepIdx + 1); });
  $('btnScPlay')?.addEventListener('click', () => toggleScenarioPlay());
  $('btnScDrillToggle')?.addEventListener('click', () => {
    stopScenarioPlay();
    ui.scenarioAutoDrill = !ui.scenarioAutoDrill;
    applyScenarioStep(ui.scenarioStepIdx, { forceOverview: !ui.scenarioAutoDrill });
  });
  $('btnScDrillNow')?.addEventListener('click', () => {
    stopScenarioPlay();
    applyScenarioStep(ui.scenarioStepIdx, { forceDrill: true });
  });
  $('btnScBackOverview')?.addEventListener('click', () => {
    stopScenarioPlay();
    applyScenarioStep(ui.scenarioStepIdx, { forceOverview: true, scrollBp: true });
  });
  $('btnScSpeed')?.addEventListener('click', () => {
    ui.scenarioSpeedMs = ui.scenarioSpeedMs <= 1800 ? 2600 : (ui.scenarioSpeedMs >= 3600 ? 1600 : 4000);
    if (ui.scenarioPlaying) { stopScenarioPlay(); toggleScenarioPlay(); }
    else syncGlobalScenarioDock();
  });
  $('btnScClose')?.addEventListener('click', () => closeScenarioStage());
}
function formatScenarioStepCode(step, idx) {
  if (step.stepLabel) return String(step.stepLabel);
  return execCircled(step.stepNo || (idx + 1));
}
function renderScenarioStageHtml() {
  if (!ui.scenarioOpen) return '';
  const list = getEffectiveScenarios();
  const sc = getActiveScenario();
  if (!sc || !sc.steps?.length) return '';
  const idx = Math.max(0, Math.min(sc.steps.length - 1, ui.scenarioStepIdx));
  const step = sc.steps[idx];
  const prevStep = idx > 0 ? sc.steps[idx - 1] : null;
  const isExactChain = Boolean(prevStep && normScenarioPayload(prevStep.outPayload) === normScenarioPayload(step.inPayload));
  const prevCode = prevStep ? formatScenarioStepCode(prevStep, idx - 1) : '';
  const drill = resolveDrillTargetMeta(step.drillTarget);
  const inSubView = ui.view !== 'overview';
  const OP_LBL = { add: '+ 新增', mod: '~ 变换', guard: '🔒 校验', ret: '↩ 返回' };
  const tabsHtml = list.length > 1
    ? \`<div class="sc-tabs">\${list.map(s => \`<button class="sc-tab \${s.id === sc.id ? 'active' : ''}" data-sc-select="\${escapeHtml(s.id)}">\${escapeHtml(s.badge || s.title)}</button>\`).join('')}</div>\`
    : \`<span class="dos-mode-badge">\${escapeHtml(sc.badge || '端到端场景')}</span>\`;
  const stepperHtml = sc.steps.map((s, i) => {
    const isSub = Boolean(resolveDrillTargetMeta(s.drillTarget));
    const code = formatScenarioStepCode(s, i);
    const kindIcon = s.kind === 'roundtrip' ? '<span style="opacity:0.85">⇄</span>'
      : (s.kind === 'async' ? '<span>⚡</span>' : (s.kind === 'parallel' ? '<span>∥</span>' : ''));
    return \`\${i > 0 ? '<span class="sc-step-arrow">→</span>' : ''}
    <button class="sc-step-btn \${isSub ? 'sub' : ''} \${i === idx ? 'active' : (i < idx ? 'passed' : '')}" data-sc-step="\${i}" title="\${isSub ? '子模块钻入步骤：' + escapeHtml(s.drillTarget?.label || s.title) : escapeHtml(s.title)}">
      <span>\${i < idx ? '✓' : escapeHtml(code)}</span>
      \${isSub ? '<span>🔍</span>' : ''}
      <span>\${escapeHtml(s.title)}</span>
      \${kindIcon}
    </button>\`;
  }).join('');
  const diffsHtml = (step.diffs || []).map(df => {
    const op = ['add', 'mod', 'guard', 'ret'].includes(df.op) ? df.op : 'mod';
    return \`<div class="sc-diff-item">
      <span class="sc-diff-op \${op}">\${OP_LBL[op]}</span>
      <div><code>\${escapeHtml(df.field || '')}</code> \${formatInline(df.note || '')}</div>
    </div>\`;
  }).join('');
  const payloadDiff = buildPayloadDiffHtml(step.inPayload || '', step.outPayload || '');
  const deltaPills = [
    payloadDiff.stats.add ? \`<span class="sc-dpill add">+\${payloadDiff.stats.add}</span>\` : '',
    payloadDiff.stats.mod ? \`<span class="sc-dpill mod">~\${payloadDiff.stats.mod}</span>\` : '',
    payloadDiff.stats.del ? \`<span class="sc-dpill del">-\${payloadDiff.stats.del}</span>\` : '',
  ].filter(Boolean).join('');
  const viewCtxHtml = inSubView
    ? \`<span class="sc-view-pill sub" id="scViewContextPill">🔍 子模块接力 · \${escapeHtml(drill ? drill.label : (ui.view === 'workbench' ? wbCurMod().shortTitle : '源码站点'))}</span>\`
    : \`<span class="sc-view-pill" id="scViewContextPill">🏛️ 全景视图</span>\`;
  const drillActionBtn = inSubView
    ? \`<button class="btn primary" id="btnScBackOverview" title="临时切回 View 1 全景四图查看宏观位置">← 回全景蓝图</button>\`
    : (drill ? \`<button class="btn primary" id="btnScDrillNow" title="立即钻入子模块查看内部流程图与逐行源码">↗ 钻入子模块</button>\` : '');
  const speedLbl = ui.scenarioSpeedMs <= 1800 ? '⚡ 1.6s' : (ui.scenarioSpeedMs >= 3600 ? '🐢 4.0s' : '⏱ 2.6s');
  return \`<div class="sc-stage" id="scenarioStage" data-sc-view="\${escapeHtml(ui.view)}" data-exact-chain="\${isExactChain ? '1' : '0'}">
    <div class="sc-head">
      <div class="sc-head-left">
        \${tabsHtml}
        <strong class="sc-title-txt" title="\${escapeHtml(sc.title)}">\${escapeHtml(sc.title)}</strong>
        <span class="dos-idx-pill">Step \${idx + 1}/\${sc.steps.length}</span>
        \${viewCtxHtml}
      </div>
      <div class="sc-controls">
        <button class="btn \${ui.scenarioAutoDrill ? 'active-toggle' : ''}" id="btnScDrillToggle" title="开启后遇到子模块步骤将自动钻入模块子流程图与逐行中文源码">\${ui.scenarioAutoDrill ? '🔍 自动钻入' : '🏛️ 仅留全景'}</button>
        \${drillActionBtn}
        <button class="btn" id="btnScPrev" \${idx === 0 ? 'disabled style="opacity:0.45"' : ''}>◀ 上一步</button>
        <button class="btn \${ui.scenarioPlaying ? 'active-toggle' : 'success'}" id="btnScPlay">\${ui.scenarioPlaying ? '⏸ 暂停' : (idx >= sc.steps.length - 1 ? '↻ 重播' : '▶ 自动播放')}</button>
        <button class="btn primary" id="btnScNext" \${idx >= sc.steps.length - 1 ? 'disabled style="opacity:0.45"' : ''}>下一步 ▶</button>
        <button class="btn" id="btnScSpeed" title="切换自动播放间隔">\${speedLbl}</button>
        <button class="btn" id="btnScClose">✕ 退出</button>
      </div>
    </div>
    <div class="sc-stepper" id="scStepper">\${stepperHtml}</div>
    <div class="sc-grid">
      <div class="sc-col in">
        <div class="sc-col-head">
          <span>📥 本步传入</span>
          \${isExactChain ? \`<span class="sc-chain-pill" id="scExactChainBadge">🔗 承接自 Step \${escapeHtml(prevCode)} 传出</span>\` : \`<span class="sc-col-sub">\${escapeHtml(step.inTitle || '')}</span>\`}
        </div>
        <pre class="sc-pre" id="scInPre">\${payloadDiff.inHtml}</pre>
      </div>
      <div class="sc-col diff">
        <div class="sc-col-head">
          <span>⚙️ 数据结构变化 Diff</span>
          \${step.sourceAnchor ? \`<span class="src-chip-inline" style="margin:0">📄 \${escapeHtml(step.sourceAnchor.split('/').pop())}</span>\` : ''}
        </div>
        <div class="sc-diff-list">\${diffsHtml}</div>
        \${step.returnNote ? \`<div class="sc-ret-banner"><strong>↩ 往返数据返回：</strong>\${formatInline(step.returnNote)}</div>\` : ''}
      </div>
      <div class="sc-col out">
        <div class="sc-col-head">
          <span>📤 本步传出</span>
          \${deltaPills ? \`<span class="sc-delta-pills">\${deltaPills}</span>\` : \`<span class="sc-col-sub">\${escapeHtml(step.outTitle || '')}</span>\`}
        </div>
        <pre class="sc-pre" id="scOutPre">\${payloadDiff.outHtml}</pre>
      </div>
    </div>
  </div>\`;
}

function renderOverview() {
  const nextSt = getNextStation();
  const totalStations = DATA.stations.length;
  const doneCount = progress.completed.length;
  const projName = DATA.meta?.projectName || '本项目';
  const firstSt = getOrderedStations()[0];
  const ctaText = doneCount === 0
    ? \`🚀 从主线一第 \${firstSt.codeLabel} 站开始：追踪一条核心主线的完整链路 →\`
    : (doneCount >= totalStations ? \`🏆 全部 \${totalStations} 站已通关！进入面试总考 →\` : \`▶ 继续学习第 \${nextSt.codeLabel} 站：\${nextSt.dfLabel} →\`);

  const flowChipsHtml = DATA.flows.map(f => {
    const doneInFlow = f.stationIds.filter(isDone).length;
    const pct = Math.round((doneInFlow / Math.max(1, f.stationIds.length)) * 100);
    return \`<div class="fp-chip" data-focus-flow="\${f.id}">
      <div class="fp-top"><span>\${escapeHtml(f.chipLabel || f.shortName)}</span><span style="color:var(--emerald)">\${doneInFlow}/\${f.stationIds.length}</span></div>
      <div class="fp-bar"><div class="fp-fill" style="width:\${pct}%"></div></div>
    </div>\`;
  }).join('');

  const ctx = getActiveOverviewContext();
  const d = ctx ? ctx.dossier : null;
  let bpBottomHtml = '';
  if (d) {
    bpBottomHtml = \`<div class="dos-deck" id="overviewDossierDeck">
      \${renderDossierHeadHtml(ctx, false)}
      \${ui.dossierCollapsed
        ? \`<div class="dos-collapsed-bar">
            <span><strong>模块定位：</strong>\${formatInline(d.role)}</span>
            <button class="btn primary" data-dos-toggle-collapse="1">展开 6 维深度档案 ▾</button>
          </div>\`
        : renderDossierBodyHtml(ctx, false)}
    </div>\`;
  } else {
    let detailBarHtml = '';
    if (ui.blueprintMode === 'dataflow') {
      const st = getStation(ui.selectedDfStationId);
      detailBarHtml = \`
        <div style="min-width:0;flex:1">
          <div style="font-weight:800;font-size:13px">📍 选中站点：\${escapeHtml(st.codeLabel)} · \${escapeHtml(st.title)}</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px">📥 \${escapeHtml(st.inputSpec)} <strong>→</strong> 📤 \${escapeHtml(st.outputSpec)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-shrink:0">
          <button class="btn cta" id="btnEnterSelectedStation">🚆 进入第 \${st.codeLabel} 站源码精读 →</button>
        </div>\`;
    } else if (ui.blueprintMode === 'techarch') {
      const comp = DATA.techArch.components.find(c => c.id === ui.selectedTechCompId) || DATA.techArch.components[0];
      const info = (DATA.techArch.compToStation || {})[comp?.id] || { stationId: FIRST_STATION_ID, role: comp?.sublabel || '' };
      const st = getStation(info.stationId);
      detailBarHtml = \`
        <div style="min-width:0;flex:1">
          <div style="font-weight:800;font-size:13px">🏛️ 架构组件：\${escapeHtml(comp.label)}（\${escapeHtml(comp.sublabel || '')}）</div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:2px">\${escapeHtml(info.role)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-shrink:0">
          <button class="btn cta" id="btnEnterCompStation">🚆 去第 \${st.codeLabel} 站精读此组件源码 →</button>
        </div>\`;
    } else if (ui.blueprintMode === 'layeredarch' && DATA.layeredArch?.nodes?.length) {
      const la = DATA.layeredArch;
      const node = la.nodes.find(n => n.id === ui.selectedLayeredNodeId) || la.nodes[0];
      const ly = (la.layers || []).find(l => l.id === node?.layerId);
      const info = (la.nodeToLearn || {})[node?.id] || { stationId: FIRST_STATION_ID, role: node?.sublabel || '' };
      const st = getStation(info.stationId);
      const altSt = info.altStationId ? getStation(info.altStationId) : null;
      const srcChips = (node.sources || []).map(s =>
        \`<span class="src-chip-inline">📄 \${escapeHtml(s.path.split('/').pop())}:L\${s.line}–\${s.end_line}</span>\`
      ).join('');
      detailBarHtml = \`
        <div style="min-width:0;flex:1">
          <div style="font-weight:800;font-size:13px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span>🏗️ 分层模块：\${escapeHtml(node.label)}</span>
            <span style="font-size:11px;font-weight:700;padding:1px 7px;border-radius:999px;background:var(--accent-soft);color:var(--accent)">\${escapeHtml(ly ? \`\${ly.code || ly.id} · \${ly.label}\` : '')}</span>
            \${srcChips}
          </div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:3px">\${escapeHtml(info.role)}</div>
        </div>
        <div style="display:flex;gap:7px;flex-shrink:0;flex-wrap:wrap">
          <button class="btn cta" id="btnEnterLayeredStation">🚆 去第 \${st.codeLabel} 站精读源码 →</button>
          \${altSt ? \`<button class="btn primary" id="btnEnterLayeredAltStation">⚡ 关联第 \${altSt.codeLabel} 站</button>\` : ''}
          \${info.wbModuleId ? \`<button class="btn" id="btnEnterLayeredWb">🗂️ 模块图谱</button>\` : ''}
        </div>\`;
    } else {
      const bf = DATA.businessFlow;
      const node = bf.nodes.find(n => n.id === ui.selectedBizNodeId) || bf.nodes[0];
      const lane = bf.lanes.find(l => l.id === node?.lane);
      const info = (bf.nodeToLearn || {})[node?.id] || { stationId: FIRST_STATION_ID, role: node?.sublabel || '' };
      const st = getStation(info.stationId);
      const altSt = info.altStationId ? getStation(info.altStationId) : null;
      const srcChips = (node.sources || []).map(s =>
        \`<span class="src-chip-inline">📄 \${escapeHtml(s.path.split('/').pop())}:L\${s.line}–\${s.end_line}</span>\`
      ).join('');
      detailBarHtml = \`
        <div style="min-width:0;flex:1">
          <div style="font-weight:800;font-size:13px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            <span>🧭 业务节点：\${escapeHtml(node.label)}</span>
            <span style="font-size:11px;font-weight:700;padding:1px 7px;border-radius:999px;background:var(--accent-soft);color:var(--accent)">\${escapeHtml(lane ? lane.label : '')}</span>
            \${srcChips}
          </div>
          <div style="font-size:12px;color:var(--text-muted);margin-top:3px">\${escapeHtml(info.role)}</div>
        </div>
        <div style="display:flex;gap:7px;flex-shrink:0;flex-wrap:wrap">
          <button class="btn cta" id="btnEnterBizStation">🚆 去第 \${st.codeLabel} 站精读源码 →</button>
          \${altSt ? \`<button class="btn primary" id="btnEnterBizAltStation">⚡ 关联第 \${altSt.codeLabel} 站</button>\` : ''}
          \${info.wbModuleId ? \`<button class="btn" id="btnEnterBizWb">🗂️ 模块图谱</button>\` : ''}
        </div>\`;
    }
    bpBottomHtml = \`<div class="bp-detail-bar">\${detailBarHtml}</div>\`;
  }

  // Right-side header controls per blueprint mode (+ top-right playback, scenario walkthrough & panoramic directory toggle)
  const tidx = getTreeIndex();
  const hasScenarios = getEffectiveScenarios().length > 0;
  const headerPlayBtn = (ctx?.downstream?.length)
    ? \`<button class="flt-pill play-pill \${ui.seqReplayActive ? 'active-toggle' : ''}" id="btnHeaderPlaySeq" title="在当前蓝图按真实先后/往返/并行/异步顺序演示本节点出边">\${ui.seqReplayActive ? '⏹ 停止演示' : '▶ 按序演示'}</button>\`
    : '';
  const scenarioBtn = hasScenarios
    ? \`<button class="flt-pill sc-pill \${ui.scenarioOpen ? 'active' : ''}" id="btnToggleScenario" title="以真实业务场景从入口到结束逐步演示数据结构演化与源码目录跳转">🎬 \${ui.scenarioOpen ? '场景演示中' : '场景演示'}</button>\`
    : '';
  const dirToggleBtn = tidx
    ? \`<button class="flt-pill \${ui.ovDirOpen ? 'active' : ''}" id="btnToggleOvDir" title="展开/收起右侧全景源码目录联动栏">📁 \${ui.ovDirOpen ? '收起目录' : '全景目录'}</button>\`
    : '';
  const headerRightActions = \`<span class="bp-hdr-actions">\${headerPlayBtn}\${scenarioBtn}\${dirToggleBtn}</span>\`;
  let bpHeaderRightHtml = '';
  if (ui.blueprintMode === 'dataflow') {
    bpHeaderRightHtml = \`<div class="bp-filters">
      <button class="flt-pill \${ui.flowFilter === 'all' ? 'active' : ''}" data-flt="all">全部 \${DATA.flows.length} 条链路</button>
      \${DATA.flows.map(fl => \`<button class="flt-pill \${ui.flowFilter === fl.id ? 'active' : ''}" data-flt="\${fl.id}">\${escapeHtml(fl.filterLabel || fl.shortName)}</button>\`).join('')}
      \${headerRightActions}
    </div>\`;
  } else if (ui.blueprintMode === 'techarch') {
    bpHeaderRightHtml = \`<div class="bp-filters">
      <span style="font-size:11.5px;color:var(--text-muted)">\${d ? '单击高亮与联动目录，双击直达精读' : \`点击组件高亮连线，双击直达站点\`}</span>
      \${headerRightActions}
    </div>\`;
  } else if (ui.blueprintMode === 'layeredarch' && DATA.layeredArch?.layers?.length) {
    const lys = DATA.layeredArch.layers;
    bpHeaderRightHtml = \`<div class="bp-filters">
      <button class="flt-pill \${ui.layeredFilter === 'all' ? 'active' : ''}" data-lflt="all">全部 \${lys.length} 层</button>
      \${lys.map((ly, idx) => \`<button class="flt-pill \${ui.layeredFilter === ly.id ? 'active' : ''}" data-lflt="\${ly.id}">\${escapeHtml(ly.code || \`L\${idx + 1}\`)} · \${escapeHtml(ly.label)}</button>\`).join('')}
      \${headerRightActions}
    </div>\`;
  } else {
    bpHeaderRightHtml = \`<div class="bp-filters">
      \${(DATA.businessFlow.trackFilters || [{ id: 'all', label: '全部业务流' }]).map(f => \`<button class="flt-pill \${ui.bizFilter === f.id ? 'active' : ''}" data-bflt="\${f.id}">\${escapeHtml(f.label)}</button>\`).join('')}
      \${headerRightActions}
    </div>\`;
  }

  const activeScStep = ui.scenarioOpen ? (getActiveScenario()?.steps?.[ui.scenarioStepIdx] || null) : null;
  const ovDirMatches = (tidx && ui.ovDirOpen)
    ? resolveOverviewDirMatches(ctx, activeScStep?.sourcePath ? { priorityPaths: [activeScStep.sourcePath] } : {})
    : null;
  const ovDirBadge = activeScStep ? \`🎬 Step \${activeScStep.stepNo || (ui.scenarioStepIdx + 1)}\` : '📍 当前模块';
  const ovDirDockHtml = (tidx && ui.ovDirOpen) ? \`
    <div class="splitter" id="ovDirSplitter" title="拖动调整架构图与目录宽度"></div>
    <aside class="bp-dir-dock" id="ovDirDock" style="width:\${ui.ovDirWidthPct}%">
      <div class="bp-dir-inner">
        <div class="ldir-head">
          <div class="ldir-title">
            <span>🗂️ 全景源码目录</span>
            <span class="ldir-hit-pill" id="ovDirHitPill">\${activeScStep ? \`🎬 Step \${activeScStep.stepNo || (ui.scenarioStepIdx + 1)}\` : (ovDirMatches?.matchedLines?.size ? \`命中 \${ovDirMatches.matchedLines.size} 处\` : '按模块定位')}</span>
          </div>
          <button class="icon-btn" id="btnOvDirToWb" title="打开 View 3 全屏目录与模块图谱">↗ 全屏目录</button>
        </div>
        <div class="ldir-sec-tabs" id="ovDirSecTabs">
          \${tidx.dirNodes.map(dn => \`<button class="ldir-sec-tab \${dn.id === ovDirMatches?.primaryDirNodeId ? 'active' : ''}" data-ov-dir-sec="\${escapeHtml(dn.id)}">\${escapeHtml(dn.tabLabel || dn.label)}</button>\`).join('')}
        </div>
        <div class="ldir-filter-row">
          <input class="ldir-filter-input" id="ovDirFilter" value="\${escapeHtml(ui.ovDirFilter)}" placeholder="过滤目录、文件名或中文备注..." />
        </div>
        <div class="ldir-scroll" id="ovDirScroll">
          <table class="code-table ldir-table" id="ovDirTable">
            \${buildLinkedDirTableHtml({
              mode: 'overview',
              bpMode: ui.blueprintMode,
              filterText: ui.ovDirFilter,
              matchedLines: ovDirMatches?.matchedLines,
              primaryLine: ovDirMatches?.primaryLine,
              primaryDirNodeId: ovDirMatches?.primaryDirNodeId,
              primaryBadgeText: ovDirBadge,
            })}
          </table>
        </div>
      </div>
    </aside>\` : '';

  // Progressive Syllabus Tables
  const syllabusHtml = DATA.flows.map(fl => {
    const badgeCls = fl.color === 'emerald' ? 'emerald' : (fl.color === 'rose' ? 'rose' : '');
    const doneCnt = fl.stationIds.filter(isDone).length;
    const rows = fl.stationIds.map(sid => {
      const st = getStation(sid);
      const done = isDone(st.id);
      const compNames = (st.techCompIds || []).map(cid => (DATA.techArch.components.find(c => c.id === cid) || {}).label).filter(Boolean).join(' + ');
      return \`<tr class="sf-row" data-open-st="\${st.id}">
        <td style="width:70px"><span class="st-code \${done ? 'done' : ''}">\${done ? '✓ ' : ''}\${st.codeLabel}</span></td>
        <td style="width:24%"><strong>\${escapeHtml(st.dfLabel)}</strong><div style="font-size:11px;color:var(--text-muted)">\${escapeHtml(st.title.split('：')[1] || st.title)}</div></td>
        <td style="width:30%;font-size:11.5px;color:var(--text-muted)"><strong>收：</strong>\${escapeHtml(st.inputSpec.slice(0, 34))}…<br/><strong>吐：</strong>\${escapeHtml(st.outputSpec.slice(0, 34))}…</td>
        <td style="width:16%;font-size:11.5px;color:var(--accent)">🏛️ \${escapeHtml(compNames || '核心组件')}</td>
        <td style="width:10%;color:var(--amber);font-size:11.5px">\${'★'.repeat(st.stars || 4)}<div style="color:var(--text-dim)">\${escapeHtml(st.duration || '15 分钟')}</div></td>
        <td style="width:12%;text-align:right"><button class="btn primary" data-open-st="\${st.id}">\${done ? '复习本站' : '开始学 →'}</button></td>
      </tr>\`;
    }).join('');
    return \`<div class="syllabus-flow">
      <div class="sf-head">
        <div>
          <span class="sf-badge \${badgeCls}">\${escapeHtml(fl.badge || fl.shortName)}</span>
          <strong style="margin-left:8px;font-size:14.5px">\${escapeHtml(fl.name)}</strong>
          <div style="font-size:12px;color:var(--text-muted);margin-top:3px">\${escapeHtml(fl.summary || '')}</div>
        </div>
        <span class="rank-pill">\${doneCnt} / \${fl.stationIds.length} 站已通关</span>
      </div>
      <table class="sf-table">
        <thead><tr><th>站号</th><th>模块与本节主题</th><th>数据流转（输入 → 输出）</th><th>对应技术架构组件</th><th>权重</th><th style="text-align:right">操作</th></tr></thead>
        <tbody>\${rows}</tbody>
      </table>
    </div>\`;
  }).join('');

  const hasLayeredArch = Boolean(DATA.layeredArch?.layers?.length && DATA.layeredArch?.nodes?.length);
  if (!hasLayeredArch && ui.blueprintMode === 'layeredarch') ui.blueprintMode = 'dataflow';
  const hasDossiers = Boolean(DATA.overviewDossiers);
  const totalDossiers = totalStations
    + (DATA.techArch?.components?.length || 0)
    + (DATA.businessFlow?.nodes?.length || 0)
    + (hasLayeredArch ? DATA.layeredArch.nodes.length : 0);
  const heroKicker = DATA.meta?.heroKicker || (hasLayeredArch
    ? (hasDossiers
      ? \`🏛️ 融合四大全景蓝图：「全链路数据流」+「技术架构边界」+「业务泳道」+「\${DATA.layeredArch.layers.length} 层架构协议」· \${totalDossiers} 节点模块百科 + \${totalStations} 站源码通关\`
      : \`🏛️ 融合四大全景蓝图：「全链路数据流」+「技术架构边界」+「业务泳道」+「\${DATA.layeredArch.layers.length} 层架构协议」· \${totalStations} 站源码通关\`)
    : (hasDossiers
      ? \`🏛️ 融合三大全景蓝图：「全链路数据流图」+「技术架构图」+「端到端业务流程泳道图」· \${totalDossiers} 节点模块百科 + \${totalStations} 站源码通关\`
      : \`🏛️ 融合三大全景蓝图：「全链路数据流图」+「技术架构图」+「端到端业务流程泳道图」· \${totalStations} 站源码通关\`));
  const heroTitle = DATA.meta?.heroTitle || \`顺着真实架构、数据流与业务泳道，一站一站吃透 \${projName}！\`;
  const heroSub = DATA.meta?.heroSubtitle || (hasDossiers
    ? \`先在下方\${hasLayeredArch ? '四' : '三'}张全景图上**单击任意模块节点**，即可直接在图下（或全屏弹层）精读该模块的**作用痛点、核心原理、线上故障推演、传入传出与面试真题**；点击按钮或双击节点再进入源码精读！\`
    : \`先在下方\${hasLayeredArch ? '四' : '三'}张全景架构/业务图上建立全局视野，点击任意节点即可直接跳入「左逐行中文精注源码 ↔ 右 5-STEP 精读工坊」循序渐进掌握每个模块！\`);
  const dirTreeLines = WB_MODULES[0]?.files?.[0]?.lines?.length || 0;
  const wbBtnText = DATA.meta?.workbenchBtnLabel || \`🗂️ 打开 \${dirTreeLines} 行中文项目目录 ↔ \${Math.max(1, WB_MODULES.length - 1)} 模块流转图\`;

  $('viewOverview').innerHTML = \`
    <div class="hero">
      <div class="hero-left">
        <div class="hero-kicker">\${escapeHtml(heroKicker)}</div>
        <h1>\${escapeHtml(heroTitle)}</h1>
        <p>\${formatInline(heroSub)}</p>
        <div class="hero-actions">
          <button class="btn cta" id="btnOverviewCta">\${escapeHtml(ctaText)}</button>
          <button class="btn primary" id="btnOverviewToWb">\${escapeHtml(wbBtnText)}</button>
        </div>
      </div>
      <div class="flow-progress-row">\${flowChipsHtml}</div>
    </div>

    <div class="blueprint-card">
      <div class="bp-header">
        <div class="bp-tabs">
          <button class="bp-tab \${ui.blueprintMode === 'dataflow' ? 'active' : ''}" data-bp="dataflow">🌊 图一：全链路数据流（\${totalStations} 站）</button>
          <button class="bp-tab \${ui.blueprintMode === 'techarch' ? 'active' : ''}" data-bp="techarch">🏛️ 图二：技术架构边界（\${DATA.techArch.components.length} 组件）</button>
          <button class="bp-tab \${ui.blueprintMode === 'businessflow' ? 'active' : ''}" data-bp="businessflow">🧭 图三：端到端业务流程（\${DATA.businessFlow.lanes.length} 泳道 · \${DATA.businessFlow.nodes.length} 节点）</button>
          \${hasLayeredArch ? \`<button class="bp-tab \${ui.blueprintMode === 'layeredarch' ? 'active' : ''}" data-bp="layeredarch">🏗️ 图四：分层架构与协议（\${DATA.layeredArch.layers.length} 层 · \${DATA.layeredArch.nodes.length} 模块）</button>\` : ''}
        </div>
        \${bpHeaderRightHtml}
      </div>
      <div class="bp-split" id="ovBpSplit">
        <div class="bp-main">
          <div class="bp-canvas">
            \${ui.blueprintMode === 'dataflow' ? buildDataflowBlueprintSvg() : (ui.blueprintMode === 'techarch' ? buildTechArchBlueprintSvg() : (ui.blueprintMode === 'layeredarch' && hasLayeredArch ? buildLayeredArchBlueprintSvg() : buildBusinessFlowBlueprintSvg()))}
          </div>
          \${renderExecLegendHtml()}
        </div>
        \${ovDirDockHtml}
      </div>
      \${bpBottomHtml}
    </div>

    <div style="font-size:15px;font-weight:800;margin:18px 0 10px">📋 按 \${DATA.flows.length} 条全链路编排的循序渐进源码学习大纲 <span style="font-size:12px;font-weight:500;color:var(--text-muted)">（点击任意一站立刻进入「左逐行中文源码 ↔ 右流转图 + 数据契约」精读）</span></div>
    \${syllabusHtml}
  \`;

  // Bind Overview events
  $('btnOverviewCta').addEventListener('click', () => {
    if (doneCount >= totalStations) setView('interview');
    else openStation(nextSt.id);
  });
  $('btnOverviewToWb').addEventListener('click', () => openWorkbenchAt(WB_MODULES[0]?.id || 'dir_tree'));
  $('viewOverview').querySelectorAll('.fp-chip').forEach(el => {
    el.addEventListener('click', () => {
      ui.blueprintMode = 'dataflow';
      ui.flowFilter = el.dataset.focusFlow;
      const stage = $('stage'); const prevTop = stage ? stage.scrollTop : 0;
      renderOverview();
      if (stage) stage.scrollTop = prevTop;
    });
  });
  $('viewOverview').querySelectorAll('.bp-tab').forEach(b => {
    b.addEventListener('click', () => {
      stopSeqReplay();
      ui.blueprintMode = b.dataset.bp;
      if (ui.scenarioOpen) {
        applyScenarioStep(ui.scenarioStepIdx, { openDir: false, forceOverview: true });
        return;
      }
      const stage = $('stage'); const prevTop = stage ? stage.scrollTop : 0;
      renderOverview();
      if (stage) stage.scrollTop = prevTop;
    });
  });
  $('btnHeaderPlaySeq')?.addEventListener('click', () => playActiveNodeSeqReplay());
  $('btnToggleScenario')?.addEventListener('click', () => {
    if (ui.scenarioOpen) closeScenarioStage();
    else openScenarioStage(false);
  });
  $('btnToggleOvDir')?.addEventListener('click', () => {
    ui.ovDirOpen = !ui.ovDirOpen;
    const stage = $('stage'); const prevTop = stage ? stage.scrollTop : 0;
    renderOverview();
    if (stage) stage.scrollTop = prevTop;
  });
  if ($('ovDirDock') && tidx) {
    const bindOvDirTableEvents = () => {
      const tbl = $('ovDirTable');
      if (!tbl) return;
      tbl.querySelectorAll('[data-ldir-wbmod]').forEach(chip => {
        chip.addEventListener('click', (e) => {
          e.stopPropagation();
          openWorkbenchAt(chip.dataset.ldirWbmod, chip.dataset.ldirWbnode || undefined);
        });
      });
      tbl.querySelectorAll('[data-ldir-go-st]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          openStation(btn.dataset.ldirGoSt, { fileId: btn.dataset.ldirGoFid || undefined, leftTab: 'code' });
        });
      });
      tbl.querySelectorAll('[data-ldir-sec].region-pill').forEach(pill => {
        pill.addEventListener('click', (e) => {
          e.stopPropagation();
          const ovId = pill.dataset.ldirOv;
          if (ovId) selectOverviewModule(ui.blueprintMode, ovId, { expand: !ui.dossierCollapsed });
          else {
            const dn = tidx.dirNodes.find(x => x.id === pill.dataset.ldirSec);
            if (dn) scrollLinkedDirToLine($('ovDirScroll'), dn.startLine);
          }
        });
      });
      tbl.querySelectorAll('tr.code-row.dir-clickable').forEach(row => {
        row.addEventListener('click', () => {
          const ovId = row.dataset.ldirOv;
          if (ovId) selectOverviewModule(ui.blueprintMode, ovId, { expand: !ui.dossierCollapsed });
        });
        row.addEventListener('dblclick', () => {
          if (row.dataset.ldirSt) openStation(row.dataset.ldirSt, { fileId: row.dataset.ldirFid || undefined, leftTab: 'code' });
        });
      });
    };
    bindOvDirTableEvents();
    $('btnOvDirToWb')?.addEventListener('click', () => {
      const targetDirId = ovDirMatches?.primaryDirNodeId;
      openWorkbenchAt(tidx.treeMod.id, targetDirId || undefined);
    });
    $('ovDirSecTabs')?.querySelectorAll('[data-ov-dir-sec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const secId = btn.dataset.ovDirSec;
        const ovId = tidx.dirToOv[ui.blueprintMode]?.get(secId);
        if (ovId) selectOverviewModule(ui.blueprintMode, ovId, { expand: !ui.dossierCollapsed });
        else {
          const dn = tidx.dirNodes.find(x => x.id === secId);
          if (dn) scrollLinkedDirToLine($('ovDirScroll'), dn.startLine);
        }
      });
    });
    $('ovDirFilter')?.addEventListener('input', (e) => {
      ui.ovDirFilter = e.target.value;
      const tbl = $('ovDirTable');
      if (tbl) {
        tbl.innerHTML = buildLinkedDirTableHtml({
          mode: 'overview',
          bpMode: ui.blueprintMode,
          filterText: ui.ovDirFilter,
          matchedLines: ovDirMatches?.matchedLines,
          primaryLine: ovDirMatches?.primaryLine,
          primaryDirNodeId: ovDirMatches?.primaryDirNodeId,
        });
        bindOvDirTableEvents();
      }
    });
    const ovSpl = $('ovDirSplitter');
    ovSpl?.addEventListener('mousedown', () => { ovDirDraggingSplit = true; ovSpl.classList.add('dragging'); });
    if (ovDirMatches?.primaryLine) scrollLinkedDirToLine($('ovDirScroll'), ovDirMatches.primaryLine, $('ovDirSecTabs'));
  }
  $('viewOverview').querySelectorAll('.flt-pill[data-flt]').forEach(b => {
    b.addEventListener('click', () => {
      ui.flowFilter = b.dataset.flt;
      const stage = $('stage'); const prevTop = stage ? stage.scrollTop : 0;
      renderOverview();
      if (stage) stage.scrollTop = prevTop;
    });
  });
  $('viewOverview').querySelectorAll('.flt-pill[data-bflt]').forEach(b => {
    b.addEventListener('click', () => {
      ui.bizFilter = b.dataset.bflt;
      const stage = $('stage'); const prevTop = stage ? stage.scrollTop : 0;
      renderOverview();
      if (stage) stage.scrollTop = prevTop;
    });
  });
  $('viewOverview').querySelectorAll('.flt-pill[data-lflt]').forEach(b => {
    b.addEventListener('click', () => {
      ui.layeredFilter = b.dataset.lflt;
      const stage = $('stage'); const prevTop = stage ? stage.scrollTop : 0;
      renderOverview();
      if (stage) stage.scrollTop = prevTop;
    });
  });
  if ($('dfBlueprintSvg')) {
    $('dfBlueprintSvg').querySelectorAll('.arch-node').forEach(g => {
      g.addEventListener('click', () => selectOverviewModule('dataflow', g.dataset.stid, { expand: true }));
      g.addEventListener('dblclick', () => openStation(g.dataset.stid));
    });
  }
  if ($('techArchSvg')) {
    $('techArchSvg').querySelectorAll('.arch-node').forEach(g => {
      g.addEventListener('click', () => selectOverviewModule('techarch', g.dataset.compId, { expand: true }));
      g.addEventListener('dblclick', () => {
        const info = (DATA.techArch?.compToStation || {})[g.dataset.compId];
        if (info) openStation(info.stationId);
      });
    });
  }
  if ($('businessFlowSvg')) {
    $('businessFlowSvg').querySelectorAll('.arch-node').forEach(g => {
      g.addEventListener('click', () => selectOverviewModule('businessflow', g.dataset.bizId, { expand: true }));
      g.addEventListener('dblclick', () => {
        const info = (DATA.businessFlow?.nodeToLearn || {})[g.dataset.bizId];
        if (info) openStation(info.stationId);
      });
    });
  }
  if ($('layeredArchSvg')) {
    $('layeredArchSvg').querySelectorAll('.arch-node').forEach(g => {
      g.addEventListener('click', () => selectOverviewModule('layeredarch', g.dataset.laId, { expand: true }));
      g.addEventListener('dblclick', () => {
        const info = (DATA.layeredArch?.nodeToLearn || {})[g.dataset.laId];
        if (info) openStation(info.stationId);
      });
    });
  }
  if (d) {
    bindDossierEvents($('overviewDossierDeck'), ctx, false);
  } else {
    if ($('btnEnterSelectedStation')) {
      $('btnEnterSelectedStation').addEventListener('click', () => openStation(ui.selectedDfStationId));
    }
    if ($('btnEnterCompStation')) {
      $('btnEnterCompStation').addEventListener('click', () => {
        const info = (DATA.techArch?.compToStation || {})[ui.selectedTechCompId];
        if (info) openStation(info.stationId);
      });
    }
    if ($('btnEnterBizStation')) {
      $('btnEnterBizStation').addEventListener('click', () => {
        const info = (DATA.businessFlow?.nodeToLearn || {})[ui.selectedBizNodeId];
        if (info) openStation(info.stationId);
      });
    }
    if ($('btnEnterBizAltStation')) {
      $('btnEnterBizAltStation').addEventListener('click', () => {
        const info = (DATA.businessFlow?.nodeToLearn || {})[ui.selectedBizNodeId];
        if (info && info.altStationId) openStation(info.altStationId);
      });
    }
    if ($('btnEnterBizWb')) {
      $('btnEnterBizWb').addEventListener('click', () => {
        const info = (DATA.businessFlow?.nodeToLearn || {})[ui.selectedBizNodeId];
        if (info && info.wbModuleId) openWorkbenchAt(info.wbModuleId);
      });
    }
    if ($('btnEnterLayeredStation')) {
      $('btnEnterLayeredStation').addEventListener('click', () => {
        const info = (DATA.layeredArch?.nodeToLearn || {})[ui.selectedLayeredNodeId];
        if (info) openStation(info.stationId);
      });
    }
    if ($('btnEnterLayeredAltStation')) {
      $('btnEnterLayeredAltStation').addEventListener('click', () => {
        const info = (DATA.layeredArch?.nodeToLearn || {})[ui.selectedLayeredNodeId];
        if (info && info.altStationId) openStation(info.altStationId);
      });
    }
    if ($('btnEnterLayeredWb')) {
      $('btnEnterLayeredWb').addEventListener('click', () => {
        const info = (DATA.layeredArch?.nodeToLearn || {})[ui.selectedLayeredNodeId];
        if (info && info.wbModuleId) openWorkbenchAt(info.wbModuleId);
      });
    }
  }
  $('viewOverview').querySelectorAll('[data-open-st]').forEach(el => {
    el.addEventListener('click', (e) => { e.stopPropagation(); openStation(el.dataset.openSt); });
  });
}

// =========================================================================
// VIEW 2: STATION-BY-STATION PROGRESSIVE STUDIO (METRO + LEFT CODE <-> RIGHT FLOW)
// =========================================================================
function buildStationMicroSvg(st) {
  const steps = st.steps || [];
  const nodeW = 204, nodeH = 86, gap = 38, y = 22;
  const xs = steps.map((_, i) => 16 + i * (nodeW + gap));
  const vbW = Math.max(480, 16 + steps.length * nodeW + Math.max(0, steps.length - 1) * gap + 16), vbH = 132;
  const defs = \`<defs><marker id="sm-arr" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#38bdf8"/></marker></defs>\`;
  let edges = '';
  for (let i = 0; i < steps.length - 1; i++) {
    const sx = xs[i] + nodeW, tx = xs[i + 1], cy = y + nodeH / 2;
    const d = \`M\${sx} \${cy} L\${tx} \${cy}\`, pid = \`smp-\${st.id}-\${i}\`;
    const lbl = steps[i].edgeLabel || '', midX = (sx + tx) / 2;
    const lw = Math.max(30, Math.round(textUnits(lbl) * 5.6 + 8));
    edges += \`<g>
      <path id="\${pid}" class="edge-path" d="\${d}" marker-end="url(#sm-arr)" />
      <circle class="flow-dot" r="2.8"><animateMotion dur="2s" repeatCount="indefinite"><mpath href="#\${pid}" /></animateMotion></circle>
      \${lbl ? \`<rect class="edge-label-bg" x="\${midX - lw / 2}" y="\${cy - 20}" width="\${lw}" height="16" /><text class="edge-label-tx" x="\${midX}" y="\${cy - 12}">\${escapeHtml(lbl)}</text>\` : ''}
    </g>\`;
  }
  let nodes = '';
  steps.forEach((s, idx) => {
    const v = TYPE_VAR[s.type] || 'backend', act = s.id === ui.activeStepId;
    const file = st.files.find(f => f.id === s.fileId);
    const rawF = file ? file.label.split('/').pop().replace(/ \\(.*\\)$/, '') : '';
    const shortF = rawF.length > 14 ? rawF.slice(0, 12) + '…' : rawF;
    const chip = \`↔ \${shortF}:L\${s.startLine}\`;
    const tagW = Math.max(40, Math.round(textUnits(s.tag) * 5.4 + 10));
    const tagX = nodeW - tagW - 8;
    nodes += \`<g class="arch-node \${act ? 'active' : 'dimmed'}" data-step-id="\${s.id}" transform="translate(\${xs[idx]}, \${y})">
      <rect class="node-box" x="0" y="0" width="\${nodeW}" height="\${nodeH}" rx="10" fill="var(--c-\${v}-bg)" stroke="var(--c-\${v}-bd)" />
      <circle cx="17" cy="20" r="9" fill="var(--c-\${v}-bd)" />
      <text class="node-step-badge" x="17" y="23.5" text-anchor="middle" fill="#080d16">\${s.order}</text>
      <text class="node-title" x="32" y="24" fill="var(--c-\${v}-tx)">\${escapeHtml(s.label)}</text>
      <text class="node-sub" x="10" y="45" fill="var(--c-\${v}-tx)">\${escapeHtml(s.sublabel)}</text>
      <text class="node-src-chip" x="10" y="70" fill="var(--c-\${v}-bd)">\${escapeHtml(chip)}</text>
      <rect class="node-tag-bg" x="\${tagX}" y="59" width="\${tagW}" height="16" rx="8" fill="var(--c-\${v}-bd)" />
      <text class="node-tag-tx" x="\${tagX + tagW / 2}" y="70" text-anchor="middle" fill="var(--c-\${v}-tx)">\${escapeHtml(s.tag)}</text>
    </g>\`;
  });
  return \`<svg class="st-mini-svg" id="stationMicroSvg" viewBox="0 0 \${vbW} \${vbH}" xmlns="http://www.w3.org/2000/svg">\${defs}\${edges}\${nodes}</svg>\`;
}

function renderStation(scrollCode = true) {
  const st = getStation(progress.currentStationId);
  const flow = getFlow(st.flowId);
  if (!st.steps.some(s => s.id === ui.activeStepId)) ui.activeStepId = st.steps[0].id;
  const activeStep = st.steps.find(s => s.id === ui.activeStepId) || st.steps[0];
  if (!st.files.some(f => f.id === ui.activeFileId)) ui.activeFileId = activeStep.fileId;
  const activeFile = st.files.find(f => f.id === ui.activeFileId) || st.files[0];

  const done = isDone(st.id);
  const allOrdered = getOrderedStations();
  const globalIdx = allOrdered.findIndex(x => x.id === st.id);
  const prevSt = globalIdx > 0 ? allOrdered[globalIdx - 1] : null;
  const nextSt = globalIdx < allOrdered.length - 1 ? allOrdered[globalIdx + 1] : null;

  const compLabels = (st.techCompIds || []).map(cid => {
    const c = (DATA.techArch?.components || []).find(x => x.id === cid);
    return c ? \`<button class="flt-pill" data-jump-comp="\${c.id}" title="去图二·技术架构总览高亮此组件">🏛️ \${escapeHtml(c.label)}</button>\` : '';
  }).join(' ');
  const bizNodesForSt = (DATA.businessFlow?.nodes || []).filter(n => {
    const m = (DATA.businessFlow?.nodeToLearn || {})[n.id];
    return m && (m.stationId === st.id || m.altStationId === st.id);
  }).slice(0, 1);
  const bizLabels = bizNodesForSt.map(n =>
    \`<button class="flt-pill" data-jump-biz="\${n.id}" title="去图三·业务流程泳道图定位此节点">🧭 \${escapeHtml(n.label)}</button>\`
  ).join(' ');
  const ctxPills = [compLabels, bizLabels].filter(Boolean).join(' ');

  function getLineNote(filePath, ln) {
    return (DATA.lineNotes && DATA.lineNotes[filePath] && DATA.lineNotes[filePath][String(ln)]) || '';
  }

  let codeRows = '';
  for (let i = 0; i < activeFile.lines.length; i++) {
    const ln = activeFile.startLine + i;
    const rawLine = activeFile.lines[i];
    const mapped = st.steps.find(s => s.fileId === activeFile.id && ln >= s.startLine && ln <= s.endLine);
    const isAct = activeStep.fileId === activeFile.id && ln >= activeStep.startLine && ln <= activeStep.endLine;
    const note = getLineNote(activeFile.path, ln);
    const cls = ['code-row'];
    if (mapped) cls.push('mapped');
    if (isAct) cls.push('active-line');
    const inlineNoteHtml = (ui.noteMode === 'inline' && note)
      ? \`<span class="code-note-inline">// 💬 \${escapeHtml(note)}</span>\`
      : '';
    codeRows += \`<tr class="\${cls.join(' ')}" data-ln="\${ln}" \${mapped ? \`data-step-id="\${mapped.id}"\` : ''}>
      <td class="ln-cell">\${ln}</td>
      <td class="code-cell">\${highlightLine(rawLine, activeFile.syntax)}\${inlineNoteHtml}</td>
    </tr>\`;
    if (ui.noteMode === 'below' && note) {
      const leadIndent = (rawLine.match(/^(\\s*)/) || ['', ''])[1].replace(/\\t/g, '    ');
      const ncls = ['code-note-row'];
      if (mapped) ncls.push('mapped');
      if (isAct) ncls.push('active-line');
      codeRows += \`<tr class="\${ncls.join(' ')}" \${mapped ? \`data-step-id="\${mapped.id}"\` : ''}>
        <td class="code-note-ln"></td>
        <td class="code-note-cell"><span class="code-note-indent">\${escapeHtml(leadIndent)}↳ </span>\${escapeHtml(note)}</td>
      </tr>\`;
    }
  }

  const chosen = progress.quizChoice[st.id];
  const hasAnswered = chosen !== undefined;
  const passed = hasAnswered && chosen === st.quiz.correctIndex;
  const letters = ['A','B','C','D'];
  const wbWhy = st.whyBlock;
  const io = st.ioContract;

  const renderFieldsTable = (fields, colTitle) => \`
    <table class="io-table">
      <thead><tr><th style="width:28%">\${colTitle}</th><th style="width:22%">类型</th><th>参数说明</th></tr></thead>
      <tbody>\${fields.map(f => \`<tr><td><code>\${escapeHtml(f.name)}</code></td><td style="color:var(--text-muted);font-family:ui-monospace,Consolas,monospace;font-size:10.5px">\${escapeHtml(f.type)}</td><td>\${formatInline(f.desc)}</td></tr>\`).join('')}</tbody>
    </table>\`;

  const ioInBlock = \`
    <div class="io-block in">
      <div class="io-block-head">
        <span class="io-block-title">📥 进入本站的数据结构与参数 (Input)</span>
        <span class="io-type-badge">\${escapeHtml(io.inType)}</span>
      </div>
      \${renderFieldsTable(io.inFields, '进入字段')}
      <pre class="io-pre in">\${escapeHtml(io.inSample)}</pre>
    </div>\`;

  const ioTrBlock = \`
    <div class="io-block tr">
      <div class="io-block-head">
        <span class="io-block-title">⚙️ 本站核心加工与字段变化 (Transform)</span>
        <span class="io-type-badge">\${io.transformSteps.length} 步关键变换</span>
      </div>
      <ol class="io-transform-list">\${io.transformSteps.map(t => \`<li>\${formatInline(t)}</li>\`).join('')}</ol>
    </div>\`;

  const ioOutBlock = \`
    <div class="io-block out">
      <div class="io-block-head">
        <span class="io-block-title">📤 传出给下一站的数据结构与参数 (Output)</span>
        <span class="io-type-badge">\${escapeHtml(io.outType)}</span>
      </div>
      \${renderFieldsTable(io.outFields, '传出字段')}
      <pre class="io-pre out">\${escapeHtml(io.outSample)}</pre>
    </div>\`;

  const ioBodyHtml = ui.ioTab === 'in' ? ioInBlock
    : (ui.ioTab === 'tr' ? ioTrBlock
    : (ui.ioTab === 'out' ? ioOutBlock : ioInBlock + ioTrBlock + ioOutBlock));

  const metroStopsHtml = flow.stationIds.map((sid, i) => {
    const item = getStation(sid);
    const isC = sid === st.id, isD = isDone(sid);
    return \`\${i > 0 ? '<span class="metro-arrow">→</span>' : ''}
      <button class="metro-stop \${isC ? 'active' : ''} \${isD ? 'done' : ''}" data-metro-st="\${sid}">
        <span>\${isD ? '✓' : item.codeLabel}</span>
        <span>\${escapeHtml(item.dfLabel)}</span>
      </button>\`;
  }).join('');

  const tidx = getTreeIndex();
  if (!tidx && ui.stLeftTab === 'tree') ui.stLeftTab = 'code';
  let stDirMatches = null;
  if (tidx && ui.stLeftTab === 'tree') {
    const matchedLines = new Set();
    let primaryLine = null;
    const activeHit = tidx.matchPathToLine(activeFile.path);
    if (activeHit) { primaryLine = activeHit.ln; matchedLines.add(activeHit.ln); }
    (st.files || []).forEach(f => {
      const h = tidx.matchPathToLine(f.path);
      if (h) {
        matchedLines.add(h.ln);
        if (primaryLine === null) primaryLine = h.ln;
      }
    });
    let primaryDirNodeId = primaryLine !== null ? (tidx.lines[primaryLine - tidx.startLine]?.dirNode?.id || null) : null;
    if (!primaryDirNodeId && st.wbTarget?.moduleId) {
      const dn = tidx.dirNodes.find(n => n.jumpTo?.moduleId === st.wbTarget.moduleId);
      if (dn) { primaryDirNodeId = dn.id; if (primaryLine === null) primaryLine = dn.startLine; }
    }
    if (!primaryDirNodeId && tidx.dirNodes.length) {
      primaryDirNodeId = tidx.dirNodes[0].id;
      if (primaryLine === null) primaryLine = tidx.dirNodes[0].startLine;
    }
    stDirMatches = { matchedLines, primaryLine, primaryDirNodeId };
  }

  const stPaneSwitchHtml = tidx ? \`
    <div class="st-pane-switch" id="stPaneSwitch">
      <button class="st-pane-tab \${ui.stLeftTab === 'code' ? 'active' : ''}" data-st-ltab="code">📄 本站源码</button>
      <button class="st-pane-tab \${ui.stLeftTab === 'tree' ? 'active' : ''}" data-st-ltab="tree">🗂️ 全景目录</button>
    </div>\` : '';

  const stLeftPaneInnerHtml = (ui.stLeftTab === 'tree' && tidx) ? \`
    <div class="st-code-head">
      \${stPaneSwitchHtml}
      <div style="display:flex;align-items:center;gap:6px;margin-left:auto">
        <span class="ldir-hit-pill">本站 \${st.files.length} 个文件</span>
        <button class="icon-btn" id="btnStDirToWb" title="打开 View 3 全屏目录与模块图谱">↗ 全屏目录</button>
      </div>
    </div>
    <div class="ldir-sec-tabs" id="stDirSecTabs">
      \${tidx.dirNodes.map(dn => \`<button class="ldir-sec-tab \${dn.id === stDirMatches?.primaryDirNodeId ? 'active' : ''}" data-st-dir-sec="\${escapeHtml(dn.id)}">\${escapeHtml(dn.tabLabel || dn.label)}</button>\`).join('')}
    </div>
    <div class="ldir-filter-row">
      <input class="ldir-filter-input" id="stDirFilter" value="\${escapeHtml(ui.stDirFilter)}" placeholder="过滤目录、文件名、路由或中文备注..." />
    </div>
    <div class="st-path-bar">
      <span>当前定位：\${escapeHtml(activeFile.path)}</span>
      <span style="color:var(--accent)">点本站文件回源码 · 点其他文件跳对应站</span>
    </div>
    <div class="ldir-scroll" id="stDirScroll">
      <table class="code-table ldir-table" id="stDirTable">
        \${buildLinkedDirTableHtml({
          mode: 'station',
          bpMode: null,
          filterText: ui.stDirFilter,
          matchedLines: stDirMatches?.matchedLines,
          primaryLine: stDirMatches?.primaryLine,
          primaryDirNodeId: stDirMatches?.primaryDirNodeId,
          currentStationId: st.id,
        })}
      </table>
    </div>\` : \`
    <div class="st-code-head">
      \${stPaneSwitchHtml}
      <div class="st-file-tabs" id="stFileTabs">
        \${st.files.map(f => \`<button class="st-file-tab \${f.id === activeFile.id ? 'active' : ''}" data-fid="\${f.id}">\${escapeHtml(f.label)}</button>\`).join('')}
      </div>
      <div class="note-mode-group" id="stNoteModeGroup" title="切换每行源码的中文备注显示方式">
        <button class="note-mode-btn \${ui.noteMode === 'below' ? 'active' : ''}" data-nmode="below">💬 行下备注</button>
        <button class="note-mode-btn \${ui.noteMode === 'inline' ? 'active' : ''}" data-nmode="inline">行尾</button>
        <button class="note-mode-btn \${ui.noteMode === 'off' ? 'active' : ''}" data-nmode="off">隐藏</button>
      </div>
    </div>
    <div class="st-path-bar">
      <span>\${escapeHtml(activeFile.path)} (L\${activeFile.startLine}–L\${activeFile.endLine})</span>
      <span style="color:var(--accent)">焦点：Step \${activeStep.order} · \${escapeHtml(activeStep.label)}</span>
    </div>
    <div class="st-code-scroll" id="stCodeScroll"><table class="code-table">\${codeRows}</table></div>\`;

  $('viewStation').innerHTML = \`
    <!-- Top Flow Selector & 5-Station Metro Progress Bar -->
    <div class="metro-bar">
      <div class="metro-flow-tabs">
        \${DATA.flows.map(fl => \`
          <button class="metro-flow-btn \${fl.id === flow.id ? 'active' : ''}" data-mflow="\${fl.id}">\${escapeHtml(fl.shortName)}</button>\`).join('')}
      </div>
      <div class="metro-track">\${metroStopsHtml}</div>
      \${(st.wbTarget && WB_MODULES.length) ? '<div style="display:flex;gap:6px"><button class="btn primary" id="btnStToWb">🗂️ 全景图谱深挖</button></div>' : ''}
    </div>

    <!-- Compact Input -> Station Identity -> Output Strip -->
    <div class="station-context">
      <div class="ctx-box in">
        <div class="ctx-lbl"><span>📥 上一站输入</span><button class="ctx-jump-link" data-jump-io="in">看完整输入报文 ↘</button></div>
        <div class="ctx-txt">\${formatInline(st.inputSpec)}</div>
      </div>
      <div class="ctx-box mid">
        <div class="ctx-lbl"><span>📍 \${escapeHtml(st.codeLabel)} · \${escapeHtml(st.dfLabel)}（\${escapeHtml(st.duration)}）</span><span>\${ctxPills}</span></div>
        <div class="ctx-txt" style="color:var(--text-muted)">\${escapeHtml(st.title)}</div>
      </div>
      <div class="ctx-box out">
        <div class="ctx-lbl"><span>📤 吐给下一站</span><button class="ctx-jump-link" data-jump-io="out">看完整输出报文 ↘</button></div>
        <div class="ctx-txt">\${formatInline(st.outputSpec)}</div>
      </div>
    </div>

    <!-- Main Split: Left Verbatim Real Code / Panoramic Directory <-> Right Progressive Studio -->
    <div class="station-split">
      <section class="st-left" id="stLeftPane">
        \${stLeftPaneInnerHtml}
      </section>

      <div class="splitter" id="stSplitter" title="拖动调整左右比例"></div>

      <section class="st-right" id="stRightPane">
        <!-- STEP 1: Why This Code Exists (Pain Point + 0-Basis Analogy + Beginner Anti-Rabbit-Hole Tip) -->
        <div class="why-panel \${ui.whyCollapsed ? 'collapsed' : ''}" id="stWhyPanel">
          <div class="why-head">
            <div style="font-size:12.5px;font-weight:800;display:flex;align-items:center">
              <span class="step-pill">STEP 1</span>
              <span>💡 先用 60 秒白话搞懂：为什么要有这部分代码？</span>
            </div>
            <div style="display:flex;gap:6px;align-items:center">
              <button class="btn success \${done ? 'done' : ''}" id="btnStDoneTop">\${done ? '✓ 已掌握本站' : '○ 标记掌握'}</button>
              <button class="icon-btn" id="btnToggleWhy">\${ui.whyCollapsed ? '展开 ▸' : '收起 ▾'}</button>
            </div>
          </div>
          <div class="why-body-wrap">
            <div class="why-grid">
              <div class="why-box pain">
                <div class="why-box-title">❓ 解决什么真实痛点</div>
                <div class="why-box-body">\${formatInline(wbWhy.painPoint)}</div>
              </div>
              <div class="why-box analogy">
                <div class="why-box-title">🧠 0 基础生活化类比</div>
                <div class="why-box-body">\${formatInline(wbWhy.analogy)}</div>
              </div>
            </div>
            <div class="why-avoid"><strong>🛑 新手防偏提示：</strong>\${formatInline(wbWhy.avoidRabbitHole)}</div>
          </div>
        </div>

        <!-- STEP 2: Interactive 3-Step Micro-Flow + Code Deep Dive -->
        <div class="mini-panel">
          <div class="mp-title">
            <span><span class="step-pill">STEP 2</span>🔁 本站源码执行微流转图（点击节点定位左侧真实代码）</span>
            <span style="font-size:11px;color:var(--text-dim)">点击左侧蓝条源码也可反向定位</span>
          </div>
          \${buildStationMicroSvg(st)}
          <div class="exp-grid">
            <div class="exp-box info">
              <div class="exp-head">🔍 Step \${activeStep.order} · \${escapeHtml(activeStep.label)}（L\${activeStep.startLine}–L\${activeStep.endLine}）</div>
              <div class="exp-body">\${formatInline(activeStep.explain)}</div>
            </div>
            <div class="exp-box warn">
              <div class="exp-head">⚠️ 线上避坑与事故边界</div>
              <div class="exp-body">\${formatInline(activeStep.pitfall)}</div>
            </div>
          </div>
        </div>

        <!-- STEP 3: Full Concrete Input / Transform / Output Data Contract -->
        <div class="mini-panel" id="stIoPanel">
          <div class="mp-title">
            <span><span class="step-pill">STEP 3</span>📦 数据流转完整契约（进入数据结构 → 加工变化 → 传出数据结构）</span>
            <div class="io-tabs" id="stIoTabs">
              <button class="io-tab \${ui.ioTab === 'all' ? 'active' : ''}" data-iotab="all">📋 全部展开</button>
              <button class="io-tab \${ui.ioTab === 'in' ? 'active' : ''}" data-iotab="in">📥 进入数据</button>
              <button class="io-tab \${ui.ioTab === 'tr' ? 'active' : ''}" data-iotab="tr">⚙️ 加工变化</button>
              <button class="io-tab \${ui.ioTab === 'out' ? 'active' : ''}" data-iotab="out">📤 传出数据</button>
            </div>
          </div>
          \${ioBodyHtml}
        </div>

        <!-- STEP 4: 1-Question Quiz -->
        <div class="mini-panel">
          <div class="mp-title">
            <span><span class="step-pill">STEP 4</span>🏆 本站 1 题闯关自测（答对自动点亮全链路绿灯 ✓）</span>
            <span style="font-size:11px;color:\${passed ? 'var(--emerald)' : 'var(--text-dim)'}">\${passed ? '✓ 已通过' : '点击选项即时判分'}</span>
          </div>
          <div style="font-size:12.5px;font-weight:700;margin-bottom:8px">\${formatInline(st.quiz.question)}</div>
          <div class="quiz-opts" id="stQuizOpts">
            \${st.quiz.options.map((opt, i) => {
              let cls = '';
              if (hasAnswered) { if (i === st.quiz.correctIndex) cls = 'correct'; else if (i === chosen) cls = 'wrong'; }
              return \`<button class="quiz-opt \${cls}" data-opt="\${i}"><span class="opt-letter">\${letters[i]}</span><span>\${formatInline(opt)}</span></button>\`;
            }).join('')}
          </div>
          <div class="quiz-exp \${hasAnswered ? 'show' : ''} \${hasAnswered && !passed ? 'fail' : ''}">
            <strong>\${passed ? '🎉 回答正确，已点亮本站进度：' : '💡 看解析再试一次：'}</strong>\${formatInline(st.quiz.explanation)}
          </div>
        </div>

        <!-- STEP 5: Interview Q&A -->
        <div class="mini-panel" style="border-left:3px solid var(--accent-2)">
          <div class="mp-title"><span style="color:var(--accent-2)"><span class="step-pill">STEP 5</span>🎤 本站面试官高频追问 & 30 秒口述模板</span></div>
          <div style="font-size:12px;margin-bottom:5px"><strong>问：</strong>\${formatInline(st.interviewQ)}</div>
          <div style="font-size:12px;color:var(--text-muted);line-height:1.58"><strong>答：</strong>\${formatInline(st.interviewA)}</div>
        </div>
      </section>
    </div>

    <div class="station-foot">
      <div>\${prevSt ? \`<button class="btn" id="btnPrevSt">← 上一站：\${prevSt.codeLabel} \${escapeHtml(prevSt.dfLabel)}</button>\` : '<button class="btn" id="btnBackOv">← 返回架构与全链路总览</button>'}</div>
      <div style="font-size:12px;color:var(--text-muted)">当前：\${escapeHtml(flow.name)} · 第 \${(flow.stationIds.indexOf(st.id) + 1) || (st.stage + 1)}/\${flow.stationIds.length} 站</div>
      <div>
        \${nextSt
          ? \`<button class="btn cta" id="btnNextSt">✅ 掌握并沿链路进入下一站：\${nextSt.codeLabel} \${escapeHtml(nextSt.dfLabel)} →</button>\`
          : \`<button class="btn cta" id="btnAllDoneExam">🏆 全部 \${DATA.stations.length} 站通关！去「面试总考」演练 →</button>\`}
      </div>
    </div>
  \`;

  // Bind Station Studio interactions (preserve left tab when navigating inside View 2)
  $('viewStation').querySelectorAll('.metro-flow-btn').forEach(b => {
    b.addEventListener('click', () => { const f = getFlow(b.dataset.mflow); openStation(f.stationIds[0], { preserveLeftTab: true }); });
  });
  $('viewStation').querySelectorAll('.metro-stop').forEach(b => {
    b.addEventListener('click', () => openStation(b.dataset.metroSt, { preserveLeftTab: true }));
  });
  $('viewStation').querySelectorAll('[data-jump-comp]').forEach(b => {
    b.addEventListener('click', () => {
      ui.blueprintMode = 'techarch';
      ui.selectedTechCompId = b.dataset.jumpComp;
      setView('overview');
    });
  });
  $('viewStation').querySelectorAll('[data-jump-biz]').forEach(b => {
    b.addEventListener('click', () => {
      ui.blueprintMode = 'businessflow';
      ui.bizFilter = 'all';
      ui.selectedBizNodeId = b.dataset.jumpBiz;
      setView('overview');
    });
  });
  $('viewStation').querySelectorAll('[data-jump-io]').forEach(b => {
    b.addEventListener('click', () => {
      ui.ioTab = b.dataset.jumpIo;
      renderStation(false);
      setTimeout(() => { $('stIoPanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 20);
    });
  });
  $('btnStToWb')?.addEventListener('click', () => {
    if (st.wbTarget) openWorkbenchAt(st.wbTarget.moduleId, st.wbTarget.nodeId);
  });
  $('btnStDoneTop').addEventListener('click', () => toggleStationDone(st.id));
  $('btnToggleWhy').addEventListener('click', () => { ui.whyCollapsed = !ui.whyCollapsed; renderStation(false); });
  $('stPaneSwitch')?.querySelectorAll('[data-st-ltab]').forEach(b => {
    b.addEventListener('click', () => {
      if (ui.stLeftTab === b.dataset.stLtab) return;
      ui.stLeftTab = b.dataset.stLtab;
      const rightTop = $('stRightPane') ? $('stRightPane').scrollTop : 0;
      renderStation(true);
      if ($('stRightPane')) $('stRightPane').scrollTop = rightTop;
    });
  });
  $('stNoteModeGroup')?.querySelectorAll('.note-mode-btn').forEach(b => {
    b.addEventListener('click', () => {
      ui.noteMode = b.dataset.nmode;
      const prevTop = $('stCodeScroll') ? $('stCodeScroll').scrollTop : 0;
      renderStation(false);
      if ($('stCodeScroll')) $('stCodeScroll').scrollTop = prevTop;
    });
  });
  $('stIoTabs').querySelectorAll('.io-tab').forEach(b => {
    b.addEventListener('click', () => {
      ui.ioTab = b.dataset.iotab;
      const rightTop = $('stRightPane').scrollTop;
      renderStation(false);
      $('stRightPane').scrollTop = rightTop;
    });
  });

  $('stationMicroSvg').querySelectorAll('.arch-node').forEach(g => {
    g.addEventListener('click', () => {
      const step = st.steps.find(s => s.id === g.dataset.stepId);
      if (!step) return;
      const rightTop = $('stRightPane') ? $('stRightPane').scrollTop : 0;
      ui.activeStepId = step.id; ui.activeFileId = step.fileId;
      renderStation(true);
      if ($('stRightPane')) $('stRightPane').scrollTop = rightTop;
    });
  });
  $('stFileTabs')?.querySelectorAll('.st-file-tab').forEach(b => {
    b.addEventListener('click', () => {
      ui.activeFileId = b.dataset.fid;
      const s = st.steps.find(x => x.fileId === ui.activeFileId);
      if (s) ui.activeStepId = s.id;
      renderStation(false);
    });
  });
  $('stCodeScroll')?.querySelectorAll('.code-row.mapped, .code-note-row.mapped').forEach(row => {
    row.addEventListener('click', () => {
      if (row.dataset.stepId && row.dataset.stepId !== ui.activeStepId) {
        ui.activeStepId = row.dataset.stepId; renderStation(false);
      }
    });
  });
  if (ui.stLeftTab === 'tree' && tidx) {
    const bindStDirTableEvents = () => {
      const tbl = $('stDirTable');
      if (!tbl) return;
      tbl.querySelectorAll('[data-ldir-wbmod]').forEach(chip => {
        chip.addEventListener('click', (e) => {
          e.stopPropagation();
          openWorkbenchAt(chip.dataset.ldirWbmod, chip.dataset.ldirWbnode || undefined);
        });
      });
      tbl.querySelectorAll('[data-ldir-go-st]').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          openStation(btn.dataset.ldirGoSt, { fileId: btn.dataset.ldirGoFid || undefined, leftTab: 'code' });
        });
      });
      tbl.querySelectorAll('[data-ldir-sec].region-pill').forEach(pill => {
        pill.addEventListener('click', (e) => {
          e.stopPropagation();
          const targetSt = pill.dataset.ldirSt;
          if (targetSt && targetSt !== st.id) openStation(targetSt, { leftTab: 'code' });
          else {
            const dn = tidx.dirNodes.find(x => x.id === pill.dataset.ldirSec);
            if (dn) scrollLinkedDirToLine($('stDirScroll'), dn.startLine);
          }
        });
      });
      tbl.querySelectorAll('tr.code-row.dir-clickable').forEach(row => {
        row.addEventListener('click', () => {
          const targetSt = row.dataset.ldirSt;
          const targetFid = row.dataset.ldirFid;
          if (!targetSt) return;
          if (targetSt === st.id) {
            ui.stLeftTab = 'code';
            if (targetFid && st.files.some(f => f.id === targetFid)) {
              ui.activeFileId = targetFid;
              const matchStep = st.steps.find(x => x.fileId === targetFid);
              if (matchStep) ui.activeStepId = matchStep.id;
            }
            renderStation(true);
          } else {
            openStation(targetSt, { fileId: targetFid || undefined, leftTab: 'code' });
          }
        });
      });
    };
    bindStDirTableEvents();
    $('btnStDirToWb')?.addEventListener('click', () => {
      openWorkbenchAt(tidx.treeMod.id, stDirMatches?.primaryDirNodeId || undefined);
    });
    $('stDirSecTabs')?.querySelectorAll('[data-st-dir-sec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dn = tidx.dirNodes.find(x => x.id === btn.dataset.stDirSec);
        if (dn) scrollLinkedDirToLine($('stDirScroll'), dn.startLine);
      });
    });
    $('stDirFilter')?.addEventListener('input', (e) => {
      ui.stDirFilter = e.target.value;
      const tbl = $('stDirTable');
      if (tbl) {
        tbl.innerHTML = buildLinkedDirTableHtml({
          mode: 'station',
          bpMode: null,
          filterText: ui.stDirFilter,
          matchedLines: stDirMatches?.matchedLines,
          primaryLine: stDirMatches?.primaryLine,
          primaryDirNodeId: stDirMatches?.primaryDirNodeId,
          currentStationId: st.id,
        });
        bindStDirTableEvents();
      }
    });
    if (scrollCode && stDirMatches?.primaryLine) scrollLinkedDirToLine($('stDirScroll'), stDirMatches.primaryLine, $('stDirSecTabs'));
  }
  $('stQuizOpts').querySelectorAll('.quiz-opt').forEach(btn => {
    btn.addEventListener('click', () => {
      const optIdx = Number(btn.dataset.opt);
      progress.quizChoice[st.id] = optIdx;
      if (optIdx === st.quiz.correctIndex) {
        progress.quizPassed[st.id] = true;
        if (!progress.completed.includes(st.id)) progress.completed.push(st.id);
      }
      saveProgress(); updateRankPill(); renderStation(false);
    });
  });

  if (prevSt) $('btnPrevSt').addEventListener('click', () => openStation(prevSt.id, { preserveLeftTab: true }));
  else $('btnBackOv').addEventListener('click', () => setView('overview'));
  if (nextSt) $('btnNextSt').addEventListener('click', () => { toggleStationDone(st.id, true); openStation(nextSt.id, { preserveLeftTab: true }); });
  else $('btnAllDoneExam').addEventListener('click', () => { toggleStationDone(st.id, true); setView('interview'); });

  // Station Splitter drag
  const stSpl = $('stSplitter');
  stSpl.addEventListener('mousedown', () => { stDraggingSplit = true; stSpl.classList.add('dragging'); });

  if (scrollCode && ui.stLeftTab === 'code' && $('stCodeScroll')) {
    const row = $('stCodeScroll').querySelector(\`tr[data-ln="\${activeStep.startLine}"]\`);
    if (row) $('stCodeScroll').scrollTop = Math.max(0, row.offsetTop - 48);
  }
}

// =========================================================================
// VIEW 3: INTEGRATED FULL-SCREEN DIRECTORY + 9-MODULE WORKBENCH
// =========================================================================
function wbCurMod() { return WB_MODULES[wb.moduleIdx]; }
function wbGetNode(id) { return wbCurMod().nodes.find(n => n.id === id); }
function wbGetFile(id) { return wbCurMod().files.find(f => f.id === id); }
function wbGetAnchor(node, side) {
  if (side === 'left') return [node.x, node.y + node.h / 2];
  if (side === 'right') return [node.x + node.w, node.y + node.h / 2];
  if (side === 'top') return [node.x + node.w / 2, node.y];
  return [node.x + node.w / 2, node.y + node.h];
}
function wbBuildEdgeGeometry(edge) {
  const src = wbGetNode(edge.from), dst = wbGetNode(edge.to);
  const s = wbGetAnchor(src, edge.fromSide || 'right'), t = wbGetAnchor(dst, edge.toSide || 'left');
  let pts = [s];
  if (edge.via && edge.via.length) pts = [s, ...edge.via, t];
  else if (s[0] === t[0] || s[1] === t[1]) pts = [s, t];
  else { const midX = (s[0] + t[0]) / 2; pts = [s, [midX, s[1]], [midX, t[1]], t]; }
  const d = pts.map((p, idx) => (idx === 0 ? 'M' : 'L') + p[0] + ' ' + p[1]).join(' ');
  let bestLen = -1, labelPos = [(s[0] + t[0]) / 2, (s[1] + t[1]) / 2];
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    if (len > bestLen) { bestLen = len; labelPos = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2]; }
  }
  return { d, labelPos };
}
function wbRenderModuleTabs() {
  const cur = wbCurMod();
  const pinned = WB_MODULES.map((m, idx) => ({ m, idx })).filter(x => x.m.pinnedTab);
  $('wbModuleTabs').innerHTML = pinned.map(({ m, idx }) =>
    \`<button class="wb-module-tab \${idx === wb.moduleIdx ? 'active' : ''}" data-idx="\${idx}">\${escapeHtml(m.shortTitle)}</button>\`
  ).join('');
  $('wbModuleTabs').querySelectorAll('.wb-module-tab').forEach(btn => btn.addEventListener('click', () => { $('wbMenu').classList.remove('open'); wbLoadModule(Number(btn.dataset.idx)); }));

  const isUnpinned = !cur.pinnedTab;
  const nonOverviewCount = Math.max(1, WB_MODULES.length - 1);
  $('wbBtnPicker').classList.toggle('active', isUnpinned);
  $('wbBtnPicker').textContent = isUnpinned ? \`\${cur.shortTitle} ▾\` : \`📂 \${nonOverviewCount}大模块 ▾\`;

  const menuMods = WB_MODULES.map((m, idx) => ({ m, idx })).filter(x => x.m.id !== (WB_MODULES[0]?.id || 'dir_tree')).sort((a, b) => (a.m.overviewOrder || 99) - (b.m.overviewOrder || 99));
  $('wbMenu').innerHTML = menuMods.map(({ m, idx }) => \`
    <button class="wb-menu-item \${idx === wb.moduleIdx ? 'active' : ''}" data-idx="\${idx}">
      <span>\${escapeHtml(m.overviewBadge || m.shortTitle)}</span>
      <span style="font-size:10.5px;color:var(--text-dim)">\${m.nodes.length}节点</span>
    </button>\`).join('');
  $('wbMenu').querySelectorAll('.wb-menu-item').forEach(btn => btn.addEventListener('click', () => { $('wbMenu').classList.remove('open'); wbLoadModule(Number(btn.dataset.idx)); }));

  const targetSt = getStation(cur.stationId || FIRST_STATION_ID);
  $('wbBtnGoStation').textContent = \`🚆 配套全链路第 \${targetSt.codeLabel} 站\`;
  $('wbBtnGoStation').onclick = () => openStation(targetSt.id);
}
function wbRenderFileTabs() {
  const mod = wbCurMod(), isTree = mod.kind === 'tree';
  $('wbTreeToolbar').classList.toggle('visible', isTree);
  if (isTree) {
    const ordered = [...mod.nodes].sort((a, b) => a.stepOrder - b.stepOrder);
    $('wbFileTabs').innerHTML = ordered.map(n => \`<button class="wb-file-tab \${n.id === wb.activeNodeId ? 'active' : ''}" data-sec-node-id="\${n.id}">\${escapeHtml(n.tabLabel || n.label)}</button>\`).join('');
    $('wbFileTabs').querySelectorAll('.wb-file-tab').forEach(b => b.addEventListener('click', () => wbSelectNode(b.dataset.secNodeId, { from: 'diagram' })));
    return;
  }
  $('wbFileTabs').innerHTML = mod.files.map(f => \`<button class="wb-file-tab \${f.id === wb.activeFileId ? 'active' : ''}" data-file-id="\${f.id}">\${escapeHtml(f.label)}</button>\`).join('');
  $('wbFileTabs').querySelectorAll('.wb-file-tab').forEach(b => b.addEventListener('click', () => { wb.activeFileId = b.dataset.fileId; wbRenderFileTabs(); wbRenderCodePane(false); }));
}
function wbFindNodeForLine(fileId, lineNum) {
  const matches = wbCurMod().nodes.filter(n => n.fileId === fileId && lineNum >= n.startLine && lineNum <= n.endLine);
  if (!matches.length) return null;
  matches.sort((a, b) => (a.endLine - a.startLine) - (b.endLine - b.startLine));
  return matches[0];
}
function wbRenderCodePane(shouldScroll = false) {
  const mod = wbCurMod(), file = wbGetFile(wb.activeFileId) || mod.files[0];
  if (!file) return;
  wb.activeFileId = file.id;
  const isTreeFile = file.syntax === 'tree';
  const noteGrp = $('wbNoteModeGroup');
  if (noteGrp) {
    noteGrp.style.display = isTreeFile ? 'none' : 'inline-flex';
    noteGrp.querySelectorAll('.note-mode-btn').forEach(b => b.classList.toggle('active', b.dataset.nmode === ui.noteMode));
  }
  $('wbActiveFilePath').textContent = \`\${file.path} (L\${file.startLine}–L\${file.endLine})\`;
  const startBannerByLine = new Map();
  mod.nodes.filter(n => n.fileId === file.id).sort((a, b) => a.startLine - b.startLine).forEach(n => {
    if (!startBannerByLine.has(n.startLine)) startBannerByLine.set(n.startLine, []);
    startBannerByLine.get(n.startLine).push(n);
  });
  const filterKw = isTreeFile ? wb.treeFilter.trim().toLowerCase() : '';
  const fileNotes = (!isTreeFile && DATA.lineNotes && DATA.lineNotes[file.path]) ? DATA.lineNotes[file.path] : null;
  let html = '';
  for (let i = 0; i < file.lines.length; i++) {
    const ln = file.startLine + i;
    const rawLine = file.lines[i];
    const banners = startBannerByLine.get(ln);
    if (banners) {
      const pills = banners.map(n => \`<span class="region-pill \${n.id === wb.activeNodeId ? 'active' : ''}" data-node-id="\${n.id}">↔ Step \${n.stepOrder} · \${escapeHtml(n.label)}</span>\${n.jumpTo ? \`<span class="jump-chip" data-jump-mod="\${n.jumpTo.moduleId}" data-jump-node="\${n.jumpTo.nodeId}" data-from-node="\${n.id}">↗ \${escapeHtml(n.jumpTo.label)}</span>\` : ''}\`).join(' ');
      const hidden = filterKw && !banners.some(n => { for (let k = n.startLine - file.startLine; k <= n.endLine - file.startLine; k++) if (file.lines[k]?.toLowerCase().includes(filterKw)) return true; return false; });
      html += \`<tr class="region-banner-row \${hidden ? 'filter-hidden' : ''}"><td colspan="2">\${pills}</td></tr>\`;
    }
    const mapped = wbFindNodeForLine(file.id, ln);
    const activeNode = wb.activeNodeId ? wbGetNode(wb.activeNodeId) : null;
    const isAct = activeNode && activeNode.fileId === file.id && ln >= activeNode.startLine && ln <= activeNode.endLine;
    const rowHidden = filterKw && !rawLine.toLowerCase().includes(filterKw);
    const note = fileNotes ? (fileNotes[String(ln)] || '') : '';
    const cls = ['code-row'];
    if (mapped) cls.push('mapped'); if (isAct) cls.push('active-line'); if (rowHidden) cls.push('filter-hidden');
    const inlineNoteHtml = (!isTreeFile && ui.noteMode === 'inline' && note)
      ? \`<span class="code-note-inline">// 💬 \${escapeHtml(note)}</span>\`
      : '';
    html += \`<tr class="\${cls.join(' ')}" data-ln="\${ln}" \${mapped ? \`data-node-id="\${mapped.id}"\` : ''}><td class="ln-cell">\${ln}</td><td class="code-cell">\${highlightLine(rawLine, file.syntax)}\${inlineNoteHtml}</td></tr>\`;
    if (!isTreeFile && ui.noteMode === 'below' && note) {
      const leadIndent = (rawLine.match(/^(\\s*)/) || ['', ''])[1].replace(/\\t/g, '    ');
      const ncls = ['code-note-row'];
      if (mapped) ncls.push('mapped'); if (isAct) ncls.push('active-line');
      html += \`<tr class="\${ncls.join(' ')}" \${mapped ? \`data-node-id="\${mapped.id}"\` : ''}><td class="code-note-ln"></td><td class="code-note-cell"><span class="code-note-indent">\${escapeHtml(leadIndent)}↳ </span>\${escapeHtml(note)}</td></tr>\`;
    }
  }
  $('wbCodeTable').innerHTML = html;
  $('wbCodeTable').querySelectorAll('.jump-chip').forEach(c => c.addEventListener('click', (e) => { e.stopPropagation(); wbJumpToModuleNode(c.dataset.jumpMod, c.dataset.jumpNode, c.dataset.fromNode); }));
  $('wbCodeTable').querySelectorAll('.region-pill').forEach(p => p.addEventListener('click', (e) => { e.stopPropagation(); wbSelectNode(p.dataset.nodeId, { from: 'code' }); }));
  $('wbCodeTable').querySelectorAll('.code-row.mapped, .code-note-row.mapped').forEach(r => r.addEventListener('click', () => wbSelectNode(r.dataset.nodeId, { from: 'code' })));
  if (shouldScroll && wb.activeNodeId) wbScrollToActiveCode();
}
function wbScrollToActiveCode() {
  const activeNode = wbGetNode(wb.activeNodeId); if (!activeNode) return;
  const scroller = $('wbCodeScroll');
  const row = $('wbCodeTable')?.querySelector(\`tr[data-ln="\${activeNode.startLine}"]\`);
  if (row && scroller) {
    const banner = row.previousElementSibling;
    const target = (banner && banner.classList.contains('region-banner-row')) ? banner : row;
    const scRect = scroller.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    if (scRect.height > 0) {
      scroller.scrollTop = Math.max(0, scroller.scrollTop + (tRect.top - scRect.top) - 10);
    } else {
      scroller.scrollTop = Math.max(0, target.offsetTop - 16);
    }
  }
}
function wbRenderDiagram() {
  const mod = wbCurMod(), isOverview = mod.kind === 'tree' || wb.moduleIdx === 0;
  $('wbDiagramTitle').textContent = mod.title;
  $('wbDiagramSub').textContent = isOverview
    ? (wb.overviewClickMode === 'drill' ? \`左侧为完整中文目录树；点击右侧任意 \${Math.max(1, WB_MODULES.length - 1)} 大模块卡片直接下钻进入流程架构图\` : '定位模式：单击卡片定位左侧目录，双击卡片进入流程架构图')
    : mod.subtitle;
  $('wbBtnBackOverview').classList.toggle('visible', !isOverview);
  $('wbBtnOverviewMode').style.display = isOverview ? 'inline-flex' : 'none';
  $('wbBtnOverviewMode').classList.toggle('on', wb.overviewClickMode === 'drill');
  $('wbBtnOverviewMode').textContent = wb.overviewClickMode === 'drill' ? '🚀 点击进图' : '📍 点击定位';

  const [vbW, vbH] = mod.viewBox;
  $('wbSvg').setAttribute('viewBox', \`0 0 \${vbW} \${vbH}\`);
  const activeNodeId = wb.activeNodeId, activeEdgeId = wb.activeEdgeId;
  const relN = new Set(), relE = new Set();
  if (activeEdgeId) {
    const ae = mod.edges.find(e => e.id === activeEdgeId);
    if (ae) { relE.add(ae.id); relN.add(ae.from); relN.add(ae.to); }
  } else if (activeNodeId) {
    relN.add(activeNodeId);
    mod.edges.forEach(e => { if (e.from === activeNodeId || e.to === activeNodeId) { relE.add(e.id); relN.add(e.from); relN.add(e.to); } });
  }
  const hasFocus = Boolean(activeNodeId || activeEdgeId);
  const defs = \`<defs>
    <marker id="warr-emphasis" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#38bdf8"/></marker>
    <marker id="warr-security" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#fb7185"/></marker>
    <marker id="warr-dashed" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#94a3b8"/></marker>
    <marker id="warr-default" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#64748b"/></marker>
  </defs>\`;
  let edgesMarkup = '';
  mod.edges.forEach((e, idx) => {
    const { d, labelPos } = wbBuildEdgeGeometry(e), v = e.variant || 'default';
    const isAct = e.id === activeEdgeId || (activeNodeId && relE.has(e.id)), isDim = hasFocus && !relE.has(e.id);
    const lw = Math.max(48, Math.round(textUnits(e.label) * 6.4 + 14)), pid = \`wbp-\${mod.id}-\${e.id}\`;
    const dotCls = v === 'security' ? 'flow-dot security' : (v === 'dashed' ? 'flow-dot dashed' : 'flow-dot');
    edgesMarkup += \`<g class="arch-edge variant-\${v} \${isAct ? 'active' : ''} \${isDim ? 'dimmed' : ''}" data-edge-id="\${e.id}">
      <path class="edge-hit" d="\${d}" />
      <path id="\${pid}" class="edge-path" d="\${d}" marker-end="url(#warr-\${v})" />
      <circle class="\${dotCls}" r="3"><animateMotion dur="\${(2.4 + (idx % 3) * 0.5).toFixed(1)}s" repeatCount="indefinite" rotate="auto"><mpath href="#\${pid}" /></animateMotion></circle>
      <rect class="edge-label-bg" x="\${labelPos[0] - lw / 2}" y="\${labelPos[1] - 10}" width="\${lw}" height="20" />
      <text class="edge-label-tx" x="\${labelPos[0]}" y="\${labelPos[1]}">\${escapeHtml(e.label)}</text>
    </g>\`;
  });
  let nodesMarkup = '';
  mod.nodes.forEach((n) => {
    const v = TYPE_VAR[n.type] || 'backend', isAct = n.id === activeNodeId, isDim = hasFocus && !relN.has(n.id);
    const file = wbGetFile(n.fileId), rawF = file ? file.label.split('/').pop().replace(/ \\(.*\\)$/, '') : '';
    const shortF = rawF.length > 16 ? rawF.slice(0, 14) + '…' : rawF;
    const chip = mod.kind === 'tree' ? \`↔ 目录 L\${n.startLine}–L\${n.endLine}\` : \`↔ \${shortF}:L\${n.startLine}\`;
    const dTag = (mod.kind === 'tree' && n.jumpTo) ? \`\${n.tag} ↗\` : n.tag;
    const tagW = Math.max(42, Math.round(textUnits(dTag) * 5.8 + 12)), tagX = n.w - tagW - 10;
    nodesMarkup += \`<g class="arch-node \${isAct ? 'active' : ''} \${isDim ? 'dimmed' : ''}" data-node-id="\${n.id}" transform="translate(\${n.x}, \${n.y})">
      <rect class="node-pulse" x="-3" y="-3" width="\${n.w + 6}" height="\${n.h + 6}" rx="12" />
      <rect class="node-box" x="0" y="0" width="\${n.w}" height="\${n.h}" rx="10" fill="var(--c-\${v}-bg)" stroke="var(--c-\${v}-bd)" />
      <circle cx="18" cy="21" r="9.5" fill="var(--c-\${v}-bd)" />
      <text class="node-step-badge" x="18" y="24.5" text-anchor="middle" fill="#080d16">\${n.stepOrder}</text>
      <text class="node-title" x="34" y="25" fill="var(--c-\${v}-tx)">\${escapeHtml(n.label)}</text>
      <text class="node-sub" x="12" y="47" fill="var(--c-\${v}-tx)">\${escapeHtml(n.sublabel)}</text>
      <text class="node-src-chip" x="12" y="71" fill="var(--c-\${v}-bd)">\${escapeHtml(chip)}</text>
      <rect class="node-tag-bg" x="\${tagX}" y="59" width="\${tagW}" height="17" rx="8.5" fill="var(--c-\${v}-bd)" />
      <text class="node-tag-tx" x="\${tagX + tagW / 2}" y="71" text-anchor="middle" fill="var(--c-\${v}-tx)">\${escapeHtml(dTag)}</text>
    </g>\`;
  });
  $('wbSvg').innerHTML = \`\${defs}<g id="wbViewportGroup" transform="translate(\${wb.panX}, \${wb.panY}) scale(\${wb.zoom})">\${edgesMarkup}\${nodesMarkup}</g>\`;
  $('wbSvg').querySelectorAll('.arch-node').forEach(g => {
    const nid = g.dataset.nodeId;
    g.addEventListener('click', (e) => {
      e.stopPropagation();
      const n = wbGetNode(nid);
      if (isOverview && wb.overviewClickMode === 'drill' && n?.jumpTo) { wbJumpToModuleNode(n.jumpTo.moduleId, n.jumpTo.nodeId, n.id); return; }
      wbSelectNode(nid, { from: 'diagram' });
    });
    if (isOverview) g.addEventListener('dblclick', (e) => { e.stopPropagation(); const n = wbGetNode(nid); if (n?.jumpTo) wbJumpToModuleNode(n.jumpTo.moduleId, n.jumpTo.nodeId, n.id); });
  });
  $('wbSvg').querySelectorAll('.arch-edge').forEach(g => g.addEventListener('click', (e) => {
    e.stopPropagation();
    const edge = mod.edges.find(x => x.id === g.dataset.edgeId); if (!edge) return;
    wb.activeEdgeId = edge.id; wbSelectNode(edge.targetNodeId || edge.to, { from: 'diagram', keepEdge: true });
  }));
}
function wbRenderInspector() {
  const node = wb.activeNodeId ? wbGetNode(wb.activeNodeId) : null, jumpBtn = $('wbInsJumpBtn');
  if (!node) { $('wbInsNodeName').textContent = '点击左侧代码或右侧节点开始联动'; $('wbInsLoc').textContent = '—'; jumpBtn.style.display = 'none'; return; }
  const file = wbGetFile(node.fileId);
  $('wbInsNodeName').textContent = \`Step \${node.stepOrder} · \${node.label}\`;
  $('wbInsLoc').textContent = \`\${file ? file.path : ''} : L\${node.startLine}–L\${node.endLine}\`;
  if (node.jumpTo) {
    jumpBtn.style.display = 'inline-flex'; jumpBtn.textContent = \`↗ \${node.jumpTo.label}\`;
    jumpBtn.onclick = () => wbJumpToModuleNode(node.jumpTo.moduleId, node.jumpTo.nodeId, node.id);
  } else { jumpBtn.style.display = 'none'; jumpBtn.onclick = null; }
  $('wbInsDeepDive').innerHTML = formatInline(node.deepDive);
  $('wbInsPitfall').innerHTML = formatInline(node.pitfall);
  $('wbInsInterview').innerHTML = \`<strong>问：</strong>\${formatInline(node.interviewQ)}<br/><strong>答：</strong>\${formatInline(node.interviewA)}\`;
}
function wbUpdateStepCounter() {
  const ordered = [...wbCurMod().nodes].sort((a, b) => a.stepOrder - b.stepOrder);
  const idx = ordered.findIndex(n => n.id === wb.activeNodeId);
  $('wbStepCounter').textContent = idx >= 0 ? \`\${idx + 1}/\${ordered.length}\` : \`0/\${ordered.length}\`;
}
function wbSelectNode(nodeId, opts = {}) {
  const node = wbGetNode(nodeId); if (!node) return;
  wb.activeNodeId = node.id; if (!opts.keepEdge) wb.activeEdgeId = null;
  const fileChanged = wb.activeFileId !== node.fileId; wb.activeFileId = node.fileId;
  wbRenderFileTabs(); wbRenderCodePane(opts.from !== 'code' || fileChanged); wbRenderDiagram(); wbRenderInspector(); wbUpdateStepCounter();
  $('wbCodeLinkStatus').textContent = opts.from === 'diagram' ? \`已定位 L\${node.startLine}–L\${node.endLine}\` : \`已高亮「\${node.label}」\`;
}
function wbStepBy(delta) {
  const ordered = [...wbCurMod().nodes].sort((a, b) => a.stepOrder - b.stepOrder);
  const idx = ordered.findIndex(n => n.id === wb.activeNodeId);
  wbSelectNode(ordered[(idx < 0 ? 0 : idx + delta + ordered.length) % ordered.length].id, { from: 'stepper' });
}
function wbTogglePlay() {
  if (wb.playing) { clearInterval(wb.playTimer); wb.playing = false; $('wbBtnPlay').classList.remove('active-toggle'); $('wbBtnPlay').textContent = '▶ 自动演练'; return; }
  wb.playing = true; $('wbBtnPlay').classList.add('active-toggle'); $('wbBtnPlay').textContent = '⏸ 暂停演练';
  wbStepBy(1); wb.playTimer = setInterval(() => wbStepBy(1), 3500);
}
function wbStopPlay() { if (wb.playing) wbTogglePlay(); }
function wbLoadModule(idx) {
  wbStopPlay(); wb.moduleIdx = idx; wb.zoom = 1; wb.panX = 0; wb.panY = 0; wb.activeEdgeId = null; wb.treeFilter = '';
  if ($('wbTreeFilter')) $('wbTreeFilter').value = '';
  const first = [...wbCurMod().nodes].sort((a, b) => a.stepOrder - b.stepOrder)[0];
  wb.activeNodeId = first ? first.id : null; wb.activeFileId = first ? first.fileId : wbCurMod().files[0].id;
  wbRenderModuleTabs(); wbRenderFileTabs(); wbRenderCodePane(true); wbRenderDiagram(); wbRenderInspector(); wbUpdateStepCounter();
}
function wbJumpToModuleNode(moduleId, nodeId, fromOverviewNodeId) {
  const idx = WB_MODULES.findIndex(m => m.id === moduleId); if (idx < 0) return;
  if (fromOverviewNodeId) wb.lastOverviewNodeId = fromOverviewNodeId;
  wbLoadModule(idx);
  if (nodeId) wbSelectNode(nodeId, { from: 'diagram' });
}
function wbReturnToOverview() {
  const focus = wbCurMod().parentOverviewNodeId || wb.lastOverviewNodeId || (WB_MODULES[0]?.nodes?.[0]?.id) || null;
  wbLoadModule(0); if (focus) wbSelectNode(focus, { from: 'diagram' });
}
function wbApplyTransform() {
  const g = $('wbSvg').querySelector('#wbViewportGroup');
  if (g) g.setAttribute('transform', \`translate(\${wb.panX}, \${wb.panY}) scale(\${wb.zoom})\`);
}

let wbPanning = false, wbPanStart = { x: 0, y: 0, px: 0, py: 0 }, wbDraggingSplit = false, stDraggingSplit = false, ovDirDraggingSplit = false;
$('wbCanvasWrap').addEventListener('mousedown', (e) => { if (e.target.closest('.arch-node') || e.target.closest('.arch-edge')) return; wbPanning = true; wbPanStart = { x: e.clientX, y: e.clientY, px: wb.panX, py: wb.panY }; });
$('wbCanvasWrap').addEventListener('wheel', (e) => { e.preventDefault(); wb.zoom = Math.max(0.55, Math.min(2.4, wb.zoom * (e.deltaY < 0 ? 1.1 : 0.91))); wbApplyTransform(); }, { passive: false });
$('wbSplitter').addEventListener('mousedown', () => { wbDraggingSplit = true; $('wbSplitter').classList.add('dragging'); });
window.addEventListener('mousemove', (e) => {
  if (wbPanning) {
    const r = $('wbSvg').getBoundingClientRect(), [vbW, vbH] = wbCurMod().viewBox;
    wb.panX = wbPanStart.px + (e.clientX - wbPanStart.x) * (vbW / r.width);
    wb.panY = wbPanStart.py + (e.clientY - wbPanStart.y) * (vbH / r.height);
    wbApplyTransform();
  }
  if (wbDraggingSplit) $('wbPaneCode').style.width = Math.max(26, Math.min(72, (e.clientX / window.innerWidth) * 100)) + '%';
  if (stDraggingSplit && $('stLeftPane')) $('stLeftPane').style.width = Math.max(28, Math.min(70, (e.clientX / window.innerWidth) * 100)) + '%';
  if (ovDirDraggingSplit && $('ovDirDock') && $('ovBpSplit')) {
    const rect = $('ovBpSplit').getBoundingClientRect();
    const pct = Math.max(22, Math.min(48, ((rect.right - e.clientX) / Math.max(1, rect.width)) * 100));
    ui.ovDirWidthPct = Math.round(pct);
    $('ovDirDock').style.width = ui.ovDirWidthPct + '%';
  }
});
window.addEventListener('mouseup', () => {
  wbPanning = false; wbDraggingSplit = false; stDraggingSplit = false; ovDirDraggingSplit = false;
  $('wbSplitter')?.classList.remove('dragging');
  $('stSplitter')?.classList.remove('dragging');
  $('ovDirSplitter')?.classList.remove('dragging');
});

$('wbBtnBackOverview').addEventListener('click', () => wbReturnToOverview());
$('wbBtnOverviewMode').addEventListener('click', () => { wb.overviewClickMode = wb.overviewClickMode === 'drill' ? 'locate' : 'drill'; wbRenderDiagram(); });
$('wbBtnPicker').addEventListener('click', (e) => { e.stopPropagation(); $('wbMenu').classList.toggle('open'); });
document.addEventListener('click', (e) => { if (!e.target.closest('#wbPicker')) $('wbMenu').classList.remove('open'); });
$('wbBtnPrev').addEventListener('click', () => { wbStopPlay(); wbStepBy(-1); });
$('wbBtnNext').addEventListener('click', () => { wbStopPlay(); wbStepBy(1); });
$('wbBtnPlay').addEventListener('click', wbTogglePlay);
$('wbBtnZoomIn').addEventListener('click', () => { wb.zoom = Math.min(2.4, wb.zoom * 1.15); wbApplyTransform(); });
$('wbBtnZoomOut').addEventListener('click', () => { wb.zoom = Math.max(0.55, wb.zoom * 0.87); wbApplyTransform(); });
$('wbBtnZoomReset').addEventListener('click', () => { wb.zoom = 1; wb.panX = 0; wb.panY = 0; wbApplyTransform(); });
$('wbBtnMotion').addEventListener('click', (e) => { wb.motionOn = !wb.motionOn; document.body.classList.toggle('still-motion', !wb.motionOn); e.currentTarget.classList.toggle('on', wb.motionOn); e.currentTarget.textContent = wb.motionOn ? '⚡ 动效' : '⏸ 静止'; });
$('wbBtnClearFocus').addEventListener('click', () => { wbStopPlay(); wb.activeNodeId = null; wb.activeEdgeId = null; wbRenderCodePane(false); wbRenderDiagram(); wbRenderInspector(); wbUpdateStepCounter(); });
$('wbInsLoc').addEventListener('click', () => wbScrollToActiveCode());
$('wbBtnToggleIns').addEventListener('click', (e) => { const c = $('wbInspector').classList.toggle('collapsed'); e.currentTarget.textContent = c ? '展开精讲 ▴' : '收起精讲 ▾'; });
$('wbTreeFilter').addEventListener('input', (e) => { wb.treeFilter = e.target.value; wbRenderCodePane(false); });
$('wbNoteModeGroup').querySelectorAll('.note-mode-btn').forEach(b => b.addEventListener('click', () => {
  ui.noteMode = b.dataset.nmode;
  const prevTop = $('wbCodeScroll').scrollTop;
  wbRenderCodePane(false);
  $('wbCodeScroll').scrollTop = prevTop;
}));
$('wbBtnCopyTree').addEventListener('click', async (e) => {
  const f = wbCurMod().files[0]; if (!f) return;
  try { await navigator.clipboard.writeText(f.lines.join('\\n')); } catch {}
  e.currentTarget.textContent = '✓ 已复制'; setTimeout(() => { e.currentTarget.textContent = '📋 复制目录树'; }, 1500);
});

// =========================================================================
// VIEW 4: INTERVIEW SPRINT & 10-QUESTION EXAM
// =========================================================================
function renderInterview() {
  const checkedCount = Object.values(progress.examChecked).filter(Boolean).length;
  const projName = DATA.meta?.projectName || '本项目';
  const examTotal = (DATA.exam || []).length;
  $('viewInterview').innerHTML = \`
    <div class="card">
      <div class="card-head"><strong>🎤 3 分钟项目总述满分提词器（按架构主线展开，面试开场直接拿捏主导权）</strong></div>
      <div class="pitch-grid">
        \${(DATA.pitch || []).map(p => \`<div class="pitch-card">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px"><strong>\${escapeHtml(p.step)} · \${escapeHtml(p.title)}</strong><span style="color:var(--accent);font-size:11px;font-family:ui-monospace,Consolas,monospace">\${escapeHtml(p.time)}</span></div>
          <div style="font-size:11.5px;color:var(--text-muted)">🎯 \${escapeHtml(p.goal)}</div>
          <div class="pitch-script">\${formatInline(p.script)}</div>
        </div>\`).join('')}
      </div>
    </div>
    <div class="card">
      <div class="card-head"><strong>🚦 精力分配红黑榜：哪些外围胶水代码不用死磕，省下 70% 时间？</strong></div>
      <table class="skip-table">
        <thead><tr><th style="width:22%">外围模块</th><th style="width:39%">❌ 大胆跳过</th><th style="width:39%">✅ 只需抓牢的抽象与链路站点</th></tr></thead>
        <tbody>\${(DATA.skipGuide || []).map(g => \`<tr><td><strong>\${escapeHtml(g.module)}</strong></td><td style="color:var(--text-muted)">\${formatInline(g.skip)}</td><td>\${formatInline(g.keep)}</td></tr>\`).join('')}</tbody>
      </table>
    </div>
    <div class="card">
      <div class="card-head"><strong>📝 结业 \${examTotal} 题通关总考（不看代码能口述完这 \${examTotal} 题 = 真正精通 \${escapeHtml(projName)}！）</strong><span class="rank-pill">自评掌握：\${checkedCount} / \${examTotal}</span></div>
      <div class="exam-list">
        \${(DATA.exam || []).map((ex, i) => {
          const chk = Boolean(progress.examChecked[ex.id]), st = getStation(ex.stationId);
          return \`<div class="exam-item \${chk ? 'checked' : ''}">
            <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">
              <label style="display:flex;gap:9px;cursor:pointer;font-weight:600;flex:1"><input type="checkbox" data-exid="\${ex.id}" \${chk ? 'checked' : ''} style="margin-top:3px;accent-color:var(--emerald)" /><span>\${i + 1}. \${formatInline(ex.q)}</span></label>
              <div style="display:flex;gap:6px;flex-shrink:0">
                <button class="btn" data-toggle-ans="\${ex.id}">看参考答法</button>
                <button class="btn primary" data-go-st="\${st.id}">复习第 \${st.codeLabel} 站</button>
              </div>
            </div>
            <div class="exam-ans" id="ans-\${ex.id}">\${formatInline(ex.a)}</div>
          </div>\`;
        }).join('')}
      </div>
    </div>
  \`;
  $('viewInterview').querySelectorAll('input[data-exid]').forEach(cb => cb.addEventListener('change', () => { progress.examChecked[cb.dataset.exid] = cb.checked; saveProgress(); renderInterview(); }));
  $('viewInterview').querySelectorAll('[data-toggle-ans]').forEach(b => b.addEventListener('click', () => { const open = $('ans-' + b.dataset.toggleAns).classList.toggle('open'); b.textContent = open ? '收起答法' : '看参考答法'; }));
  $('viewInterview').querySelectorAll('[data-go-st]').forEach(b => b.addEventListener('click', () => openStation(b.dataset.goSt)));
}

// ===== Global Controls & Unified Search =====
$('navTabs').querySelectorAll('.nav-tab').forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
$('rankPill').addEventListener('click', () => setView('overview'));
$('btnTheme').addEventListener('click', (e) => {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  e.currentTarget.textContent = next === 'dark' ? '☀ 浅色' : '🌙 深色';
});

function openSearch() { $('searchModal').classList.add('open'); $('searchInput').value = ''; renderSearch(''); setTimeout(() => $('searchInput').focus(), 20); }
function closeSearch() { $('searchModal').classList.remove('open'); }
function renderSearch(q) {
  const kw = q.trim().toLowerCase(), items = [];
  (DATA.stations || []).forEach(st => {
    const dos = DATA.overviewDossiers?.dataflow?.[st.id];
    const hay = [st.codeLabel, st.dfLabel, st.title, st.inputSpec, st.outputSpec, st.interviewQ, dos ? dos.role : '', ...(dos ? (dos.examPoints || []) : []), ...(st.files || []).map(f => f.path)].join(' ').toLowerCase();
    if (!kw || hay.includes(kw)) items.push({ kind: 'st', id: st.id, title: \`🚆 第 \${st.codeLabel} 站 · \${st.title}\`, sub: st.outputSpec, tag: '全链路站点' });
  });
  (DATA.techArch?.components || []).forEach(c => {
    const info = (DATA.techArch.compToStation || {})[c.id];
    const dos = DATA.overviewDossiers?.techarch?.[c.id];
    const hay = [c.label, c.sublabel || '', c.tag || '', info ? info.role : '', dos ? dos.role : '', ...(dos ? (dos.examPoints || []) : []), ...(c.sources || []).map(s => s.path)].join(' ').toLowerCase();
    if (!kw || hay.includes(kw)) items.push({ kind: 'tech', id: c.id, title: \`🏛️ 技术架构 · \${c.label}（\${c.sublabel || ''}）\`, sub: dos ? dos.role : (info ? info.role : (c.sublabel || '')), tag: '图二技术架构' });
  });
  (DATA.businessFlow?.nodes || []).forEach(n => {
    const info = (DATA.businessFlow.nodeToLearn || {})[n.id];
    const dos = DATA.overviewDossiers?.businessflow?.[n.id];
    const hay = [n.label, n.sublabel || '', n.tag || '', info ? info.role : '', dos ? dos.role : '', ...(dos ? (dos.examPoints || []) : []), ...(n.sources || []).map(s => s.path)].join(' ').toLowerCase();
    if (!kw || hay.includes(kw)) items.push({ kind: 'biz', id: n.id, title: \`🧭 业务流 · \${n.label}（\${n.sublabel || ''}）\`, sub: dos ? dos.role : (info ? info.role : (n.sublabel || '')), tag: '图三业务泳道' });
  });
  (DATA.layeredArch?.nodes || []).forEach(n => {
    const ly = (DATA.layeredArch.layers || []).find(l => l.id === n.layerId);
    const info = (DATA.layeredArch.nodeToLearn || {})[n.id];
    const dos = DATA.overviewDossiers?.layeredarch?.[n.id];
    const hay = [ly ? \`\${ly.code || ly.id} \${ly.label}\` : '', n.label, n.sublabel || '', n.tag || '', info ? info.role : '', dos ? dos.role : '', ...(dos ? (dos.examPoints || []) : []), ...(n.sources || []).map(s => s.path)].join(' ').toLowerCase();
    if (!kw || hay.includes(kw)) items.push({ kind: 'layered', id: n.id, title: \`🏗️ \${ly ? (ly.code || ly.id) : '分层'} · \${n.label}（\${n.sublabel || ''}）\`, sub: dos ? dos.role : (info ? info.role : (n.sublabel || '')), tag: '图四分层架构' });
  });
  WB_MODULES.forEach(mod => (mod.nodes || []).forEach(n => {
    const f = (mod.files || []).find(x => x.id === n.fileId);
    const hay = \`\${mod.shortTitle} \${n.label} \${n.summary || ''} \${f ? f.path : ''}\`.toLowerCase();
    if (!kw || hay.includes(kw)) items.push({ kind: 'wb', modId: mod.id, nodeId: n.id, title: \`🗂️ \${mod.shortTitle} · \${n.label}\`, sub: n.summary || n.sublabel || '', tag: \`\${f ? f.label : ''}:L\${n.startLine}\` });
  }));
  $('searchResults').innerHTML = items.length ? items.slice(0, 40).map(it => \`
    <div class="search-item" data-kind="\${it.kind}" data-id="\${it.id || ''}" data-mod="\${it.modId || ''}" data-node="\${it.nodeId || ''}">
      <div><div style="font-weight:700;font-size:12.5px">\${escapeHtml(it.title)}</div><div style="font-size:11px;color:var(--text-muted)">\${escapeHtml(it.sub)}</div></div>
      <span style="font-size:10.5px;color:var(--accent);background:var(--accent-soft);padding:2px 6px;border-radius:5px;white-space:nowrap">\${escapeHtml(it.tag)}</span>
    </div>\`).join('') : '<div style="padding:18px;text-align:center;color:var(--text-muted)">无匹配结果</div>';
  $('searchResults').querySelectorAll('.search-item').forEach(el => el.addEventListener('click', () => {
    closeSearch();
    if (el.dataset.kind === 'st') openStation(el.dataset.id);
    else if (el.dataset.kind === 'tech') {
      ui.blueprintMode = 'techarch';
      ui.selectedTechCompId = el.dataset.id;
      ui.dossierCollapsed = false;
      setView('overview');
    } else if (el.dataset.kind === 'biz') {
      ui.blueprintMode = 'businessflow';
      ui.bizFilter = 'all';
      ui.selectedBizNodeId = el.dataset.id;
      ui.dossierCollapsed = false;
      setView('overview');
    } else if (el.dataset.kind === 'layered') {
      ui.blueprintMode = 'layeredarch';
      ui.layeredFilter = 'all';
      ui.selectedLayeredNodeId = el.dataset.id;
      ui.dossierCollapsed = false;
      setView('overview');
    } else openWorkbenchAt(el.dataset.mod, el.dataset.node);
  }));
}
$('btnSearch').addEventListener('click', openSearch);
$('searchModal').addEventListener('click', (e) => { if (e.target === $('searchModal')) closeSearch(); });
$('dossierModal').addEventListener('click', (e) => { if (e.target === $('dossierModal')) closeDossierModal(); });
$('searchInput').addEventListener('input', (e) => renderSearch(e.target.value));
window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('searchModal').classList.contains('open') ? closeSearch() : openSearch(); return; }
  if ($('searchModal').classList.contains('open') && e.key === 'Escape') { closeSearch(); return; }
  if (ui.dossierModalOpen && e.key === 'Escape') { closeDossierModal(); return; }
  if (ui.scenarioOpen && e.key === 'Escape') { closeScenarioStage(); return; }
  const tag = (document.activeElement && document.activeElement.tagName) || '';
  const inInput = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  if (!$('searchModal').classList.contains('open') && !inInput) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      if (ui.scenarioOpen) {
        e.preventDefault();
        stopScenarioPlay();
        applyScenarioStep(ui.scenarioStepIdx + (e.key === 'ArrowLeft' ? -1 : 1));
        return;
      }
      if (ui.view === 'overview') {
        e.preventDefault();
        const ctx = getActiveOverviewContext();
        if (ctx && ctx.total > 0) {
          selectOverviewModule(ctx.mode, e.key === 'ArrowLeft' ? ctx.prevId : ctx.nextId, { expand: !ui.dossierCollapsed });
        }
      }
    }
  }
});

// Deep-link hash routing (#station=<id>, #wb=<modId>[:<nodeId>], #map=<mode>[:<id>], #interview)
function applyInitialHash() {
  const raw = String(window.location.hash || '').replace(/^#/, '').trim();
  if (!raw) return false;
  if (raw.startsWith('station=')) {
    const sid = decodeURIComponent(raw.slice(8));
    if (DATA.stations.some(s => s.id === sid)) { openStation(sid); return true; }
  } else if (raw.startsWith('wb=')) {
    const [modId, nodeId] = decodeURIComponent(raw.slice(3)).split(':');
    if (WB_MODULES.some(m => m.id === modId)) { openWorkbenchAt(modId, nodeId || undefined); return true; }
  } else if (raw.startsWith('map=')) {
    const [mode, nid] = decodeURIComponent(raw.slice(4)).split(':');
    if (['dataflow', 'techarch', 'businessflow', 'layeredarch'].includes(mode)) {
      ui.blueprintMode = mode;
      if (nid) {
        if (mode === 'dataflow') ui.selectedDfStationId = nid;
        else if (mode === 'techarch') ui.selectedTechCompId = nid;
        else if (mode === 'businessflow') ui.selectedBizNodeId = nid;
        else if (mode === 'layeredarch') ui.selectedLayeredNodeId = nid;
      }
      setView('overview');
      return true;
    }
  } else if (raw === 'interview') {
    setView('interview');
    return true;
  }
  return false;
}
window.addEventListener('hashchange', () => { applyInitialHash(); });

// Init
updateRankPill();
if (!applyInitialHash()) setView('overview');
</script>
</body>
</html>
`;
}
