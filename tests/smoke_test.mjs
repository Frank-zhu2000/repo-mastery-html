#!/usr/bin/env node
// Zero-dependency end-to-end smoke & Headless CDP regression test for repo-mastery-html

import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const CLI_PATH = path.join(REPO_ROOT, 'scripts', 'repo_mastery_cli.mjs');
const TEMPLATE_PATH = path.join(REPO_ROOT, 'scripts', 'render_template.mjs');
const TOUR_TEMPLATE_PATH = path.join(REPO_ROOT, 'scripts', 'render_tour_template.mjs');
const EXAMPLE_CURRICULUM = path.join(REPO_ROOT, 'examples', 'minimal_curriculum.example.json');
const EXAMPLE_TOUR = path.join(REPO_ROOT, 'examples', 'minimal_tour.example.json');

const skipCdp = process.argv.includes('--skip-cdp');
const keepTmp = process.argv.includes('--keep-tmp');

function runNode(args, expectFailure = false) {
  const res = spawnSync(process.execPath, args, {
    cwd: REPO_ROOT,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  if (expectFailure) {
    assert.notEqual(res.status, 0, `Expected failure but exited 0: node ${args.join(' ')}`);
    return res;
  }
  if (res.status !== 0) {
    throw new Error(
      `Command failed (exit=${res.status}): node ${args.join(' ')}\nSTDOUT:\n${res.stdout}\nSTDERR:\n${res.stderr}`
    );
  }
  return res;
}

async function getFreePort() {
  return new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const addr = srv.address();
      const port = typeof addr === 'object' && addr ? addr.port : 9361;
      srv.close(() => resolve(port));
    });
  });
}

function buildMockRepo(mockRepo) {
  const files = {
    'README.md': '# DemoService\nMinimal fixture repository for repo-mastery-html CI.\n',
    'Gemfile': 'source "https://rubygems.org"\n',
    'pom.xml': '<project><modelVersion>4.0.0</modelVersion></project>\n',
    'src/app.rb': 'def greet(name)\n  "hello #{name}"\nend\n',
    'src/widget.vue': '<template><div class="card">ok</div></template>\n',
    'src/notes.unknownext': 'raw plain config line\n',
    '.repo-mastery/ignored.txt': 'should be ignored by scan\n',
    'src/gateway.go': [
      'package gateway',
      '',
      'import (',
      '  "net/http"',
      ')',
      '',
      'type ChatContext struct { TenantID, RequestID, Query string }',
      '',
      'func HandleChat(w http.ResponseWriter, r *http.Request) ChatContext {',
      '  tenant := r.Header.Get("X-Tenant-ID")',
      '  if tenant == "" {',
      '    http.Error(w, "missing tenant", http.StatusBadRequest)',
      '  }',
      '  reqID := r.Header.Get("X-Request-ID")',
      '  if reqID == "" {',
      '    reqID = "req_generated"',
      '  }',
      '  q := r.URL.Query().Get("q")',
      '  return ChatContext{TenantID: tenant, RequestID: reqID, Query: q}',
      '}',
    ].join('\n'),
    'src/factory.go': [
      'package factory',
      '',
      'import "strings"',
      '',
      'type StreamManager interface {',
      '  Publish(key, msg string) error',
      '}',
      '',
      'type RedisStreamManager struct{}',
      'func (RedisStreamManager) Publish(k, m string) error { return nil }',
      'type MemoryStreamManager struct{}',
      'func (MemoryStreamManager) Publish(k, m string) error { return nil }',
      '',
      'func NewStreamManager(driver string) StreamManager {',
      '  switch strings.ToLower(strings.TrimSpace(driver)) {',
      '  case "redis":',
      '    return RedisStreamManager{}',
      '  case "memory":',
      '    return MemoryStreamManager{}',
      '  default:',
      '    // safe fallback avoids nil dereference',
      '    return MemoryStreamManager{}',
      '  }',
      '}',
      '// end factory',
    ].join('\n'),
    'migrations/001.sql': [
      '-- Tenant-scoped unique items table',
      'CREATE TABLE IF NOT EXISTS items (',
      '  id INTEGER PRIMARY KEY,',
      '  tenant_id VARCHAR(64) NOT NULL,',
      '  item_name VARCHAR(128) NOT NULL,',
      '  status VARCHAR(32) NOT NULL,',
      '  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,',
      '  UNIQUE(tenant_id, item_name)',
      ');',
      '',
      '-- Ensure composite lookup prefix',
      'CREATE INDEX IF NOT EXISTS idx_items_tenant ON items (',
      '  tenant_id,',
      '  created_at DESC',
      ');',
      '',
      '-- End migration 001',
      'SELECT 1;',
    ].join('\n'),
  };

  for (const [rel, content] of Object.entries(files)) {
    const full = path.join(mockRepo, rel);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, 'utf8');
  }

  const lineNotes = {};
  for (const rel of ['src/gateway.go', 'src/factory.go', 'migrations/001.sql']) {
    const lines = files[rel].split('\n');
    lineNotes[rel] = {};
    lines.forEach((raw, idx) => {
      if (raw.trim().length > 0) {
        lineNotes[rel][String(idx + 1)] = `第 ${idx + 1} 行中文精注：${raw.trim().slice(0, 32)}`;
      }
    });
  }
  return lineNotes;
}

async function main() {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'repo-mastery-smoke-'));
  console.log(`=== repo-mastery-html smoke test (${tmpDir}) ===`);
  try {
    // 1. JS syntax checks
    execFileSync(process.execPath, ['--check', TEMPLATE_PATH], { stdio: 'inherit' });
    execFileSync(process.execPath, ['--check', TOUR_TEMPLATE_PATH], { stdio: 'inherit' });
    execFileSync(process.execPath, ['--check', CLI_PATH], { stdio: 'inherit' });
    console.log('[1/10] Syntax checks passed (mastery + live-tour + CLI).');

    // 2. Fixture repo + scan
    const mockRepo = path.join(tmpDir, 'mock-repo');
    const lineNotes = buildMockRepo(mockRepo);
    const scanOut = path.join(tmpDir, 'scan.json');
    runNode([CLI_PATH, 'scan', '--repo', mockRepo, '--output', scanOut]);
    const scanReport = JSON.parse(fs.readFileSync(scanOut, 'utf8'));
    assert.ok(scanReport.totalFiles >= 9, 'scan should count fixture files');
    assert.ok(scanReport.entryCandidates.includes('Gemfile'), 'scan should detect Gemfile');
    assert.ok(scanReport.entryCandidates.includes('pom.xml'), 'scan should detect pom.xml');
    assert.ok(!scanReport.entryCandidates.some((p) => p.includes('.repo-mastery')), 'scan must ignore .repo-mastery');
    console.log(`[2/10] Scan passed (totalFiles=${scanReport.totalFiles}, entryCandidates=${scanReport.entryCandidates.length}).`);

    // 3. verify-dossiers (4 maps) + verify-scenarios (inline + external .mjs)
    const dossierOut = path.join(tmpDir, 'dossiers_report.json');
    runNode([CLI_PATH, 'verify-dossiers', '--curriculum', EXAMPLE_CURRICULUM, '--output', dossierOut]);
    const dossierReport = JSON.parse(fs.readFileSync(dossierOut, 'utf8'));
    assert.deepEqual(dossierReport.actualCounts, { dataflow: 3, techarch: 3, businessflow: 3, layeredarch: 4 });
    assert.equal(dossierReport.uniqueRoles, 13);
    assert.equal(dossierReport.errors.length, 0);

    const scReportOut = path.join(tmpDir, 'scenarios_report.json');
    runNode([CLI_PATH, 'verify-scenarios', '--curriculum', EXAMPLE_CURRICULUM, '--output', scReportOut]);
    const scReport = JSON.parse(fs.readFileSync(scReportOut, 'utf8'));
    assert.equal(scReport.errorCount, 0);
    assert.equal(scReport.scenarioCount, 1);
    assert.equal(scReport.totalSteps, 4);
    assert.equal(scReport.drillSteps, 2);
    assert.equal(scReport.dirTreeHits, 4);

    // External .mjs --scenarios-file verification + build merge
    const exScMjs = path.join(tmpDir, 'ext_scenarios.mjs');
    const exRawSc = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8')).scenarios;
    fs.writeFileSync(exScMjs, `export default ${JSON.stringify(exRawSc, null, 2)};\n`, 'utf8');
    const noInlineScJson = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    delete noInlineScJson.scenarios;
    const noInlineScPath = path.join(tmpDir, 'no_inline_sc.json');
    fs.writeFileSync(noInlineScPath, JSON.stringify(noInlineScJson, null, 2), 'utf8');
    runNode([CLI_PATH, 'verify-scenarios', '--curriculum', noInlineScPath, '--scenarios-file', exScMjs]);
    console.log('[3/10] verify-dossiers (13/13) & verify-scenarios (inline + .mjs, 4/4 dirHits, 2 drills) passed.');

    // 4. prepare-notes + verify-notes
    const workDir = path.join(tmpDir, 'work');
    runNode([CLI_PATH, 'prepare-notes', '--repo', mockRepo, '--curriculum', EXAMPLE_CURRICULUM, '--out-dir', workDir, '--batches', '2']);
    assert.ok(fs.existsSync(path.join(workDir, 'batch_1.json')));
    const annDir = path.join(tmpDir, 'annotations');
    fs.mkdirSync(annDir, { recursive: true });
    fs.writeFileSync(path.join(annDir, 'batch_1.json'), JSON.stringify(lineNotes, null, 2), 'utf8');
    const notesOut = path.join(tmpDir, 'notes_report.json');
    runNode([CLI_PATH, 'verify-notes', '--repo', mockRepo, '--curriculum', EXAMPLE_CURRICULUM, '--annotations-dir', annDir, '--output', notesOut]);
    const notesReport = JSON.parse(fs.readFileSync(notesOut, 'utf8'));
    assert.equal(notesReport.missingCount, 0);
    console.log(`[4/10] prepare-notes & verify-notes passed (0 missing of ${notesReport.totalNonEmpty} lines).`);

    // 5. build v7 (4-map) HTML + validate inline script compilation + overwrite protection
    const htmlV7 = path.join(tmpDir, 'out', 'demo-v7.html');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', EXAMPLE_CURRICULUM, '--annotations-dir', annDir, '--output', htmlV7]);
    const htmlStr = fs.readFileSync(htmlV7, 'utf8');
    assert.ok(htmlStr.includes('overviewDossiers'), 'built HTML should include overviewDossiers');
    assert.ok(htmlStr.includes('layeredArchSvg'), 'built HTML should include Map 4 layeredArchSvg renderer');
    const scriptMatches = [...htmlStr.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    assert.ok(scriptMatches.length >= 1, 'built HTML should contain inline script');
    const mainScript = scriptMatches[scriptMatches.length - 1][1];
    new Function(mainScript);
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', EXAMPLE_CURRICULUM, '--annotations-dir', annDir, '--output', htmlV7], true);
    // Also verify build --scenarios-file <.mjs> produces valid HTML
    const htmlExtSc = path.join(tmpDir, 'out', 'demo-ext-sc.html');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', noInlineScPath, '--scenarios-file', exScMjs, '--annotations-dir', annDir, '--output', htmlExtSc]);
    assert.ok(fs.existsSync(htmlExtSc), 'build with --scenarios-file .mjs should succeed');
    console.log('[5/10] build v7 (4-map + --scenarios-file .mjs) + inline JS parse + overwrite guard passed.');

    // 6. Negative & opt-in legacy tests (both v6 3-map & v5 no-dossier)
    const legacy3MapJson = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    delete legacy3MapJson.layeredArch;
    delete legacy3MapJson.overviewDossiers.layeredarch;
    const legacy3MapPath = path.join(tmpDir, 'legacy_3map_curriculum.json');
    fs.writeFileSync(legacy3MapPath, JSON.stringify(legacy3MapJson, null, 2), 'utf8');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', legacy3MapPath, '--annotations-dir', annDir, '--output', path.join(tmpDir, 'out', 'demo-3map-blocked.html')], true);
    const html3MapOk = path.join(tmpDir, 'out', 'demo-3map-ok.html');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', legacy3MapPath, '--annotations-dir', annDir, '--output', html3MapOk, '--allow-legacy-3maps']);
    assert.ok(fs.existsSync(html3MapOk));

    const legacyJson = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    delete legacyJson.overviewDossiers;
    const legacyCurrPath = path.join(tmpDir, 'legacy_curriculum.json');
    fs.writeFileSync(legacyCurrPath, JSON.stringify(legacyJson, null, 2), 'utf8');
    const htmlLegacyBlocked = path.join(tmpDir, 'out', 'demo-legacy-blocked.html');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', legacyCurrPath, '--annotations-dir', annDir, '--output', htmlLegacyBlocked], true);
    const htmlLegacyOk = path.join(tmpDir, 'out', 'demo-legacy-ok.html');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', legacyCurrPath, '--annotations-dir', annDir, '--output', htmlLegacyOk, '--allow-legacy-overview']);
    assert.ok(fs.existsSync(htmlLegacyOk));
    const badExecJson = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    badExecJson.layeredArch.edges[0].execMode = 'invalid_mode';
    const badExecPath = path.join(tmpDir, 'bad_exec_curriculum.json');
    fs.writeFileSync(badExecPath, JSON.stringify(badExecJson, null, 2), 'utf8');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', badExecPath, '--annotations-dir', annDir, '--output', path.join(tmpDir, 'out', 'demo-bad-exec.html')], true);
    const badScJson = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    badScJson.scenarios = [{ id: 'bad', title: 'broken', steps: [] }];
    const badScPath = path.join(tmpDir, 'bad_sc_curriculum.json');
    fs.writeFileSync(badScPath, JSON.stringify(badScJson, null, 2), 'utf8');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', badScPath, '--annotations-dir', annDir, '--output', path.join(tmpDir, 'out', 'demo-bad-sc.html')], true);

    const brokenChainJson = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    brokenChainJson.scenarios[0].steps[1].inPayload = '{"broken":"mismatch"}';
    const brokenChainPath = path.join(tmpDir, 'broken_chain_curriculum.json');
    fs.writeFileSync(brokenChainPath, JSON.stringify(brokenChainJson, null, 2), 'utf8');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', brokenChainPath, '--annotations-dir', annDir, '--output', path.join(tmpDir, 'out', 'demo-broken-chain.html')], true);

    const badDrillJson = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    badDrillJson.scenarios[0].steps[1].drillTarget = { view: 'workbench', moduleId: 'nonexistent_mod', nodeId: 'x' };
    const badDrillPath = path.join(tmpDir, 'bad_drill_curriculum.json');
    fs.writeFileSync(badDrillPath, JSON.stringify(badDrillJson, null, 2), 'utf8');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', badDrillPath, '--annotations-dir', annDir, '--output', path.join(tmpDir, 'out', 'demo-bad-drill.html')], true);

    const zeroDrillJson = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    zeroDrillJson.scenarios[0].steps.forEach((s) => { delete s.drillTarget; });
    const zeroDrillPath = path.join(tmpDir, 'zero_drill_curriculum.json');
    fs.writeFileSync(zeroDrillPath, JSON.stringify(zeroDrillJson, null, 2), 'utf8');
    runNode([CLI_PATH, 'verify-scenarios', '--curriculum', zeroDrillPath], true);

    const zeroRetJson = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    [...(zeroRetJson.dataFlow?.flows || []), ...(zeroRetJson.techArch?.connections || []), ...(zeroRetJson.businessFlow?.edges || []), ...(zeroRetJson.layeredArch?.edges || [])].forEach((e) => { delete e.returnLabel; });
    const zeroRetPath = path.join(tmpDir, 'zero_ret_curriculum.json');
    fs.writeFileSync(zeroRetPath, JSON.stringify(zeroRetJson, null, 2), 'utf8');
    runNode([CLI_PATH, 'verify-scenarios', '--curriculum', zeroRetPath], true);

    const badSrcDirJson = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    badSrcDirJson.scenarios[0].steps[0].sourcePath = 'nonexistent_dir/ghost_file.xyz';
    const badSrcDirPath = path.join(tmpDir, 'bad_srcdir_curriculum.json');
    fs.writeFileSync(badSrcDirPath, JSON.stringify(badSrcDirJson, null, 2), 'utf8');
    runNode([CLI_PATH, 'verify-scenarios', '--curriculum', badSrcDirPath], true);

    const largeFloorJson = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    while (largeFloorJson.stations.length < 8) {
      largeFloorJson.stations.push({ ...largeFloorJson.stations[0], id: `s_extra_${largeFloorJson.stations.length}` });
    }
    const largeFloorPath = path.join(tmpDir, 'large_floor_curriculum.json');
    fs.writeFileSync(largeFloorPath, JSON.stringify(largeFloorJson, null, 2), 'utf8');
    runNode([CLI_PATH, 'verify-scenarios', '--curriculum', largeFloorPath], true);

    const legacyNoScJson = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    delete legacyNoScJson.scenarios;
    const legacyNoScPath = path.join(tmpDir, 'legacy_nosc_curriculum.json');
    fs.writeFileSync(legacyNoScPath, JSON.stringify(legacyNoScJson, null, 2), 'utf8');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', legacyNoScPath, '--annotations-dir', annDir, '--output', path.join(tmpDir, 'out', 'demo-nosc-blocked.html')], true);
    const htmlNoScOk = path.join(tmpDir, 'out', 'demo-nosc-ok.html');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', legacyNoScPath, '--annotations-dir', annDir, '--output', htmlNoScOk, '--allow-legacy-scenarios']);
    assert.ok(fs.existsSync(htmlNoScOk));
    console.log('[6/10] All 4 scenario hard gates (chain/drill/returnLabel/dirTree/scaleFloor) & legacy opt-outs passed.');

    // 7. Render check for multi-language & plain fallback syntax highlighting
    const { renderMasteryHtml } = await import(new URL('../scripts/render_template.mjs', import.meta.url));
    const multiCurr = JSON.parse(fs.readFileSync(EXAMPLE_CURRICULUM, 'utf8'));
    multiCurr.stations[0].files.push(
      { id: 'f_rb', label: 'app.rb', path: 'src/app.rb', syntax: 'rb', sliceStart: 1, sliceEnd: 3, lines: ['def greet(name)', '  "hello #{name}"', 'end'] },
      { id: 'f_vue', label: 'widget.vue', path: 'src/widget.vue', syntax: 'vue', sliceStart: 1, sliceEnd: 1, lines: ['<template><div class="card">ok</div></template>'] },
      { id: 'f_plain', label: 'notes.unknownext', path: 'src/notes.unknownext', syntax: 'plain', sliceStart: 1, sliceEnd: 1, lines: ['raw plain config line'] }
    );
    multiCurr.stations[0].files[0].lines = fs.readFileSync(path.join(mockRepo, 'src/gateway.go'), 'utf8').split('\n');
    multiCurr.stations[1].files[0].lines = fs.readFileSync(path.join(mockRepo, 'src/factory.go'), 'utf8').split('\n');
    multiCurr.stations[2].files[0].lines = fs.readFileSync(path.join(mockRepo, 'migrations/001.sql'), 'utf8').split('\n');
    multiCurr.workbenchModules[1].files[0].lines = multiCurr.stations[1].files[0].lines;
    multiCurr.workbenchModules[1].files[1].lines = multiCurr.stations[2].files[0].lines;
    multiCurr.lineNotes = lineNotes;
    const multiHtml = renderMasteryHtml(multiCurr);
    const mScripts = [...multiHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    new Function(mScripts[mScripts.length - 1][1]);
    console.log('[7/10] Multi-language (rb/vue/plain) template render & syntax check passed.');

    // 8. Headless CDP verify-html (4 maps + 25 dossier/linkage/scenario/drilldown checks + 13 shots)
    if (skipCdp) {
      console.log('[8/10] Skipping Headless CDP (--skip-cdp).');
    } else {
      const port = await getFreePort();
      const shotsDir = path.join(tmpDir, 'screenshots');
      const cdpOut = path.join(tmpDir, 'cdp_report.json');
      runNode([CLI_PATH, 'verify-html', '--html', htmlV7, '--shots-dir', shotsDir, '--port', String(port), '--output', cdpOut]);
      const cdp = JSON.parse(fs.readFileSync(cdpOut, 'utf8'));
      assert.equal(cdp.consoleErrors.length, 0, `CDP console errors: ${JSON.stringify(cdp.consoleErrors)}`);
      assert.equal(cdp.issues.length, 0, `CDP issues: ${JSON.stringify(cdp.issues)}`);
      assert.equal(cdp.dossierChecks, '25/25');
      assert.equal(cdp.mapCounts.layeredarch, 4);
      assert.equal(cdp.businessJumps, '3/3');
      assert.equal(cdp.stationsAudited, '3/3');
      assert.equal(cdp.screenshots.length, 13);
      console.log(`[8/10] Headless CDP passed (0 errors, 0 overflow, Dossiers=${cdp.dossierChecks}, Map4Nodes=${cdp.mapCounts.layeredarch}, Shots=${cdp.screenshots.length}).`);
    }

    // 9. Companion 3-Column Interactive Live Tour: build-tour + negative gates + 3-skin render (chat/console/cli) + cross-link check
    const htmlTour = path.join(tmpDir, 'out', 'demo-live-tour.html');
    runNode([CLI_PATH, 'build-tour', '--repo', mockRepo, '--tour', EXAMPLE_TOUR, '--mastery-href', './demo-v7.html', '--output', htmlTour]);
    const tourHtmlStr = fs.readFileSync(htmlTour, 'utf8');
    assert.ok(tourHtmlStr.includes('"mode":"chat"') && tourHtmlStr.includes('skin-${SKIN}'), 'tour HTML should render chat skin');
    assert.ok(tourHtmlStr.includes('./demo-v7.html'), 'tour HTML should link back to mastery HTML');
    const tourScripts = [...tourHtmlStr.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    assert.ok(tourScripts.length >= 1);
    new Function(tourScripts[tourScripts.length - 1][1]);
    // Overwrite guard
    runNode([CLI_PATH, 'build-tour', '--repo', mockRepo, '--tour', EXAMPLE_TOUR, '--output', htmlTour], true);
    // Negative gate: nonexistent sourcePath in --repo blocked
    const badTourSrc = JSON.parse(fs.readFileSync(EXAMPLE_TOUR, 'utf8'));
    badTourSrc.backend.layers[0].sourcePath = 'src/does_not_exist.go';
    const badTourSrcPath = path.join(tmpDir, 'bad_tour_src.json');
    fs.writeFileSync(badTourSrcPath, JSON.stringify(badTourSrc, null, 2), 'utf8');
    runNode([CLI_PATH, 'build-tour', '--repo', mockRepo, '--tour', badTourSrcPath, '--output', path.join(tmpDir, 'out', 'bad-src-tour.html')], true);
    // Negative gate: unknown backend ID in flow blocked
    const badTourRef = JSON.parse(fs.readFileSync(EXAMPLE_TOUR, 'utf8'));
    badTourRef.flows.onRun[0].be = ['nonexistent-be-id'];
    const badTourRefPath = path.join(tmpDir, 'bad_tour_ref.json');
    fs.writeFileSync(badTourRefPath, JSON.stringify(badTourRef, null, 2), 'utf8');
    runNode([CLI_PATH, 'build-tour', '--repo', mockRepo, '--tour', badTourRefPath, '--output', path.join(tmpDir, 'out', 'bad-ref-tour.html')], true);
    // Render check for console & cli skins + mastery --live-tour-href
    const { renderLiveTourHtml } = await import(new URL('../scripts/render_tour_template.mjs', import.meta.url));
    for (const skin of ['console', 'cli']) {
      const tSkin = JSON.parse(fs.readFileSync(EXAMPLE_TOUR, 'utf8'));
      tSkin.leftPanel.mode = skin;
      const sHtml = renderLiveTourHtml(tSkin);
      assert.ok(sHtml.includes(`"mode":"${skin}"`), `tour HTML should encode ${skin} skin`);
      const sScripts = [...sHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)];
      new Function(sScripts[sScripts.length - 1][1]);
    }
    const htmlMasteryLinked = path.join(tmpDir, 'out', 'demo-linked.html');
    runNode([CLI_PATH, 'build', '--repo', mockRepo, '--curriculum', EXAMPLE_CURRICULUM, '--live-tour-href', './demo-live-tour.html', '--annotations-dir', annDir, '--output', htmlMasteryLinked]);
    assert.ok(fs.readFileSync(htmlMasteryLinked, 'utf8').includes('btnLiveTourLink'), 'mastery HTML should render live tour topbar link');
    console.log('[9/10] build-tour + source/ref gates + 3-skin render (chat/console/cli) + dual-HTML cross-links passed.');

    // 10. Headless CDP verify-tour (5/5 interactive checks + 4 shots)
    if (skipCdp) {
      console.log('[10/10] Skipping Headless Tour CDP (--skip-cdp).');
    } else {
      const tPort = await getFreePort();
      const tShotsDir = path.join(tmpDir, 'tour_screenshots');
      const tCdpOut = path.join(tmpDir, 'tour_cdp_report.json');
      runNode([CLI_PATH, 'verify-tour', '--html', htmlTour, '--shots-dir', tShotsDir, '--port', String(tPort), '--output', tCdpOut]);
      const tCdp = JSON.parse(fs.readFileSync(tCdpOut, 'utf8'));
      assert.equal(tCdp.consoleErrors.length, 0, `Tour CDP errors: ${JSON.stringify(tCdp.consoleErrors)}`);
      assert.equal(tCdp.issues.length, 0, `Tour CDP issues: ${JSON.stringify(tCdp.issues)}`);
      assert.equal(tCdp.checks, '5/5');
      assert.equal(tCdp.screenshots.length, 4);
      console.log(`[10/10] Headless Tour CDP passed (0 errors, Checks=${tCdp.checks}, Shots=${tCdp.screenshots.length}).`);
    }

    console.log('ALL SMOKE TESTS PASSED.');
  } finally {
    if (!keepTmp) {
      try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
    } else {
      console.log(`Preserved tmpDir: ${tmpDir}`);
    }
  }
}

main().catch((err) => {
  console.error('SMOKE TEST FAILED:', err);
  process.exit(1);
});
