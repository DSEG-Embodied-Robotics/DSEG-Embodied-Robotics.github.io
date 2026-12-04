#!/bin/sh
# 本机每日更新：跑确定性流程，然后把结果提交并推到 GitHub Pages。
#
#   ./tools/local-daily.sh
#
# 「开论文正文核对数字」这一步不在这里——那由 DSH 定时任务（每天 08:00）完成，
# 本脚本 08:30 跑，正好把 agent 写好的 verified-*.json 一起带上线。
set -e
cd "$(dirname "$0")/.."

DAY=$(date +%F)
mkdir -p runs
LOG="runs/local-daily-${DAY}.log"
exec >>"$LOG" 2>&1
echo ""
echo "===== local daily $(date '+%F %T') ====="

# 1. 拉候选（只落 runs/，不入库）
node tools/discover.mjs --since "$(date -v-3d +%Y-%m-%d 2>/dev/null || date -d '3 days ago' +%Y-%m-%d)" \
  --out "runs/candidates-${DAY}.json" || echo "[warn] discover 失败，继续"

# 2. 热度采样（GitHub 限额时保留旧值）
node tools/refresh.mjs || echo "[warn] refresh 有源失败，保留旧值"

# 3. 链接审计（404 只报告）
node tools/audit-links.mjs || echo "[warn] audit 有告警，继续"

# 3b. 开源状态复核（只报告不改数据：论文没写不等于没开源，需人工确认后写进 verified-*.json）
node tools/verify-openness.mjs || echo "[warn] verify-openness 有待核查项"

# 4. 构建 → 冒烟 → 提交 → 推送（publish.sh 内部会做，失败即中止）
./tools/publish.sh "chore(data): 本机每日更新 ${DAY}"

echo "===== done $(date '+%F %T') ====="
