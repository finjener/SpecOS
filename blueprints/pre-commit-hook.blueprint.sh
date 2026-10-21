#!/usr/bin/env bash
# {{PROJECT_CODE_NAME}} Pre-Commit Verification Hook
# Installed by SpecOS v2.0 Scaffolding Engine
#
# Modes:
#   Default:         links + budgets + placeholders + modularity + hygiene + sibling WARN
#   SPECOS_TIER=1:   skips sibling matrix check for cosmetic single-file edits
#   SPECOS_STRICT=1: blocks commit on missing sibling companions (CI / Tier 2-3)
#   SPECOS_SKIP_SIBLINGS=1: explicit emergency bypass for sibling check

set -euo pipefail

echo "[pre-commit] Running SpecOS architecture and modularity checks..."

if command -v node >/dev/null 2>&1; then
    VERIFIER=""
    if [ -f "tools/verify-specos.mjs" ]; then
        VERIFIER="tools/verify-specos.mjs"
    elif [ -f "../tools/verify-specos.mjs" ]; then
        VERIFIER="../tools/verify-specos.mjs"
    fi

    if [ -n "$VERIFIER" ]; then
        SIBLING_FLAG=""
        if [ "${SPECOS_STRICT:-0}" = "1" ]; then
            SIBLING_FLAG="--strict"
        fi
        node "$VERIFIER" verify-links || exit 1
        node "$VERIFIER" verify-budgets || exit 1
        node "$VERIFIER" verify-placeholders || exit 1
        node "$VERIFIER" verify-modularity || exit 1
        node "$VERIFIER" verify-hygiene || exit 1
        node "$VERIFIER" verify-siblings $SIBLING_FLAG || exit 1
    fi
fi

# Reject unresolved git merge conflict markers
if git diff --cached | grep -E "^[<>=]{7}" >/dev/null 2>&1; then
    echo "[pre-commit ERROR] Merge conflict markers detected in staged files." >&2
    exit 1
fi

echo "[pre-commit OK] Verification passed."
exit 0
