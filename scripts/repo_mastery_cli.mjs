#!/usr/bin/env node
// repo-mastery-html CLI Engine (Node.js >= 20, zero npm dependencies)
// Subcommands: scan | prepare-notes | verify-notes | verify-dossiers | verify-scenarios | build | verify-html | build-tour | verify-tour

import crypto from 'node:crypto';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync, spawn } from 'node:child_process';
import { renderMasteryHtml } from './render_template.mjs';
import { renderLiveTourHtml } from './render_tour_template.mjs';

function parseArgs(argv) {
  const cmd = argv[2];
  const opts = {};
  for (let i = 3; i < argv.length; i++) {
    const tok = argv[i];
    if (tok.startsWith('--')) {
      const key = tok.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) opts[key] = true;
      else { opts[key] = next; i++; }
    }
  }
  return { cmd, opts };
}

function die(msg) {
  console.error('ERROR:', msg);
  process.exit(1);
}

function readJson(p) {
  if (!fs.existsSync(p)) die(`File not found: ${p}`);
  return JSON.parse(fs.readFileSync(p, 'utf8'));
}

function readRepoLines(repoRoot, relPath, startLine, endLine) {
  const full = path.join(repoRoot, relPath);
  if (!fs.existsSync(full)) die(`Missing source file in repo: ${full}`);
  const all = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n').split('\n');
  const s = Math.max(1, Number(startLine));
  const e = Math.min(all.length, Number(endLine));
  if (!Number.isFinite(s) || !Number.isFinite(e) || s > e) {
    die(`Invalid line range ${startLine}-${endLine} for ${relPath} (total lines: ${all.length})`);
  }
  return { relPath, startLine: s, endLine: e, lines: all.slice(s - 1, e) };
}

function inferSyntax(filePath, explicit) {
  if (explicit) return explicit;
  const ext = path.extname(filePath).toLowerCase().slice(1);
  if ([
    'go', 'py', 'ts', 'tsx', 'js', 'jsx', 'mjs', 'cjs', 'rs', 'java', 'kt',
    'cpp', 'c', 'cc', 'cxx', 'h', 'hpp', 'rb', 'php', 'cs', 'swift', 'proto',
    'html', 'xml', 'vue', 'svelte', 'css', 'scss', 'less', 'sql', 'yaml', 'yml',
    'json', 'sh', 'bash', 'zsh', 'toml',
  ].includes(ext)) return ext;
  const base = path.basename(filePath).toLowerCase();
  if (base.startsWith('dockerfile') || base === 'cmakelists.txt') return 'sh';
  if (base === 'makefile' || base === 'gnumakefile' || base === 'justfile') return 'makefile';
  return 'plain';
}

function collectUniqueFileSlices(repoRoot, curriculum) {
  const fileMap = new Map();
  const addFile = (f) => {
    if (!f || f.virtualLines || f.syntax === 'tree') return;
    const syntax = inferSyntax(f.path, f.syntax);
    if (!fileMap.has(f.path)) fileMap.set(f.path, { path: f.path, syntax, lineSet: new Set() });
    const entry = fileMap.get(f.path);
    const sliced = readRepoLines(repoRoot, f.path, f.sliceStart, f.sliceEnd);
    for (let ln = sliced.startLine; ln <= sliced.endLine; ln++) entry.lineSet.add(ln);
  };
  (curriculum.stations || []).forEach((st) => (st.files || []).forEach(addFile));
  (curriculum.workbenchModules || []).forEach((m) => (m.files || []).forEach(addFile));
  return fileMap;
}

function loadAnnotationsDir(annDir) {
  const merged = {};
  if (!annDir || !fs.existsSync(annDir)) return merged;
  const files = fs.readdirSync(annDir).filter((f) => f.endsWith('.json')).sort();
  for (const bf of files) {
    const full = path.join(annDir, bf);
    let obj;
    try { obj = JSON.parse(fs.readFileSync(full, 'utf8')); }
    catch (err) { die(`Invalid JSON in annotation file ${full}: ${err.message}`); }
    for (const [filePath, lineMap] of Object.entries(obj)) {
      if (!merged[filePath]) merged[filePath] = {};
      Object.assign(merged[filePath], lineMap);
    }
  }
  return merged;
}

function mergeOverviewDossiers(curriculum, dossiersDir) {
  let hasAny = Boolean(curriculum.overviewDossiers && typeof curriculum.overviewDossiers === 'object');
  const merged = {
    dataflow: { ...(curriculum.overviewDossiers?.dataflow || {}) },
    techarch: { ...(curriculum.overviewDossiers?.techarch || {}) },
    businessflow: { ...(curriculum.overviewDossiers?.businessflow || {}) },
    layeredarch: { ...(curriculum.overviewDossiers?.layeredarch || {}) },
  };
  if (dossiersDir) {
    const dir = path.resolve(dossiersDir);
    if (!fs.existsSync(dir)) die(`Dossiers directory not found: ${dir}`);
    let loadedFiles = 0;
    for (const key of ['dataflow', 'techarch', 'businessflow', 'layeredarch']) {
      const fp = path.join(dir, `${key}.json`);
      if (!fs.existsSync(fp)) continue;
      let obj;
      try { obj = JSON.parse(fs.readFileSync(fp, 'utf8')); }
      catch (err) { die(`Invalid JSON in dossier file ${fp}: ${err.message}`); }
      if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
        die(`Dossier file ${fp} must export a top-level JSON object keyed by node ID`);
      }
      Object.assign(merged[key], obj);
      loadedFiles++;
      hasAny = true;
    }
    if (loadedFiles === 0) {
      die(`Dossiers directory "${dir}" contains none of dataflow.json, techarch.json, businessflow.json, layeredarch.json`);
    }
  }
  return hasAny ? merged : null;
}

function isNonEmptyStr(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function validateOverviewDossiers(curriculum, dossiers, { allowLegacyOverview = false, allowLegacy3Maps = false } = {}) {
  const hasLayered = Boolean(curriculum.layeredArch?.layers?.length && curriculum.layeredArch?.nodes?.length);
  const specs = [
    { name: 'dataflow', expectedIds: (curriculum.stations || []).map((s) => s.id) },
    { name: 'techarch', expectedIds: (curriculum.techArch?.components || []).map((c) => c.id) },
    { name: 'businessflow', expectedIds: (curriculum.businessFlow?.nodes || []).map((n) => n.id) },
  ];
  if (hasLayered) {
    specs.push({ name: 'layeredarch', expectedIds: (curriculum.layeredArch?.nodes || []).map((n) => n.id) });
  }
  const expectedCounts = {
    dataflow: specs[0].expectedIds.length,
    techarch: specs[1].expectedIds.length,
    businessflow: specs[2].expectedIds.length,
    layeredarch: hasLayered ? specs[3].expectedIds.length : 0,
  };
  const totalExpected = expectedCounts.dataflow + expectedCounts.techarch + expectedCounts.businessflow + expectedCounts.layeredarch;

  if (!dossiers) {
    if (allowLegacyOverview) {
      console.warn('WARNING: --allow-legacy-overview enabled; building without overviewDossiers (legacy View 1 detail bar).');
      return {
        skipped: true,
        expectedCounts,
        actualCounts: { dataflow: 0, techarch: 0, businessflow: 0, layeredarch: 0 },
        totalExpected,
        uniqueRoles: 0,
        errors: [],
      };
    }
    return {
      skipped: false,
      expectedCounts,
      actualCounts: { dataflow: 0, techarch: 0, businessflow: 0, layeredarch: 0 },
      totalExpected,
      uniqueRoles: 0,
      errors: ['Missing overviewDossiers! Provide overviewDossiers.{dataflow,techarch,businessflow,layeredarch} in curriculum.json, pass --dossiers-dir <dir>, or pass --allow-legacy-overview for legacy v5 JSON.'],
    };
  }

  const errors = [];
  if (!hasLayered && !allowLegacy3Maps && !allowLegacyOverview) {
    errors.push('Missing layeredArch (Map 4 L1–LN layered architecture)! Provide curriculum.layeredArch + overviewDossiers.layeredarch, or pass --allow-legacy-3maps for legacy v6 3-map JSON.');
  }
  const seenRoles = new Map();
  const actualCounts = { dataflow: 0, techarch: 0, businessflow: 0, layeredarch: 0 };

  for (const spec of specs) {
    const map = dossiers[spec.name];
    if (!map || typeof map !== 'object' || Array.isArray(map)) {
      errors.push(`[${spec.name}] missing object map (expected ${spec.expectedIds.length} entries)`);
      continue;
    }
    const mapKeys = Object.keys(map);
    actualCounts[spec.name] = mapKeys.length;
    const expectedSet = new Set(spec.expectedIds);
    const orphanKeys = mapKeys.filter((k) => !expectedSet.has(k));
    if (orphanKeys.length > 0) {
      errors.push(`[${spec.name}] unexpected orphan dossier key(s): ${orphanKeys.join(', ')}`);
    }
    if (mapKeys.length !== spec.expectedIds.length) {
      errors.push(`[${spec.name}] expected ${spec.expectedIds.length} entries, got ${mapKeys.length}`);
    }

    for (const id of spec.expectedIds) {
      const d = map[id];
      const tag = `${spec.name}:${id}`;
      if (!d || typeof d !== 'object') {
        errors.push(`${tag} missing dossier`);
        continue;
      }
      if (!isNonEmptyStr(d.role)) {
        errors.push(`${tag} missing role`);
      } else {
        const trimmed = d.role.trim();
        if (seenRoles.has(trimmed)) {
          errors.push(`${tag} duplicate role (conflicts with ${seenRoles.get(trimmed)})`);
        } else {
          seenRoles.set(trimmed, tag);
        }
      }
      if (!isNonEmptyStr(d.whyNeed)) errors.push(`${tag} missing whyNeed`);
      if (!Array.isArray(d.problemsSolved) || d.problemsSolved.length < 2 || d.problemsSolved.some((p) => !isNonEmptyStr(p))) {
        errors.push(`${tag} problemsSolved must have >= 2 non-empty strings`);
      }
      if (!Array.isArray(d.principles) || d.principles.length < 3) {
        errors.push(`${tag} principles must have >= 3 items`);
      } else {
        d.principles.forEach((p, idx) => {
          if (!isNonEmptyStr(p?.title) || !isNonEmptyStr(p?.detail) || !isNonEmptyStr(p?.anchor)) {
            errors.push(`${tag} principles[${idx}] missing title/detail/anchor`);
          }
        });
      }
      if (!Array.isArray(d.failureScenarios) || d.failureScenarios.length !== 2) {
        errors.push(`${tag} failureScenarios must have length 2`);
      } else {
        d.failureScenarios.forEach((f, idx) => {
          if (!['P0', 'P1'].includes(f?.severity) || !isNonEmptyStr(f?.trigger) || !isNonEmptyStr(f?.prodImpact) || !isNonEmptyStr(f?.fallbackOrCheck)) {
            errors.push(`${tag} failureScenarios[${idx}] invalid severity(P0|P1)/trigger/prodImpact/fallbackOrCheck`);
          }
        });
      }
      const io = d.io;
      if (!io || !isNonEmptyStr(io.inSummary) || !isNonEmptyStr(io.transform) || !isNonEmptyStr(io.outSummary) ||
          !Array.isArray(io.inFields) || io.inFields.length < 2 || io.inFields.some((f) => !isNonEmptyStr(f?.name) || !isNonEmptyStr(f?.type) || !isNonEmptyStr(f?.desc)) ||
          !Array.isArray(io.outFields) || io.outFields.length < 2 || io.outFields.some((f) => !isNonEmptyStr(f?.name) || !isNonEmptyStr(f?.type) || !isNonEmptyStr(f?.desc))) {
        errors.push(`${tag} invalid io contract (inSummary/transform/outSummary + >=2 valid inFields & outFields)`);
      }
      if (!Array.isArray(d.examPoints) || d.examPoints.length < 3 || d.examPoints.length > 5 || d.examPoints.some((x) => !isNonEmptyStr(x))) {
        errors.push(`${tag} examPoints must have 3-5 non-empty items`);
      }
      if (!Array.isArray(d.interviewQuestions) || d.interviewQuestions.length !== 2) {
        errors.push(`${tag} interviewQuestions must have length 2`);
      } else {
        d.interviewQuestions.forEach((qa, idx) => {
          if (!isNonEmptyStr(qa?.q) || !isNonEmptyStr(qa?.focus) || !isNonEmptyStr(qa?.a)) {
            errors.push(`${tag} interviewQuestions[${idx}] missing q/focus/a`);
          }
        });
      }
    }
  }

  if (seenRoles.size !== totalExpected) {
    errors.push(`Expected ${totalExpected} globally unique dossier role strings, got ${seenRoles.size}`);
  }

  return {
    skipped: false,
    expectedCounts,
    actualCounts,
    totalExpected,
    uniqueRoles: seenRoles.size,
    errors,
  };
}

// =========================================================================
// SUBCOMMAND 1: scan
// =========================================================================
function cmdScan(opts) {
  let repoRoot = opts.repo ? path.resolve(opts.repo) : null;
  if (opts.github) {
    const repoName = opts.github.replace(/\.git$/, '').replace(/\/+$/, '').split('/').pop() || 'repo';
    const cloneDir = path.resolve(opts['clone-dir'] || path.join(process.cwd(), repoName));
    if (!fs.existsSync(cloneDir)) {
      fs.mkdirSync(path.dirname(cloneDir), { recursive: true });
      execFileSync('git', ['clone', '--depth', '1', opts.github, cloneDir], { stdio: 'inherit' });
    }
    repoRoot = cloneDir;
  }
  if (!repoRoot || !fs.existsSync(repoRoot)) die('Provide valid --repo <path> or --github <url>');

  const IGNORE = new Set(['.git', 'node_modules', 'dist', 'build', 'target', '__pycache__', '.venv', 'venv', '.next', '.nuxt', '.archify', '.repo-mastery', 'vendor', '.idea', '.vscode']);
  const extCounts = {};
  const topDirs = {};
  const entryCandidates = [];
  let totalFiles = 0;

  function walk(dir, depth) {
    let entries;
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const ent of entries) {
      if (IGNORE.has(ent.name)) continue;
      const full = path.join(dir, ent.name);
      const rel = path.relative(repoRoot, full).replace(/\\/g, '/');
      if (ent.isDirectory()) {
        if (depth === 0) topDirs[ent.name] = { files: 0, subdirs: [] };
        else if (depth === 1) {
          const top = rel.split('/')[0];
          if (topDirs[top] && topDirs[top].subdirs.length < 25) topDirs[top].subdirs.push(ent.name);
        }
        if (depth < 5) walk(full, depth + 1);
      } else {
        totalFiles++;
        const ext = (path.extname(ent.name).toLowerCase() || '(no-ext)');
        extCounts[ext] = (extCounts[ext] || 0) + 1;
        const top = rel.includes('/') ? rel.split('/')[0] : '(root)';
        if (topDirs[top]) topDirs[top].files++;
        if (
          depth <= 3 && (
            /^(main|app|server|index|router|routes|cli|engine|pipeline|config|docker-compose|makefile|justfile|go\.mod|package\.json|pyproject\.toml|cargo\.toml|pom\.xml|build\.gradle(\.kts)?|cmakelists\.txt|gemfile|composer\.json|package\.swift|setup\.py)/i.test(ent.name) ||
            /\.csproj$/i.test(ent.name)
          )
        ) {
          entryCandidates.push(rel);
        }
      }
    }
  }
  walk(repoRoot, 0);

  let commit = '', branch = '', tag = '', remoteUrl = '';
  const gitTry = (args) => { try { return execFileSync('git', ['-C', repoRoot, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
  commit = gitTry(['rev-parse', '--short=9', 'HEAD']);
  branch = gitTry(['rev-parse', '--abbrev-ref', 'HEAD']);
  tag = gitTry(['describe', '--tags', '--abbrev=0']);
  remoteUrl = gitTry(['remote', 'get-url', 'origin']);

  let readmeHead = '';
  for (const cand of ['README.md', 'README_CN.md', 'readme.md']) {
    const p = path.join(repoRoot, cand);
    if (fs.existsSync(p)) { readmeHead = fs.readFileSync(p, 'utf8').slice(0, 2500); break; }
  }

  const langs = Object.entries(extCounts).sort((a, b) => b[1] - a[1]).slice(0, 15);
  const report = {
    repoRoot,
    repoName: path.basename(repoRoot),
    remoteUrl: remoteUrl || opts.github || '',
    branch,
    tag,
    commit,
    totalFiles,
    topExtensions: langs,
    topDirectories: topDirs,
    entryCandidates: entryCandidates.slice(0, 80),
    readmeHead,
  };

  const outPath = path.resolve(opts.output || path.join(repoRoot, '.repo-mastery', 'scan.json'));
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
  console.log(`Scan complete: ${report.repoName} (${totalFiles} files, commit=${commit || 'n/a'}) -> ${outPath}`);
}

// =========================================================================
// SUBCOMMAND 2: prepare-notes
// =========================================================================
function cmdPrepareNotes(opts) {
  const repoRoot = path.resolve(opts.repo || '.');
  const curriculum = readJson(path.resolve(opts.curriculum || die('Missing --curriculum')));
  const outDir = path.resolve(opts['out-dir'] || die('Missing --out-dir'));
  fs.mkdirSync(outDir, { recursive: true });

  const fileMap = collectUniqueFileSlices(repoRoot, curriculum);
  const files = [];
  let totalNonEmpty = 0;
  for (const [p, info] of fileMap) {
    const all = fs.readFileSync(path.join(repoRoot, p), 'utf8').replace(/\r\n/g, '\n').split('\n');
    const sorted = [...info.lineSet].sort((a, b) => a - b);
    const rows = sorted.map((ln) => ({ ln, text: all[ln - 1] ?? '' }));
    const nonEmpty = rows.filter((r) => r.text.trim().length > 0).length;
    totalNonEmpty += nonEmpty;
    files.push({ path: p, syntax: info.syntax, nonEmpty, rows });
  }
  files.sort((a, b) => b.nonEmpty - a.nonEmpty);

  const defaultBatches = Math.max(1, Math.min(8, Math.ceil(totalNonEmpty / 450)));
  const numBatches = Math.max(1, Number(opts.batches || defaultBatches));
  const batches = Array.from({ length: numBatches }, (_, i) => ({ id: i + 1, nonEmpty: 0, files: [] }));
  for (const f of files) {
    batches.sort((a, b) => a.nonEmpty - b.nonEmpty);
    batches[0].files.push(f);
    batches[0].nonEmpty += f.nonEmpty;
  }
  batches.sort((a, b) => a.id - b.id);

  const summary = [];
  for (const b of batches) {
    if (b.files.length === 0) continue;
    const bp = path.join(outDir, `batch_${b.id}.json`);
    fs.writeFileSync(bp, JSON.stringify(b, null, 2), 'utf8');
    summary.push(`batch_${b.id}: ${b.files.length} files, ${b.nonEmpty} lines`);
  }
  console.log(`Prepared ${summary.length} batches (${files.length} unique files, ${totalNonEmpty} non-empty lines) in ${outDir}`);
  summary.forEach((s) => console.log('  ' + s));
}

// =========================================================================
// SUBCOMMAND 3: verify-notes
// =========================================================================
function cmdVerifyNotes(opts) {
  const repoRoot = path.resolve(opts.repo || '.');
  const curriculum = readJson(path.resolve(opts.curriculum || die('Missing --curriculum')));
  const annDir = path.resolve(opts['annotations-dir'] || die('Missing --annotations-dir'));
  const lineNotes = loadAnnotationsDir(annDir);

  const fileMap = collectUniqueFileSlices(repoRoot, curriculum);
  let totalNonEmpty = 0;
  const missing = [];
  const nonChinese = [];
  const tooLong = [];

  for (const [p, info] of fileMap) {
    const all = fs.readFileSync(path.join(repoRoot, p), 'utf8').replace(/\r\n/g, '\n').split('\n');
    const noteMap = lineNotes[p] || {};
    for (const ln of [...info.lineSet].sort((a, b) => a - b)) {
      if ((all[ln - 1] || '').trim().length === 0) continue;
      totalNonEmpty++;
      const note = noteMap[String(ln)];
      if (!note || !String(note).trim()) {
        missing.push(`${p}:${ln}`);
      } else {
        const s = String(note).trim();
        if (!/[\u4e00-\u9fff]/.test(s)) nonChinese.push(`${p}:${ln} -> "${s}"`);
        if (s.length > 75) tooLong.push(`${p}:${ln} (len=${s.length})`);
      }
    }
  }

  const report = {
    uniqueFiles: fileMap.size,
    totalNonEmpty,
    missingCount: missing.length,
    nonChineseCount: nonChinese.length,
    tooLongCount: tooLong.length,
    missingSample: missing.slice(0, 30),
    nonChineseSample: nonChinese.slice(0, 15),
    tooLongSample: tooLong.slice(0, 15),
  };

  if (opts.output) {
    const outPath = path.resolve(opts.output);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
  }

  console.log(`Notes verification: files=${report.uniqueFiles} lines=${totalNonEmpty} MISSING=${missing.length} NON_ZH=${nonChinese.length} TOO_LONG=${tooLong.length}`);
  if (missing.length > 0) {
    console.error('Missing sample:', missing.slice(0, 15).join(', '));
    process.exit(1);
  }
}

// =========================================================================
// SUBCOMMAND 4: verify-dossiers
// =========================================================================
function cmdVerifyDossiers(opts) {
  const curriculum = readJson(path.resolve(opts.curriculum || die('Missing --curriculum')));
  const mergedDossiers = mergeOverviewDossiers(curriculum, opts['dossiers-dir']);
  const res = validateOverviewDossiers(curriculum, mergedDossiers, {
    allowLegacyOverview: false,
    allowLegacy3Maps: Boolean(opts['allow-legacy-3maps']),
  });

  const report = {
    expectedCounts: res.expectedCounts,
    actualCounts: res.actualCounts,
    totalExpected: res.totalExpected,
    uniqueRoles: res.uniqueRoles,
    errorCount: res.errors.length,
    errors: res.errors,
  };

  if (opts.output) {
    const outPath = path.resolve(opts.output);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
  }

  console.log(
    `Dossiers verification: dataflow=${res.actualCounts.dataflow}/${res.expectedCounts.dataflow} techarch=${res.actualCounts.techarch}/${res.expectedCounts.techarch} businessflow=${res.actualCounts.businessflow}/${res.expectedCounts.businessflow} layeredarch=${res.actualCounts.layeredarch}/${res.expectedCounts.layeredarch} uniqueRoles=${res.uniqueRoles}/${res.totalExpected} ERRORS=${res.errors.length}`
  );
  if (res.errors.length > 0) {
    res.errors.slice(0, 30).forEach((e) => console.error('  - ' + e));
    process.exit(1);
  }
}

// =========================================================================
// SHARED SCENARIOS LOADER, DIR-TREE MATCHER & 4-GATE VALIDATOR
// =========================================================================
function normRelPathCli(p) {
  return String(p || '').trim().replace(/\\/g, '/').replace(/^\.\//, '').replace(/\/+$/, '').toLowerCase();
}

function buildDirTreeMatcher(curriculum) {
  const mods = curriculum.workbenchModules || [];
  const treeMod = mods.find((m) => m.kind === 'tree') || (mods[0]?.files?.[0]?.syntax === 'tree' ? mods[0] : null);
  const treeFile = treeMod?.files?.[0];
  const rawLines = treeFile?.virtualLines || treeFile?.lines;
  if (!Array.isArray(rawLines) || !rawLines.length) return null;

  const exactPathToLine = new Map();
  const dirPathToLine = new Map();
  const commentHintToLine = new Map();
  const baseNameToLines = new Map();
  const dirStack = [];

  for (let i = 0; i < rawLines.length; i++) {
    const ln = i + 1;
    const raw = String(rawLines[i] || '');
    const hashIdx = raw.indexOf('#');
    const codePart = hashIdx >= 0 ? raw.slice(0, hashIdx) : raw;
    const commentPart = hashIdx >= 0 ? raw.slice(hashIdx + 1) : '';
    const m = codePart.match(/^([│├└─\s]*)(.*)$/);
    const prefix = m ? m[1] : '';
    const body = (m ? m[2] : codePart).trim();
    const isRoute = /^(GET|POST|PUT|PATCH|DELETE)\s+\//i.test(body);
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
        const parts = body.split(/\s+\/\s+/).map((x) => x.trim()).filter(Boolean);
        parts.forEach((part, pIdx) => {
          const partIsDir = part.endsWith('/');
          const clean = part.replace(/\/+$/, '');
          if (!clean) return;
          const rel = (parentDir && !clean.startsWith(parentDir + '/')) ? `${parentDir}/${clean}` : clean;
          const norm = normRelPathCli(rel);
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
      const activeDir = isDir && paths[0] ? paths[0] : (dirStack.length ? dirStack[dirStack.length - 1].path : '');
      if (activeDir && commentPart) {
        const fMatches = commentPart.match(/[A-Za-z0-9_.-]+\.(?:go|ts|tsx|js|jsx|mjs|py|rs|java|kt|cpp|c|h|rb|php|cs|swift|sql|yaml|yml|json|toml|proto|vue|svelte)/gi) || [];
        fMatches.forEach((fn) => {
          const hint = normRelPathCli(`${activeDir}/${fn}`);
          if (!commentHintToLine.has(hint)) commentHintToLine.set(hint, ln);
        });
      }
    }
  }

  return function matchPath(filePath) {
    const norm = normRelPathCli(filePath);
    if (!norm) return null;
    if (exactPathToLine.has(norm)) return { ln: exactPathToLine.get(norm), tier: 1 };
    for (const [ep, ln] of exactPathToLine.entries()) {
      if (norm.endsWith('/' + ep) || ep.endsWith('/' + norm)) return { ln, tier: 2 };
    }
    if (commentHintToLine.has(norm)) return { ln: commentHintToLine.get(norm), tier: 3 };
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
  };
}

async function loadScenariosInput(curriculum, scenariosFileOpt) {
  if (!scenariosFileOpt) {
    return { scenarios: curriculum.scenarios, source: 'inline' };
  }
  const abs = path.resolve(scenariosFileOpt);
  if (!fs.existsSync(abs)) die(`Scenarios file not found: ${abs}`);
  const ext = path.extname(abs).toLowerCase();
  if (ext === '.mjs' || ext === '.js') {
    const mod = await import(pathToFileURL(abs).href);
    const arr = Array.isArray(mod.default)
      ? mod.default
      : (Array.isArray(mod.SCENARIOS) ? mod.SCENARIOS : Object.values(mod).find(Array.isArray));
    if (!Array.isArray(arr)) {
      die(`Scenarios module "${abs}" must export an array (default export, SCENARIOS, or named array export).`);
    }
    return { scenarios: arr, source: abs };
  }
  const parsed = readJson(abs);
  const arr = Array.isArray(parsed) ? parsed : parsed?.scenarios;
  if (!Array.isArray(arr)) {
    die(`Scenarios JSON "${abs}" must be a JSON array or an object with a "scenarios" array.`);
  }
  return { scenarios: arr, source: abs };
}

function countOverviewReturnEdges(c) {
  return [
    ...(c.dataFlow?.flows || []),
    ...(c.techArch?.connections || []),
    ...(c.businessFlow?.edges || []),
    ...(c.layeredArch?.edges || []),
  ].filter((e) => isNonEmptyStr(e?.returnLabel)).length;
}

function validateScenariosSuite(c, scenarios, { allowLegacyScenarios = false } = {}) {
  const VALID_DIFF_OPS = new Set(['add', 'mod', 'guard', 'ret']);
  const normPayload = (s) => String(s || '').replace(/\r\n/g, '\n').trim();
  const returnEdges = countOverviewReturnEdges(c);
  const stationCount = (c.stations || []).length;
  const isLargeRepo = stationCount >= 8;
  const minPrimarySteps = isLargeRepo ? 6 : 3;
  const minPrimaryDrills = isLargeRepo ? 2 : 1;
  const minReturnEdges = isLargeRepo ? 3 : 1;

  const wbModNodes = new Map();
  for (const wm of (c.workbenchModules || [])) {
    if (isNonEmptyStr(wm?.id)) {
      wbModNodes.set(wm.id, new Set((wm.nodes || []).map((n) => n.id).filter(Boolean)));
    }
  }
  const stStepIds = new Map();
  for (const st of (c.stations || [])) {
    if (isNonEmptyStr(st?.id)) {
      stStepIds.set(st.id, new Set((st.steps || []).map((s) => s.id).filter(Boolean)));
    }
  }
  const dirMatcher = buildDirTreeMatcher(c);

  const errors = [];
  const stats = {
    scenarioCount: 0,
    totalSteps: 0,
    drillSteps: 0,
    returnEdges,
    minReturnEdges,
    dirTreeChecked: 0,
    dirTreeHits: 0,
    skipped: false,
  };

  if (scenarios === undefined) {
    if (allowLegacyScenarios) {
      stats.skipped = true;
      return { errors, stats };
    }
    errors.push(
      'curriculum.json missing required "scenarios" (end-to-end zero-skip walkthrough with verbatim Input=prev.Output handoff, sub-module drillTarget, and sourcePath directory sync). Author inline or pass --scenarios-file <file.json|mjs>, or --allow-legacy-scenarios for legacy JSON.'
    );
    return { errors, stats };
  }

  if (!Array.isArray(scenarios) || !scenarios.length) {
    errors.push('"scenarios" must be a non-empty array (at least 1 real-world scenario).');
    return { errors, stats };
  }

  stats.scenarioCount = scenarios.length;
  for (let scIdx = 0; scIdx < scenarios.length; scIdx++) {
    const sc = scenarios[scIdx];
    const reqSteps = (scIdx === 0 && !allowLegacyScenarios) ? minPrimarySteps : 3;
    const reqDrills = (scIdx === 0 && !allowLegacyScenarios) ? minPrimaryDrills : (allowLegacyScenarios ? 0 : 1);
    if (!isNonEmptyStr(sc?.id) || !isNonEmptyStr(sc?.title) || !Array.isArray(sc?.steps)) {
      errors.push(`Scenario #${scIdx + 1} missing required id, title, or steps[] array.`);
      continue;
    }
    if (sc.steps.length < reqSteps) {
      errors.push(
        `Scenario "${sc.id}" has only ${sc.steps.length} step(s); requires >= ${reqSteps} steps${isLargeRepo && scIdx === 0 ? ` (repo has ${stationCount} stations — decompose complex modules with zero skipped steps)` : ''}.`
      );
    }

    let scDrills = 0;
    for (let si = 0; si < sc.steps.length; si++) {
      const stp = sc.steps[si];
      stats.totalSteps++;
      const stepTag = `Scenario "${sc.id}" step #${si + 1} ("${stp?.title || ''}")`;
      if (!isNonEmptyStr(stp?.title) || !isNonEmptyStr(stp?.inPayload) || !isNonEmptyStr(stp?.outPayload)) {
        errors.push(`${stepTag} missing required title/inPayload/outPayload.`);
      }
      if (!Array.isArray(stp?.diffs) || !stp.diffs.length) {
        errors.push(`${stepTag} must provide at least 1 structured diff entry in diffs[] ({ op, field, note }).`);
      } else {
        for (const df of stp.diffs) {
          if (!VALID_DIFF_OPS.has(String(df?.op || '').toLowerCase()) || !isNonEmptyStr(df?.field) || !isNonEmptyStr(df?.note)) {
            errors.push(`${stepTag} has invalid diff entry (op must be add|mod|guard|ret with non-empty field & note).`);
          }
        }
      }
      if (!isNonEmptyStr(stp?.sourcePath)) {
        errors.push(`${stepTag} missing required sourcePath for right-side panoramic directory sync.`);
      } else if (dirMatcher) {
        stats.dirTreeChecked++;
        const hit = dirMatcher(stp.sourcePath);
        if (hit) {
          stats.dirTreeHits++;
        } else if (!allowLegacyScenarios) {
          errors.push(
            `${stepTag} sourcePath "${stp.sourcePath}" did not match any entry in workbenchModules[0] (dir_tree.virtualLines) — add this file/dir to dir_tree or fix sourcePath so right-side panoramic directory sync never misses.`
          );
        }
      }

      // Gate 1: Strict verbatim Output->Input handoff continuity
      if (si > 0 && !allowLegacyScenarios && isNonEmptyStr(stp?.inPayload) && isNonEmptyStr(sc.steps[si - 1]?.outPayload)) {
        const prev = sc.steps[si - 1];
        const prevOut = normPayload(prev.outPayload);
        const curIn = normPayload(stp.inPayload);
        if (prevOut !== curIn) {
          errors.push(
            `Scenario "${sc.id}" breaks strict handoff continuity between Step #${si} ("${prev.title}") outPayload and Step #${si + 1} ("${stp.title}") inPayload! Every consecutive step's inPayload MUST verbatim-match the previous step's outPayload.\n    Prev outPayload: ${prevOut.slice(0, 120).replace(/\n/g, ' ')}\n    Curr inPayload : ${curIn.slice(0, 120).replace(/\n/g, ' ')}`
          );
        }
      }

      // Gate 2: Validate sub-module drillTarget
      if (stp.drillTarget !== undefined && stp.drillTarget !== null) {
        const dt = stp.drillTarget;
        const v = String(dt?.view || '');
        let validDt = false;
        if (v === 'workbench') {
          if (!isNonEmptyStr(dt.moduleId) || !wbModNodes.has(dt.moduleId)) {
            errors.push(`${stepTag} drillTarget.moduleId "${dt?.moduleId || ''}" not found in workbenchModules.`);
          } else if (dt.nodeId && !wbModNodes.get(dt.moduleId).has(dt.nodeId)) {
            errors.push(`${stepTag} drillTarget.nodeId "${dt.nodeId}" not found in workbenchModules["${dt.moduleId}"].nodes.`);
          } else {
            validDt = true;
          }
        } else if (v === 'station') {
          if (!isNonEmptyStr(dt.stationId) || !stStepIds.has(dt.stationId)) {
            errors.push(`${stepTag} drillTarget.stationId "${dt?.stationId || ''}" not found in stations.`);
          } else if (dt.stepId && !stStepIds.get(dt.stationId).has(dt.stepId)) {
            errors.push(`${stepTag} drillTarget.stepId "${dt.stepId}" not found in station "${dt.stationId}".steps.`);
          } else {
            validDt = true;
          }
        } else {
          errors.push(`${stepTag} has invalid drillTarget.view "${v}" (allowed: workbench | station).`);
        }
        if (validDt) {
          scDrills++;
          stats.drillSteps++;
        }
      }
    }

    if (!allowLegacyScenarios && scDrills < reqDrills) {
      errors.push(
        `Scenario "${sc.id}" has only ${scDrills} sub-module drillTarget step(s); requires >= ${reqDrills} so complex module internals seamlessly drill into View 3 sub-flowcharts or View 2 stations.`
      );
    }
  }

  // Gate 3: Bidirectional returnLabel floor across the 4 overview maps
  if (!allowLegacyScenarios && returnEdges < minReturnEdges) {
    errors.push(
      `Overview maps declare only ${returnEdges} bidirectional returnLabel edge(s); requires >= ${minReturnEdges} across the 4 overview maps so synchronous request-return flows render explicit emerald ↩ return tracks.`
    );
  }

  return { errors, stats };
}

// =========================================================================
// SUBCOMMAND 5: verify-scenarios
// =========================================================================
async function cmdVerifyScenarios(opts) {
  const curriculum = readJson(path.resolve(opts.curriculum || die('Missing --curriculum')));
  const { scenarios, source } = await loadScenariosInput(curriculum, opts['scenarios-file']);
  const allowLegacyScenarios = Boolean(opts['allow-legacy-scenarios']);
  const res = validateScenariosSuite(curriculum, scenarios, { allowLegacyScenarios });

  const report = {
    source,
    ...res.stats,
    errorCount: res.errors.length,
    errors: res.errors,
  };

  if (opts.output) {
    const outPath = path.resolve(opts.output);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
  }

  console.log(
    `Scenarios verification: scenarios=${res.stats.scenarioCount} steps=${res.stats.totalSteps} drillDowns=${res.stats.drillSteps} returnEdges=${res.stats.returnEdges} dirHits=${res.stats.dirTreeHits}/${res.stats.dirTreeChecked} ERRORS=${res.errors.length}`
  );
  if (res.errors.length > 0) {
    res.errors.slice(0, 30).forEach((e) => console.error('  - ' + e));
    process.exit(1);
  }
}

// =========================================================================
// SUBCOMMAND 5: build
// =========================================================================
function validateCurriculumSchema(c, { allowLegacy3Maps = false, allowLegacyOverview = false, allowLegacyScenarios = false } = {}) {
  const req = ['meta', 'stages', 'flows', 'techArch', 'dataFlow', 'businessFlow', 'stations', 'workbenchModules', 'pitch', 'skipGuide', 'exam'];
  for (const k of req) if (!c[k]) die(`curriculum.json missing required top-level key: "${k}"`);
  if (!c.stations.length) die('curriculum.json has 0 stations');
  const stationIdSet = new Set(c.stations.map((s) => s.id));
  if (!c.layeredArch) {
    if (!allowLegacy3Maps && !allowLegacyOverview) {
      die('curriculum.json missing required top-level key: "layeredArch" (Map 4 L1–LN layered architecture). Provide layeredArch or pass --allow-legacy-3maps for legacy 3-map JSON.');
    }
  } else {
    const la = c.layeredArch;
    if (!Array.isArray(la.layers) || la.layers.length < 2) die('layeredArch.layers must contain at least 2 layers (e.g. L1..LN)');
    if (!Array.isArray(la.nodes) || la.nodes.length < 2) die('layeredArch.nodes must contain at least 2 nodes');
    const layerIds = new Set();
    for (const ly of la.layers) {
      if (!isNonEmptyStr(ly?.id) || !isNonEmptyStr(ly?.label)) die(`layeredArch layer missing id/label: ${JSON.stringify(ly)}`);
      if (layerIds.has(ly.id)) die(`layeredArch duplicate layer id: ${ly.id}`);
      layerIds.add(ly.id);
    }
    const nodeIds = new Set();
    for (const n of la.nodes) {
      if (!isNonEmptyStr(n?.id) || !isNonEmptyStr(n?.label)) die(`layeredArch node missing id/label: ${JSON.stringify(n)}`);
      if (!layerIds.has(n.layerId)) die(`layeredArch node "${n.id}" references unknown layerId "${n.layerId}"`);
      if (nodeIds.has(n.id)) die(`layeredArch duplicate node id: ${n.id}`);
      nodeIds.add(n.id);
    }
    for (const e of (la.edges || [])) {
      if (!nodeIds.has(e.from) || !nodeIds.has(e.to)) {
        die(`layeredArch edge "${e.id || ''}" references unknown node(s): ${e.from} -> ${e.to}`);
      }
    }
    for (const [nid, info] of Object.entries(la.nodeToLearn || {})) {
      if (info?.stationId && !stationIdSet.has(info.stationId)) {
        die(`layeredArch.nodeToLearn["${nid}"] references unknown stationId "${info.stationId}"`);
      }
    }
  }
  const VALID_EXEC_MODES = new Set(['sync', 'async', 'parallel', 'conditional']);
  const validateExecEdges = (edges, mapName) => {
    for (const e of (edges || [])) {
      if (e.execMode !== undefined && !VALID_EXEC_MODES.has(String(e.execMode).toLowerCase())) {
        die(`${mapName} edge "${e.id || `${e.from}->${e.to}`}" has invalid execMode "${e.execMode}" (allowed: sync | async | parallel | conditional)`);
      }
      if (e.seq !== undefined && (!Number.isInteger(e.seq) || e.seq < 1)) {
        die(`${mapName} edge "${e.id || `${e.from}->${e.to}`}" has invalid seq "${e.seq}" (must be positive integer >= 1)`);
      }
      if (e.returnLabel !== undefined && typeof e.returnLabel !== 'string') {
        die(`${mapName} edge "${e.id || `${e.from}->${e.to}`}" has non-string returnLabel`);
      }
    }
  };
  validateExecEdges(c.dataFlow?.flows, 'dataFlow.flows');
  validateExecEdges(c.techArch?.connections, 'techArch.connections');
  validateExecEdges(c.businessFlow?.edges, 'businessFlow.edges');
  if (c.layeredArch) validateExecEdges(c.layeredArch.edges, 'layeredArch.edges');

  const scRes = validateScenariosSuite(c, c.scenarios, {
    allowLegacyScenarios: allowLegacyScenarios || allowLegacyOverview || allowLegacy3Maps,
  });
  if (scRes.errors.length > 0) {
    scRes.errors.slice(0, 20).forEach((e) => console.error('  SCENARIO ERR:', e));
    die(`Build blocked: ${scRes.errors.length} scenario continuity/quality gate error(s).`);
  }

  for (const st of c.stations) {
    if (!st.whyBlock?.painPoint || !st.whyBlock?.analogy || !st.whyBlock?.avoidRabbitHole) {
      die(`Station ${st.id} missing required whyBlock.{painPoint, analogy, avoidRabbitHole}`);
    }
    const io = st.ioContract;
    if (!io?.inType || !io?.inFields?.length || !io?.inSample || !io?.transformSteps?.length || !io?.outType || !io?.outFields?.length || !io?.outSample) {
      die(`Station ${st.id} missing required ioContract fields (inType/inFields/inSample/transformSteps/outType/outFields/outSample)`);
    }
    if (!st.steps?.length) die(`Station ${st.id} has 0 micro-flow steps`);
    if (!st.quiz?.question || !st.quiz?.options?.length) die(`Station ${st.id} missing quiz`);
  }
}

async function cmdBuild(opts) {
  const repoRoot = path.resolve(opts.repo || '.');
  const curriculum = readJson(path.resolve(opts.curriculum || die('Missing --curriculum')));
  const annDir = path.resolve(opts['annotations-dir'] || die('Missing --annotations-dir'));
  const outputHtml = path.resolve(opts.output || die('Missing --output'));

  if (fs.existsSync(outputHtml) && !opts.force) {
    die(`Refusing to overwrite existing HTML "${outputHtml}" (version preservation rule!). Use a new versioned filename (e.g. -v2.html) or pass --force.`);
  }

  if (opts['scenarios-file']) {
    const loadedSc = await loadScenariosInput(curriculum, opts['scenarios-file']);
    curriculum.scenarios = loadedSc.scenarios;
  }
  if (opts['live-tour-href']) {
    curriculum.meta = { ...(curriculum.meta || {}), liveTourHref: opts['live-tour-href'] };
  }

  const allowLegacyOverview = Boolean(opts['allow-legacy-overview']);
  const allowLegacy3Maps = Boolean(opts['allow-legacy-3maps']);
  const allowLegacyScenarios = Boolean(opts['allow-legacy-scenarios']);
  validateCurriculumSchema(curriculum, { allowLegacy3Maps, allowLegacyOverview, allowLegacyScenarios });
  const mergedDossiers = mergeOverviewDossiers(curriculum, opts['dossiers-dir']);
  const dossierRes = validateOverviewDossiers(curriculum, mergedDossiers, {
    allowLegacyOverview,
    allowLegacy3Maps,
  });
  if (dossierRes.errors.length > 0) {
    dossierRes.errors.slice(0, 30).forEach((e) => console.error('  DOSSIER ERR:', e));
    die(`Build blocked: ${dossierRes.errors.length} overviewDossiers validation error(s).`);
  }

  const lineNotes = loadAnnotationsDir(annDir);

  // Hydrate all Stations with real verbatim repo code
  const hydratedStations = curriculum.stations.map((st) => ({
    ...st,
    files: (st.files || []).map((f) => ({
      ...f,
      syntax: inferSyntax(f.path, f.syntax),
      ...readRepoLines(repoRoot, f.path, f.sliceStart, f.sliceEnd),
    })),
  }));

  // Hydrate all Workbench modules
  const hydratedWorkbench = curriculum.workbenchModules.map((mod) => ({
    ...mod,
    files: (mod.files || []).map((f) =>
      f.virtualLines
        ? { ...f, relPath: f.path, syntax: f.syntax || 'tree', startLine: 1, endLine: f.virtualLines.length, lines: f.virtualLines }
        : { ...f, syntax: inferSyntax(f.path, f.syntax), ...readRepoLines(repoRoot, f.path, f.sliceStart, f.sliceEnd) }
    ),
  }));

  // Strictly enforce 100% per-line Chinese annotation coverage before rendering
  let checkedLines = 0;
  const missing = [];
  const checkFile = (f) => {
    if (f.syntax === 'tree' || f.virtualLines) return;
    const noteMap = lineNotes[f.path] || {};
    for (let i = 0; i < f.lines.length; i++) {
      const ln = f.startLine + i;
      if ((f.lines[i] || '').trim().length === 0) continue;
      checkedLines++;
      if (!noteMap[String(ln)] || !String(noteMap[String(ln)]).trim()) {
        missing.push(`${f.path}:${ln}`);
      }
    }
  };
  hydratedStations.forEach((st) => st.files.forEach(checkFile));
  hydratedWorkbench.forEach((m) => m.files.forEach(checkFile));
  if (missing.length > 0) {
    die(`Build blocked: ${missing.length} non-empty code lines lack Chinese annotations! First 10: ${missing.slice(0, 10).join(', ')}`);
  }

  const PAYLOAD = {
    ...curriculum,
    stations: hydratedStations,
    workbenchModules: hydratedWorkbench,
    lineNotes,
  };
  if (mergedDossiers) PAYLOAD.overviewDossiers = mergedDossiers;
  else delete PAYLOAD.overviewDossiers;

  const html = renderMasteryHtml(PAYLOAD);
  fs.mkdirSync(path.dirname(outputHtml), { recursive: true });
  fs.writeFileSync(outputHtml, html, 'utf8');
  console.log(`Generated: ${outputHtml} (${Buffer.byteLength(html, 'utf8')} bytes)`);
  const laSummary = curriculum.layeredArch?.nodes?.length
    ? ` | LayeredArch=${curriculum.layeredArch.layers.length} layers/${curriculum.layeredArch.nodes.length} nodes`
    : '';
  const scList = Array.isArray(curriculum.scenarios) ? curriculum.scenarios : [];
  const scSteps = scList.reduce((acc, s) => acc + (s.steps?.length || 0), 0);
  const drillSteps = scList.reduce((acc, s) => acc + (s.steps || []).filter((st) => Boolean(st?.drillTarget)).length, 0);
  const retEdges = [
    ...(curriculum.dataFlow?.flows || []),
    ...(curriculum.techArch?.connections || []),
    ...(curriculum.businessFlow?.edges || []),
    ...(curriculum.layeredArch?.edges || []),
  ].filter((e) => isNonEmptyStr(e?.returnLabel)).length;
  console.log(
    `Summary: DataFlow=${hydratedStations.length} stations | TechArch=${curriculum.techArch.components.length} comps | BusinessFlow=${curriculum.businessFlow.nodes.length} nodes${laSummary} | Dossiers=${dossierRes.skipped ? 'legacy' : dossierRes.totalExpected} | Scenarios=${scList.length} (${scSteps} steps, ${drillSteps} drill-downs) | ReturnEdges=${retEdges} | Workbench=${hydratedWorkbench.length} views | AnnotatedLines=${checkedLines} (100%)`
  );
}

// =========================================================================
// SUBCOMMAND 5: verify-html (Headless Edge/Chrome CDP)
// =========================================================================
function findBrowserBinary() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/snap/bin/chromium',
    '/usr/bin/microsoft-edge',
  ].filter(Boolean);
  for (const p of candidates) if (fs.existsSync(p)) return p;
  const locator = process.platform === 'win32' ? 'where' : 'which';
  for (const cmd of ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'msedge']) {
    try {
      const out = execFileSync(locator, [cmd], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim().split(/\r?\n/)[0];
      if (out && fs.existsSync(out)) return out;
    } catch {}
  }
  die('Could not locate Headless Edge/Chrome binary. Set CHROME_PATH env var.');
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function resolveFreePort(preferredPort) {
  const tryListen = (p) => new Promise((resolve, reject) => {
    const srv = net.createServer();
    srv.unref();
    srv.on('error', reject);
    srv.listen(p, '127.0.0.1', () => {
      const addr = srv.address();
      const bound = typeof addr === 'object' && addr ? addr.port : p;
      srv.close(() => resolve(bound));
    });
  });
  try {
    return await tryListen(preferredPort);
  } catch {
    return await tryListen(0);
  }
}

async function waitForCdp(port, retries = 100) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      if (res.ok) {
        const list = await res.json();
        const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) return page;
      }
    } catch {}
    await sleep(250);
  }
  throw new Error('CDP endpoint did not become ready');
}

// Zero-dependency RFC 6455 WebSocket client fallback for Node 20.x where global WebSocket is unflagged only in >= 21/22
class MinimalWebSocket {
  constructor(wsUrl) {
    const u = new URL(wsUrl);
    const host = u.hostname || '127.0.0.1';
    const port = Number(u.port || (u.protocol === 'wss:' ? 443 : 80));
    const reqPath = (u.pathname || '/') + (u.search || '');
    const wsKey = crypto.randomBytes(16).toString('base64');
    this.listeners = new Map();
    this.buf = Buffer.alloc(0);
    this.handshaked = false;
    this.fragChunks = [];
    this.closed = false;

    this.sock = net.createConnection({ host, port });
    this.sock.on('connect', () => {
      const req = [
        `GET ${reqPath} HTTP/1.1`,
        `Host: ${host}:${port}`,
        'Upgrade: websocket',
        'Connection: Upgrade',
        `Sec-WebSocket-Key: ${wsKey}`,
        'Sec-WebSocket-Version: 13',
        '',
        '',
      ].join('\r\n');
      this.sock.write(req);
    });
    this.sock.on('error', (err) => this._emit('error', err));
    this.sock.on('data', (chunk) => {
      this.buf = Buffer.concat([this.buf, chunk]);
      if (!this.handshaked) {
        const idx = this.buf.indexOf('\r\n\r\n');
        if (idx < 0) return;
        const head = this.buf.subarray(0, idx).toString('utf8');
        if (!/^HTTP\/1\.[01]\s+101\b/i.test(head)) {
          this._emit('error', new Error(`WebSocket handshake failed: ${head.split('\r\n')[0]}`));
          this.close();
          return;
        }
        this.buf = Buffer.from(this.buf.subarray(idx + 4));
        this.handshaked = true;
        this._emit('open', {});
      }
      this._drainFrames();
    });
  }
  addEventListener(type, fn) {
    if (!this.listeners.has(type)) this.listeners.set(type, []);
    this.listeners.get(type).push(fn);
  }
  _emit(type, evt) {
    for (const fn of this.listeners.get(type) || []) fn(evt);
  }
  _drainFrames() {
    while (this.buf.length >= 2) {
      const b0 = this.buf[0];
      const b1 = this.buf[1];
      const fin = (b0 & 0x80) !== 0;
      const opcode = b0 & 0x0f;
      const masked = (b1 & 0x80) !== 0;
      let len = b1 & 0x7f;
      let offset = 2;
      if (len === 126) {
        if (this.buf.length < 4) break;
        len = this.buf.readUInt16BE(2);
        offset = 4;
      } else if (len === 127) {
        if (this.buf.length < 10) break;
        len = Number(this.buf.readBigUInt64BE(2));
        offset = 10;
      }
      let mask = null;
      if (masked) {
        if (this.buf.length < offset + 4) break;
        mask = this.buf.subarray(offset, offset + 4);
        offset += 4;
      }
      if (this.buf.length < offset + len) break;
      const payload = Buffer.from(this.buf.subarray(offset, offset + len));
      if (mask) for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i & 3];
      this.buf = Buffer.from(this.buf.subarray(offset + len));

      if (opcode === 0x8) {
        this.close();
        return;
      }
      if (opcode === 0x9) {
        this._sendFrame(0x0a, payload);
        continue;
      }
      if (opcode === 0xa) continue;
      if (opcode === 0x1 || opcode === 0x2) {
        this.fragChunks = [payload];
        if (fin) {
          const full = Buffer.concat(this.fragChunks);
          this.fragChunks = [];
          this._emit('message', { data: full.toString('utf8') });
        }
      } else if (opcode === 0x0) {
        this.fragChunks.push(payload);
        if (fin) {
          const full = Buffer.concat(this.fragChunks);
          this.fragChunks = [];
          this._emit('message', { data: full.toString('utf8') });
        }
      }
    }
  }
  _sendFrame(opcode, rawPayload) {
    if (this.closed) return;
    const payload = Buffer.isBuffer(rawPayload) ? rawPayload : Buffer.from(String(rawPayload), 'utf8');
    const len = payload.length;
    const hdrLen = len < 126 ? 2 : (len <= 65535 ? 4 : 10);
    const frame = Buffer.allocUnsafe(hdrLen + 4 + len);
    frame[0] = 0x80 | (opcode & 0x0f);
    if (len < 126) {
      frame[1] = 0x80 | len;
    } else if (len <= 65535) {
      frame[1] = 0x80 | 126;
      frame.writeUInt16BE(len, 2);
    } else {
      frame[1] = 0x80 | 127;
      frame.writeBigUInt64BE(BigInt(len), 2);
    }
    const mask = crypto.randomBytes(4);
    mask.copy(frame, hdrLen);
    for (let i = 0; i < len; i++) frame[hdrLen + 4 + i] = payload[i] ^ mask[i & 3];
    this.sock.write(frame);
  }
  send(data) {
    this._sendFrame(0x1, Buffer.from(String(data), 'utf8'));
  }
  close() {
    if (this.closed) return;
    this.closed = true;
    try { this.sock.end(); this.sock.destroy(); } catch {}
  }
}

class CdpClient {
  constructor(wsUrl) {
    this.ws = (typeof globalThis.WebSocket === 'function' && !process.env.FORCE_MINIMAL_WS)
      ? new globalThis.WebSocket(wsUrl)
      : new MinimalWebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.consoleErrors = [];
    this.ready = new Promise((resolve, reject) => {
      this.ws.addEventListener('open', resolve);
      this.ws.addEventListener('error', reject);
    });
    this.ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(evt.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        const ex = msg.params.exceptionDetails;
        this.consoleErrors.push(`EXCEPTION: ${ex.text} ${ex.exception?.description || ''}`);
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        this.consoleErrors.push(`CONSOLE.ERROR: ${msg.params.args.map((a) => a.value ?? a.description).join(' ')}`);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expr) {
    const res = await this.send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true });
    if (res.exceptionDetails) throw new Error(`Eval error: ${res.exceptionDetails.text} ${res.exceptionDetails.exception?.description || ''}`);
    return res.result?.value;
  }
  async shot(outPath) {
    const res = await this.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(outPath, Buffer.from(res.data, 'base64'));
  }
  close() { try { this.ws.close(); } catch {} }
}

const INSPECT_SVG_JS = `
function inspectSvgOverflow(svgSelector, label) {
  const svg = document.querySelector(svgSelector);
  if (!svg) return { label, missing: true, issues: ['SVG not found: ' + svgSelector], nodeCount: 0 };
  const issues = [];
  const nodes = svg.querySelectorAll('g.arch-node');
  nodes.forEach((g) => {
    const box = g.querySelector('rect.node-box');
    if (!box) return;
    const bw = parseFloat(box.getAttribute('width'));
    const title = g.querySelector('text.node-title');
    const sub = g.querySelector('text.node-sub');
    const chip = g.querySelector('text.node-src-chip');
    const tagBg = g.querySelector('rect.node-tag-bg');
    const tagTx = g.querySelector('text.node-tag-tx');
    const nid = g.dataset.stid || g.dataset.compId || g.dataset.bizId || g.dataset.laId || g.dataset.stepId || g.dataset.nodeId || title?.textContent || '?';

    if (title) {
      const tb = title.getBBox();
      if (tb.x + tb.width > bw - 4) issues.push(nid + ': title overflow right "' + title.textContent + '"');
      if (tagBg) {
        const rb = tagBg.getBBox();
        const sameRow = !(tb.y + tb.height < rb.y || rb.y + rb.height < tb.y);
        if (sameRow && tb.x + tb.width > rb.x - 4) issues.push(nid + ': title collides tagBg "' + title.textContent + '"');
      }
    }
    if (sub) {
      const sb = sub.getBBox();
      if (sb.x + sb.width > bw - 4) issues.push(nid + ': sub overflow right "' + sub.textContent + '"');
    }
    if (chip && tagBg) {
      const cb = chip.getBBox();
      const rb = tagBg.getBBox();
      const sameRow = !(cb.y + cb.height < rb.y || rb.y + rb.height < cb.y);
      if (sameRow && cb.x + cb.width > rb.x - 3) issues.push(nid + ': chip collides tagBg "' + chip.textContent + '" vs "' + (tagTx?.textContent || '') + '"');
    }
    if (tagBg && tagTx) {
      const rb = tagBg.getBBox();
      const ttb = tagTx.getBBox();
      if (ttb.width > rb.width - 2) issues.push(nid + ': tagTx wider than tagBg "' + tagTx.textContent + '"');
    }
  });
  return { label, nodeCount: nodes.length, issues };
}
`;

async function cmdVerifyHtml(opts) {
  const htmlPath = path.resolve(opts.html || die('Missing --html'));
  if (!fs.existsSync(htmlPath)) die(`HTML not found: ${htmlPath}`);
  const shotsDir = path.resolve(opts['shots-dir'] || path.join(path.dirname(htmlPath), 'screenshots'));
  fs.mkdirSync(shotsDir, { recursive: true });
  const port = await resolveFreePort(Number(opts.port || 9345));
  const browserBin = findBrowserBinary();
  const profileDir = path.join(os.tmpdir(), `repo_mastery_cdp_profile_${port}_${process.pid}`);
  fs.rmSync(profileDir, { recursive: true, force: true });

  const browserArgs = [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--disable-background-networking', '--disable-component-update', '--disable-sync',
    '--disable-extensions', '--no-proxy-server',
    `--remote-debugging-port=${port}`, `--user-data-dir=${profileDir}`, '--window-size=1440,920',
  ];
  if (process.platform === 'linux') browserArgs.push('--no-sandbox', '--disable-dev-shm-usage');
  browserArgs.push('about:blank');

  const proc = spawn(browserBin, browserArgs, { stdio: 'ignore' });

  let cdp;
  const issues = [];
  const shots = [];
  try {
    const page = await waitForCdp(port);
    cdp = new CdpClient(page.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 920, deviceScaleFactor: 1, mobile: false });

    const fileUrl = 'file:///' + htmlPath.replace(/\\/g, '/');
    await cdp.send('Page.navigate', { url: fileUrl });
    await sleep(450);
    for (let i = 0; i < 40; i++) {
      try {
        if (await cdp.eval(`typeof DATA !== 'undefined' && Boolean(document.querySelector('#dfBlueprintSvg'))`)) break;
      } catch {}
      await sleep(150);
    }
    await cdp.eval('localStorage.clear(); location.reload();');
    await sleep(550);
    for (let i = 0; i < 40; i++) {
      try {
        if (await cdp.eval(`typeof DATA !== 'undefined' && Boolean(document.querySelector('#dfBlueprintSvg g.arch-node'))`)) break;
      } catch {}
      await sleep(150);
    }
    await cdp.eval(INSPECT_SVG_JS);

    const checkSvg = async (sel, label) => {
      const r = await cdp.eval(`inspectSvgOverflow(${JSON.stringify(sel)}, ${JSON.stringify(label)})`);
      if (r.issues.length) issues.push(...r.issues.map((x) => `[${label}] ${x}`));
      return r;
    };
    const saveShot = async (name) => {
      const p = path.join(shotsDir, name);
      await cdp.shot(p);
      shots.push(p);
    };

    // 1. Overview Maps (3 or 4) + Dossier Deck / Fullscreen Modal / Anti-misclick / Topology Highlighting
    const hasLayeredArch = await cdp.eval(`Boolean(DATA.layeredArch?.layers?.length && DATA.layeredArch?.nodes?.length)`);
    const hasDossiers = await cdp.eval(`Boolean(DATA.overviewDossiers && DATA.overviewDossiers.dataflow && DATA.overviewDossiers.techarch && DATA.overviewDossiers.businessflow)`);
    const stationIds = await cdp.eval(`(DATA.stations || []).map(s => s.id)`);
    const dfRes = await checkSvg('#dfBlueprintSvg', 'Map1:DataFlow');
    await saveShot('shot_01_dark_dataflow.png');

    let dossierChecks = { enabled: hasDossiers, passed: 0, total: 0 };
    const recordCheck = (ok, errMsg) => {
      dossierChecks.total++;
      if (ok) dossierChecks.passed++;
      else issues.push(errMsg);
    };

    if (hasDossiers) {
      // Check Map 1 bottom-left chips say "单击看详解" and adjacent highlighting works
      const dfUiRes = await cdp.eval(`(() => {
        const chips = [...document.querySelectorAll('#dfBlueprintSvg .node-src-chip')].map(el => el.textContent.trim());
        const allChipsOk = chips.length > 0 && chips.every(c => c === '单击看详解');
        const selSt = getStation(ui.selectedDfStationId);
        const selDfId = selSt ? selSt.dfNodeId : null;
        const flows = DATA.dataFlow?.flows || [];
        const adj = new Set(selDfId ? [selDfId] : []);
        let hasAdjEdge = false, hasUnrelEdge = false;
        flows.forEach(fl => {
          if (selDfId && (fl.from === selDfId || fl.to === selDfId)) {
            hasAdjEdge = true; adj.add(fl.from); adj.add(fl.to);
          } else {
            hasUnrelEdge = true;
          }
        });
        const hasUnrelNode = (DATA.stations || []).some(s => !adj.has(s.dfNodeId));
        const actEdgeCnt = document.querySelectorAll('#dfBlueprintSvg .arch-edge.active').length;
        const dimEdgeCnt = document.querySelectorAll('#dfBlueprintSvg .arch-edge.dimmed').length;
        const dimNodeCnt = document.querySelectorAll('#dfBlueprintSvg .arch-node.dimmed').length;
        const hlOk = (!hasAdjEdge || actEdgeCnt > 0) && (!hasUnrelEdge || dimEdgeCnt > 0) && (!hasUnrelNode || dimNodeCnt > 0);
        return { allChipsOk, hlOk, actEdgeCnt, dimEdgeCnt, dimNodeCnt };
      })()`);
      recordCheck(dfUiRes.allChipsOk, 'Map1:DataFlow node-src-chip should all be "单击看详解"');
      recordCheck(dfUiRes.hlOk, `Map1:DataFlow adjacent edge/node highlight check failed: ${JSON.stringify(dfUiRes)}`);

      // Anti-misclick on Map 1 (2 single-clicks keep ui.view === 'overview' and render 5 dossier cards)
      const dfClickRes = await cdp.eval(`(() => {
        const sid = ${JSON.stringify(stationIds[0])};
        const g1 = document.querySelector('#dfBlueprintSvg .arch-node[data-stid="' + sid + '"]');
        if (!g1) return { ok: false, reason: 'node not found' };
        g1.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        const g2 = document.querySelector('#dfBlueprintSvg .arch-node[data-stid="' + sid + '"]');
        g2.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        const cards = document.querySelectorAll('#overviewDossierDeck .dos-card').length;
        const roleRaw = (DATA.overviewDossiers.dataflow[sid]?.role || '').replace(/[\`*]/g, '').replace(/\\s+/g, ' ').trim();
        const roleBox = (document.querySelector('#overviewDossierDeck .dos-role-box')?.textContent || '').replace(/\\s+/g, ' ').trim();
        return { ok: ui.view === 'overview' && cards === 5 && roleBox.includes(roleRaw.slice(0, 20)), view: ui.view, cards };
      })()`);
      recordCheck(dfClickRes.ok, `Map1:DataFlow anti-misclick/dossier render failed: ${JSON.stringify(dfClickRes)}`);

      // Neighbor chip jump (+ auto-reset filter when cross-flow if multiple flows exist)
      const dfNbRes = await cdp.eval(`(() => {
        const chip = document.querySelector('#overviewDossierDeck .dos-neighbor-chip[data-dos-jump-id]');
        if (!chip) return { ok: true, skipped: true };
        const targetId = chip.dataset.dosJumpId;
        const targetSt = getStation(targetId);
        const otherFlow = (DATA.flows || []).find(f => f.id !== targetSt?.flowId);
        if (otherFlow) ui.flowFilter = otherFlow.id;
        chip.click();
        return { ok: ui.view === 'overview' && ui.selectedDfStationId === targetId && ui.flowFilter === 'all', selected: ui.selectedDfStationId, targetId, flowFilter: ui.flowFilter };
      })()`);
      recordCheck(dfNbRes.ok, `Map1:DataFlow neighbor chip jump failed: ${JSON.stringify(dfNbRes)}`);

      // Prev / Next button + ArrowLeft / ArrowRight keyboard navigation
      const dfNavRes = await cdp.eval(`(() => {
        if ((DATA.stations || []).length <= 1) return { ok: true };
        const startId = ui.selectedDfStationId;
        document.querySelector('#overviewDossierDeck [data-dos-nav="next"]')?.click();
        const afterNext = ui.selectedDfStationId;
        document.querySelector('#overviewDossierDeck [data-dos-nav="prev"]')?.click();
        const backPrev = ui.selectedDfStationId;
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
        const afterKeyR = ui.selectedDfStationId;
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
        const afterKeyL = ui.selectedDfStationId;
        return { ok: afterNext !== startId && backPrev === startId && afterKeyR !== startId && afterKeyL === startId, startId, afterNext, backPrev, afterKeyR, afterKeyL };
      })()`);
      recordCheck(dfNavRes.ok, `Map1:DataFlow prev/next or keyboard nav failed: ${JSON.stringify(dfNavRes)}`);

      // Interview Q&A single toggle + expand/collapse all (leave Q1 open for deck/modal screenshots)
      const qaRes = await cdp.eval(`(() => {
        const initOpen = document.querySelectorAll('#overviewDossierDeck .dos-qa-ans.open').length;
        document.querySelector('#overviewDossierDeck [data-dos-toggle-qa="0"]')?.click();
        const afterOne = document.querySelectorAll('#overviewDossierDeck .dos-qa-ans.open').length;
        document.querySelector('#overviewDossierDeck [data-dos-toggle-all-qa="1"]')?.click();
        const afterAll = document.querySelectorAll('#overviewDossierDeck .dos-qa-ans.open').length;
        document.querySelector('#overviewDossierDeck [data-dos-toggle-all-qa="1"]')?.click();
        const afterCollapse = document.querySelectorAll('#overviewDossierDeck .dos-qa-ans.open').length;
        document.querySelector('#overviewDossierDeck [data-dos-toggle-qa="0"]')?.click();
        return { ok: initOpen === 0 && afterOne === 1 && afterAll === 2 && afterCollapse === 0, initOpen, afterOne, afterAll, afterCollapse };
      })()`);
      recordCheck(qaRes.ok, `Map1:Dossier Q&A toggle check failed: ${JSON.stringify(qaRes)}`);

      // Scroll deck into view and capture shot_02
      await cdp.eval(`document.getElementById('overviewDossierDeck')?.scrollIntoView({ behavior: 'instant', block: 'start' })`);
      await sleep(150);
      await saveShot('shot_02_dark_dossier_deck.png');

      // Deck collapse / expand toggle
      const colRes = await cdp.eval(`(() => {
        document.querySelector('#overviewDossierDeck [data-dos-toggle-collapse="1"]')?.click();
        const collapsed = Boolean(document.querySelector('#overviewDossierDeck .dos-collapsed-bar')) && !document.querySelector('#overviewDossierDeck .dos-body');
        document.querySelector('#overviewDossierDeck [data-dos-toggle-collapse="1"]')?.click();
        const restored = Boolean(document.querySelector('#overviewDossierDeck .dos-body')) && !document.querySelector('#overviewDossierDeck .dos-collapsed-bar');
        return { ok: collapsed && restored, collapsed, restored };
      })()`);
      recordCheck(colRes.ok, `Map1:Dossier deck collapse/expand failed: ${JSON.stringify(colRes)}`);

      // Fullscreen modal open -> capture shot_03 -> Esc close
      const modOpenOk = await cdp.eval(`(() => {
        document.querySelector('#overviewDossierDeck [data-dos-open-modal="1"]')?.click();
        const m = document.getElementById('dossierModal');
        return Boolean(m && m.classList.contains('open') && document.querySelectorAll('#dossierModalBox .dos-card').length === 5);
      })()`);
      recordCheck(modOpenOk, 'Map1:Dossier fullscreen modal failed to open with 5 cards');
      await sleep(180);
      await saveShot('shot_03_dark_dossier_modal.png');

      const modCloseOk = await cdp.eval(`(() => {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        return !document.getElementById('dossierModal')?.classList.contains('open');
      })()`);
      recordCheck(modCloseOk, 'Map1:Dossier fullscreen modal failed to close on Escape');

      // Double-click enters View 2 station
      const dblOk = await cdp.eval(`(() => {
        const sid = ${JSON.stringify(stationIds[0])};
        const g = document.querySelector('#dfBlueprintSvg .arch-node[data-stid="' + sid + '"]');
        g?.dispatchEvent(new MouseEvent('dblclick', { bubbles: true }));
        const ok = ui.view === 'station' && progress.currentStationId === sid;
        setView('overview');
        return ok;
      })()`);
      recordCheck(dblOk, 'Map1:DataFlow double-click did not navigate to View 2 station');
    }

    // Map 2: TechArch
    await cdp.eval(`document.querySelector('.bp-tab[data-bp="techarch"]').click()`);
    await sleep(200);
    const taRes = await checkSvg('#techArchSvg', 'Map2:TechArch');
    await saveShot('shot_04_dark_techarch.png');

    if (hasDossiers) {
      const taCheck = await cdp.eval(`(() => {
        const comps = DATA.techArch?.components || [];
        if (!comps.length) return { ok: false, reason: 'no tech components' };
        const cid = comps[0].id;
        const g1 = document.querySelector('#techArchSvg .arch-node[data-comp-id="' + cid + '"]');
        g1?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        const g2 = document.querySelector('#techArchSvg .arch-node[data-comp-id="' + cid + '"]');
        g2?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        const cards = document.querySelectorAll('#overviewDossierDeck .dos-card').length;
        const roleRaw = (DATA.overviewDossiers.techarch[cid]?.role || '').replace(/[\`*]/g, '').replace(/\\s+/g, ' ').trim();
        const roleBox = (document.querySelector('#overviewDossierDeck .dos-role-box')?.textContent || '').replace(/\\s+/g, ' ').trim();
        let nbOk = true;
        const chip = document.querySelector('#overviewDossierDeck .dos-neighbor-chip[data-dos-jump-id]');
        if (chip) {
          const tid = chip.dataset.dosJumpId;
          chip.click();
          nbOk = ui.selectedTechCompId === tid && ui.view === 'overview';
        }
        return { ok: ui.view === 'overview' && cards === 5 && roleBox.includes(roleRaw.slice(0, 20)) && nbOk, view: ui.view, cards, nbOk };
      })()`);
      recordCheck(taCheck.ok, `Map2:TechArch click/dossier/neighbor check failed: ${JSON.stringify(taCheck)}`);

      // Map 2 execution sequence badges, dossier timeline, ▶ 按序演示 replay, and View 1 right directory dock linkage
      const execAndDockRes = await cdp.eval(`(() => {
        const hasLegend = Boolean(document.querySelector('#viewOverview .bp-exec-legend'));
        const edgesWithMeta = document.querySelectorAll('#techArchSvg .arch-edge[data-exec-mode][data-exec-seq]').length;
        const seqRows = document.querySelectorAll('#overviewDossierDeck .dos-seq-row').length;
        const playBtn = document.querySelector('#overviewDossierDeck [data-dos-play-seq="1"]');
        let replayOk = true;
        if (playBtn) {
          playBtn.click();
          const started = Boolean(ui.seqReplayActive);
          playBtn.click();
          const stopped = !ui.seqReplayActive;
          replayOk = started && stopped;
        }
        const hasTree = Boolean(getTreeIndex());
        let dockOk = true;
        let toggleOk = true;
        let reverseOk = true;
        if (hasTree) {
          const dock = document.getElementById('ovDirDock');
          const primaryRow = document.querySelector('#ovDirTable tr.dir-primary-hit');
          dockOk = Boolean(dock && primaryRow);
          // Click another clickable directory row mapped to a different component -> reverse highlight
          const otherRow = [...document.querySelectorAll('#ovDirTable tr.code-row.dir-clickable')]
            .find(r => r.dataset.ldirOv && r.dataset.ldirOv !== ui.selectedTechCompId);
          if (otherRow) {
            const wantId = otherRow.dataset.ldirOv;
            otherRow.click();
            reverseOk = ui.view === 'overview' && ui.blueprintMode === 'techarch' && ui.selectedTechCompId === wantId;
          }
          const tBtn = document.getElementById('btnToggleOvDir');
          tBtn?.click();
          const closed = !document.getElementById('ovDirDock');
          document.getElementById('btnToggleOvDir')?.click();
          const reopened = Boolean(document.getElementById('ovDirDock'));
          toggleOk = closed && reopened;
        }
        return {
          ok: hasLegend && edgesWithMeta > 0 && seqRows > 0 && replayOk && dockOk && reverseOk && toggleOk,
          hasLegend, edgesWithMeta, seqRows, replayOk, dockOk, reverseOk, toggleOk
        };
      })()`);
      recordCheck(execAndDockRes.ok, `Map2 execution-order/replay/View1-dir-dock check failed: ${JSON.stringify(execAndDockRes)}`);

      // Map 2 top-right ▶ 按序演示 button + bidirectional return tracks check
      const hdrReplayRes = await cdp.eval(`(() => {
        const srcComp = (DATA.techArch?.connections || [])[0]?.from || DATA.techArch?.components?.[0]?.id;
        if (srcComp) selectOverviewModule('techarch', srcComp, { expand: true });
        const hdrBtn = document.getElementById('btnHeaderPlaySeq');
        const hasReturnInData = (DATA.techArch?.connections || []).some(c => Boolean(c.returnLabel));
        const retPaths = document.querySelectorAll('#techArchSvg .edge-return-path').length;
        let hdrOk = Boolean(hdrBtn);
        if (hdrBtn) {
          hdrBtn.click();
          const on = Boolean(ui.seqReplayActive);
          hdrBtn.click();
          const off = !ui.seqReplayActive;
          hdrOk = on && off;
        }
        return { ok: hdrOk && (!hasReturnInData || retPaths > 0), hdrOk, hasReturnInData, retPaths };
      })()`);
      recordCheck(hdrReplayRes.ok, `Map2 top-right replay & bidirectional return track check failed: ${JSON.stringify(hdrReplayRes)}`);

      // Ctrl+K global search for Map 2 component by examPoints / role -> jump to Map 2 & expand dossier
      const searchTechOk = await cdp.eval(`(() => {
        const comps = DATA.techArch?.components || [];
        const target = comps.find(c => c.id !== ui.selectedTechCompId) || comps[0];
        const dos = DATA.overviewDossiers.techarch[target.id];
        const kw = (dos?.examPoints?.[0] || target.label || '').trim();
        document.getElementById('btnSearch')?.click();
        const inp = document.getElementById('searchInput');
        inp.value = kw;
        inp.dispatchEvent(new Event('input', { bubbles: true }));
        const item = document.querySelector('#searchResults .search-item[data-kind="tech"][data-id="' + target.id + '"]');
        if (!item) return { ok: false, reason: 'missing tech search item for kw=' + kw };
        item.click();
        return {
          ok: ui.view === 'overview' && ui.blueprintMode === 'techarch' && ui.selectedTechCompId === target.id && !ui.dossierCollapsed && Boolean(document.querySelector('#overviewDossierDeck .dos-body')),
          view: ui.view, mode: ui.blueprintMode, selected: ui.selectedTechCompId, target: target.id
        };
      })()`);
      recordCheck(searchTechOk.ok, `Ctrl+K search for Map2 TechArch component failed: ${JSON.stringify(searchTechOk)}`);
    }

    // Map 3: BusinessFlow
    await cdp.eval(`document.querySelector('.bp-tab[data-bp="businessflow"]').click()`);
    await sleep(200);
    const bfRes = await checkSvg('#businessFlowSvg', 'Map3:BusinessFlow');
    await saveShot('shot_05_dark_businessflow.png');

    // Verify all BusinessFlow nodes: single-click updates overview without accidental jump; CTA enters View 2 cleanly
    const bizIds = await cdp.eval(`(DATA.businessFlow?.nodes || []).map(n => n.id)`);
    let bizPass = 0;
    for (let bi = 0; bi < bizIds.length; bi++) {
      const bid = bizIds[bi];
      const ok = await cdp.eval(`(() => {
        ui.blueprintMode = 'businessflow'; ui.bizFilter = 'all'; setView('overview');
        const bid = ${JSON.stringify(bid)};
        const g = document.querySelector('#businessFlowSvg .arch-node[data-biz-id="' + bid + '"]');
        if (!g) return false;
        g.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        if (ui.view !== 'overview' || ui.selectedBizNodeId !== bid) return false;
        // Repeated single click must NOT jump
        const g2 = document.querySelector('#businessFlowSvg .arch-node[data-biz-id="' + bid + '"]');
        g2?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
        if (ui.view !== 'overview') return false;
        const hasDos = Boolean(DATA.overviewDossiers?.businessflow?.[bid]);
        if (hasDos) {
          const cards = document.querySelectorAll('#overviewDossierDeck .dos-card').length;
          const roleRaw = (DATA.overviewDossiers.businessflow[bid]?.role || '').replace(/[\`*]/g, '').replace(/\\s+/g, ' ').trim();
          const roleBox = (document.querySelector('#overviewDossierDeck .dos-role-box')?.textContent || '').replace(/\\s+/g, ' ').trim();
          if (cards !== 5 || !roleBox.includes(roleRaw.slice(0, 20))) return false;
          const cta = document.querySelector('#overviewDossierDeck [data-dos-go-st]');
          if (!cta) return false;
          cta.click();
        } else {
          const cta = document.getElementById('btnEnterBizStation');
          if (!cta) return false;
          cta.click();
        }
        return ui.view === 'station';
      })()`);
      if (ok) bizPass++;
      else issues.push(`BusinessFlow node ${bid} anti-misclick/CTA jump failed`);
    }

    // Map 4: LayeredArch (L1..LN horizontal bands + cross-layer protocol routing + 6-dim dossier)
    let laRes = null;
    if (hasLayeredArch) {
      await cdp.eval(`ui.blueprintMode = 'layeredarch'; ui.layeredFilter = 'all'; setView('overview');`);
      await sleep(220);
      laRes = await checkSvg('#layeredArchSvg', 'Map4:LayeredArch');
      await saveShot('shot_10_dark_layeredarch.png');

      if (hasDossiers) {
        const laClickRes = await cdp.eval(`(() => {
          const nodes = DATA.layeredArch?.nodes || [];
          if (!nodes.length) return { ok: false, reason: 'no layered nodes' };
          const nid = nodes[0].id;
          const g1 = document.querySelector('#layeredArchSvg .arch-node[data-la-id="' + nid + '"]');
          g1?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
          const g2 = document.querySelector('#layeredArchSvg .arch-node[data-la-id="' + nid + '"]');
          g2?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
          const cards = document.querySelectorAll('#overviewDossierDeck .dos-card').length;
          const roleRaw = (DATA.overviewDossiers?.layeredarch?.[nid]?.role || '').replace(/[\`*]/g, '').replace(/\\s+/g, ' ').trim();
          const roleBox = (document.querySelector('#overviewDossierDeck .dos-role-box')?.textContent || '').replace(/\\s+/g, ' ').trim();
          const hasBand = document.querySelectorAll('#layeredArchSvg .la-band-bg').length === (DATA.layeredArch?.layers?.length || 0);
          return { ok: ui.view === 'overview' && cards === 5 && hasBand && roleRaw.length > 0 && roleBox.includes(roleRaw.slice(0, 18)), view: ui.view, cards, hasBand };
        })()`);
        recordCheck(laClickRes.ok, `Map4:LayeredArch anti-misclick/dossier/band check failed: ${JSON.stringify(laClickRes)}`);

        const laFilterNbRes = await cdp.eval(`(() => {
          const layers = DATA.layeredArch?.layers || [];
          const nodes = DATA.layeredArch?.nodes || [];
          const edges = DATA.layeredArch?.edges || [];
          if (layers.length < 2) return { ok: true };
          const crossEdge = edges.find(e => {
            const a = nodes.find(n => n.id === e.from);
            const b = nodes.find(n => n.id === e.to);
            return a && b && a.layerId !== b.layerId;
          });
          if (!crossEdge) return { ok: true };
          const srcNode = nodes.find(n => n.id === crossEdge.from);
          const dstNode = nodes.find(n => n.id === crossEdge.to);
          selectOverviewModule('layeredarch', srcNode.id, { expand: true });
          const fltBtn = document.querySelector('.flt-pill[data-lflt="' + srcNode.layerId + '"]');
          fltBtn?.click();
          const filteredOk = ui.layeredFilter === srcNode.layerId;
          const chip = document.querySelector('#overviewDossierDeck .dos-neighbor-chip[data-dos-jump-id="' + dstNode.id + '"]');
          if (!chip) return { ok: false, reason: 'missing neighbor chip for ' + dstNode.id, filteredOk };
          chip.click();
          return { ok: filteredOk && ui.selectedLayeredNodeId === dstNode.id && ui.layeredFilter === 'all' && ui.view === 'overview', filteredOk, selected: ui.selectedLayeredNodeId, flt: ui.layeredFilter };
        })()`);
        recordCheck(laFilterNbRes.ok, `Map4:LayeredArch layer filter & cross-layer neighbor jump failed: ${JSON.stringify(laFilterNbRes)}`);

        const laModalNavRes = await cdp.eval(`(() => {
          if ((DATA.layeredArch?.nodes || []).length <= 1) return { ok: true };
          const beforeId = ui.selectedLayeredNodeId;
          document.querySelector('#overviewDossierDeck [data-dos-open-modal="1"]')?.click();
          const opened = Boolean(document.getElementById('dossierModal')?.classList.contains('open') && document.querySelectorAll('#dossierModalBox .dos-card').length === 5);
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
          const moved = ui.selectedLayeredNodeId !== beforeId;
          window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
          const closed = !document.getElementById('dossierModal')?.classList.contains('open');
          return { ok: opened && moved && closed, opened, moved, closed };
        })()`);
        recordCheck(laModalNavRes.ok, `Map4:LayeredArch fullscreen modal & keyboard roaming failed: ${JSON.stringify(laModalNavRes)}`);

        const laSearchRes = await cdp.eval(`(() => {
          const nodes = DATA.layeredArch?.nodes || [];
          const target = nodes.find(n => n.id !== ui.selectedLayeredNodeId) || nodes[0];
          const dos = DATA.overviewDossiers?.layeredarch?.[target.id];
          const kw = (dos?.examPoints?.[0] || target.label || '').trim();
          document.getElementById('btnSearch')?.click();
          const inp = document.getElementById('searchInput');
          inp.value = kw;
          inp.dispatchEvent(new Event('input', { bubbles: true }));
          const item = document.querySelector('#searchResults .search-item[data-kind="layered"][data-id="' + target.id + '"]');
          if (!item) return { ok: false, reason: 'missing layered search hit for kw=' + kw };
          item.click();
          return {
            ok: ui.view === 'overview' && ui.blueprintMode === 'layeredarch' && ui.selectedLayeredNodeId === target.id && !ui.dossierCollapsed,
            view: ui.view, mode: ui.blueprintMode, selected: ui.selectedLayeredNodeId
          };
        })()`);
        recordCheck(laSearchRes.ok, `Ctrl+K search for Map4 LayeredArch node failed: ${JSON.stringify(laSearchRes)}`);

        // Map 4 bidirectional return tracks + Live End-to-End Scenario Walkthrough Stage (3-column diff + right dir sync)
        const laReturnRes = await cdp.eval(`(() => {
          const hasRet = (DATA.layeredArch?.edges || []).some(e => Boolean(e.returnLabel));
          const retPaths = document.querySelectorAll('#layeredArchSvg .edge-return-path').length;
          return { ok: !hasRet || retPaths > 0, hasRet, retPaths };
        })()`);
        recordCheck(laReturnRes.ok, `Map4 bidirectional return track check failed: ${JSON.stringify(laReturnRes)}`);

        const scRes = await cdp.eval(`(() => {
          const btn = document.getElementById('btnToggleScenario');
          if (!btn) return { ok: false, reason: 'missing btnToggleScenario' };
          btn.click();
          const dock = document.getElementById('globalScenarioDock');
          const opened = Boolean(ui.scenarioOpen && dock?.classList.contains('open') && document.getElementById('scenarioStage'));
          const cols = document.querySelectorAll('#scenarioStage .sc-col').length;
          const sc = getActiveScenario();
          const step0Hit = document.querySelector('#ovDirTable tr.dir-primary-hit')?.dataset?.ldirLn || '';
          // Pick a macro step > 0 if available to keep View 1 overview screenshot rich, else Step 1 in overview mode
          let previewIdx = 0;
          if (sc && sc.steps.length > 1) {
            const macroNext = sc.steps.findIndex((s, i) => i > 0 && !s.drillTarget);
            previewIdx = macroNext > 0 ? macroNext : 1;
            applyScenarioStep(previewIdx, { forceOverview: true, scrollBp: true });
          }
          const exactChain = previewIdx > 0 ? document.getElementById('scenarioStage')?.dataset?.exactChain === '1' : true;
          const hasDiffHighlight = Boolean(document.querySelector('#scenarioStage .sc-line.add, #scenarioStage .sc-line.mod, #scenarioStage .sc-line.del'));
          const dirStillSynced = !getTreeIndex() || Boolean(document.querySelector('#ovDirTable tr.dir-primary-hit'));
          return {
            ok: opened && cols === 3 && ui.scenarioStepIdx === previewIdx && dirStillSynced && hasDiffHighlight,
            opened, cols, previewIdx, exactChain, hasDiffHighlight, dirStillSynced, step0Hit
          };
        })()`);
        recordCheck(scRes.ok, `Live 4-map Scenario Walkthrough Dock check failed: ${JSON.stringify(scRes)}`);
        await sleep(160);
        await saveShot('shot_12_dark_scenario_stage.png');

        // Check 24: Strict Verbatim Output->Input Continuity across ALL authored scenarios
        const scChainRes = await cdp.eval(`(() => {
          const authored = Array.isArray(DATA.scenarios) ? DATA.scenarios : [];
          if (!authored.length) return { ok: true, skipped: true };
          const breaks = [];
          for (const sc of authored) {
            for (let i = 1; i < (sc.steps || []).length; i++) {
              const prevOut = normScenarioPayload(sc.steps[i - 1].outPayload);
              const curIn = normScenarioPayload(sc.steps[i].inPayload);
              if (prevOut !== curIn) breaks.push(sc.id + ':' + i + '->' + (i + 1));
            }
          }
          return { ok: breaks.length === 0, scenarios: authored.length, breaks };
        })()`);
        recordCheck(scChainRes.ok, `Scenario verbatim Output->Input handoff continuity check failed: ${JSON.stringify(scChainRes)}`);

        // Check 25: Cross-View Sub-Module Auto-Drill (View 1 -> View 3/2) with persistent dock & seamless return
        const scDrillRes = await cdp.eval(`(() => {
          const sc = getActiveScenario();
          const drillIdx = (sc?.steps || []).findIndex(s => Boolean(resolveDrillTargetMeta(s.drillTarget)));
          if (drillIdx < 0) return { ok: true, hasDrill: false };
          ui.scenarioAutoDrill = true;
          applyScenarioStep(drillIdx);
          const step = sc.steps[drillIdx];
          const dt = resolveDrillTargetMeta(step.drillTarget);
          const drilledViewOk = ui.view === dt.view;
          const targetHitOk = dt.view === 'workbench'
            ? (wbCurMod()?.id === dt.moduleId && (!dt.nodeId || wb.activeNodeId === dt.nodeId))
            : (progress.currentStationId === dt.stationId && (!dt.stepId || ui.activeStepId === dt.stepId));
          const dockStillOpen = Boolean(ui.scenarioOpen && document.getElementById('globalScenarioDock')?.classList.contains('open') && document.querySelectorAll('#scenarioStage .sc-col').length === 3);
          const hasSubPill = Boolean(document.getElementById('scViewContextPill')?.classList.contains('sub'));
          const hasChainBadge = drillIdx === 0 || Boolean(document.getElementById('scExactChainBadge'));
          return {
            ok: drilledViewOk && targetHitOk && dockStillOpen && hasSubPill && hasChainBadge,
            hasDrill: true, drillIdx, view: ui.view, wantView: dt.view, targetHitOk, dockStillOpen, hasSubPill, hasChainBadge
          };
        })()`);
        recordCheck(scDrillRes.ok, `Cross-view sub-module auto-drill check failed: ${JSON.stringify(scDrillRes)}`);
        if (scDrillRes.hasDrill) {
          await sleep(220);
          await saveShot('shot_13_dark_scenario_drilldown.png');
          // Verify toggling "仅留全景" smoothly returns to View 1 without closing scenario dock
          const toggleBackOk = await cdp.eval(`(() => {
            document.getElementById('btnScDrillToggle')?.click();
            const backToOv = ui.view === 'overview' && ui.scenarioOpen && !ui.scenarioAutoDrill;
            document.getElementById('btnScDrillToggle')?.click();
            return backToOv && ui.scenarioAutoDrill;
          })()`);
          if (!toggleBackOk) issues.push('Scenario auto-drill toggle back to overview failed');
        }
        await cdp.eval(`document.getElementById('btnScClose')?.click()`);
        await sleep(80);
      }
    }

    // 2. Verify ALL Stations (WhyBlock + I/O Contract + 100% per-line Chinese notes + Micro-Flow SVG)
    let stationPass = 0;
    for (let idx = 0; idx < stationIds.length; idx++) {
      const sid = stationIds[idx];
      await cdp.eval(`openStation(${JSON.stringify(sid)})`);
      await sleep(80);
      await checkSvg('#stationMicroSvg', `Station:${sid}`);
      const audit = await cdp.eval(`(() => {
        const pain = document.querySelector('#stWhyPanel .why-box.pain .why-box-body')?.textContent?.trim() || '';
        const ana = document.querySelector('#stWhyPanel .why-box.analogy .why-box-body')?.textContent?.trim() || '';
        const avoid = document.querySelector('#stWhyPanel .why-avoid')?.textContent?.trim() || '';
        const inPre = document.querySelector('#stIoPanel .io-pre.in')?.textContent?.trim() || '';
        const outPre = document.querySelector('#stIoPanel .io-pre.out')?.textContent?.trim() || '';
        const rows = document.querySelectorAll('#stCodeScroll tr.code-row');
        let ne = 0; rows.forEach(r => { if ((r.querySelector('.code-cell')?.textContent || '').trim().length > 0) ne++; });
        const notes = document.querySelectorAll('#stCodeScroll tr.code-note-row').length;
        return { ok: pain.length > 5 && ana.length > 5 && avoid.length > 5 && inPre.length > 5 && outPre.length > 5 && notes === ne, ne, notes };
      })()`);
      if (audit.ok) stationPass++;
      else issues.push(`Station ${sid} audit failed: ${JSON.stringify(audit)}`);

      if (idx === 0) {
        await saveShot('shot_06_dark_station_top.png');
        await cdp.eval(`document.getElementById('stIoPanel').scrollIntoView({ behavior: 'instant', block: 'start' })`);
        await sleep(100);
        await saveShot('shot_07_dark_station_io.png');

        // Verify View 2 left dual-tab: switch to Panoramic Directory -> verify highlight -> screenshot -> click back to source & jump station
        const stDirRes = await cdp.eval(`(() => {
          const hasTree = Boolean(getTreeIndex());
          if (!hasTree) return { ok: true, skipped: true };
          const tabTree = document.querySelector('#stPaneSwitch [data-st-ltab="tree"]');
          if (!tabTree) return { ok: false, reason: 'missing stPaneSwitch tree tab' };
          tabTree.click();
          const inTree = ui.stLeftTab === 'tree' && Boolean(document.getElementById('stDirTable'));
          const hasPrimary = Boolean(document.querySelector('#stDirTable tr.dir-primary-hit'));
          return { ok: inTree && hasPrimary, inTree, hasPrimary };
        })()`);
        recordCheck(stDirRes.ok, `View2 left dual-tab panoramic directory check failed: ${JSON.stringify(stDirRes)}`);
        await sleep(120);
        await saveShot('shot_11_dark_station_dirtree.png');

        // Verify View 2 sticky panoramic directory tab: clicking right-side micro-flow step or metro stop keeps tree tab open!
        const stDirStickyRes = await cdp.eval(`(() => {
          if (!getTreeIndex()) return { ok: true, skipped: true };
          const microNodes = [...document.querySelectorAll('#stationMicroSvg .arch-node')];
          let stepStickyOk = true;
          if (microNodes.length > 1) {
            const nextStepNode = microNodes.find(g => g.dataset.stepId !== ui.activeStepId) || microNodes[1];
            const wantStep = nextStepNode.dataset.stepId;
            nextStepNode.dispatchEvent(new MouseEvent('click', { bubbles: true }));
            stepStickyOk = ui.stLeftTab === 'tree' && ui.activeStepId === wantStep && Boolean(document.getElementById('stDirTable'));
          }
          let metroStickyOk = true;
          const otherStop = [...document.querySelectorAll('#viewStation .metro-stop')].find(b => b.dataset.metroSt !== progress.currentStationId);
          if (otherStop) {
            const wantSt = otherStop.dataset.metroSt;
            otherStop.click();
            metroStickyOk = ui.stLeftTab === 'tree' && progress.currentStationId === wantSt && Boolean(document.getElementById('stDirTable'));
            // Restore back to station 0 in tree mode for the next jump test
            openStation(${JSON.stringify(stationIds[0])}, { leftTab: 'tree' });
          }
          return { ok: stepStickyOk && metroStickyOk, stepStickyOk, metroStickyOk };
        })()`);
        recordCheck(stDirStickyRes.ok, `View2 sticky panoramic directory tab on right-side nav failed: ${JSON.stringify(stDirStickyRes)}`);

        const stDirJumpRes = await cdp.eval(`(() => {
          if (!getTreeIndex()) return { ok: true, skipped: true };
          const curSt = progress.currentStationId;
          const primaryRow = document.querySelector('#stDirTable tr.dir-primary-hit');
          primaryRow?.click();
          const backToCode = ui.stLeftTab === 'code' && progress.currentStationId === curSt && Boolean(document.getElementById('stCodeScroll'));
          let crossJumpOk = true;
          if ((DATA.stations || []).length > 1) {
            document.querySelector('#stPaneSwitch [data-st-ltab="tree"]')?.click();
            const otherBtn = [...document.querySelectorAll('#stDirTable [data-ldir-go-st]')]
              .find(b => b.dataset.ldirGoSt && b.dataset.ldirGoSt !== curSt);
            if (otherBtn) {
              const targetSt = otherBtn.dataset.ldirGoSt;
              otherBtn.click();
              crossJumpOk = ui.view === 'station' && ui.stLeftTab === 'code' && progress.currentStationId === targetSt;
            } else {
              document.querySelector('#stPaneSwitch [data-st-ltab="code"]')?.click();
            }
          }
          return { ok: backToCode && crossJumpOk, backToCode, crossJumpOk };
        })()`);
        recordCheck(stDirJumpRes.ok, `View2 directory tab return-to-code & cross-station jump failed: ${JSON.stringify(stDirJumpRes)}`);
      }
    }

    // 3. Verify Workbench SVGs + non-tree per-line Chinese notes
    await cdp.eval(`setView('workbench')`);
    await sleep(150);
    const wbCount = await cdp.eval(`WB_MODULES.length`);
    let wbNotesOk = 0;
    for (let i = 0; i < wbCount; i++) {
      await cdp.eval(`wbLoadModule(${i})`);
      await sleep(70);
      const info = await cdp.eval(`({ id: WB_MODULES[${i}].id, isTree: WB_MODULES[${i}].kind === 'tree' })`);
      await checkSvg('#wbSvg', `Workbench:${info.id}`);
      if (!info.isTree) {
        const nres = await cdp.eval(`(() => {
          const rows = document.querySelectorAll('#wbCodeTable tr.code-row');
          let ne = 0; rows.forEach(r => { if ((r.querySelector('.code-cell')?.textContent || '').trim().length > 0) ne++; });
          const notes = document.querySelectorAll('#wbCodeTable tr.code-note-row').length;
          return { ne, notes };
        })()`);
        if (nres.ne === nres.notes) wbNotesOk++;
        else issues.push(`Workbench ${info.id} note mismatch: ${nres.notes}/${nres.ne}`);
      }
    }

    // 4. Light mode screenshots (View 1 dossier modal + View 2 station)
    await cdp.eval(`document.getElementById('btnTheme').click(); ui.blueprintMode = 'dataflow'; setView('overview');`);
    await sleep(150);
    if (hasDossiers) {
      await cdp.eval(`openDossierModal()`);
      await sleep(180);
      await saveShot('shot_08_light_dossier_modal.png');
      await cdp.eval(`closeDossierModal()`);
    } else {
      await saveShot('shot_08_light_overview.png');
    }
    await cdp.eval(`openStation(${JSON.stringify(stationIds[0])})`);
    await sleep(220);
    await saveShot('shot_09_light_station.png');

    const report = {
      htmlPath,
      mapCounts: {
        dataflow: dfRes.nodeCount,
        techarch: taRes.nodeCount,
        businessflow: bfRes.nodeCount,
        layeredarch: laRes ? laRes.nodeCount : 0,
      },
      dossierChecks: hasDossiers ? `${dossierChecks.passed}/${dossierChecks.total}` : 'legacy',
      businessJumps: `${bizPass}/${bizIds.length}`,
      stationsAudited: `${stationPass}/${stationIds.length}`,
      workbenchViews: wbCount,
      workbenchNotesVerified: wbNotesOk,
      consoleErrors: cdp.consoleErrors,
      issues,
      screenshots: shots,
    };

    if (opts.output) {
      const outPath = path.resolve(opts.output);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
    }

    console.log(`CDP Verify complete: ConsoleErrors=${cdp.consoleErrors.length} Issues=${issues.length} Dossiers=${report.dossierChecks} Stations=${stationPass}/${stationIds.length} BizJumps=${bizPass}/${bizIds.length} Shots=${shots.length}`);
    if (cdp.consoleErrors.length > 0 || issues.length > 0) {
      cdp.consoleErrors.forEach((e) => console.error('  ERR:', e));
      issues.forEach((x) => console.error('  ISSUE:', x));
      process.exitCode = 1;
    }
  } finally {
    if (cdp) cdp.close();
    try { proc.kill(); } catch {}
    await sleep(300);
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch {}
  }
}

// =========================================================================
// SUBCOMMAND 8: build-tour (3-Column Interactive Live Tour HTML)
// =========================================================================
function validateTourSchema(tour, repoRoot) {
  const errors = [];
  if (!tour || typeof tour !== 'object') die('tour.json must be a JSON object');
  for (const k of ['meta', 'leftPanel', 'identities', 'initialItems', 'lanes', 'backend', 'infra', 'flows', 'notes']) {
    if (!tour[k]) errors.push(`tour.json missing required top-level key: "${k}"`);
  }
  if (errors.length) return { errors, stats: {} };

  const VALID_MODES = new Set(['chat', 'console', 'cli']);
  const mode = String(tour.leftPanel?.mode || 'chat');
  if (!VALID_MODES.has(mode)) {
    errors.push(`leftPanel.mode "${mode}" invalid (allowed: chat | console | cli)`);
  }
  if (!Array.isArray(tour.identities) || !tour.identities.length) errors.push('identities[] must have >= 1 entry');
  if (!Array.isArray(tour.initialItems) || !tour.initialItems.length) errors.push('initialItems[] must have >= 1 entry');

  const layers = tour.backend?.layers || [];
  const subgrid = tour.backend?.subgrid || [];
  const infraCards = tour.infra?.cards || [];
  if (!Array.isArray(layers) || layers.length < 2) errors.push('backend.layers[] must contain >= 2 layers');
  if (!Array.isArray(infraCards) || infraCards.length < 1) errors.push('infra.cards[] must contain >= 1 infrastructure card');

  const beIds = new Set();
  const subIds = new Set();
  const infIds = new Set();
  let sourceChecked = 0;

  const checkSource = (card, group) => {
    if (card?.sourcePath) {
      sourceChecked++;
      if (repoRoot) {
        const full = path.join(repoRoot, card.sourcePath);
        if (!fs.existsSync(full)) {
          errors.push(`${group} "${card.id}" sourcePath "${card.sourcePath}" does not exist in --repo "${repoRoot}"`);
        }
      }
    }
  };

  for (const ly of layers) {
    if (!isNonEmptyStr(ly?.id) || !isNonEmptyStr(ly?.title)) errors.push(`backend layer missing id/title: ${JSON.stringify(ly)}`);
    else if (beIds.has(ly.id)) errors.push(`duplicate backend id: ${ly.id}`);
    else beIds.add(ly.id);
    checkSource(ly, 'backend.layer');
  }
  for (const sg of subgrid) {
    if (!isNonEmptyStr(sg?.id) || !isNonEmptyStr(sg?.title)) errors.push(`backend subgrid missing id/title: ${JSON.stringify(sg)}`);
    else if (beIds.has(sg.id)) errors.push(`duplicate backend/subgrid id: ${sg.id}`);
    else { beIds.add(sg.id); subIds.add(sg.id); }
    checkSource(sg, 'backend.subgrid');
  }
  for (const ic of infraCards) {
    if (!isNonEmptyStr(ic?.id) || !isNonEmptyStr(ic?.title)) errors.push(`infra card missing id/title: ${JSON.stringify(ic)}`);
    else if (infIds.has(ic.id)) errors.push(`duplicate infra id: ${ic.id}`);
    else infIds.add(ic.id);
    checkSource(ic, 'infra.card');
  }

  const VALID_LANES = new Set(['forward', 'backward', 'http', 'sse']);
  const checkFlow = (name, steps, minLen = 0) => {
    if (!Array.isArray(steps)) {
      if (minLen > 0) errors.push(`flows.${name} must be an array with >= ${minLen} step(s)`);
      return 0;
    }
    if (steps.length < minLen) errors.push(`flows.${name} has ${steps.length} step(s); requires >= ${minLen}`);
    for (let i = 0; i < steps.length; i++) {
      const s = steps[i];
      const tag = `flows.${name}[${i}]`;
      for (const bid of (s?.be || [])) {
        if (!beIds.has(bid)) errors.push(`${tag} references unknown backend id "${bid}"`);
      }
      for (const iid of (s?.inf || [])) {
        if (!infIds.has(iid)) errors.push(`${tag} references unknown infra id "${iid}"`);
      }
      if (s?.lane !== undefined && s?.lane !== null && !VALID_LANES.has(s.lane)) {
        errors.push(`${tag} has invalid lane "${s.lane}" (allowed: forward | backward | http | sse | null)`);
      }
      if (s?.subStatus) {
        for (const sid of Object.keys(s.subStatus)) {
          if (!subIds.has(sid)) errors.push(`${tag} subStatus references unknown subgrid id "${sid}"`);
        }
      }
      for (const act of (s?.ui || [])) {
        if (act?.type === 'setSubStatus' && !subIds.has(act.id)) {
          errors.push(`${tag} ui.setSubStatus references unknown subgrid id "${act.id}"`);
        }
        if (act?.subStatusAfter?.id && !subIds.has(act.subStatusAfter.id)) {
          errors.push(`${tag} ui.subStatusAfter references unknown subgrid id "${act.subStatusAfter.id}"`);
        }
      }
    }
    return steps.length;
  };

  let totalSteps = 0;
  totalSteps += checkFlow('onIdentity', tour.flows.onIdentity, 1);
  totalSteps += checkFlow('onCreate', tour.flows.onCreate, 1);
  totalSteps += checkFlow('onOpen', tour.flows.onOpen, 0);
  totalSteps += checkFlow('onDelete', tour.flows.onDelete, 0);
  totalSteps += checkFlow('onRun', tour.flows.onRun, 3);
  const resumeSteps = checkFlow('onResume', tour.flows.onResume, 0);
  totalSteps += resumeSteps;

  if (!Array.isArray(tour.notes?.actionTable) || tour.notes.actionTable.length < 2) {
    errors.push('notes.actionTable[] must have >= 2 rows');
  }
  if (!Array.isArray(tour.notes?.designBullets) || tour.notes.designBullets.length < 2) {
    errors.push('notes.designBullets[] must have >= 2 items');
  }

  return {
    errors,
    stats: {
      mode,
      identities: tour.identities.length,
      layers: layers.length,
      subgrid: subgrid.length,
      infra: infraCards.length,
      totalSteps,
      resumeSteps,
      sourceChecked,
    },
  };
}

function cmdBuildTour(opts) {
  const repoRoot = opts.repo ? path.resolve(opts.repo) : null;
  const tour = readJson(path.resolve(opts.tour || die('Missing --tour')));
  const outputHtml = path.resolve(opts.output || die('Missing --output'));

  if (fs.existsSync(outputHtml) && !opts.force) {
    die(`Refusing to overwrite existing tour HTML "${outputHtml}" (version preservation rule!). Use a new versioned filename or pass --force.`);
  }

  if (opts['mastery-href']) {
    tour.meta = { ...(tour.meta || {}), masteryHref: opts['mastery-href'] };
  }

  const res = validateTourSchema(tour, repoRoot);
  if (res.errors.length > 0) {
    res.errors.slice(0, 25).forEach((e) => console.error('  TOUR ERR:', e));
    die(`Build-tour blocked: ${res.errors.length} tour.json validation error(s).`);
  }

  const html = renderLiveTourHtml(tour);
  fs.mkdirSync(path.dirname(outputHtml), { recursive: true });
  fs.writeFileSync(outputHtml, html, 'utf8');
  console.log(`Generated Live Tour: ${outputHtml} (${Buffer.byteLength(html, 'utf8')} bytes)`);
  console.log(
    `Summary: Skin=${res.stats.mode} | Identities=${res.stats.identities} | Backend=${res.stats.layers} layers/${res.stats.subgrid} sub-nodes | Infra=${res.stats.infra} cards | Steps=${res.stats.totalSteps} (resume=${res.stats.resumeSteps}) | VerifiedSources=${res.stats.sourceChecked}`
  );
}

// =========================================================================
// SUBCOMMAND 9: verify-tour (Headless Edge/Chrome CDP Verification)
// =========================================================================
async function cmdVerifyTour(opts) {
  const htmlPath = path.resolve(opts.html || die('Missing --html'));
  if (!fs.existsSync(htmlPath)) die(`Tour HTML not found: ${htmlPath}`);
  const shotsDir = opts['shots-dir'] ? path.resolve(opts['shots-dir']) : null;
  if (shotsDir) fs.mkdirSync(shotsDir, { recursive: true });
  const port = await resolveFreePort(Number(opts.port || 9376));
  const browserBin = findBrowserBinary();
  const profileDir = path.join(os.tmpdir(), `repo_mastery_tour_cdp_${port}_${process.pid}`);
  fs.rmSync(profileDir, { recursive: true, force: true });

  const browserArgs = [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    '--window-size=1360,1000',
    '--disable-gpu',
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-background-networking',
    '--disable-component-update',
    '--disable-sync',
    '--disable-extensions',
    '--no-proxy-server',
    `--user-data-dir=${profileDir}`,
  ];
  if (process.platform === 'linux') browserArgs.push('--no-sandbox', '--disable-dev-shm-usage');
  browserArgs.push('about:blank');

  const proc = spawn(browserBin, browserArgs, { stdio: 'ignore' });

  let cdp;
  const issues = [];
  const shots = [];
  const checks = { total: 0, passed: 0 };
  const recordCheck = (ok, msg) => {
    checks.total++;
    if (ok) checks.passed++;
    else issues.push(msg);
  };
  const saveShot = async (name) => {
    if (!shotsDir) return;
    const p = path.join(shotsDir, name);
    await cdp.shot(p);
    shots.push(name);
  };

  try {
    const target = await waitForCdp(port);
    cdp = new CdpClient(target.webSocketDebuggerUrl);
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: 1360, height: 1000, deviceScaleFactor: 1, mobile: false });

    const fileUrl = pathToFileURL(htmlPath).href;
    await cdp.send('Page.navigate', { url: fileUrl });
    await sleep(450);
    for (let i = 0; i < 40; i++) {
      try {
        if (await cdp.eval(`typeof TOUR !== 'undefined' && document.querySelectorAll('.be-panel').length >= 2 && document.querySelectorAll('.infcard').length >= 1`)) break;
      } catch {}
      await sleep(150);
    }

    // Check 1: 3-column stage + zero horizontal overflow
    const layoutRes = await cdp.eval(`(() => {
      const fe = document.querySelector('.col-fe');
      const be = document.querySelector('.col-be');
      const inf = document.querySelector('.col-inf');
      const layers = document.querySelectorAll('.be-panel').length;
      const cards = document.querySelectorAll('.infcard').length;
      const overflow = document.documentElement.scrollWidth > window.innerWidth + 2;
      return { ok: Boolean(fe && be && inf && layers >= 2 && cards >= 1 && !overflow), layers, cards, overflow };
    })()`);
    recordCheck(layoutRes.ok, `Tour 3-column layout/overflow check failed: ${JSON.stringify(layoutRes)}`);
    await saveShot('tour_01_light_idle.png');

    // Speed up to 2x for fast deterministic CDP walkthrough
    await cdp.eval(`document.getElementById('btnSpeed').click(); document.getElementById('btnSpeed').click();`);

    // Check 2: Select identity -> uidBadge & permLine show + log grows
    const idRes = await cdp.eval(`(async () => {
      const sel = document.getElementById('userSel');
      const opt = [...sel.options].find(o => o.value);
      if (!opt) return { ok: false, reason: 'no identity option' };
      sel.value = opt.value;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      await new Promise(r => setTimeout(r, 1200));
      const uidOn = document.getElementById('uidBadge')?.classList.contains('show');
      const permOn = document.getElementById('permLine')?.classList.contains('show');
      const logLines = document.getElementById('log')?.children.length || 0;
      return { ok: Boolean(uidOn && permOn && logLines >= 2), uidOn, permOn, logLines };
    })()`);
    recordCheck(idRes.ok, `Tour identity selection check failed: ${JSON.stringify(idRes)}`);

    // Check 3: Create new item + trigger run -> stage playing + backend/lane/msgs active
    const runRes = await cdp.eval(`(async () => {
      document.getElementById('btnNewItem')?.click();
      await new Promise(r => setTimeout(r, 1200));
      document.getElementById('btnSend')?.click();
      await new Promise(r => setTimeout(r, 900));
      const playing = document.getElementById('stage')?.classList.contains('playing');
      const hlCount = document.querySelectorAll('.be-panel.hl, .infcard.hl').length;
      const msgCount = document.querySelectorAll('#msgs .msg, #msgs .wait').length;
      return { ok: Boolean(playing && hlCount >= 1 && msgCount >= 1), playing, hlCount, msgCount };
    })()`);
    recordCheck(runRes.ok, `Tour create+run active state check failed: ${JSON.stringify(runRes)}`);
    await saveShot('tour_02_light_running.png');

    // Check 4: Mid-flight Stop -> Resume flow (if onResume configured)
    const stopResumeRes = await cdp.eval(`(async () => {
      const hasResume = Array.isArray(TOUR.flows?.onResume) && TOUR.flows.onResume.length > 0;
      const sendBtn = document.getElementById('btnSend');
      if (sendBtn && !sendBtn.classList.contains('stop')) {
        sendBtn.click(); // Ensure mid-flight if prior screenshot outlasted 2x run
        await new Promise(r => setTimeout(r, 450));
      }
      sendBtn?.click(); // Stop!
      await new Promise(r => setTimeout(r, 180));
      const sysCount = document.querySelectorAll('#msgs .msg.sys').length;
      const resBtn = document.getElementById('btnResume');
      const resVisible = resBtn && getComputedStyle(resBtn).display !== 'none';
      if (!hasResume) return { ok: sysCount >= 1, hasResume, sysCount };
      if (!resVisible) return { ok: false, reason: 'resume button did not appear after stop', sysCount };
      resBtn.click();
      await new Promise(r => setTimeout(r, 1400));
      const resumedPlaying = document.getElementById('stage')?.classList.contains('playing') || document.querySelectorAll('#msgs .msg').length >= 3;
      return { ok: sysCount >= 1 && resVisible && resumedPlaying, hasResume, sysCount, resVisible, resumedPlaying };
    })()`);
    recordCheck(stopResumeRes.ok, `Tour stop->resume check failed: ${JSON.stringify(stopResumeRes)}`);
    await saveShot('tour_03_light_stop_resume.png');

    // Check 5: Click backend card -> sourcePeekBar shows real anchor + Step Mode toggle + Dark theme toggle
    const peekAndThemeRes = await cdp.eval(`(async () => {
      const firstCard = document.querySelector('.be-panel[data-card-id]');
      firstCard?.click();
      const peekOpen = document.getElementById('sourcePeekBar')?.classList.contains('show');
      const peekSrc = document.getElementById('peekSource')?.textContent?.trim() || '';
      document.getElementById('btnStepMode')?.click();
      const stepOn = document.getElementById('btnStepMode')?.classList.contains('on');
      document.getElementById('btnStepMode')?.click();
      document.getElementById('btnTheme')?.click();
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      return { ok: Boolean(peekOpen && peekSrc.length > 2 && stepOn && isDark), peekOpen, peekSrc, stepOn, isDark };
    })()`);
    recordCheck(peekAndThemeRes.ok, `Tour card-peek/stepMode/darkTheme check failed: ${JSON.stringify(peekAndThemeRes)}`);
    await sleep(160);
    await saveShot('tour_04_dark_complete.png');

    const report = {
      htmlPath,
      checks: `${checks.passed}/${checks.total}`,
      consoleErrors: cdp.consoleErrors,
      issues,
      screenshots: shots,
    };
    if (opts.output) {
      const outPath = path.resolve(opts.output);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, JSON.stringify(report, null, 2), 'utf8');
    }
    console.log(`CDP Tour Verify complete: ConsoleErrors=${cdp.consoleErrors.length} Issues=${issues.length} Checks=${report.checks} Shots=${shots.length}`);
    if (cdp.consoleErrors.length > 0 || issues.length > 0) {
      cdp.consoleErrors.forEach((e) => console.error('  ERR:', e));
      issues.forEach((x) => console.error('  ISSUE:', x));
      process.exitCode = 1;
    }
  } finally {
    if (cdp) cdp.close();
    try { proc.kill(); } catch {}
    await sleep(300);
    try { fs.rmSync(profileDir, { recursive: true, force: true }); } catch {}
  }
}

// =========================================================================
// Main Dispatch
// =========================================================================
const { cmd, opts } = parseArgs(process.argv);
if (cmd === 'scan') cmdScan(opts);
else if (cmd === 'prepare-notes') cmdPrepareNotes(opts);
else if (cmd === 'verify-notes') cmdVerifyNotes(opts);
else if (cmd === 'verify-dossiers') cmdVerifyDossiers(opts);
else if (cmd === 'verify-scenarios') await cmdVerifyScenarios(opts);
else if (cmd === 'build') await cmdBuild(opts);
else if (cmd === 'verify-html') await cmdVerifyHtml(opts);
else if (cmd === 'build-tour') cmdBuildTour(opts);
else if (cmd === 'verify-tour') await cmdVerifyTour(opts);
else {
  console.error('Usage: node repo_mastery_cli.mjs <scan|prepare-notes|verify-notes|verify-dossiers|verify-scenarios|build|verify-html|build-tour|verify-tour> [--options]');
  process.exit(1);
}
