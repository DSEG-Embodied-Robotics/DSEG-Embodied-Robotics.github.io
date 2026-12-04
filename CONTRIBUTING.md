# 怎么给「具身雷达」加数据

这个站的数据只有一个来源：`radar.db`（SQLite）。所有数字都来自 `data/verified-*.json` 里的**逐字引文**，导入时由数据库触发器 `evidence_quote_gate` 逐条校验引文是否真的在论文正文里出现——编不出来，也改不了。`data/radar.json` 是给页面用的导出产物，不入库。

按你手上有什么工具，选一条路：

---

## 路径 A：只想提一个模型（不用装任何东西）

**开一个 Issue**，用「新增模型」模板：

👉 https://github.com/DSEG-Embodied-Robotics/DSEG-Embodied-Robotics.github.io/issues/new/choose

填四样东西就够：

| 要填 | 例子 |
| --- | --- |
| 模型名 | `GR00T N1.7` |
| arXiv 或官方仓库 | `https://arxiv.org/abs/2609.xxxxx` |
| 关键数字（从论文里抄原句） | `LIBERO-Spatial 97.65%` |
| 你觉得该归哪类 | VLA / WAM / World Model / Agent / VLN / 感知 |

维护者（或 agent）会跑核对流程入库。**引文请直接抄论文里的英文原句**，不要改写——改写过的句子过不了校验闸门。

---

## 路径 B：自己改数据、提 PR（会 git 就行）

### 0. 准备

```bash
git clone git@github.com:DSEG-Embodied-Robotics/DSEG-Embodied-Robotics.github.io.git
cd DSEG-Embodied-Robotics.github.io
node -v      # 需要 Node 22+（db.mjs 用内置的 node:sqlite）；项目零依赖，不用 npm install
```

### 1. 抓论文正文

```bash
node tools/extract.mjs 2609.18108 --chars 170 --max 2
```

它会把全文缓存到 `data/cache/<id>.full.txt`（这个目录不进仓库，本地自己留着），并打印关键数字的上下文。

> 注意：arXiv HTML 把数字放在 `<math alttext>` 里，**不要绕过这个工具**自己抽，否则会读到「runs at Hz」。

**这一步不能省**：`import` 是从 `data/cache/` 读正文、gzip 存进 `papers` 表的，闸门靠的就是这份正文。
`papers` 里找不到正文时 `quote_in_paper()` 返回 NULL，触发器条件不成立，引文会**原样入库**——等于没校验。
所以正文没抓到就先别 import。

### 2. 写一条记录

新建 `data/verified-<你的批次>.json`，数组，每条长这样：

```json
{
  "id": "groot-n17",
  "name": "GR00T N1.7",
  "org": "NVIDIA",
  "released": "2026-02",
  "family": "VLA",
  "summary": "一句话说明它是什么，≤40 字",
  "confidence": "high",
  "framework": {
    "backbone": "Cosmos-Reason2-2B（Qwen3-VL）",
    "actionHead": "流匹配 DiT，动作 horizon 40",
    "architecture": "VLM 通路 + 动作专家"
  },
  "perf": {
    "controlHz": 35.9,
    "hzNote": "H100 TensorRT 下的推理频率",
    "benchmarks": [
      { "name": "LIBERO-Spatial", "metric": "成功率", "value": "97.65%" }
    ]
  },
  "openness": { "weights": "open", "code": "open", "data": "partial" },
  "links": {
    "paper": "https://arxiv.org/abs/2609.18108",
    "github": "https://github.com/NVIDIA/Isaac-GR00T",
    "hf": "nvidia/GR00T-N1.7-3B"
  },
  "evidence": [
    { "field": "framework.backbone", "quote": "论文里逐字出现的英文原句，≤180 字符" }
  ]
}
```

批次 JSON 的格式没变。字段名与库列怎么对应，看 `tools/db.mjs` 的 export 段（`framework.backbone` → `entries.backbone`、`openness.data` → `entries.data_open` 这类）。

**`evidence` 是硬要求**：每个数字字段都要有一条，`quote` 必须能在正文里**逐字**找到。

三种特殊引文：

| 情况 | 写法 |
| --- | --- |
| 来自官方仓库/模型卡而非论文 | quote 末尾加「（来源：官方仓库，非论文正文）」 |
| 纯判定说明（降级理由、404 实测） | quote 以 **`「注」`** 开头，不参与逐字校验 |
| 论文里确实没有这个数 | 字段写 `未公开`，**不要估算** |

### 3. 导入并自检

```bash
node tools/db.mjs import data/verified-<你的批次>.json   # 触发器强制引文闸门，不通过写不进库
node tools/validate.mjs                                  # 库的口径（--strict 让警告也算失败）
node tools/db.mjs dump                                   # 库 → radar.sql（可 review 的文本）
node tools/db.mjs manifest                               # 库 → radar.manifest.json（逐条 sha256）
node tools/db.mjs verify                                 # 确认 radar.sql 与库一致
node tools/db.mjs export                                 # 库 → data/radar.json（页面用，产物）
node tools/build.mjs                                     # 生成 index.html + dist/（产物）
node tools/smoke.mjs                                     # 页面冒烟 23 项
node --test tools/db.test.mjs                            # 16 项回归测试
```

一次导多个批次用逗号：`node tools/db.mjs import data/verified-a.json,data/verified-b.json`。

> **有条目被闸门拦下，这次 import 就不算成功**：命令会列出被拦条目并以 1 退出，而且已经处理过的条目会随事务回滚——
> 库不是你以为的状态，输出里的「导入 N/M 条」别当真。修好被拦的引文重跑一遍，再 `dump` + `verify`。

> **导入时把相关批次一起带上**：`import` 按 `id` upsert，不会像旧的合并脚本 `--in` 那样用传入批次**重建**整个 entries 数组，
> 所以只导自己的批次不会删掉库里其他条目。但仍要导全部相关批次：`node tools/db.mjs init` 建的是**空库**，
> 为了加家族或从头重建而 init 之后，只导一个批次会把库缩成只剩这一批，`dump` 出来的 `radar.sql` 在 PR 里会显示成大规模删除；
> 论文正文也只在 import 时顺手入库，新库会缺其他论文的正文。

### 4. 提 PR

```bash
git checkout -b add-my-model
git add data/verified-<你的批次>.json radar.db radar.sql radar.manifest.json
git commit -m "data: 新增 XXX（已核对）"
git push origin add-my-model
```

| 提交 | 不提交（`.gitignore`，CI 会重建） |
| --- | --- |
| `radar.db`（数据源）、`radar.sql`（可 review 的 dump）、`radar.manifest.json`（逐条 sha256）、`data/verified-*.json` | `data/radar.json`、`index.html`、`dist/` |

PR 会自动跑校验（见 `.github/workflows/verify-pr.yml`）：产物未入库 → `db.mjs verify` → `validate.mjs` → `db.mjs export` → `build.mjs` → `smoke.mjs` → `node --test tools/db.test.mjs`，最后用 `db.mjs pr-diff` 生成变更摘要贴进 PR。PR 里请贴一下你本地 `db.mjs import` 的输出（「引文闸门：全部通过」那行）。

**引文闸门现在 CI 也能跑**——这是相比之前最重要的改进：论文正文 gzip 存在 `papers` 表里、随 `radar.db` 一起提交，
闸门不再依赖 CI 里没有的 `data/cache/`。以前那句「引文闸门需要论文全文缓存，CI 里没有，所以逐字校验以本地为准」已经不成立。
（CI 不重新 import 批次：它校验的是「`radar.sql` 与库一致 + 口径合规 + 页面能构建 + 触发器回归测试」；
逐字判定的强制点在 `import`——写不进库的引文，CI 也就无从复核。）

---

## 路径 C：改页面样式 / 加功能

改 `src/template.html`（CSS、静态骨架、IIFE 全在这一个文件里），然后：

```bash
node tools/db.mjs export  # 库 → data/radar.json（clone 之后没有这个文件，build.mjs 缺它会直接退出）
node tools/build.mjs      # 生成 index.html + dist/embodied-radar.html
node tools/smoke.mjs      # 必须全绿
./tools/serve.sh          # 本地 8899 预览（产物缺失或过期会自动重建）
```

想加一个新家族：只改 `data/families.json` 一处。CSS 变量、徽章样式、JS 映射表
都由 `build.mjs` 从它生成；`db.mjs init` 把它灌进 `families` 表，`validate.mjs` 校验库内 `families` 与它一致。

> 改完 `families.json` **不会**自动同步进 `radar.db`。要么往 `families` 表补一行，
> 要么 `node tools/db.mjs init --force` 重建空库（`--force` 会删掉现有 `radar.db`）后把全部批次重新 import 一遍——
> 重建前先确认批次齐全、`data/cache/` 正文齐全。

设计规范在 `docs/DESIGN.md`（暗黑 Bento、唯一强调色 `#c8f14e`、动效必须是增强）。截图复核要带 `?static=1` 关掉入场动画。

---

## 字段口径（不按这个填会被打回）

| 字段 | 规则 |
| --- | --- |
| `family` | `VLA` 端到端动作策略 / `WAM` 出动作的世界模型 / `WorldModel` 只预测未来 / `EmbodiedAgent` 规划·记忆·工具调用 / `VLN` 视觉语言导航 / `Perception` 深度·重建·表征（**不出动作**）。白名单的唯一数据源是 `data/families.json` |
| `openness` | 必须查官方仓库或 HF 模型卡，**论文没写不等于没开源**（π0 家族就是反例）；`unknown` 表示两边都没找到 |
| `perf.controlHz` | 只填**闭环控制频率**。数据采集帧率、底层控制器频率、云端推理频率都不算，写进 `hzNote` |
| `perf.benchmarks` | 绝对值 + benchmark 名；**禁止**把「+16.5%」这类相对增益当成功率 |
| `released` | `YYYY-MM`，用论文首次提交时间 |
| `perf.noBenchmarkNote` | 没有 benchmark 时必须写明原因（如「闭源，官方只发演示」），否则入库会被触发器拒绝 |
| `conflicts` | 同一指标在不同官方页面给了不同数字时用（见下）。每组至少两个数值，每个都要写清出自哪个页面 |
| 不收的东西 | 综述、教程、纯 benchmark、纯数据/场景生成管线（会让类别统计失真） |

### 官方口径打架怎么办

遇到官方自己给出两套数字（例如 GROOT N1.7 的 README 写 ~40 Hz、模型卡写 35.9 Hz），
**不要替它选一个然后装作只有一个**。字段取你采用的数值，同时记 `conflicts`：

```json
"conflicts": [{
  "field": "controlHz",
  "note": "NVIDIA 在两个官方页面给了不同频率。页面采用 HF 模型卡的 TensorRT 口径。",
  "values": [
    { "v": "35.9 Hz", "src": "HF 模型卡 · TensorRT 全流程，RTX PRO 6000 Blackwell / H100" },
    { "v": "~40 Hz",  "src": "GitHub README · RTX PRO 6000 Blackwell，batch-1 LIBERO" }
  ]
}]
```

页面上会渲染成一块琥珀色提示，逐条列出数值与出处；表格的速度列也会带一个 `≠` 标记。
`validate.mjs` 会检查每组至少两个数值、每个数值都有来源。

---

## 维护者操作

```bash
./tools/local-daily.sh                       # 每日：import 批次→抓候选→采热度→审计→重建→推送
./tools/publish.sh "data: 新增 3 条"          # 手动发布（校验→dump/manifest/export→构建→冒烟→verify→推送）
node tools/sweep-orgs.mjs --embodied         # 按官方 GitHub 组织扫缺口
node tools/db.mjs stats                      # 库概览（各表行数 + 家族分布）
node --test tools/db.test.mjs                # 16 项回归测试
```

每日自动任务在 `tools/com.radar.daily.plist`（launchd，每天 09:00）。
