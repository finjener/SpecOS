/**
 * SpecOS v2 — Zero-dependency filesystem, config, and tree-reader utilities.
 * Also provides readTreeSources() to prevent silent-green static gates after splitting monoliths.
 */

import fs from 'node:fs';
import path from 'node:path';

export const ANSI = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
  bold: '\x1b[1m',
};

export function log(msg, color = ANSI.reset) {
  console.log(`${color}${msg}${ANSI.reset}`);
}

export const DEFAULT_CONFIG = {
  projectCode: 'project_specos',
  topology: 'in-repo',
  docsRoot: '.',
  sourceRoot: '.',
  hooksPath: '.git/hooks',
  sharedRoot: 'shared',
  forbiddenCopies: [],
  appSurfaces: [],
  excludeDirs: ['.git', 'node_modules', 'dist', 'build', 'vendor', '.next', '__pycache__'],
  budgets: {
    agentsMaxKB: 20,
    handoffMaxKB: 4,
    mapSliceMaxKB: 4,
    schemaMaxKB: 16,
    routeShimLines: 150,
    moduleLines: 350,
    cssLines: 400,
    dataLines: 750,
    maxFilesPerDir: 12,
  },
  gates: {
    relatedScript: 'scripts/run-related-gates.sh',
    allScript: 'scripts/run-all-gates.sh',
  },
};

export function loadConfig(rootDir, configOverride = null) {
  const baseDir = path.resolve(rootDir || process.cwd());
  const cfgPath = configOverride
    ? path.resolve(baseDir, configOverride)
    : path.join(baseDir, 'specos.config.json');
  let raw = {};
  if (fs.existsSync(cfgPath)) {
    raw = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  }
  const merged = {
    ...DEFAULT_CONFIG,
    ...raw,
    budgets: { ...DEFAULT_CONFIG.budgets, ...(raw.budgets || {}) },
    gates: { ...DEFAULT_CONFIG.gates, ...(raw.gates || {}) },
  };
  return {
    ...merged,
    baseDir,
    docsDir: path.resolve(baseDir, merged.docsRoot),
    sourceDir: path.resolve(baseDir, merged.sourceRoot),
    configPath: cfgPath,
  };
}

export function findFiles(dir, exts = ['.md'], excludeDirs = DEFAULT_CONFIG.excludeDirs) {
  if (!fs.existsSync(dir)) return [];
  const exSet = new Set(excludeDirs);
  const out = [];
  const walk = (cur) => {
    for (const entry of fs.readdirSync(cur, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!exSet.has(entry.name)) walk(path.join(cur, entry.name));
      } else if (entry.isFile()) {
        if (!exts || exts.length === 0 || exts.some((e) => entry.name.endsWith(e))) {
          out.push(path.join(cur, entry.name));
        }
      }
    }
  };
  walk(dir);
  return out.sort();
}

/**
 * Strips fenced code blocks (``` ... ```) and optional <!-- specos-ignore-links --> blocks
 * so example markdown inside code snippets never triggers false positives.
 */
export function stripCodeFences(markdown) {
  return markdown
    .replace(/<!--\s*specos-ignore-links\s*-->[\s\S]*?<!--\s*\/specos-ignore-links\s*-->/g, '')
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]+`/g, '');
}

/**
 * Anti-Silent-Green helper: concatenates all source files under a refactored feature tree
 * so static contract/permission gates scan the entire module instead of a 1-line shim.
 */
export function readTreeSources(dir, exts = ['.ts', '.tsx', '.js', '.mjs', '.php', '.css']) {
  if (!fs.existsSync(dir)) return '';
  return findFiles(dir, exts)
    .map((fp) => `\n/* --- ${fp} --- */\n` + fs.readFileSync(fp, 'utf8'))
    .join('\n');
}
