# 怎么给「具身雷达」加数据

这个站的数据只有一个来源：`data/radar.json`。所有数字都来自 `data/verified-*.json` 里的**逐字引文**，合并时会逐条校验引文是否真的在论文正文里出现——编不出来，也改不了。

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
node -v      # 需要 Node 18+；项目零依赖，不用 npm install
```

### 1. 抓论文正文

```bash
node tools/extract.mjs 2609.18108 --chars 170 --max 2
```

它会把全文缓存到 `data/cache/<id>.full.txt`（这个目录不进仓库，本地自己留着），并打印关键数字的上下文。

> 注意：arXiv HTML 把数字放在 `<math alttext>` 里，**不要绕过这个工具**自己抽，否则会读到「runs at Hz」。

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

**`evidence` 是硬要求**：每个数字字段都要有一条，`quote` 必须能在正文里**逐字**找到。

三种特殊引文：

| 情况 | 写法 |
| --- | --- |
| 来自官方仓库/模型卡而非论文 | quote 末尾加「（来源：官方仓库，非论文正文）」 |
| 纯判定说明（降级理由、404 实测） | quote 以 **`「注」`** 开头，不参与逐字校验 |
| 论文里确实没有这个数 | 字段写 `未公开`，**不要估算** |

### 3. 本地自检

```bash
node tools/validate.mjs                    # 结构、字段、family 白名单、id 重复
node tools/merge-verified.mjs --all --window-since 2022-01-01
                                           # 引文闸门：逐字校验，不通过会拒绝合并
node tools/build.mjs                       # 生成 index.html（产物不入库）
node tools/smoke.mjs                       # 页面状态机 23 项
node --test tools/merge-verified.test.mjs  # 合并脚本回归测试
```

> **`--all` 不要换成 `--in <你的文件>`**：合并脚本用传入的批次**重建**整个 entries 数组，
> 只传自己的文件会删掉其余全部条目。脚本有防缩保护（缩超过 5% 会拒绝并列出将删除的 id），
> 但别去触发它。`--all` 会自动收集 `data/verified-*.json`。

### 4. 提 PR

```bash
node tools/index-batches.mjs               # 刷新 data/VERIFIED-INDEX.md
git checkout -b add-my-model
git add data/ docs/DATA-SOURCES.md
git commit -m "data: 新增 XXX（已核对）"
git push origin add-my-model
```

**不要提交 `index.html` / `dist/`** —— 它们是构建产物，已在 `.gitignore` 里，
CI 会在部署前自动 `node tools/build.mjs` 重建。

PR 会自动跑校验（见 `.github/workflows/verify-pr.yml`）。**引文闸门需要论文全文缓存，CI 里没有**，所以引文逐字校验仍以本地为准——PR 里请贴一下你本地 `merge-verified.mjs` 的输出。

---

## 路径 C：改页面样式 / 加功能

改 `src/template.html`（CSS、静态骨架、IIFE 全在这一个文件里），然后：

```bash
node tools/build.mjs     # 生成 index.html + dist/embodied-radar.html
node tools/smoke.mjs     # 必须全绿
./tools/serve.sh         # 本地 8899 预览（产物缺失或过期会自动重建）
```

想加一个新家族：只改 `data/families.json` 一处。CSS 变量、徽章样式、JS 映射表
都由 `build.mjs` 从它生成；`merge-verified` 与 `validate` 的白名单也从它读。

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
| 不收的东西 | 综述、教程、纯 benchmark、纯数据/场景生成管线（会让类别统计失真） |

---

## 维护者操作

```bash
./tools/local-daily.sh                       # 每日：抓候选→采热度→审计→构建→推送
./tools/publish.sh "data: 新增 3 条"          # 手动发布
node tools/sweep-orgs.mjs --embodied         # 按官方 GitHub 组织扫缺口
node tools/index-batches.mjs                 # 刷新批次索引（重复 id 会报错）
node --test tools/merge-verified.test.mjs    # 合并脚本回归测试
```

每日自动任务在 `tools/com.radar.daily.plist`（launchd，每天 09:00）。
