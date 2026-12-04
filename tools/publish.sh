#!/bin/sh
# 本地核对完数据后，一键发布到 GitHub Pages。
#
#   ./tools/publish.sh                  # 自动生成提交信息
#   ./tools/publish.sh "新增 3 条 WAM"   # 自定义提交信息
#
# 做的事：合并已验证数据 → 引文闸门校验 → 重建 → 冒烟测试 → 拉取远端 → 提交 → 推送
# 任何一步失败就停下，不会把坏数据推上去。
set -e
cd "$(dirname "$0")/.."
MSG="${1:-chore(data): 更新 $(date +%F)}"

MARKER="runs/PENDING_PUSH"
if [ -f "$MARKER" ]; then
  echo "== 发现上次未推送的提交，先尝试补推"
  if retry git push origin main; then
    rm -f "$MARKER"
    echo "   补推成功"
  else
    echo "   仍然推不上去，继续本地提交"
  fi
fi

echo "== 1/6 校验数据库"
node tools/validate.mjs >/dev/null && echo "   合规"

echo "== 2/6 重新生成 review 产物与页面"
node tools/db.mjs dump >/dev/null
node tools/db.mjs manifest >/dev/null
node tools/db.mjs export >/dev/null
node tools/report.mjs >/dev/null
node tools/build.mjs

echo "== 3/6 冒烟测试 + dump 一致性"
node tools/smoke.mjs >/dev/null && echo "   冒烟通过"
node tools/db.mjs verify >/dev/null && echo "   radar.sql 与库一致"

# 这台机器走代理，GitHub SSH 偶尔会被掐断；重试 3 次再放弃
retry() {
  n=0
  until "$@"; do
    n=$((n+1))
    [ "$n" -ge 3 ] && return 1
    echo "   网络失败，第 $n 次重试…"
    sleep 3
  done
}

MARKER="runs/PENDING_PUSH"

echo "== 4/6 拉取远端（本地 agent 与云端可能都改过数据）"
if ! retry git pull --rebase --autostash origin main; then
  echo "   远端不可达（代理/网络问题），本次跳过拉取，先提交到本地"
fi

echo "== 5/6 提交"
git add -A
if git diff --cached --quiet; then
  echo "   没有变化，跳过提交"
else
  git -c user.name="RUSHHE" \
      -c user.email="63961439+RUSHHE@users.noreply.github.com" \
      commit -q -m "$MSG"
  echo "   已提交：$MSG"
fi

echo "== 6/6 推送"
if retry git push origin main; then
  rm -f "$MARKER"
  echo "== 完成，Pages 会在 1-2 分钟内自动部署"
  echo "   https://DSEG-Embodied-Robotics.github.io/"
else
  # 网络不通时不让每日任务失败：提交留在本地，下次运行先补推
  date '+%F %T' >> "$MARKER"
  echo "== 推送失败：提交已保存在本地，已记入 $MARKER"
  echo "   下次运行会先尝试补推；也可以等网络恢复后手动执行 ./tools/publish.sh"
  exit 0
fi
