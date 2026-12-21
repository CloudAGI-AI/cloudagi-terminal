#!/usr/bin/env bash
# Mobile Lighthouse on every page of a running build.
# Usage: bash scripts/lighthouse.sh [base-url]   (default http://localhost:3000)
# Needs the lighthouse CLI on PATH (or via bunx) and Chrome installed.
set -euo pipefail
BASE="${1:-http://localhost:3000}"
OUT="${LH_OUT:-.lighthouse}"
mkdir -p "$OUT"
for path in / /work /notes /notes/harness-adapters /notes/agent-ladder /notes/telugu-asr /join /contact /facts; do
  name=$(echo "$path" | sed 's|^/$|home|; s|^/||; s|/|-|g')
  lighthouse "$BASE$path" --quiet --output=json --output-path="$OUT/$name.json" \
    --only-categories=performance,accessibility,best-practices,seo \
    --chrome-flags="--headless=new --no-sandbox" >/dev/null
  node -e 'const r=require(require("path").resolve(process.argv[1]));const c=r.categories;console.log(process.argv[2].padEnd(26),["performance","accessibility","best-practices","seo"].map(k=>k.slice(0,4)+" "+Math.round(c[k].score*100)).join("  "))' "$OUT/$name.json" "$path"
done
