# 部署到 GitHub Pages + 每日自动更新

站点是零依赖静态页（`index.html` + `data/radar.json`），不需要服务器、不需要构建工具链，直接放 GitHub 上就能看。

## 一、仓库里放什么

| 进仓库 | 不进仓库（`.gitignore`） |
| --- | --- |
| `radar.db`、`radar.sql`、`radar.manifest.json`（数据源 + 可 review 的 dump + 逐条 sha256） | `data/radar.json`（`db.mjs export` 的导出产物，部署前重新生成） |
| `data/verified-*.json`、`data/families.json` | `data/cache/`（48MB 论文全文，随时可用 `tools/extract.mjs` 重抓；库内 `papers` 表另有 gzip 副本） |
| `tools/`、`docs/`、`src/template.html`、`.github/workflows/` | `data/candidates*.json`、`shortlist*.json`、`scored.json`（发现阶段的中间产物） |
| | `index.html`、`dist/`（构建产物）、`runs/`（每日运行日志） |

仓库体积约 10MB（`radar.db` 6.4MB + `radar.sql` 0.9MB + 其余约 2.6MB）。`data/verified-*.json` 建议保留：它是逐条核对的原始记录，公开出去等于把台账一起给人看。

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

**云端定时已关闭**：`daily.yml` 现在只剩 `workflow_dispatch`（手动触发），避免两边同时改 `radar.db` / `radar.sql`。

### 网络不稳时的行为

这台机器走代理，GitHub SSH/HTTPS 会间歇性被掐断。`tools/publish.sh` 因此做了：

- 拉取/推送各重试 3 次；
- 推不上去**不算失败**：提交留在本地，写 `runs/PENDING_PUSH` 标记，脚本仍以 0 退出（launchd 不会每天报错）；
- 下次运行时**先尝试补推**，成功后清掉标记。

所以哪怕连着几天推不上去，数据也不会丢，网络恢复后自动补。

## 四、新模型怎么进库

**新模型只来自 agent 核对。** 流程是：agent 读论文正文 → 写 `data/verified-<批次>.json` → `import` 进库（触发器强制引文闸门）→ 重新 dump → 推送。

```bash
cd vla-wam-site
# 1. agent 核对完，写好 data/verified-<批次>.json、正文已在 data/cache/ 之后：
node tools/db.mjs import data/verified-<批次>.json    # 引文闸门由数据库触发器强制，被拦下会列出条目并以 1 退出
node tools/validate.mjs                               # 库的口径（--strict 让警告也算失败）
node tools/db.mjs dump && node tools/db.mjs manifest  # radar.sql / radar.manifest.json 必须跟着库走
node tools/db.mjs verify                              # 确认 radar.sql 与库一致
node tools/build.mjs && node tools/smoke.mjs
./tools/publish.sh "data: 新增 N 条（已核对）"
```

`import` 一次可以传多个批次（逗号分隔）。**不要只导自己的批次**：`import` 按 `id` upsert，不会像旧的合并脚本 `--in` 那样用传入批次重建整个 entries 数组，所以只导一个批次不会删掉库里其他条目；但 `node tools/db.mjs init` 建的是**空库**，重建之后只导一个批次会把库缩成只剩这一批，`dump` 出来的 `radar.sql` 在 diff 里会显示成大规模删除。

> import 前确认 `data/cache/` 里有对应论文的正文：正文是 import 时从缓存读进 `papers` 表的，`papers` 里没有正文时闸门不判定（`quote_in_paper()` 返回 NULL），引文会**原样入库**——等于没校验。

**为什么不在 Actions 里做核对**：那一步要读论文全文、判断哪些字段真的没公开，需要 LLM 参与；Actions 里没有 agent 运行器，硬塞 API key 等于让模型在无人监督下往库里写数字——这正是这个站最不能出的错。详见 `CONTRIBUTING.md`。

## 五、现在这台机器上已经在跑的「每日更新」

这台机器上已经有一个 **DSH 定时任务**（每天 08:00 北京时间，标题「每日刷新 VLA/WAM 雷达」（旧名，可改为「每日刷新具身雷达」））在跑 agent 核对，产物落在 `data/verified-2026-<字母>.json`。它和 GitHub Actions 的分工建议是：

| 环节 | 谁来做 | 说明 |
| --- | --- | --- |
| 开论文正文核对数字 | **本地 DSH 任务** | 需要 LLM 读全文，Actions 里做不了 |
| import 批次 / 采样热度 / 重建页面 / 体检 | **本机 `local-daily.sh`** | 每天 09:00；云端 `daily.yml` 只剩手动触发 |
| PR 校验 | **GitHub Actions** `verify-pr.yml` | 每次 PR 自动：产物未入库检查 → `db.mjs verify` → `validate.mjs` → `export` + `build` + `smoke` → `node --test tools/db.test.mjs` → `db.mjs pr-diff` 摘要 |
| 提交与部署 | 谁改了谁 push，Actions 自动部署 | 建议本地任务跑完先 `git pull --rebase` 再 push |

**PR 上 CI 现在会跑引文闸门**：论文正文 gzip 存在 `papers` 表里、随 `radar.db` 一起提交，闸门不再依赖 CI 里没有的 `data/cache/`——这是相比旧流程（引文逐字校验只能本地跑、PR 里贴输出）最重要的改进。CI 上 `node --test tools/db.test.mjs` 覆盖触发器的放行/拦截用例；逐字判定的强制点仍在 `import`（写不进库的引文，CI 无从复核），CI 校验的是「`radar.sql` 与库一致 + 口径合规 + 页面能构建」。

如果两个都想留，注意冲突：本地任务和 Actions 都可能改 `radar.db` / `radar.sql`。最省事的做法是**只让本地任务 push 数据**，把 `daily.yml` 里的「提交变更」步骤注释掉，Actions 只负责部署与体检。真要手动跑 `daily.yml`：`tools/ci-daily.mjs` 不重新 `dump` / `manifest`，而 `refresh` 会改 `popularity` 表，提交前要补 `node tools/db.mjs dump && node tools/db.mjs manifest && node tools/db.mjs verify`，否则下一次 PR 的 `verify` 会红。

## 六、引文闸门（2026-12 新增，现由数据库触发器强制）

闸门现在是 `radar.db` 里的触发器 `evidence_quote_gate`（定义在 `tools/schema.sql`）：每条 `evidence.quote` 必须能在 `papers` 表里那篇论文的正文中**逐字**命中，否则 `INSERT` 直接 ABORT——不靠脚本自觉，绕过脚本也绕不过触发器。

- 论文外来源（官方仓库、模型卡、项目页）要在 quote 里注明「（来源：官方仓库，非论文正文）」；
- 判定备注（降级说明、404 实测、口径判断）用 **「注」开头**，不参与逐字校验；
- `released` 字段豁免（来自 arXiv 摘要页元数据，不在正文里）；
- **没有绕过开关**：旧的 `--allow-unverified` 已随合并脚本一起删掉，真要放宽只能改 schema——别改；
- 闸门依赖按连接注册的自定义函数 `quote_in_paper()`（`tools/lib/db.mjs` 的 `openDb()`）：不经过 `openDb()` 的客户端写入会报 `no such function`，失败即拒绝，不会静默放过假引文；
- **正文缺失时不判定**：`papers` 里没有该论文正文时函数返回 NULL，触发器条件不成立，引文会原样入库——所以 import 前先确认 `data/cache/` 里有正文。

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
| **站点整站 404，但 `/CONTRIBUTING.md` 能打开** | Pages 的 Source 被切成了「Deploy from a branch」。那种模式发布的是仓库根目录，而 `index.html` 与 `data/radar.json` 是 gitignore 的产物，所以 404。改回 **Settings → Pages → Source = GitHub Actions** 即可。判据：`/tools/db.mjs`、`/radar.sql` 这类只存在于仓库、从不进 `_site` 的文件能访问，就一定是分支模式。 |
