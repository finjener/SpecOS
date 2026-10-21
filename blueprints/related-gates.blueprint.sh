#!/usr/bin/env bash
# =============================================================================
# run-related-gates.sh — 3-Tier Quality Gate Runner ({{PROJECT_CODE_NAME}})
#
# Tiers:
#   TINY (default, <1 min): build + typecheck + static contracts + modularity
#   --related:              1st-degree blast radius (siblings, integration, UI)
#   FULL (owner-only):      OWNER_RUN=1 ./scripts/run-all-gates.sh
#
# Usage:
#   ./scripts/run-related-gates.sh
#   ./scripts/run-related-gates.sh --related
#   ./scripts/run-related-gates.sh --dry-run
#   ./scripts/run-related-gates.sh --files path/a path/b
# =============================================================================
set -uo pipefail

DRY=0
TINY=1
declare -a FILES=()
while [[ $# -gt 0 ]]; do
    case "$1" in
        --dry-run) DRY=1 ;;
        --tiny) TINY=1 ;;
        --related) TINY=0 ;;
        --files) shift; while [[ $# -gt 0 && "$1" != --* ]]; do FILES+=("$1"); shift; done; continue ;;
        *) FILES+=("$1") ;;
    esac
    shift
done

if [[ ${#FILES[@]} -eq 0 ]]; then
    while IFS= read -r f; do FILES+=("$f"); done < <(git status --porcelain -uall | sed -E 's/^...//' | sed 's/.* -> //')
fi

declare -A SEL=()
add() { local p; for p in "$@"; do SEL["$p"]=1; done; }

for f in "${FILES[@]:-}"; do
    [[ -z "$f" ]] && continue
    case "$f" in
        shared/*) add "build" "verify-modularity" "contract" ;;
        src/features/*|src/views/*) add "build" "verify-modularity" "contract" ;;
        scripts/*) add "verify-gates-wired" "verify-modularity" ;;
        maps/*|rules/*|AGENTS.md) add "verify-links" "verify-budgets" "verify-hygiene" ;;
        *) add "verify-modularity" "contract" ;;
    esac
done

if [[ ${#SEL[@]} -eq 0 ]]; then
    add "verify-modularity" "verify-links"
fi

PATTERN=$(printf '%s\n' "${!SEL[@]}" | LC_ALL=C sort | paste -sd'|' -)
MODE="TINY"; [[ $TINY -eq 0 ]] && MODE="RELATED"
echo "=== Gate Run: $MODE (${#FILES[@]} changed file(s)) ==="
echo "Selected pattern: $PATTERN"

if [[ $DRY -eq 1 ]]; then
    exit 0
fi

GATE_MATCH="$PATTERN" ./scripts/run-all-gates.sh
