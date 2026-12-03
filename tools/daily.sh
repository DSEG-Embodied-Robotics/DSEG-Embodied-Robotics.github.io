#!/bin/sh
# One daily run: discover candidates, (optionally) let an agent verify them,
# merge, sample popularity, rebuild the site.
#
#   ./tools/daily.sh                 # deterministic only: popularity + rebuild, keeps a candidate log
#   RADAR_AGENT_CMD='…' ./tools/daily.sh   # also ingests new models through that agent command
#
# The agent command receives the candidate file path as its first argument and
# must write verified entries (see tools/merge-verified.mjs for the shape) to
# data/verified-daily.json. Nothing is ingested when the command is unset, so a
# scheduled run can never introduce an unverified number by itself.
set -e
cd "$(dirname "$0")/.."
DAY=$(date +%F)
LOG="runs/${DAY}.log"
mkdir -p runs
exec 3>&1
{
  echo "== radar daily $DAY =="
  echo "-- discover"
  node tools/discover.mjs --since "$(date -v-1d +%Y-%m-%d 2>/dev/null || date -d 'yesterday' +%Y-%m-%d)" --out "runs/candidates-${DAY}.json"

  if [ -n "${RADAR_AGENT_CMD:-}" ]; then
    echo "-- agent verify"
    rm -f data/verified-daily.json
    sh -c "$RADAR_AGENT_CMD runs/candidates-${DAY}.json" || echo "agent step failed; skipping ingestion"
    if [ -f data/verified-daily.json ]; then
      node -e 'const v=require("./data/verified-daily.json");if(!Array.isArray(v)||v.length===0)process.exit(3)' \
        && node tools/merge-verified.mjs --in data/verified-daily.json --window-since 2026-09-01 \
        || echo "no usable verified entries"
    fi
  else
    echo "-- agent step skipped (RADAR_AGENT_CMD unset): candidates logged only, nothing ingested"
  fi

  echo "-- refresh popularity"
  node tools/refresh.mjs || echo "refresh had source failures; previous values kept"
  echo "-- report + build"
  node tools/report.mjs
  node tools/build.mjs
  echo "== done =="
} 2>&1 | tee -a "$LOG" >&3
