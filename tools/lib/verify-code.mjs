/**
 * SpecOS v2 — Real sibling-matrix parser, code modularity ratchet, gate-wiring, and repo hygiene.
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { ANSI, log, findFiles } from './fs-utils.mjs';

function extractPaths(cell) {
  const paths = [];
  for (const m of cell.matchAll(/`([^`]+)`/g)) {
    const p = m[1].trim().replace(/^\.\//, '');
    if (p.includes('/') || /\.[a-z0-9]{1,5}$/i.test(p)) paths.push(p);
  }
  return paths;
}

function matchesStaged(stagedFile, pattern) {
  const norm = pattern.replace(/\/\*$/, '/').replace(/^\.\//, '');
  if (norm.endsWith('/')) return stagedFile.startsWith(norm) || stagedFile.includes('/' + norm);
  return stagedFile === norm || stagedFile.endsWith('/' + norm);
}

export function verifySiblings(cfg, { strict = false } = {}) {
  log('\n[AUDIT] Auditing cross-component sibling dependencies...', ANSI.cyan);
  if (process.env.SPECOS_TIER === '1') {
    log('[INFO] SPECOS_TIER=1 (cosmetic) — sibling check skipped.', ANSI.yellow);
    return true;
  }

  const candidates = [
    path.join(cfg.docsDir, 'rules', '02-impact-analysis-and-parity', 'sibling-pairs-matrix.md'),
    path.join(cfg.docsDir, 'sibling-pairs-matrix.md'),
  ];
  const matrixFile = candidates.find((f) => fs.existsSync(f));
  if (!matrixFile) {
    log('[INFO] No active sibling-pairs-matrix.md found.', ANSI.yellow);
    return true;
  }

  let staged = [];
  try {
    const out = execSync('git diff --cached --name-only', {
      cwd: cfg.sourceDir,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    staged = out.trim().split('\n').filter(Boolean);
  } catch {
    log('[INFO] Not a git repository or git unavailable — staging check skipped.', ANSI.yellow);
    return true;
  }
  if (staged.length === 0) {
    log('[INFO] No staged files in git index.', ANSI.yellow);
    return true;
  }

  const rows = fs.readFileSync(matrixFile, 'utf8')
    .split('\n')
    .filter((l) => l.trim().startsWith('|') && !/^\|\s*[-:]+/.test(l.trim()))
    .slice(1); // skip header

  const warnings = [];
  for (const row of rows) {
    const cells = row.split('|').slice(1, -1);
    if (cells.length < 3) continue;
    const primaryPaths = extractPaths(cells[0]);
    const companionPaths = cells.slice(1, -1).flatMap(extractPaths);
    if (primaryPaths.length === 0 || companionPaths.length === 0) continue;

    const hitPrimary = staged.find((sf) => primaryPaths.some((p) => matchesStaged(sf, p)));
    if (!hitPrimary) continue;
    const hasCompanion = staged.some((sf) => companionPaths.some((p) => matchesStaged(sf, p)));
    if (!hasCompanion) {
      warnings.push(`Staged "${hitPrimary}" without companion (${companionPaths.slice(0, 3).join(', ')})`);
    }
  }

  if (warnings.length === 0) {
    log(`[PASS] Sibling parity verified across ${staged.length} staged file(s).`, ANSI.green);
    return true;
  }
  if (process.env.SPECOS_SKIP_SIBLINGS === '1') {
    log(`[WARN] SPECOS_SKIP_SIBLINGS=1 bypass active (${warnings.length} sibling warning(s)).`, ANSI.yellow);
    return true;
  }
  for (const w of warnings) log(`[${strict ? 'FAIL' : 'WARN'}] ${w}`, strict ? ANSI.red : ANSI.yellow);
  return !strict;
}

function classifyLimit(relPath, budgets) {
  if (/\.(css|scss)$/i.test(relPath)) return budgets.cssLines;
  if (/(^|\/)(data|content|fixtures|catalog)\//i.test(relPath)) return budgets.dataLines;
  if (/(^|\/)(views|pages)\/[^/]+\.(tsx|jsx|vue|svelte)$/i.test(relPath)) return budgets.routeShimLines;
  return budgets.moduleLines;
}

export function verifyModularity(cfg, { ratchet = false, initBaseline = false } = {}) {
  log('\n[AUDIT] Auditing code modularity, directory density, and @shared boundaries...', ANSI.cyan);
  const b = cfg.budgets;
  const codeExts = ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.php', '.py', '.css', '.scss'];
  const files = findFiles(cfg.sourceDir, codeExts, cfg.excludeDirs);
  const baselinePath = path.join(cfg.docsDir, 'modularity-baseline.json');

  const oversized = {};
  const dirCounts = {};
  for (const fp of files) {
    const rel = path.relative(cfg.sourceDir, fp).replace(/\\/g, '/');
    const lines = fs.readFileSync(fp, 'utf8').split('\n').length;
    const limit = classifyLimit(rel, b);
    if (lines > limit) oversized[rel] = lines;
    const dir = path.dirname(rel);
    dirCounts[dir] = (dirCounts[dir] || 0) + 1;
  }
  const denseDirs = {};
  for (const [d, c] of Object.entries(dirCounts)) {
    if (c > b.maxFilesPerDir) denseDirs[d] = c;
  }

  if (initBaseline) {
    fs.writeFileSync(baselinePath, JSON.stringify({ oversized, denseDirs }, null, 2) + '\n');
    log(`[PASS] Initialized modularity-baseline.json (${Object.keys(oversized).length} oversized files, ${Object.keys(denseDirs).length} dense dirs).`, ANSI.green);
    return true;
  }

  const baseline = fs.existsSync(baselinePath)
    ? JSON.parse(fs.readFileSync(baselinePath, 'utf8'))
    : { oversized: {}, denseDirs: {} };

  let fail = 0;
  for (const [rel, lines] of Object.entries(oversized)) {
    const prev = baseline.oversized?.[rel];
    if (prev === undefined) {
      log(`[FAIL] New oversized file: ${rel} (${lines}L > ${classifyLimit(rel, b)}L limit).`, ANSI.red);
      fail++;
    } else if (lines > prev) {
      log(`[FAIL] Baseline file grew: ${rel} (${prev}L -> ${lines}L).`, ANSI.red);
      fail++;
    }
  }
  for (const [d, c] of Object.entries(denseDirs)) {
    const prev = baseline.denseDirs?.[d];
    if (prev === undefined || c > prev) {
      log(`[FAIL] Dense directory violation: ${d} (${c} files > ${prev ?? b.maxFilesPerDir}).`, ANSI.red);
      fail++;
    }
  }

  // Forbidden copies check
  for (const copyRel of cfg.forbiddenCopies || []) {
    if (fs.existsSync(path.join(cfg.sourceDir, copyRel))) {
      log(`[FAIL] Forbidden duplicate copy exists: ${copyRel} (use ${cfg.sharedRoot}/ single source).`, ANSI.red);
      fail++;
    }
  }

  // Unidirectional @shared import check
  const sharedDir = path.join(cfg.sourceDir, cfg.sharedRoot || 'shared');
  if (fs.existsSync(sharedDir) && (cfg.appSurfaces || []).length > 0) {
    const sharedFiles = findFiles(sharedDir, ['.ts', '.tsx', '.js', '.mjs'], cfg.excludeDirs);
    for (const sf of sharedFiles) {
      const txt = fs.readFileSync(sf, 'utf8');
      for (const surf of cfg.appSurfaces) {
        const re = new RegExp(`(?:from|import)\\s*\\(?\\s*["'][^"']*${surf.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'g');
        if (re.test(txt)) {
          log(`[FAIL] Reverse import in ${path.relative(cfg.sourceDir, sf)} -> app surface "${surf}".`, ANSI.red);
          fail++;
        }
      }
    }
  }

  if (ratchet && fail === 0) {
    fs.writeFileSync(baselinePath, JSON.stringify({ oversized, denseDirs }, null, 2) + '\n');
    log(`[PASS] Ratcheted modularity-baseline.json (${Object.keys(oversized).length} oversized, ${Object.keys(denseDirs).length} dense dirs).`, ANSI.green);
    return true;
  }

  if (fail === 0) {
    log(`[PASS] Modularity verified across ${files.length} files (${Object.keys(oversized).length} baseline, 0 violations).`, ANSI.green);
    return true;
  }
  return false;
}

export function verifyGatesWired(cfg) {
  log('\n[AUDIT] Auditing related-gates pattern wiring...', ANSI.cyan);
  const relScript = path.join(cfg.sourceDir, cfg.gates.relatedScript);
  const allScript = path.join(cfg.sourceDir, cfg.gates.allScript);
  if (!fs.existsSync(relScript) || !fs.existsSync(allScript)) {
    log('[INFO] Tiered gate runner scripts not present — wiring check skipped.', ANSI.yellow);
    return true;
  }
  const allTxt = fs.readFileSync(allScript, 'utf8');
  const labels = new Set();
  for (const m of allTxt.matchAll(/(?:run_node|run_php_host|run_php_container|run_cli|run_bash|run_gate)\s+\S+\s+"([^"]+)"/g)) {
    labels.add(m[1]);
  }
  for (const m of allTxt.matchAll(/^\s*(?:ok|bad)\s+"([^"]+)"/gm)) labels.add(m[1]);

  const relTxt = fs.readFileSync(relScript, 'utf8');
  const pats = new Set();
  for (const blk of relTxt.matchAll(/\badd\s+([^\n;]+(?:\\\n[^\n;]+)*)/g)) {
    for (const p of blk[1].matchAll(/"([^"]+)"/g)) pats.add(p[1]);
  }
  const unmatched = [...pats].filter((p) => ![...labels].some((l) => new RegExp(p).test(l)));
  if (unmatched.length > 0) {
    log(`[FAIL] Unmatched related-gate pattern(s): ${unmatched.join(', ')}`, ANSI.red);
    return false;
  }
  log(`[PASS] All ${pats.size} related-gate patterns match active gate labels (0 unmatched).`, ANSI.green);
  return true;
}

export function verifyHygiene(cfg) {
  log('\n[AUDIT] Auditing repository hygiene...', ANSI.cyan);
  let fail = 0;
  if (cfg.topology === 'twin-container' && cfg.sourceDir !== cfg.docsDir) {
    for (const forbidden of ['AGENTS.md', '.agents', 'maps', 'rules', 'gaps']) {
      if (fs.existsSync(path.join(cfg.sourceDir, forbidden))) {
        log(`[FAIL] AI meta-file leaked into pure source repo: ${forbidden}`, ANSI.red);
        fail++;
      }
    }
  }
  const junk = findFiles(cfg.sourceDir, ['.orig', '.bak', '.tmp', '.swp'], cfg.excludeDirs);
  for (const j of junk) {
    log(`[FAIL] Temporary junk file in source repo: ${path.relative(cfg.sourceDir, j)}`, ANSI.red);
    fail++;
  }
  if (fail === 0) {
    log('[PASS] Repository hygiene clean.', ANSI.green);
    return true;
  }
  return false;
}
