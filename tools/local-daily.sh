#!/bin/sh
# 本机每日更新：跑确定性流程，然后把结果提交并推到 GitHub Pages。
#
#   ./tools/local-daily.sh
#
# 「开论文正文核对数字」这一步不在这里——那由 DSH 定时任务（每天 08:00）完成，
# 它把核对结果写成 data/verified-*.json；本脚本 09:00 跑，先 import 进库再带上线。
#
# 数据源是 radar.db。data/radar.json 是导出产物，不入库。
set -e
cd "$(dirname "$0")/.."

DAY=$(date +%F)
mkdir -p runs
LOG="runs/local-daily-${DAY}.log"
exec >>"$LOG" 2>&1
echo ""
echo "===== local daily $(date '+%F %T') ====="

# 0. 把 agent 写好的批次导入库（引文闸门由数据库触发器强制，不通过会中止）
NEW=$(ls data/verified-*.json 2>/dev/null | grep -v '\.bak' | tr '\n' ',' | sed 's/,$//')
if [ -n "$NEW" ]; then
  echo "-- import 批次"
  node tools/db.mjs import "$NEW" || echo "[warn] import 有条目被约束拦下，见上"
fi

# 1. 拉候选（只落 runs/，不入库）
node tools/discover.mjs --since "$(date -v-3d +%Y-%m-%d 2>/dev/null || date -d '3 days ago' +%Y-%m-%d)" \
  --out "runs/candidates-${DAY}.json" || echo "[warn] discover 失败，继续"

# 2. 热度采样（GitHub 限额时保留旧值）
node tools/refresh.mjs || echo "[warn] refresh 有源失败，保留旧值"

# 3. 链接审计（404 只报告）
node tools/audit-links.mjs || echo "[warn] audit 有告警，继续"

# 3b. 开源状态复核（只报告不改数据：论文没写不等于没开源，需人工确认后写进 verified-*.json 再 import）
node tools/verify-openness.mjs || echo "[warn] verify-openness 有待核查项"

# 4. 校验 → dump/manifest/export → 构建 → 冒烟 → 提交 → 推送（publish.sh 内部会做，失败即中止）
./tools/publish.sh "chore(data): 本机每日更新 ${DAY}"

echo "===== done $(date '+%F %T') ====="
