#!/bin/sh
# Serve the radar on the local network: ./tools/serve.sh [port]
# Then open http://<this-machine-ip>:<port>/ on any device in the same LAN.
set -e
cd "$(dirname "$0")/.."
PORT="${1:-8899}"
# index.html 不入库（构建产物）。缺失或比数据旧就重建，避免看到过期页面。
if [ ! -f index.html ] || [ data/radar.json -nt index.html ] || [ src/template.html -nt index.html ]; then
  echo "building index.html …"
  node tools/build.mjs
fi
IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || hostname -I 2>/dev/null | awk '{print $1}')
echo "serving $(pwd) on port ${PORT}"
[ -n "$IP" ] && echo "LAN:   http://${IP}:${PORT}/"
echo "mDNS:  http://$(hostname):${PORT}/   （IP 变了也能用）"
echo "local: http://127.0.0.1:${PORT}/"
exec python3 -m http.server "${PORT}" --bind 0.0.0.0
