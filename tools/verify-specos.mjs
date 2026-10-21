#!/usr/bin/env node
/**
 * SpecOS v2 — Zero-Dependency Architecture, Modularity & Contract Verifier CLI.
 *
 * Usage:
 *   node tools/verify-specos.mjs [command] [flags]
 *
 * Commands:
 *   all | verify-links | verify-budgets | verify-maps | verify-placeholders |
 *   verify-contracts | verify-assumptions | verify-siblings | verify-modularity |
 *   verify-gates-wired | verify-hygiene
 *
 * Flags:
 *   --strict          Fail (exit 1) on missing sibling companions
 *   --ratchet         Lower modularity-baseline.json after splitting files
 *   --init-baseline   Snapshot current brownfield repo into modularity-baseline.json
 *   --self            Audit the SpecOS generator repository itself
 *   --root <dir>      Target project root (default: cwd)
 *   --config <file>   Explicit path to specos.config.json
 */

import fs from 'node:fs';
import path from 'node:path';
import { ANSI, log, loadConfig } from './lib/fs-utils.mjs';
import {
  verifyLinks,
  verifyBudgets,
  verifyMaps,
  verifyPlaceholders,
  verifyAssumptions,
} from './lib/verify-docs.mjs';
import {
  verifySiblings,
  verifyModularity,
  verifyGatesWired,
  verifyHygiene,
} from './lib/verify-code.mjs';

const args = process.argv.slice(2);
const flags = {
  strict: args.includes('--strict'),
  ratchet: args.includes('--ratchet'),
  initBaseline: args.includes('--init-baseline'),
  selfMode: args.includes('--self'),
  root: null,
  config: null,
};

const positional = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--root' && args[i + 1]) {
    flags.root = args[++i];
  } else if (args[i] === '--config' && args[i + 1]) {
    flags.config = args[++i];
  } else if (!args[i].startsWith('--')) {
    positional.push(args[i]);
  }
}

const command = positional[0] || 'all';
const cfg = loadConfig(flags.root || process.cwd(), flags.config);

// Auto-detect SpecOS generator repo self-check when blueprints/ exists without maps/
if (!flags.selfMode && fs.existsSync(path.join(cfg.docsDir, 'blueprints')) && !fs.existsSync(path.join(cfg.docsDir, 'maps'))) {
  flags.selfMode = true;
}

let success = true;
switch (command) {
  case 'verify-links':
    success = verifyLinks(cfg, flags);
    break;
  case 'verify-budgets':
    success = verifyBudgets(cfg);
    break;
  case 'verify-maps':
    success = verifyMaps(cfg);
    break;
  case 'verify-placeholders':
  case 'verify-contracts':
    success = verifyPlaceholders(cfg);
    break;
  case 'verify-assumptions':
    success = verifyAssumptions(cfg);
    break;
  case 'verify-siblings':
    success = verifySiblings(cfg, flags);
    break;
  case 'verify-modularity':
    success = verifyModularity(cfg, flags);
    break;
  case 'verify-gates-wired':
    success = verifyGatesWired(cfg);
    break;
  case 'verify-hygiene':
    success = verifyHygiene(cfg);
    break;
  case 'all': {
    const results = [
      verifyLinks(cfg, flags),
      verifyBudgets(cfg),
      verifyPlaceholders(cfg),
      verifyAssumptions(cfg),
      verifySiblings(cfg, flags),
      verifyModularity(cfg, flags),
      verifyGatesWired(cfg),
      verifyHygiene(cfg),
    ];
    success = results.every(Boolean);
    break;
  }
  default:
    log(`Unknown command: ${command}`, ANSI.red);
    process.exit(1);
}

log('\n------------------------------------------------------------');
if (success) {
  log('[OK] SpecOS verification passed.', ANSI.bold + ANSI.green);
  process.exit(0);
} else {
  log('[ERROR] SpecOS verification failed. Resolve errors above.', ANSI.bold + ANSI.red);
  process.exit(1);
}
