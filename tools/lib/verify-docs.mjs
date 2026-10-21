/**
 * SpecOS v2 — Documentation, link, budget, placeholder, and assumptions verifiers.
 */

import fs from 'node:fs';
import path from 'node:path';
import { ANSI, log, findFiles, stripCodeFences } from './fs-utils.mjs';

function collectDocTargets(cfg, selfMode = false) {
  const roots = selfMode
    ? ['README.md', 'PROTOCOL.md', 'RE-TRIGGER.md', 'REVERSE-SYNC.md', 'DEPRECATE.md', 'CUTOVER.md', 'REFACTOR.md', 'core-engine', 'docs', 'skills', 'stack-profiles']
    : ['AGENTS.md', 'maps', 'rules', '.agents/skills'];
  const files = [];
  for (const rel of roots) {
    const abs = path.join(cfg.docsDir, rel);
    if (!fs.existsSync(abs)) continue;
    if (fs.statSync(abs).isFile()) files.push(abs);
    else files.push(...findFiles(abs, ['.md'], cfg.excludeDirs));
  }
  return [...new Set(files)].sort();
}

export function verifyLinks(cfg, { selfMode = false } = {}) {
  log(`\n[AUDIT] Auditing relative markdown links (${selfMode ? 'SpecOS self-check' : 'AGENTS/maps/rules/skills'})...`, ANSI.cyan);
  const files = collectDocTargets(cfg, selfMode);
  if (files.length === 0) {
    log('[INFO] No markdown targets found.', ANSI.yellow);
    return true;
  }

  let broken = 0;
  let checked = 0;
  const linkRe = /\[([^\]]*)\]\(([^)]+)\)/g;

  for (const file of files) {
    const relFile = path.relative(cfg.docsDir, file);
    const cleaned = stripCodeFences(fs.readFileSync(file, 'utf8'));
    let m;
    linkRe.lastIndex = 0;
    while ((m = linkRe.exec(cleaned)) !== null) {
      const raw = m[2].trim();
      if (/^(https?:|mailto:|file:|#)/i.test(raw)) continue;
      const target = raw.split('#')[0].split(/\s+/)[0].trim();
      if (!target) continue;
      checked++;
      const resolved = path.resolve(path.dirname(file), target);
      if (!fs.existsSync(resolved)) {
        log(`[FAIL] Broken link in ${relFile} -> ${raw}`, ANSI.red);
        broken++;
      }
    }
  }

  if (broken === 0) {
    log(`[PASS] Verified ${checked} links across ${files.length} markdown files (0 broken).`, ANSI.green);
    return true;
  }
  return false;
}

export function verifyBudgets(cfg) {
  log('\n[AUDIT] Auditing context budgets (AGENTS.md, handoff, maps/)...', ANSI.cyan);
  let hasError = false;
  const b = cfg.budgets;

  const agentsFile = path.join(cfg.docsDir, 'AGENTS.md');
  if (fs.existsSync(agentsFile)) {
    const kb = fs.statSync(agentsFile).size / 1024;
    if (kb > b.agentsMaxKB) {
      log(`[FAIL] AGENTS.md (${kb.toFixed(2)} KB) exceeds ${b.agentsMaxKB} KB IDE auto-injection ceiling.`, ANSI.red);
      hasError = true;
    } else {
      log(`[PASS] AGENTS.md within ceiling (${kb.toFixed(2)} KB / ${b.agentsMaxKB} KB).`, ANSI.green);
    }
  }

  const handoffFile = path.join(cfg.docsDir, 'docs', 'handoff', 'WHERE_WE_LEFT_OFF.md');
  if (fs.existsSync(handoffFile)) {
    const kb = fs.statSync(handoffFile).size / 1024;
    if (kb > b.handoffMaxKB) {
      log(`[FAIL] WHERE_WE_LEFT_OFF.md (${kb.toFixed(2)} KB) exceeds ${b.handoffMaxKB} KB rolling cap. Rotate older deltas to HANDOFF-ARCHIVE.md.`, ANSI.red);
      hasError = true;
    } else {
      log(`[PASS] WHERE_WE_LEFT_OFF.md within rolling cap (${kb.toFixed(2)} KB / ${b.handoffMaxKB} KB).`, ANSI.green);
    }
  }

  const mapsDir = path.join(cfg.docsDir, 'maps');
  if (fs.existsSync(mapsDir)) {
    const mapFiles = findFiles(mapsDir, ['.md'], cfg.excludeDirs);
    for (const f of mapFiles) {
      const rel = path.relative(cfg.docsDir, f);
      const kb = fs.statSync(f).size / 1024;
      const isIndexOrSchema = rel.endsWith('00-architecture-schema.md') || rel === path.join('maps', 'README.md');
      const limit = isIndexOrSchema ? b.schemaMaxKB : b.mapSliceMaxKB;
      if (kb > limit) {
        log(`[FAIL] Oversize map ${rel} (${kb.toFixed(2)} KB > ${limit} KB limit).`, ANSI.red);
        hasError = true;
      }
    }
    if (!hasError) {
      log(`[PASS] All ${mapFiles.length} map files within budget.`, ANSI.green);
    }
  }

  return !hasError;
}

export function verifyMaps(cfg) {
  const a = verifyLinks(cfg);
  const b = verifyBudgets(cfg);
  return a && b;
}

export function verifyPlaceholders(cfg) {
  log('\n[AUDIT] Auditing materialized files for unresolved {{PLACEHOLDERS}}...', ANSI.cyan);
  const exclude = [...cfg.excludeDirs, 'blueprints'];
  const targets = [
    path.join(cfg.docsDir, 'AGENTS.md'),
    path.join(cfg.docsDir, 'specos.config.json'),
    ...findFiles(path.join(cfg.docsDir, 'maps'), ['.md'], exclude),
    ...findFiles(path.join(cfg.docsDir, 'rules'), ['.md'], exclude),
    ...findFiles(path.join(cfg.docsDir, 'docs'), ['.md'], exclude),
    ...findFiles(path.join(cfg.docsDir, '.agents', 'skills'), ['.md'], exclude),
  ].filter((f) => fs.existsSync(f));

  if (targets.length === 0) {
    log('[INFO] No materialized docs found to scan for placeholders.', ANSI.yellow);
    return true;
  }

  const phRe = /\{\{[A-Z0-9_]{3,}\}\}/g;
  let bad = 0;
  for (const f of targets) {
    const cleaned = stripCodeFences(fs.readFileSync(f, 'utf8'));
    const hits = cleaned.match(phRe);
    if (hits && hits.length > 0) {
      log(`[FAIL] Unresolved placeholder(s) in ${path.relative(cfg.docsDir, f)}: ${[...new Set(hits)].join(', ')}`, ANSI.red);
      bad++;
    }
  }

  if (bad === 0) {
    log(`[PASS] Zero unresolved placeholders across ${targets.length} files.`, ANSI.green);
    return true;
  }
  return false;
}

export function verifyAssumptions(cfg) {
  log('\n[AUDIT] Auditing architecture assumptions ledger...', ANSI.cyan);
  const ledgerFile = path.join(cfg.docsDir, 'gaps', 'assumptions-ledger.md');
  if (!fs.existsSync(ledgerFile)) {
    log('[INFO] No gaps/assumptions-ledger.md found (pre-scaffold or all explicit).', ANSI.yellow);
    return true;
  }
  const content = fs.readFileSync(ledgerFile, 'utf8');
  if (content.includes('[UNCONFIRMED_BLOCKER]') || content.includes('[ACTION_REQUIRED]')) {
    log('[FAIL] Unconfirmed critical blockers found in gaps/assumptions-ledger.md.', ANSI.red);
    return false;
  }
  log('[PASS] Assumptions ledger verified with zero unconfirmed blockers.', ANSI.green);
  return true;
}
