# 部署到 GitHub Pages + 每日自动更新

站点是零依赖静态页（`index.html` + `data/radar.json`），不需要服务器、不需要构建工具链，直接放 GitHub 上就能看。

## 一、仓库里放什么

| 进仓库 | 不进仓库（`.gitignore`） |
| --- | --- |
| `index.html`、`src/template.html` | `data/cache/`（22MB 论文全文，随时可用 `tools/extract.mjs` 重抓） |
| `data/radar.json`、`data/verified-*.json` | `data/candidates*.json`、`shortlist*.json`、`scored.json`（发现阶段的中间产物） |
| `tools/`、`docs/`、`dist/` | `runs/`（每日运行日志） |
| `.github/workflows/` | |

仓库体积约 4MB。`data/verified-*.json` 建议保留：它是逐条核对的原始记录，公开出去等于把台账一起给人看。

## 线上地址

**https://DSEG-Embodied-Robotics.github.io/**

仓库：`DSEG-Embodied-Robotics/DSEG-Embodied-Robotics.github.io`（仓库名就是 `<组织名>.github.io`，所以站点发布在根路径，没有子目录后缀）。

Pages 的 Source 已设为 **GitHub Actions**，`pages.yml` 每次 push 到 `main` 都会自动重新部署。

## 二、第一次部署（5 步，已完成，留作参考）

```bash
cd "vla-wam-site"

git init -b main
git add -A
git commit -m "init: VLA / WAM / Agent 雷达"
git remote add origin git@github.com:<你的账号>/<仓库名>.git
git push -u origin main
```

然后在 GitHub 网页上：

1. **Settings → Pages → Source 选 “GitHub Actions”**（不要选 branch，本仓库用 `pages.yml` 发布）
2. **Settings → Actions → General → Workflow permissions** 选 **Read and write**（每日任务要提交数据）
3. 手动跑一次 `deploy-pages`（Actions 页面 → 左侧 deploy-pages → Run workflow）
4. 等 1–2 分钟，地址是 `https://<账号>.github.io/<仓库名>/`
5. 可选：**Settings → Secrets → Actions** 加 `HF_TOKEN`（Hugging Face 下载量采样更稳），`GITHUB_TOKEN` 由 Actions 自动提供

> 如果仓库名就叫 `<账号>.github.io`，地址会变成 `https://<账号>.github.io/`，路径更短。

## 三、每日自动更新在哪处理（已改为本机）

每日更新**跑在这台 Mac 上**，云端只负责部署。

| 环节 | 位置 | 时间 |
| --- | --- | --- |
| 开论文正文核对数字 | DSH 定时任务（agent） | 每天 08:00 |
| 拉候选 / 采热度 / 审计 / 重建 / 冒烟 / 提交推送 | 本机 launchd `com.radar.daily` | 每天 09:00 |
| 部署 | GitHub Actions `pages.yml` | 每次 push 自动 |

本机任务由 `tools/local-daily.sh` 驱动，launchd 配置在 `tools/com.radar.daily.plist`：

```bash
# 安装 / 重装
cp tools/com.radar.daily.plist ~/Library/LaunchAgents/
launchctl load -w ~/Library/LaunchAgents/com.radar.daily.plist

# 查看是否在跑、手动触发一次
launchctl list | grep radar
launchctl kickstart -k "gui/$(id -u)/com.radar.daily"

# 日志
tail -f runs/local-daily-$(date +%F).log
```

**云端定时已关闭**：`daily.yml` 现在只剩 `workflow_dispatch`（手动触发），避免两边同时改 `data/radar.json`。

### 网络不稳时的行为

这台机器走代理，GitHub SSH/HTTPS 会间歇性被掐断。`tools/publish.sh` 因此做了：

- 拉取/推送各重试 3 次；
- 推不上去**不算失败**：提交留在本地，写 `runs/PENDING_PUSH` 标记，脚本仍以 0 退出（launchd 不会每天报错）；
- 下次运行时**先尝试补推**，成功后清掉标记。

所以哪怕连着几天推不上去，数据也不会丢，网络恢复后自动补。

## 四、新模型怎么进库（两条路）

**A. 本地跑一次 agent 核对，然后 push（推荐）**

```bash
cd vla-wam-site
RADAR_AGENT_CMD='<你的 agent 命令>' ./tools/daily.sh
# 产物落在 data/verified-daily.json，确认无误后：
git add -A && git commit -m "data: 新增 N 条（已核对）" && git push
```

`RADAR_AGENT_CMD` 收到的第一个参数是候选文件路径，它需要把核对结果写成 `data/verified-daily.json`（结构见 `tools/merge-verified.mjs`）。命令不设置时，`daily.sh` 只更新热度，**一条都不会入库**——这是刻意设计。

**B. 完全托管在 Actions（要改造成本）**

需要新写一个 `tools/verify-llm.mjs`：调 OpenAI 兼容接口，把每篇候选的 `data/cache/<id>.full.txt` 切片喂进去，要求返回带 `quote` 的 JSON，再走 `merge-verified.mjs`。可行的前提是：
- 有稳定的模型额度；
- 保留 `tools/smoke.mjs` + 引文逐字校验（现在每次合并都会校验 quote 是否真在正文里，不通过就不该合并）；
- 最好只让它开 PR，人看一眼再合，而不是直接推 main。

这条路我没默认开启，因为一旦模型开始"编造一个看起来合理的数字"，这个站的立身之本就没了。

## 五、现在这台机器上已经在跑的「每日更新」

这台机器上已经有一个 **DSH 定时任务**（每天 08:00 北京时间，标题「每日刷新 VLA/WAM 雷达」（旧名，可改为「每日刷新具身雷达」））在跑 agent 核对，产物落在 `data/verified-2026-<字母>.json`。它和 GitHub Actions 的分工建议是：

| 环节 | 谁来做 | 说明 |
| --- | --- | --- |
| 开论文正文核对数字 | **本地 DSH 任务** | 需要 LLM 读全文，Actions 里做不了 |
| 采样热度 / 重建页面 / 体检 | **GitHub Actions** | 每天 08:10，机器关机也能跑 |
| 提交与部署 | 谁改了谁 push，Actions 自动部署 | 建议本地任务跑完先 `git pull --rebase` 再 push |

如果两个都想留，注意冲突：本地任务和 Actions 都可能改 `data/radar.json`。最省事的做法是**只让本地任务 push 数据**，把 `daily.yml` 里的「提交变更」步骤注释掉，Actions 只负责部署与体检。

## 六、引文闸门（2026-12 新增）

`tools/merge-verified.mjs` 现在会**逐条校验引文**：每条 `evidence.quote` 必须能在 `data/cache/<id>.full.txt` 里逐字找到，否则**拒绝合并**并列出失败项。

- 论文外来源（官方仓库、模型卡、项目页）要在 quote 里注明「（来源：官方仓库，非论文正文）」；
- 判定备注（降级说明、404 实测、口径判断）用 **「注」开头**，不参与逐字校验；
- 确实要强行合并：`--allow-unverified`（不建议，那批引文不能作为核对依据）。

这条闸门是在一次外部批次把 3 条引文「改写」进库后加的——它抓到过真实问题，别绕过。

## 七、本地预览 / 局域网给别人看

```bash
./tools/serve.sh            # 默认 8899，打印 LAN 与 mDNS 地址
```

固定地址与开机自启见 `docs/README.md` 的「固定访问地址」一节。

## 六、常见问题

| 现象 | 处理 |
| --- | --- |
| 页面 404 | Pages 的 Source 没选 “GitHub Actions”，或 `deploy-pages` 没跑过 |
| 每日任务没提交 | Workflow permissions 不是 Read and write；或当天数据确实没变化 |
| 热度大面积“未采集” | GitHub API 限流。Actions 自带的 `GITHUB_TOKEN` 限额较高；本地跑请设 `GITHUB_TOKEN` |
| 定时不准 | GitHub cron 在整点高峰期会延迟，`08:10` 是故意错开整点的 |
| 想回滚某天的数据 | `git revert <commit>` 后 push，Pages 会重新部署 |
