#!/bin/sh
# Refresh popularity, regenerate the audit report, rebuild the static site.
set -e
cd "$(dirname "$0")/.."
node tools/refresh.mjs
node tools/report.mjs
node tools/build.mjs
echo "done — serve with ./tools/serve.sh"
