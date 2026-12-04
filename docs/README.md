# 具身雷达

把具身模型放在一张表里对比：框架、规模、速度、成绩、开源、热度。每个数字都能点回论文正文原句。

**线上**：https://DSEG-Embodied-Robotics.github.io/

零依赖静态站：没有后端、没有构建工具链，只要一个静态文件服务器。需要 Node 22+（用 `node:sqlite`）。

## 30 秒跑起来

```bash
./tools/serve.sh        # http://127.0.0.1:8899/，同局域网的人用打印出的 LAN 地址
```

也可以直接双击 `dist/embodied-radar.html`（单文件，数据内嵌，离线可用）。

## 文档

| 想做什么 | 看哪 |
| --- | --- |
| 加模型 / 改数据 | [CONTRIBUTING.md](../CONTRIBUTING.md) |
| 部署 / 每日任务 / 排错 | [docs/DEPLOY.md](DEPLOY.md) |
| 改样式与交互 | [docs/DESIGN.md](DESIGN.md) |
| 数据长什么样 | `tools/schema.sql` |
| 某个数字的出处 | 页面详情抽屉的「正文原文」，或 `docs/DATA-SOURCES.md` |

## 数据在哪

`radar.db` 是唯一数据源，其余都是它的产物：

| 文件 | 是什么 |
| --- | --- |
| `radar.db` | SQLite。条目、成绩、逐字引文，以及 gzip 后的论文正文 |
| `radar.sql` | 库的文本 dump，让 `git diff` 看得见数据变更 |
| `radar.manifest.json` | 逐条 sha256，回答「哪条改了」 |
| `data/radar.json` | 给页面用的导出，不入库 |
| `data/families.json` | 家族定义（标签、颜色、说明），加类别只改这一个文件 |
| `data/verified-*.json` | 逐条核对的原始批次，import 的输入 |
| `src/template.html` | 页面源码（CSS + 骨架 + 逻辑全在这一个文件） |

## 常用命令

```bash
node tools/db.mjs import data/verified-x.json   # 入库（引文闸门由触发器强制）
node tools/validate.mjs                         # 校验口径与标注
node tools/db.mjs dump && node tools/db.mjs manifest && node tools/db.mjs export
node tools/build.mjs && node tools/smoke.mjs    # 出页面 + 31 项冒烟
./tools/publish.sh "data: 新增 3 条"            # 校验→构建→推送，Pages 自动部署
```

改过 `radar.db` 之后必须重跑 `dump` 和 `manifest`，否则 `verify` 和 PR 检查会红。

## 已知限制

收录窗口、发现盲区与字段缺失情况见页面「来源与口径」页，那里的版本随数据更新。
