# 具身雷达（静态站）

一个纯静态网页，把视觉-语言-动作模型（VLA）与动作世界模型（WAM）放在一张表里对比：框架、参数规模、控制频率、benchmark 成绩、开源情况、热度。每个数字都能点回论文正文原句。

**不依赖任何后端、不依赖 DSH**：只要一个静态文件服务器。

## 本地 / 局域网查看

```bash
./tools/serve.sh          # 默认 8000 端口
./tools/serve.sh 8080     # 换端口
```

脚本会打印两个地址：

- `LAN:   http://<本机 IP>:8000/` ← 发给同一局域网的人
- `local: http://127.0.0.1:8000/`

也可以直接双击 `dist/embodied-radar.html`（单文件版，数据已内嵌，离线可用，适合发微信/邮件）。

## 部署到任何静态托管

整个目录除 `tools/`、`src/`、`data/cache/`、`radar.db`、`radar.sql` 外都可以直接上传（后两个是数据源与 dump，页面用不到）：

- GitHub Pages / Vercel / Netlify：把 `index.html` 和 `data/radar.json` 放进去即可
- 内网 nginx：`root` 指到本目录，`index.html` 就是入口
- 对象存储（OSS/S3）：开静态网站托管，上传 `index.html` + `data/`

页面会 `fetch('data/radar.json')` 拿最新数据；拿不到就用内嵌的兜底快照，所以 `file://` 打开也不会白屏。`data/radar.json` 由 `node tools/db.mjs export` 从 `radar.db` 生成，部署前要跑一次。

## 数据怎么更新

数据源是 `radar.db`；`data/radar.json` 是导出产物（gitignore），`refresh` / `report` / `build` 读的都是它。

```bash
node tools/db.mjs export                                # 0. 库 → data/radar.json（clone 之后没有它，先导一份）
node tools/refresh.mjs                                  # 1. 抓热度（GitHub Stars / HF 下载 / OpenAlex 引用），确定性、零幻觉；写回 radar.db 的 popularity 表，结束时会自动重新 export
node tools/report.mjs                                   # 2. 重新生成 docs/DATA-SOURCES.md 核对记录
node tools/db.mjs dump && node tools/db.mjs manifest    # 3. 库改过之后重新生成 review 产物
node tools/build.mjs                                    # 4. 重新注入快照，生成 index.html 与 dist/ 单文件版
```

或者一次跑完：`./tools/publish.sh`（校验 → dump/manifest/export → 台账 → 构建 → 冒烟 → verify → 提交推送）。

> **改过库就要重新 `dump` + `manifest`**：`refresh` 只写 `popularity` 表，不碰 `radar.sql`；
> 提交一份过期的 `radar.sql` 会让 `node tools/db.mjs verify`（以及 PR 上的 CI）失败。

> `data/radar.json`、`index.html` 与 `dist/` 是导出/构建产物，**不入库**（见 `.gitignore`）——
> CI 部署前会自动 `db.mjs export` + `build.mjs` 重建；本地 `serve.sh` 发现产物缺失或过期也会重建，
> 但它不会替你 export，clone 之后先跑一次 `node tools/db.mjs export`。

### 发现新模型（需要人工/AI 参与）

```bash
node tools/discover.mjs --since 2026-09-01 --out runs/candidates.json
```

它会用 arXiv API（关键词 + 提交日期）和 GitHub 搜索 API 拉候选，输出 `data/candidates.json`。
**这一步只做收集，不做判断**——哪些候选是真的模型发布，需要人或 AI 读标题/摘要/正文判断，因为
关键词命中的大量是数据集、综述、benchmark 和个人复现。

判断完成后的录入流程：

1. `node tools/extract.mjs <arxivId>` 把论文正文里的关键数字连上下文打印出来（正文缓存到 `data/cache/`，import 会读它）
2. 按批次格式写 `data/verified-<批次>.json`（每个数字配一条原文引用；字段与库列的对应见 `tools/db.mjs` 的 export 段）
3. `node tools/db.mjs import data/verified-<批次>.json`（引文闸门由数据库触发器强制，不通过写不进库）
4. `node tools/validate.mjs`，再 `dump` + `manifest` + `export`，然后 `refresh` + `report` + `build`

## 目录

```
index.html              构建产物（serve 用它）
src/template.html       页面源文件（改样式/交互改这个）
radar.db                数据源（SQLite，唯一每天变化的东西）
radar.sql               库的 dump（可 review 的文本，随 radar.db 一起提交）
radar.manifest.json     逐条 sha256（看某一条到底改没改）
data/radar.json         导出产物（页面 fetch 它，不入库）
data/families.json      家族定义（build / db.mjs init / validate 都读它）
data/verified-*.json    逐条核对的原始批次（import 的输入）
data/candidates.json    发现阶段的候选池
data/cache/<id>.txt     论文全文的本地缓存（可删，会自动重抓；import 读它把正文存进 papers 表）
docs/DATA-SOURCES.md    逐条核对记录（每条数据的正文出处）
dist/embodied-radar.html 单文件离线版
tools/                  发现 / 抽取 / 入库 / 热度 / 报告 / 构建 / 服务
```

## 数据口径

- **成功率**：只记绝对值并注明 benchmark（LIBERO / CALVIN / RoboCasa / 真机任务集…），不做跨榜排名。
- **控制频率**：附硬件与精度口径；口径不明的留空。
- **开源**：权重 / 代码 / 数据三项分开判断，不写笼统"开源"。
- **热度分**：GitHub Stars 45% + HF 下载 30% + 点赞 10% + 论文引用 15%，对数归一化，缺失项按可用权重重新归一。
- **未公开就是未公开**：正文里没有的数字不填、不估算。

## 已知限制

- 收录窗口按 `--since` 决定，默认近三个月；更早的经典工作需要单独补。
- 发现靠 arXiv / GitHub 的公开检索，闭源模型（只在博客或 X 上发布的）会漏。
- 论文里的训练算力普遍不公开，该字段大量为"未公开"。

## 每日自动更新

分两段，各管一件事：

| 时间 | 谁 | 做什么 |
| --- | --- | --- |
| 08:00 | DSH 定时任务 | 开论文正文核对数字，写 `data/verified-daily-<日期>.json` |
| 09:00 | launchd `com.radar.daily` → `tools/local-daily.sh` | import 批次 → 抓候选 → 采热度 → 链接审计 → 开源复核 → `publish.sh`（校验 → dump/manifest/export → 构建 → 冒烟 → verify → 推送） |

```bash
./tools/local-daily.sh          # 等同 09:00 那次，可手动跑
tail -f runs/local-daily-$(date +%F).log
```

**新模型只来自 agent 核对**（08:00 那段）。`local-daily.sh` 本身不会凭空多出任何一条数据——
它只把 08:00 写好的批次 import 进库、刷热度、重建页面、推送到线上。

> import 失败**不会**中止每日任务（脚本只打 `[warn]` 继续跑）。所以每天看一眼日志里有没有
> 「引文闸门：全部通过」；被拦下的条目会列在日志里，不会静默进库——但同批已处理的条目会随事务回滚，
> 库可能比预期少几条，这时要修好引文重跑 import 再发布。

macOS 定时（每天 08:00）：

```bash
cp tools/com.radar.daily.plist ~/Library/LaunchAgents/
# 把 plist 里两处 /Users/USERNAME 改成实际路径
launchctl load ~/Library/LaunchAgents/com.radar.daily.plist
launchctl start com.radar.daily     # 立刻试跑一次
```

Linux 用 crontab：

```
0 9 * * * cd /path/to/vla-wam-site && ./tools/local-daily.sh
```

**建议配一个 GitHub token**：`export GITHUB_TOKEN=ghp_…`（或写进 plist 的 EnvironmentVariables）。
不配的话 GitHub API 限额是 60 次/小时，20 条模型的热度采样会撞限额，部分条目当天的分数会被跳过（旧值保留）。

## 链接审计

```bash
node tools/audit-links.mjs
```

检查三件事：论文里写的 GitHub / HF / 项目页链接是否真能在正文或 arXiv HTML 页面里找到；
标了 `weights=open` / `code=open` 的是否真有链接；链接是否可达（404 会报出来，但不会自动删除——
论文声称开源而仓库暂不可访问，标 `partial` 更诚实）。

## 固定访问地址（8899）

端口不是写死的，`tools/serve.sh` 的默认值现在是 **8899**（`./tools/serve.sh 9000` 可以临时换）。

现在这台机器上的访问地址：

| 用途 | 地址 | 稳定性 |
| --- | --- | --- |
| 局域网（当前） | `http://192.168.1.4:8899/` | IP 是 DHCP 分配的，换网络/续租变化后会失效 |
| 局域网（推荐） | `http://luoshuideMac-Mini.local:8899/` | 走 Bonjour mDNS，IP 变化不影响 |
| 本机 | `http://127.0.0.1:8899/` | 固定 |

### 让它开机自启（可选）

`tools/com.radar.serve.plist` 是现成的 LaunchAgent，装了就常驻、崩了自动重启：

```bash
cp tools/com.radar.serve.plist ~/Library/LaunchAgents/
launchctl load -w ~/Library/LaunchAgents/com.radar.serve.plist
# 查看：launchctl list | grep radar   /  tail -f /tmp/radar-serve.log
# 卸载：launchctl unload -w ~/Library/LaunchAgents/com.radar.serve.plist
```

注意：装之前先停掉手工起的进程（`lsof -nP -iTCP:8899 -sTCP:LISTEN` 查 PID），否则端口冲突。
