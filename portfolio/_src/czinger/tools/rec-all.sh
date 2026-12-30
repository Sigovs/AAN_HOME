#!/bin/sh
# one at a time (CLAUDE.md: record clips one at a time)
cd "$(dirname "$0")/.."
for c in "$@"; do echo "== $c"; node tools/rec.mjs "$c" 2>&1 | tail -2; done
