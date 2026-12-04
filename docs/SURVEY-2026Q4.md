# 近三个月 VLA / WAM 工作速览（2026-09 → 2026-12）

> 口径说明：本文数字全部来自「具身雷达」库（191 条，2017 条逐字引文）与本轮新核的 4 篇论文。凡论文正文没有的数字写「未公开」，不做估算。成功率均为**绝对值 + benchmark 名**，不同 benchmark 之间不可横向比较。
>
> 覆盖范围：库里 `released >= 2026-09` 的 VLA（18 条）与 WAM（30 条），共 48 条；另按你的要求补入 LingBot-VLA / VLA-2 / VA（2026-01、2026-07，在三个月窗口之外但属同一家族），以及本轮新查的 InternW0、InternW0-Δ、两个 OpenWAM。
>
> 读法：**第 1 节**是 8 篇重点深读（每篇约一页）；**第 2–3 节**是其余 44 篇的紧凑条目（框架 / 规模 / 速度 / 成绩 / 开源五行看完）。时间紧的话只读第 1 节和最后的「观察」。

---

## 0. 一页看完

| 模型 | 类别 | 发布 | 规模 | 速度口径 | 代表成绩 | 开源 |
| --- | --- | --- | --- | --- | --- | --- |
| InternW0 | WAM | 2026-09 | 未公开 | 60.73 ms → 16.47 Hz | LIBERO 98.6% | ✅ MIT |
| InternW0-Δ | WAM | 2026-09 | 5B 级（Wan2.2-5B + ActionDiT） | 152.8 ms 往返 | LIBERO-Plus 92.8% | ✅ |
| OpenWAM-α（官方） | WAM | 2026-09 | 1B ActionDiT + 视频主干（1.3B–14B 可换） | 异步推理 | 8 个仿真基准 | ✅ |
| OpenWAM（Stanford） | WAM | 2026-10 | Wan2.2-5B + 动作专家 | 未报 | LIBERO-Long 97.8% | ✅ 权重+代码 |
| SANA-Robot | WAM | 2026-11 | 4.5B | 135 ms/chunk → 30 Hz | LIBERO-Plus 94.0% | ✅ |
| LingBot-VLA | VLA | 2026-01 | 4B | 未报 Hz | RoboTwin 88.56% | ✅ |
| LingBot-VLA-2 | VLA | 2026-07 | 6B | 未报 Hz | GM-100 双臂 34.4% | ✅ |
| LingBot-VA | WAM | 2026-01 | 5.3B | 未报 Hz | RoboTwin 92.93% | ✅ |

**三个最明显的趋势**

1. **WAM 数量压过 VLA（30 : 18）。** 近三个月新工作里，「先预测未来再出动作」已经是默认范式，纯 VLA 反而成了少数派。
2. **Wan2.2-TI2V-5B 成了事实标准视频骨干。** Contact-WAM、SomaWAM、MemE-WAM、GigaWorld-Policy、BFA-WAM、Gravis、TurboWAM、UniWALM、InternW0-Δ 都在它上面改，差异主要落在「动作专家怎么接、记忆怎么管、推理怎么加速」。
3. **竞争焦点从「成功率」转向「每 chunk 延迟」。** 大量论文开始只报 ms/chunk 而不报闭环 Hz（因为异步执行下 Hz 已不代表实时性），SANA-Robot、GigaWorld、G0.7、TurboWAM、LeanWAM 都是这个口径。

---

## 1. 重点深读

### 1.1 InternW0 — 把世界模型当「物理世界模拟器」而不是策略

**论文**：*InternW0: A Foundational Physical World Model for Efficient Real-World Interactions*（arXiv 2609.27656，2026-09）
**机构**：上海 AI Lab（InternRobotics / Sage-PhysicalAI）
**类别**：WAM

**框架**
Mixture-of-Transformers（MoT）双专家：一个**视频专家**负责预测未来视觉，一个**轻量动作专家**负责出控制。两者在每一层共享注意力，但动作侧的 token 不参与视频预测，因此视觉预测的计算可以**从延迟关键路径上摘掉**。

几个设计值得单独记：

- **异步双工推理（Asynchronous Duplex Inference）**：未来视觉预测很贵，但它的结果只作为「预期上下文」喂给动作侧。所以系统把视频预测放到异步线程，动作路径只读最近一次预测结果 + 当前观测，用 layerwise KV 复用 + 观测条件化的 context routing 适配新状态。这是它能把延迟压下来的核心。
- **跨本体的软提示（Soft Prompts）**：不同机器人的接口差异用 soft prompt 吸收，而不是改共享骨干，这样视频预测骨干可以完全不动。
- **接触感知后训练**：联合预测动作与接触状态，用于插拔、移液这类对时序敏感的任务。
- **IDM 条件化**：用逆动力学模型提供额外监督信号。

**规模**
论文**没有给出总参数量**。正文里出现的「~4B 参数、最终 <1B」是作者对**未来 InternW 系列**的目标表述（"Future InternW world models should target approximately 4B parameters and ultimately fewer than 1B"），不是这一版的实测规模——这一点很容易被误读，我特意核了原文。

**训练数据**
约 **7,200 小时**异构机器人与自我中心（egocentric）数据，包含 InternData-A1、RoboDojo，以及 EgoLab——一个 **275 小时**的真实实验室操作视频集。后者的用途是把模型推到化学/生物实验场景（论文里有 MoF 合成与定量移液两个多阶段任务）。

**性能**

| 基准 | 成绩 |
| --- | --- |
| LIBERO 四套件平均 | **98.6%** |
| LIBERO-Spatial | 99.4% |
| LIBERO-Object | 99.4% |
| LIBERO-Long | 97.0% |

作者自述在 LIBERO 平均上比 LingBot-VA 高 0.1 个百分点、比 Fast-WAM 高 1.0 个百分点——**注意这只是 0.1 pp 的差距，在统计上基本不可区分**，不要当成实质领先。

**速度**
关键路径动作生成延迟 **60.73 ms**，对应模型侧策略更新率 **16.47 Hz**，相对 Fast-WAM 提速 **3.13×**。这里的「关键路径」是论文的定义：不含被异步摘出去的视频预测。

**开源**
✅ **完全开源**。代码 `Sage-PhysicalAI/InternW0`（★17），MIT License；权重在 HF collection `InternRobotics/internw0`。README 提供了 checkpoint 契约与 post-train 流程。

**一句话**：它的贡献不在成功率（LIBERO 已经卷到 98%+ 的饱和区），而在**把世界模型的推理成本从控制回路上摘出去**，让「边预测边控制」在工程上成立。

---

### 1.2 InternW0-Δ — 同一路线的加强版，把「记忆」做成显式结构

**论文**：*InternW0-Δ: A World Action Model Bridging Predictive Dynamics and Actions with 20K+ Hours of Open Data*（arXiv 2609.31394，2026-09）
**机构**：同上
**类别**：WAM

**框架**
预训练的 **Wan2.2-TI2V-5B** 视频专家 + **ActionDiT** 动作专家，通过 **30 个有向 MoT block** 耦合。相比 InternW0，这一版加了三个结构性组件：

- **稀疏记忆上下文（Sparse Memory Context）**：把视觉记忆拆成三类锚点——**anchor（锚帧）/ recent（近期）/ current（当前）**。不是简单堆历史帧，而是有选择地保留长程参照，这是它抗分布漂移的主要来源。
- **Causal Imprint token**：一组可学习的 token 插进视频专家的自注意力层，专门聚合近期与当前视觉特征，用来捕捉运动、交互与状态转移。**有向 mask 保证观测与 Imprint token 看不到动作 token**（防止信息泄漏）。
- **4D 感知表征蒸馏**：用 Track4World 作**仅训练时的教师**，把几何与运动先验蒸馏进策略，推理时不增加成本。

**规模**
Wan2.2-TI2V-5B 视频专家 + ActionDiT，**论文未给总参数量**。T5 指令编码器，语言条件沿用 Wan2.2 的通路。

**训练数据**
**20K+ 小时开放数据**。其中 RealSource-World 含 **1,400 万+ 帧**、来自 **11K+ 真实双臂操作 episode**，配 30 Hz RGB + 3D 头部/上身/手部姿态 + 相机内外参 + 语言标注。

**性能**

| 基准 | 成绩 |
| --- | --- |
| LIBERO-Plus（分布漂移） | **92.8%** |
| RoboTwin 2.0 Clean2Random | **71.9%** |
| RoboTwin 2.0 Clean2Clean | 90.0% |
| EBench（移动双臂） | 最高 |

LIBERO-Plus 上比 Qwen-RobotManip-Context 高 1.4 pp，比此前最强的 WAM（Being-H0.7）也高。

**速度**
单张 **RTX 5090** 上控制器观测到的**平均往返延迟 152.8 ms**，相对标准运行时提速 **5.11×**。论文给了完整的优化阶梯：

| 优化（累积） | 往返延迟 | 加速 | LIBERO-Plus 成功率 |
| --- | --- | --- | --- |
| Standard runtime | 780.5 ms | 1.00× | 92.78% |
| + process isolation | 374.1 ms | 2.09× | 92.67% |
| + feature caching & compilation | 249.8 ms | 3.12× | 92.46% |
| + context caching | 217.3 ms | 3.59× | 92.41% |
| + grouped action execution | 186.2 ms | 4.19× | 92.33% |
| + CUDA-graph replay | **152.8 ms** | **5.11×** | 92.23% |

**这张表是全文最有价值的部分之一**：从 780.5 ms 压到 152.8 ms（5.11×），成功率只从 92.78% 掉到 92.23%——**0.55 pp**。说明「实时」和「性能」在这个范式下不是硬取舍，而且**最大的一笔收益来自进程隔离（2.09×）这种跟模型完全无关的工程手段**。

**开源**
✅ 代码 `Sage-PhysicalAI/InternW0-Delta`（★152），权重 HF `InternRobotics/InternW0-Delta-Base`。论文明确承诺发布 code、checkpoints、recipes 与全套数据管线。

**一句话**：InternW0 解决「预测太慢」，InternW0-Δ 解决「记忆太贵」——用稀疏锚点把长程上下文压成常数成本，再用 CUDA 级工程把延迟做到 150 ms 量级。

---

### 1.3 OpenWAM（官方版）— 把 WAM 的设计空间拆成可替换零件

**论文**：*OpenWAM: An Open, Modular Exploration Towards Systematic World–Action Model Pretraining*（arXiv 2609.07398，2026-09）
**仓库**：`OpenWAM-Official/OpenWAM`（★1233）
**类别**：WAM

> ⚠️ **同名注意**：这是 GitHub 上 ★1233 的那个 OpenWAM。另有一个 Stanford 的 OpenWAM（★262，arXiv 2610.07922），见 1.4。两者**不是同一个工作**，引用时务必区分。

**框架**
核心主张：现有 WAM 之所以难以比较，是因为**生成骨干、视觉表征、架构、信息流、推理流程、训练数据被捆死在一起**。OpenWAM 把它们拆成独立可替换的模块。

实例化的 **OpenWAM-α** 采用**双系统架构**：

- 一个**视频生成模型**执行 world stream（预测未来）
- 一个**专用 1B 参数 ActionDiT** 执行 action stream（出动作）
- 两者通过 **joint self-attention** 耦合

**规模**
ActionDiT 固定 **1B**。视频骨干可选：

| 骨干 | 参数 |
| --- | --- |
| Wan2.1-VACE-1.3B | 1.3B |
| Cosmos-Predict2.5-2B | 2B |
| Cosmos3-Edge-4B | 4B |
| Wan2.2-TI2V-5B | 5B |
| Wan2.1-I2V-14B | 14B |

VLM 骨干目前只支持 **Qwen3-VL** 家族。

**训练数据**
**518M 帧 ≈ 6,400 小时**自我中心人类 + 机器人数据，统一到 **80 维动作空间**。

**性能**
覆盖 **8 个仿真基准**（LIBERO、LIBERO-Plus、VLABench 等）+ 真机实验。论文的重点不是刷榜，而是**受控消融**：单独改骨干规模、单独改信息流、单独改推理流程，看哪个设计真正起作用。

**速度**
提出两种推理模式（**同步 / 异步**）与三种去噪调度（variance shift、linear offset、sync），并给出异步推理下的缓冲与 lead threshold 形式化（默认 `d = n/2`）。论文明确讨论了「同步推理下缓冲区一空、执行就卡在推理延迟上」这个工程问题。

**开源**
✅ **最彻底的一个**。代码 `OpenWAM-Official/OpenWAM`，权重与数据在 HF 组织 `OpenWAM`（已发布 5 个模型，含 `OpenWAM-Alpha-Pretrain-Foundation-Model`、Wuji 灵巧手版、RoboDojo 的 ARX-X5 / Piper 版）。项目页 `openwam-official.github.io`。

**一句话**：它不是「又一个更强的 WAM」，而是**这个领域的消融实验平台**——后续好几个工作（UA-WAM、LAW）直接拿 OpenWAM-α 当骨干，说明这套模块化确实被接受了。

---

### 1.4 OpenWAM（Stanford 版）— 同名不同作，重点在「因果视频骨干」

**论文**：*OpenWAM: An Open Framework for Composable World-Action Models*（arXiv 2610.07922，2026-10）
**仓库**：`OpenWAM/OpenWAM`（★262，Stanford University，2026-06-04 首发代码）
**类别**：WAM

**框架**
从 **Wan2.2-5B** 出发，先做**因果（causal）机器人视频预训练**（无动作监督，纯视频），再接动作专家。动作专家通过**共享的 Mixture-of-Transformers** 接入，支持四种视频-动作交互方式：

1. **joint**（联合去噪）
2. **video-then-action**（先视频后动作）
3. **action-then-video**（先动作后视频）
4. **decoupled**（完全解耦）

这种「同一个框架里换交互方式」的设计，让「到底该不该联合生成」这个问题第一次可以被干净地测量。

**规模**
Wan2.2-5B 视频骨干 + 动作专家（总参数未单列）。

**训练数据**
**10,000+ 小时**视频做因果机器人视频预训练；动作监督部分用 X-Embodiment（49 个操作数据集，130 万+ episode）与 AgiBot World Beta（100 万+ episode，2,976 小时）。

**性能**

| 实验 | 成绩 |
| --- | --- |
| LIBERO-Long（VTA 模式，因果适配后） | **68.4% → 97.8%** |
| 逆动力学（反事实数据 + 示范，4 个 held-out LIBERO-90 任务均值） | **84.0%**（full-context 47.0% / local-context 21.5%） |
| LIBERO 四套件 | 高成功率（论文表述为 "high success rates"，未在摘要给具体均值） |

**最有信息量的发现**：**因果适配让 VTA 在 LIBERO-Long 上从 68.4% 跳到 97.8%**（+29.4 pp）。这说明「视频骨干是不是因果的」比「用什么动作头」影响更大——对做 WAM 的人来说这是关键结论。

反事实数据那条也值得记：用反事实增强的逆动力学模型 84.0%，而只喂示范的局部上下文模型只有 21.5%，差 62.5 pp。**「只学成功示范」是这个范式的结构性缺陷**。

**速度**
论文没有给闭环控制频率或推理延迟。正文里的 30 Hz / 20 Hz 都是**数据采集与控制指令的时间戳口径**，不是模型推理速度。

**开源**
✅ **权重 + 代码**。代码 `OpenWAM/OpenWAM`（2026-06-04 发布），权重在 HF 组织 `OpenWAM-Stanford`——含因果机器人视频预训练骨干（`OpenWAM-Pretraining`）、LIBERO-10 的 VTA 策略（`OpenWAM-VTA-LIBERO10`）、两个逆动力学模型（混合反事实版 / 纯反事实版），另有数据集 `LIBERO-CF64k`。项目页 `openwam.stanford.edu`。

⚠️ **License 是 AGPL-3.0**（官方版 OpenWAM 是 Apache-2.0）。AGPL 的传染性很强：**只要把服务部署成网络可访问的形态，就必须开源全部衍生代码**。内部实验无所谓，但任何商业化/对外服务前必须过法务。

**一句话**：它的价值是**把「因果视频预训练」这件事的收益量化了**——+29.4 pp 不是小数目，而且它证明了反事实/失败数据的重要性。

---

### 1.5 LingBot-VLA — 2 万小时真机数据堆出来的 4B 基座

**论文**：*LingBot-VLA: A Pragmatic VLA Foundation Model*（arXiv 2601.18692，2026-01）
**机构**：Robbyant（蚂蚁系）
**类别**：VLA

**框架**
Mixture-of-Transformers 结构：VLM 通路与动作通路**各走独立的 transformer block，但共享 self-attention**。观测是三视角图像 + 指令 + 本体状态拼接，用**块级因果注意力**（block-causal）保证动作 token 看不到未来。

动作侧是「action expert」+ **Flow Matching** 条件流匹配，生成连续动作 chunk（预训练 chunk 长度 50）。

一个可选的**深度通路**：用可学习 query 把 LingBot-Depth 的深度 token 对齐进来。这个设计在消融里被证明有效（见下）。

**规模**
**4B**。主干是 Qwen2.5-VL（论文正文点名），发布权重 `lingbot-vla-4b`。

**训练数据**
约 **20,000 小时**真机多本体数据，覆盖 **9 种常见双臂机器人构型**。评测用 GM-100：100 个任务 × 4 个平台，每任务 130 条后训练示范。

**性能**

| 基准 | 成绩 |
| --- | --- |
| GM-100 真机（w/ depth） | 平均 **SR 16.87% / PS 35.16%** |
| GM-100 真机（w/o depth） | SR 16.20% / PS 34.32% |
| RoboTwin 2.0 clean（50 任务） | **88.56%**（w/o depth 86.50%，π0.5 82.74%） |
| RoboTwin 2.0 randomized | **86.68%**（w/o depth 85.34%，π0.5 76.76%） |

**GM-100 的 16.87% 看起来很惨，但这是真机 4 平台 100 任务的通用性测试**，不是单任务刷分——和 RoboTwin 的 88% 完全不是一个口径，不能放一起比。这一点很多二手解读会搞错。

深度通路的增益：SR +0.67 pp、PS +0.84 pp。**有提升但很小**，说明深度不是这个模型的瓶颈。

**速度**
**论文全文 0 次出现 Hz**，也没有报每 chunk 延迟。只给了训练吞吐 261 samples/s（8 卡）。所以这个模型**没有可引用的闭环控制频率**——任何声称「LingBot-VLA 跑到 XX Hz」的说法都需要另找来源。

**开源**
✅ 权重 + 代码 + 训练评测框架全开，**Apache-2.0**。HF `robbyant/lingbot-vla-4b`，代码 `Robbyant/lingbot-vla`，项目页 `technology.robbyant.com/lingbot-vla`。数据集部分开放（GM-100）。

**一句话**：这是「用海量真机数据 + 通用基座」路线的代表，卖点是**跨 9 种本体**，代价是通用任务上的绝对值不高。

---

### 1.6 LingBot-VLA-2 — 6B MoE，把稀疏专家放进动作头

**论文**：*LingBot-VLA-2: From Foundation to Application*（arXiv 2607.06403，2026-07）
**机构**：Robbyant
**类别**：VLA

**框架**
**MoE-VLA**：更强的 VLM 主干 + **MoE 动作专家**。动作专家内部是 token 级稀疏 MoE——SwiGLU 专家、sigmoid 路由、共享专家隔离、**auxiliary-loss-free 负载均衡**（避免传统 aux loss 干扰主目标）。动作仍走 Flow Matching 出 chunk。

另加 **Dual-Query 蒸馏**：把 DINO-Video 的语义时序先验与 LingBot-Depth 的几何先验，分别蒸馏进当前 query 与未来 query。

**规模**
**6B**，发布权重 `lingbot-vla-v2-6b`。主干论文只说「a stronger VLM backbone」未点名，官方仓库训练配置是 **Qwen3-VL-4B-Instruct**——这里论文和仓库口径不一致，我按仓库记。

**训练数据**
**60,000 小时**（相比 V1 的 2 万小时翻了 3 倍）。

**性能**

| 基准 | 进度分 / 成功率 |
| --- | --- |
| GM-100 双臂（Agilex Cobot Magic，9 任务混合） | 66.2 / **34.4** |
| GM-100 双臂（Galaxea R1 Pro，9 任务混合） | 34.6 / 15.6 |
| 长程移动操作（Astribot S1，in-domain） | 77.1 / 60.0 |
| 长程移动操作（Cobot Magic-ARX X5，in-domain） | 84.3 / 66.7 |

**注意 Galaxea 平台只有 15.6% SR**——同一模型在不同本体上差 2 倍以上，说明跨本体泛化远没解决。

**速度**
论文未出现 Hz，也未报推理时延或动作块执行频率。同样**没有可引用的控制频率**。

**开源**
✅ **Apache-2.0**，权重 `robbyant/lingbot-vla-v2-6b`，代码 `Robbyant/lingbot-vla-v2`。数据集状态 unknown。

**一句话**：V1 解决「有没有通用基座」，V2 解决「怎么在同等算力下塞进更多知识」——MoE 动作头是省算力的手段，不是涨点的魔法。

---

### 1.7 LingBot-VA — 双流 DiT，视频与动作交错自回归

**论文**：*LingBot-VA*（arXiv 2601.21998，2026-01）
**机构**：Robbyant
**类别**：WAM

**框架**
**双流 DiT + Mixture-of-Transformers 跨模态注意力**：

- **视频流**：初始化自 Wan2.2-5B，`d_v = 3072`，30 层
- **动作流**：同深度，`d_a = 768`，约 350M

关键机制是**交错序列**：视频帧按 `τ = 4` 时间下采样，每个视频 token 后面交错 **4 个动作 token**，组成统一序列做自回归生成。因果 VAE（4×16×16）+ patchify 得到每帧 192 个空间 token。

动作头很轻：单层 MLP 编解码（hidden 256）+ 线性投影头，条件流匹配。推理时 **Euler 3 步出视频、10 步出动作**，chunk 长度 K 训练时取自 [1, 4]。

工程上用 **KV cache + 异步预测/执行**：把预测延迟藏在当前 chunk 的执行时间之后。

**规模**
**5.3B**（视频流 5B + 动作流 ~350M）。

**训练数据**
原 50 Hz 视频降采样到 12.5 Hz，动作保持 50 Hz（每个视频帧配 4 个动作）。数据状态 partial。

**性能**

| 基准 | 成绩 |
| --- | --- |
| RoboTwin 2.0 Easy（固定初始位姿） | **92.93%** |
| RoboTwin 2.0 Hard（随机位姿与场景） | **91.55%** |
| LIBERO 四套件平均（3 seeds × 500 trials） | **98.5%**（Long 98.5% / Object 99.6%） |

**RoboTwin Easy 92.93% vs Hard 91.55% 只差 1.4 pp**——这是很罕见的稳健性，说明它没靠固定初始位姿取巧。

**速度**
**未给闭环控制频率**。正文只描述 KV cache + 异步执行把延迟藏在 chunk 执行之后。这个模型常被拿来做速度基线（MemE-WAM 就自称比它快 2.8–4.0×），但**它自己没给可比的 Hz 数字**。

**开源**
✅ **Apache-2.0**，权重 `robbyant/lingbot-va-base`，代码 `Robbyant/lingbot-va`，项目页 `technology.robbyant.com/lingbot-va`。

**一句话**：它是「视频与动作交错自回归」这条路线最干净的实现，RoboTwin 上 Easy/Hard 几乎不降的稳健性是它最硬的地方。

---

### 1.8 SANA-Robot — 4.5B，边缘卡上 30 Hz 跑分钟级记忆

**论文**：*SANA-Robot*（arXiv 2611.28943，2026-11）
**机构**：NVIDIA
**类别**：WAM

**框架**
**统一 WAM + 混合线性记忆**。骨干是 **Sana-Video 2** 的混合线性扩散 Transformer——**8 组 GDN 线性注意力与 softmax 注意力交替**。

核心创新在记忆：**常数成本维持分钟级记忆**。它不是把历史帧全塞进上下文（那会随长度线性涨），而是按**动作块自回归写入记忆**，让记忆开销不随 horizon 增长。

同一个模型支持**双模式**：策略模式（出动作）/ 世界模拟模式（只生成未来）。

**规模**
**4.5B**（SANA-Robot-AR）。

**性能**

| 基准 | 成绩 |
| --- | --- |
| LIBERO-Plus | **94.0%** |
| LIBERO-Pro | 68.1% |
| LIBERO-Max（base / 动态） | 88.3% / 76.1% |
| RoboTwin 2.0 Clean2Random | **82.6%**（Clean 91.8 / Rand 73.3） |
| RoboDojo | 34.31 / 27.09%（记忆维 52.33） |

**速度（这是它最强的地方）**
- **30 Hz 闭环**
- RTX 5090 边缘卡：**FP8 每动作块 135 ms**，**NVFP4 115 ms**
- **Jetson Thor：288 ms**

也就是说它能在**边缘设备**上实时跑一个 4.5B 的 WAM，还能带分钟级记忆。这个组合目前是独一份。

**开源**
✅ **开源**。代码在 `NVlabs/Sana` 的 **`robot` 分支**（不是独立仓库，容易漏），权重在 HF collection `Efficient-Large-Model/sana-robot`（含 `SANA-Robot-AR-Pretrain`）。License 是 **CC BY-NC-ND 4.0**——**禁止商用、禁止改作**，这一点比其他家的 Apache-2.0 严格得多，落地前必须确认。

> 顺带修正：库里原本把 SANA-Robot 记成 `weights/code = unknown`，这次查官方仓库发现是开源的（README 明确写 "Finetuning and inference code and checkpoints are available"）。**论文正文没写 ≠ 没开源**，这是这个库反复踩的坑。

**一句话**：它把「大模型 WAM」从服务器搬到了边缘卡上，靠的是线性注意力 + 常数成本记忆这两件事同时成立。

---

## 2. 其余近期 VLA（18 篇）

### 2.1 LongContextVLA — 262K 原生上下文做长程任务
**机构**：Stanford ｜ **arXiv** 2612.03534 ｜ 2026-12
- **框架**：Qwen3.5-4B VLM，原生 262K token 上下文（可扩 1M）；复用缓存视觉特征与模型状态，并行解码 reasoning、分组预测 action token
- **规模**：Qwen3.5-4B 骨干（总参数未单列）
- **速度**：H100 上 258k visual tokens（约 3.6k 图）**381 ms**；1M tokens **824 ms**；无历史输入 227 ms
- **成绩**：真机 shell-game + drawer put-away 平均 **74.4%**（最强基线 44.4%）；相对「仅 subtask 监督」+23.3 pp
- **开源**：未见公开（weights/code unknown）
- **看点**：不靠记忆模块，直接吃长上下文——这是和 MemE-WAM / SANA-Robot 相反的路线

### 2.2 ScaleVLA — 552B MoE 当视觉编码器用
**机构**：清华 ｜ **arXiv** 2611.21607 ｜ 2026-11
- **框架**：DeepSeek-V4.1-Flash-1017（MoE，552B，**冻结**；只读 20 层 causal encoder 特征，**不跑 decoder**）+ GR00T N1.7 式 action DiT（32 层，flow matching 4 步）
- **规模**：**552B**（冻结）
- **速度**：RoboCasa **216 ms/chunk**（4×H200）、实机 384 ms/chunk；论文未给 Hz
- **成绩**：LIBERO 四套件平均 **96.1%**；LIBERO-PRO（env+obj 扰动）45.1%
- **开源**：未见公开
- **看点**：把超大 MoE 当「特征提取器」，只跑 encoder 不跑 decoder——省算力的取巧办法，但 552B 的显存占用仍然巨大

### 2.3 CogACT2 — 不池化视觉 token
**机构**：微软亚洲研究院 ｜ **arXiv** 2611.37948 ｜ 2026-11
- **框架**：RynnBrain1.1-2B VLM（**保留全部 final-layer 视觉/语言 token，不池化、不加 summary query**）+ 全 self-attention action transformer（AdaLN 注入状态/相机 FOV/flow time，10 步 flow matching）
- **规模**：2.4B
- **速度**：**93 ms/action chunk**（RTX 5090，FlashAttention + CUDA graph，10 步 flow）；未给 chunk 长度
- **成绩**：LIBERO **99.4%**；LIBERO-Plus **94.6%**
- **开源**：✅ open/open
- **看点**：LIBERO 99.4% 已经贴着饱和线；LIBERO-Plus 94.6% 才是真本事

### 2.4 Concertina — 没有动作头
**机构**：University of Sydney ｜ **arXiv** 2611.07513 ｜ 2026-11
- **框架**：BARD-VL 扩散 VLM（4.46B），**无独立动作头**——位置逐维 action encoder 把完整 D 维动作投进隐藏空间成 **1 个连续 latent action token**（占 4.46B 的 **0.21%**）
- **规模**：4.46B
- **速度**：闭环一次执行 K=10 动作块（30 Hz 下 0.33 s）再取新观测；预训练数据统一 30 Hz
- **成绩**：LIBERO 四套件平均 **98.15%**；LIBERO-Plus（10,030 任务）**85.9%**
- **开源**：✅ open/open
- **看点**：「动作根本不需要专门的头」——把动作压成单个 token，参数只占 0.21%，成绩却接近 SOTA

### 2.5 DASH — 小鹏的异步双臂系统
**机构**：XPENG Robotics ｜ **arXiv** 2611.11854 ｜ 2026-11
- **框架**：慢系统 VLM（Qwen3.5-0.8B / Qwen3-VL-2B/4B/8B，**冻结**）+ 12 层、1024 宽 DiT + ResNet-152，4 步 flow matching
- **规模**：0.8B–8B（主干可换）
- **速度**：**主干 0.8B–8B 恒为 20 Hz，动作路径固定 50 ms**；同步推理只有 9.7→4.1 Hz
- **成绩**：RoboTwin 50 任务 **69.5%**（4B 主干，异步延迟计费）；真机双臂灵巧手 pick-and-place **23/24 = 95.8%**
- **开源**：未见公开
- **看点**：「模型变大但频率不变」——靠异步把 VLM 规模和控制频率解耦，这是很实用的工程结论

### 2.6 RoMA — 用代码生成动作，27B
**机构**：S-Lab, NTU ｜ **arXiv** 2611.41797 ｜ 2026-11
- **框架**：Qwen3.8-27B（视觉编码器冻结），**VLM 以代码方式输出 Cartesian 原始动作**——无独立动作头，每轮文本推理 + 2D 定位 + 标定射线几何直接产出动作
- **规模**：**27B**
- **速度**：单轮 **4.75 s**（2×H100，较 PEAR 快 8.9×）；未给控制频率
- **成绩**：LIBERO-Pro **56.07%**；RoboLab-120（Isaac Sim 零样本）39.3%
- **开源**：✅ open/open
- **看点**：4.75 s 一轮，**离实时很远**；但零样本跨环境能力是它的卖点

### 2.7 CoDex — 左右臂各自扩散
**机构**：University of Waterloo ｜ **arXiv** 2611.37396 ｜ 2026-11
- **框架**：冻结视觉与视觉语言编码器（正文未指明型号）+ **左右臂各自 DiT 扩散策略**，real-time chunking 重规划
- **规模**：未公开
- **速度**：未给控制频率或单步延迟
- **成绩**：RoboTwin 2.0（15 任务，OOD 全任务）**79%**
- **开源**：未见公开
- **看点**：双臂不共享动作头，各自扩散——分工式设计

### 2.8 SmolVLA-MoE — 500M 激活跑 LIBERO
**机构**：华中农业大学 ｜ **arXiv** 2610.30732 ｜ 2026-10
- **框架**：SmolVLM2-500M（SigLIP + LM，训练时冻结）+ **MoE 动作专家**：每层 dense FFN 换成 4 个路由专家 + 共享专家 + token 级 router（top-1），flow matching 10 步
- **规模**：**500M 激活**
- **速度**：论文未给 Hz 或延迟，只说激活参数与推理效率与 dense SmolVLA 相同
- **成绩**：LIBERO 四套件平均 **84.25%**；LIBERO-Goal 93%
- **开源**：code partial（仓库 404，已降级）
- **看点**：500M 激活能到 84%，是「小模型实用化」的代表；但官方仓库链接已失效

### 2.9 RynnVLA-Latent — 明确说「不评测推理速度」
**机构**：CUHK + 阿里 DAMO ｜ **arXiv** 2610.34356 ｜ 2026-10
- **框架**：RynnBrain VLM（2B/4B，MoT 双流）+ 窄宽 flow-matching action expert（与 VLM 同深，d_model=768）
- **规模**：2.51B / 5.04B
- **速度**：**论文明确说推理速度不作为评测项**；只有采集端数字（动捕 100–120 Hz、指令下发 200 Hz、观测 2 fps）
- **成绩**：LIBERO **98.8%**；LIBERO-Plus（无 benchmark 专属适配）84.7%
- **开源**：✅ open/open
- **看点**：少数直说「不比速度」的论文，反而诚实

### 2.10 NestedVLA — 用超网络生成「技能」
**机构**：香港理工大学 ｜ **arXiv** 2610.23271 ｜ 2026-10
- **框架**：π0.5 冻结基线（PaliGemma 3.21B + 0.40B 动作专家）；每个任务的 VLM 增量存为 **1-bit top-10% 稀疏 patch**，**超网络按任务生成动作专家权重增量**（162 个张量、per-task LoRA rank 1024）
- **规模**：3.61B 基线，超网络可训 **430M**，三技能总存储 **1.5×**
- **速度**：未给控制频率
- **成绩**：MetaWorld success_once **37.9%**；ManiSkill **87.2%**
- **开源**：code open / weights unknown
- **看点**：「一个基座 + 生成式技能包」，存储只涨 1.5× 就能装三个技能

### 2.11 Spark-0 — 36 层 DiT 动作专家
**机构**：Xspark AI ｜ **arXiv** 2610.22342 ｜ 2026-10
- **框架**：Qwen3-VL-4B-Instruct（FlashAttention-2）+ **36 层 DiT 动作专家**（width 1024、16 头、64 个 action query），逐层 cross-attend VLM 特征，flow matching 出 H=50 块；预训练另有冻结 Depth-Anything-3 作几何教师
- **规模**：4B
- **速度**：只给数据侧帧率（手套/手部/腕部 60 Hz 同步），未给控制频率
- **成绩**：SparkArena-Sim（7 个视觉-only 灵巧任务）**36.86%**；Ego Humanoid Manipulation Benchmark（28 任务）
- **开源**：✅ open/open
- **看点**：灵巧操作 36.86% 说明这个方向还远没解决

### 2.12 HAF-VLA — 分层去噪（腿→腰→手臂）
**机构**：北京大学 ｜ **arXiv** 2610.26584 ｜ 2026-10
- **框架**：PaliGemma（语言主干 LoRA r=16，视觉编码器不冻结）+ gemma_300m 动作专家；π0.5 式 flow matching 改成**三阶段分层去噪（腿+头 → 腰 → 手臂+手）**，每阶段 10 步，跨阶段 KV-cache 条件
- **规模**：未公开（只训 LoRA）
- **速度**：三阶段完整推理约 **0.12 s**（RTX 5090）；H=100，每次推理执行前 40 步再重规划
- **成绩**：真人形六任务主要基准（Tian Gong 3.0/2.0，归一化任务分平均）**68.3%**
- **开源**：未见公开
- **看点**：按人体运动学顺序分层生成——先腿稳、再腰、最后手

### 2.13 Movens-Zero — 全模态（含语音）输入
**机构**：浙江大学 ｜ **arXiv** 2610.41877 ｜ 2026-10
- **框架**：Qwen2.5-Omni-3B 全模态编码器（冻结，条件 token 预计算）+ flow-matching 动作专家（S 64.2M / M 187.9M / L 500.1M / XL 910.5M 四档）
- **规模**：0.06B–0.91B（动作专家）+ 3B 主干
- **速度**：全身跟踪控制器 50 Hz；生成器按 30 帧 chunk、执行 20 帧/重叠 10 帧重规划
- **成绩**：Movens-Intent 文本条件 **62.57%**；**语音条件 74.30%**
- **开源**：未见公开
- **看点**：语音条件比文本高 11.7 pp——多模态输入不是噱头

### 2.14 Rho — 微软的物理接地 VLM
**机构**：Microsoft Research ｜ **arXiv** 2609.38164 ｜ 2026-09
- **框架**：物理接地 Phi-family 骨干（SigLIP 2 + 32 层、宽 3,072 语言解码器）+ flow matching 动作专家（12 个宽 block + grouped-query 自注意力 + 对 VLM 交叉注意力，10 步 Euler）
- **规模**：5B（VLM 4.68B + 动作专家 542M）
- **速度**：真机 **18 Hz** 执行（任务时域 1080 步 = 60 s @18 Hz）；论文强调预测时域与控制频率是**训练配方属性而非架构常量**
- **成绩**：LIBERO 四套件平均 **97.9%**；RoboEval（8 任务 ×100 rollouts ×3 遍）**73.4%**
- **开源**：✅ open/open
- **看点**：「频率可配」这个观点很重要——很多论文把 Hz 当架构指标是错的

### 2.15 IronMind — 小鹏人形 10 Hz 闭环
**机构**：XPENG Robotics ｜ **arXiv** 2609.39403 ｜ 2026-09
- **框架**：理解专家（预训练 VLM 初始化，未点名）+ 独立参数的流匹配动作专家，共享注意力组成双专家 MoT；**camera-space 动作表示**
- **规模**：未公开
- **速度**：IRON-R01 人形 **10 Hz 闭环**（含接触动力学与传感器反馈）
- **成绩**：IRON-R01 真机 6 个 OOD 任务（未见物体/可供性/推理提示）**55.0%**
- **开源**：未见公开
- **看点**：10 Hz 在真机人形上算能用，但 OOD 只有 55%

### 2.16 EgoHumanoid-V2 — 人类视频后训练
**机构**：港大 OpenDriveLab 等 7 家 ｜ **arXiv** 2609.37181 ｜ 2026-09
- **框架**：π0.5（pi05_base），**每任务单独后训练 30k 步**；输出 43 维 G1 状态 + 64 维 SONIC 运动 token + 左右手各 6 维 Revo2 指令
- **规模**：未公开
- **速度**：未公开策略频率（正文 50 Hz 是**动捕同步采样率**，不是控制器频率）
- **成绩**：真机 Close Laptop（零样本，200 条人类演示）**53.33%**；Open Fridge 38.33%
- **开源**：code open / weights unknown
- **看点**：用人类自我中心视频后训练，任务间差异大（53% vs 38%）

### 2.17 P2P-T — 先预测工具位姿再出动作
**机构**：港大 / 上海创智学院 / 小米汽车 ｜ **arXiv** 2609.35375 ｜ 2026-09
- **框架**：**两阶段**——Stage 1 世界模型（SigLIP + 冻结 DINOv2 + T5，自回归 transformer 在 6D 工具位姿潜空间预测未来）；Stage 2 姿态感知扩散策略，receding-horizon 解码
- **规模**：1.19B / 1.92B / 2.83B 三档（主结果 1.92B）
- **速度**：**30 Hz**（对比 FastWAM 10 Hz、LingBot-VA 8 Hz）
- **成绩**：真机 6 项工具操作 **0.57**（π0.5 0.33 / DP2-DINOv2 0.07）
- **开源**：code open / weights partial
- **看点**：工具操作里「先想工具怎么动、再想手怎么动」，比端到端强 70%

### 2.18 HACo — 触觉做主动柔顺
**机构**：港大 / BAAI / JHU ｜ **arXiv** 2609.36596 ｜ 2026-09
- **框架**：从 **GR00T N1.7 初始化**；指尖触觉形变/力信号 + 关节力矩经**门控 cross-attention（CGM）**注入动作生成，conditional flow matching
- **规模**：3B 级主干（HACo 增量未公开）
- **速度**：未给策略推理频率
- **成绩**：真机五任务平均 **83%**（T-Rex 35% / GR00T+Tactile 22% / GR00T 15% / ViTacFormer 4%）
- **开源**：code open / weights partial
- **看点**：触觉让成功率从 15% 跳到 83%——**这是全文最惊人的数字**，说明接触丰富任务里触觉不是可选项

---

## 3. 其余近期 WAM（29 篇）

### 3.1 Contact-WAM — 10.4B，触觉进世界模型
**机构**：Northeastern / Houston / Roboforce AI ｜ **arXiv** 2612.01086 ｜ 2026-12
- **框架**：共享 transformer（宽 3,072、28 层）+ **触觉专家经 MoT 接入**；视频/动作流由 F3A 初始化，Qwen3-VL 文本编码器、视频 VAE、DINOv3 均冻结
- **规模**：**10.4B** 可训练（摘要记 10.5B）
- **速度**：**ODE decoder 单次前向解出整个 action chunk**，比 few-step flow decoding 快 **4.3×**；未给 ms 或 Hz
- **成绩**：UniVTAC（单 checkpoint 多任务）**90.3%**；OpenViTac 77.1%
- **开源**：未见公开
- **看点**：用 ODE decoder 把「多步去噪」压成「一次前向」，是加速的主流思路之一

### 3.2 BiWAM — 0.44B 激活，峰值显存 1.96 GB
**机构**：上海交大 / Quicrobot / 浙大 ｜ **arXiv** 2612.01138 ｜ 2026-12
- **框架**：冻结 Florence-2 视觉语言编码器（base；BiWAM-L 换 large、384×384）+ 共享 action expert；flow matching 4 步
- **规模**：**0.44B 激活**（BiWAM-L 0.84B）
- **速度**：**20.05 Hz**；RTX 4090，4 步 flow，峰值显存 **1.96 GB**
- **成绩**：RoboTwin 2.0（clean-only 训练，0.44B）Clean **71.18%** / Randomized 49.30%
- **开源**：未见公开
- **看点**：2 GB 显存就能跑——边缘部署的实用解

### 3.3 GSWAM — 用 3D Gaussian Splatting 当世界表示
**机构**：哈工大（深圳）｜ **arXiv** 2612.01342 ｜ 2026-12
- **框架**：**GSVAE** 把 3DGS 场景压成几何一致的 **3D-anchor latent**（由预训练图像 VAE 初始化）+ 3D-anchor 空间 diffusion transformer；flow matching 联合建模未来场景与动作，**场景/动作解耦 flow timestep**，动作 token 绑定末端 3D anchor
- **规模**：未公开（PaliGemma2-3B 骨干）
- **速度**：未报控制频率或延迟
- **成绩**：LIBERO 四套件平均 **85.4%**；RLBench（single/multi-view）65.7% / 74.3%
- **开源**：未见公开
- **看点**：把「世界」从 2D 视频换成显式 3DGS——LIBERO 85.4% 偏低，说明这条路还早

### 3.4 DexLaWAM — 灵巧手，推理不需要物体位姿
**机构**：上海交大 ｜ **arXiv** 2612.00916 ｜ 2026-12
- **框架**：LaWAM 预训练 latent action model + VLM；**2-block Q-Former** 从当前/预测 DINO 特征抽手-物几何压成 interaction token；flow action expert 通过 cross-attention 读 token 出 chunk
- **规模**：未公开（基于 LaWAM / π0.5 系动作专家）
- **速度**：**30 Hz**（DexJoCo 数据/控制）
- **成绩**：DexJoCo 五任务平均 **42.7%**（LaWAM 34.4% / π0.5 31.9%）
- **开源**：✅ open/open
- **看点**：灵巧手 42.7% 已经是 SOTA 级别——这个方向绝对值普遍很低

### 3.5 Praxis-1 — Runway 下场，27B MoE
**机构**：Runway ｜ **arXiv** 2612.04352 ｜ 2026-12
- **框架**：**27B MoE 视频基础模型**（每 token 激活 2.8B），改造成 chunk-causal 世界模型；动作专家通过 **taps** 读视频骨干，与视频骨干联合去噪
- **规模**：**27B 总参 / 2.8B 激活**
- **速度**：视频/动作 **15 Hz**，真机控制约 **3 Hz**；单 GPU 两次联合去噪可实时，客户端往返 0.14–0.18 s
- **成绩**：RoboLab-120（DROID 微调，官方协议）**555/1200 = 46.25%**；真机 Franka vs FLUX 3 Action 88%
- **开源**：✅ open/open
- **看点**：视频生成公司做机器人策略，MoE 是它敢上 27B 的原因

### 3.6 SomaWAM — 预测骨架图而不是 RGB
**机构**：北京大学 ｜ **arXiv** 2612.04358 ｜ 2026-12
- **框架**：Wan2.2-TI2V-5B 视频骨干，**联合预测 RGB 与多视角 2D 骨架图**（骨骼颜色编码关节力矩），再由 coding expert 抽 relation code；action expert 通过 cross-expert attention 读 world/code 两个专家
- **规模**：未公开
- **速度**：RTX 4090，**113.7 ms/chunk**（eager 286.2 ms），机器人 **50 Hz** 执行 16 步
- **成绩**：SIMPLE（6 任务 ×3 域随机化）**96.7%**；真机 Unitree G1 六任务 76.3%
- **开源**：未见公开
- **看点**：用骨架当中间表示，比纯 RGB 更抗外观变化

### 3.7 MemE-WAM — 三尺度记忆 + 训练专用专家
**机构**：清华 / Spirit AI ｜ **arXiv** 2612.03426 ｜ 2026-12
- **框架**：MoT：Wan2.2-TI2V-5B 视频专家 + **两个独立 1B DiT**（动作专家、**训练专用** latent-action 专家）；多尺度历史（当前/中期/长期）
- **规模**：未公开（5B 视频 + 2×1B）
- **速度**：action-chunk 推理 **244 ms**，比 LingBot-VA 快 **2.8×**；同优化下快 **4.0×**
- **成绩**：RMBench（9 任务平均）**87.0%**；RoboMME（16 任务）69.5%
- **开源**：未见公开
- **看点**：latent-action 专家**只在训练时存在**，推理不增加计算——很聪明的设计

### 3.8 UA-WAM — 统一异构手型
**机构**：复旦大学 ｜ **arXiv** 2612.03374 ｜ 2026-12
- **框架**：**OpenWAM-α 预训练视频骨干** + **UniDexTok** 统一手状态 tokenizer（把异构手状态编码成离散 code）；沿用 OpenWAM-α 的 flow-matching 动作专家
- **规模**：未公开
- **速度**：未报控制频率或延迟
- **成绩**：真机跨手型操作（Wuji Hand / LinkerHand L6 / O6 汇总）**61.25%**（OpenWAM-α 53.33%）
- **开源**：未见公开
- **看点**：直接拿 OpenWAM-α 当骨干，说明 OpenWAM 的模块化真被用了

### 3.9 LaST 0.5 — Cosmos 世界专家 + 双噪声 token
**机构**：北大 多媒体信息处理国家重点实验室 ｜ **arXiv** 2611.14048 ｜ 2026-11
- **框架**：World expert = **Cosmos-Predict2.5-2B** 扩散 Transformer；latent expert 由 Janus 初始化；action expert 用 flow matching 精修整个动作块，**双 noise token + MLP 头分别输出腕部运动与执行器指令**
- **规模**：未公开
- **速度**：只给数据侧（全部重采样 10 Hz）与推理配置（10 步去噪、预计算非动作 token 的 KV cache）；未给控制频率
- **成绩**：LIBERO **99.5%**；RLBench（10 任务）**88.0%**
- **开源**：未见公开
- **看点**：LIBERO 99.5% 是目前看到最高的之一

### 3.10 GigaWorld-Policy-0.6 — 94 维统一动作空间
**机构**：GigaAI ｜ **arXiv** 2611.40739 ｜ 2026-11
- **框架**：Wan2.2-TI2V-5B（30 层、24 头，动作专家隐维 1024）；独立动作专家适配 **94 维统一动作空间**，与视频共享联合 flow-matching，动作块 H=32
- **规模**：5B（总参数未单列）
- **速度**：**30 Hz** 控制步；部署**只走动作分支，不解码未来视频帧**
- **成绩**：Bench2Dex（26 个任务-本体设置 ×4 通道，5,200 episodes）**51.37%**；HandsOn（灵巧操作，50 任务）30%
- **开源**：未见公开
- **看点**：「部署时不生成视频」——训练用世界模型，推理只留动作分支

### 3.11 AWAM-0 — 云端推理脑 + 本地世界-动作脑
**机构**：未公开 ｜ **arXiv** 2611.39553 ｜ 2026-11
- **框架**：**推理脑** Qwen3.5-27B（冻结，AWAM-Pro 换 DeepSeek-V4.1-Flash）+ **世界-动作脑**（视频 DiT / 文本编码器 / VAE 由 Wan2.2-5B 初始化），30 层、隐维 1024 动作 Transformer
- **规模**：**27B**（推理骨干）+ Wan2.2-5B
- **速度**：全文无 Hz、无延迟；只给部署侧 **23.5 GB 峰值显存**（单卡 RTX 4090）
- **成绩**：RoboDojo 五维平均 **14.26%**（Score 20.08）；BiCoord 双臂长程（如 Balance Roller）**78.0%**
- **开源**：未见公开
- **看点**：云边分工架构，但 RoboDojo 14.26% 说明长程泛化还差得远

### 3.12 Parvulus — 9.9M 参数，128 Hz
**机构**：Huawei Technologies Canada ｜ **arXiv** 2611.37870 ｜ 2026-11
- **框架**：双视角 4-stage CNN 编码器 + CVMixer 跨视角融合 + AttnPool2d 池化为 16 token；**不使用预训练 VLM 或视频骨干**；4 层 Transformer flow-matching 动作头（D=256、8 头），预测 8 步 chunk 执行前 4 步
- **规模**：**9.9M**（推理）；辅助头 29.02M 仅训练时存在
- **速度**：**128.4 Hz**（C++/CUDA engine + CUDA graphs，chunk=8）；PyTorch KV-cache 25.8 Hz，eager 9.3 Hz
- **成绩**：LIBERO（40 任务，3 seeds × 2,000 trials）**90.88% ± 0.37%**；LIBERO-Plus 零样本
- **开源**：✅ open/open
- **看点**：**9.9M 参数跑出 128 Hz 和 90.88%**——这条线最值得关注，说明不是所有问题都需要大模型

### 3.13 M-WAM — 把 3D 点轨迹画成图
**机构**：上海交大 / NUS / A*STAR ｜ **arXiv** 2611.37674 ｜ 2026-11
- **框架**：预训练 **PixelDiT** 图像生成骨干，把像素对齐的 **3D 点轨迹组织成 image-like motion map**；diffusion-transformer 动作分支，部署时直接出动作不预测未来运动
- **规模**：未公开
- **速度**：RTX 4090 单次前向 **81.39 ms/chunk**，673.84 GFLOPs，峰值显存 3.54 GB
- **成绩**：RoboTwin 2.0（Clean+Randomized 平均，50 任务）**93.10%**；LIBERO 四套件 98.3%
- **开源**：code open / weights unknown
- **看点**：把运动表示成「图」，复用图像生成骨干——省了设计新架构的成本

### 3.14 BFA-WAM — 复用 world pass 的 KV
**机构**：武汉大学 / 地平线 ｜ **arXiv** 2611.38496 ｜ 2026-11
- **框架**：World DiT 初始化自 Wan2.2-TI2V-5B（30 层、hidden 3,072）；Action DiT 30 层、hidden 1,024，**复用单次 world pass 的 KV 与 layer-wise 调制**
- **规模**：未公开
- **速度**：H20 每次策略调用 **524.9 ms**（10 步去噪）；**BFA-WAM-Fast 2 步 194.3 ms**
- **成绩**：LIBERO 四套件平均（**无具身预训练**）**99.0%**；LIBERO-Plus（10,030 variants）81.1%
- **开源**：未见公开
- **看点**：不预训练就能 99.0%——预训练的价值需要重新评估

### 3.15 DINO-WAM — 0.4B，world 流推理时移除
**机构**：Purdue ｜ **arXiv** 2611.41489 ｜ 2026-11
- **框架**：MoT 三专家（context / action / world）共享注意力；视觉用**冻结 DINOv2 ViT-S/14**；world 头预测未来 DINO 特征，**推理时整条 world 流移除**
- **规模**：**0.4B**（推理激活 228.8M）
- **速度**：RTX 4080 SUPER，batch=1，20 步采样，44 tokens/step（不含冻结编码器）
- **成绩**：LIBERO（无具身预训练）**97.6%**；LIBERO-Plus 零样本 74.4%
- **开源**：未见公开
- **看点**：0.4B 到 97.6%，world 流训练时用、推理时扔

### 3.16 Gravis — 三流 transformer，8.33B
**机构**：清华 / GensPI / 北航 ｜ **arXiv** 2611.40617 ｜ 2026-11
- **框架**：Wan2.2 视频 DiT：**26 层三流** transformer，总 **8.20B**，视频生成通路 5.45B；文本 T5Gemma；**action stream 替换 audio stream**，1–6 层分离、7–26 层动作 query 额外 attend 视频/文本
- **规模**：8.33B 可训练
- **速度**：未报控制频率或延迟
- **成绩**：RoboTwin 2.0（Clean-only 训练，C2C/C2R 平均）**75.24%**（87.08% / 63.40%）
- **开源**：未见公开
- **看点**：拿 Wan2.2 的音频流改造成动作流——很省事的复用

### 3.17 G0.7 — 5 分钟滑动 KV 记忆
**机构**：Galaxea AI ｜ **arXiv** 2611.31822 ｜ 2026-11
- **框架**：双专家 WAM：**language expert 逐层调制共享 vision/action expert**，上下文为视频 VAE latent 的**滑动 KV cache（最长 5 分钟）**；flow-matching 动作专家 16 步 chunk，Fast 模式 5 步去噪
- **规模**：未公开
- **速度**：**Fast 模式 60 ms/16 步 chunk**（RTX 5090，FP8）；BF16 eager 156 ms vs IDM 457 ms
- **成绩**：五个仿真套件平均 **70.8**（LIBERO w.OOD / RoboTwin 2.0 / VLABench / RMBench / RoboDojo）
- **开源**：未见公开
- **看点**：60 ms/chunk 是目前最快的之一

### 3.18 ζ0 — 同时预测未来视觉与 29 个关节角
**机构**：同济大学 ｜ **arXiv** 2611.29277 ｜ 2026-11
- **框架**：冻结 VLM 骨干 **2.13B**（部署版，基于 GR00T N1.7 与另一开源人形 VLA 基座）+ flow-matching 动作专家 + **共享因果 predictor**（同时预测未来视觉特征与 29 个关节角，0.2/0.4/0.6 s 三档）
- **规模**：2.59B（2.13B 冻结 + 461M 部署模块）
- **速度**：**50 Hz** 动作网格；30 步规划窗口执行 24 步、保留 6 步作 committed prefix；RTX 4090 单次策略调用 **212 ms 均值 / 221 ms P95**
- **成绩**：HumanoidArena（7 任务联合，GR00T N1.7 基座）**79.5%**（另一 VLA 基座 63.6%）
- **开源**：未见公开
- **看点**：预测关节角而不只是视觉——给控制器更直接的信号

### 3.19 LeanWAM — 推理时彻底不跑视频模型
**机构**：University of Michigan ｜ **arXiv** 2611.31740 ｜ 2026-11
- **框架**：预训练视频模型（World Expert 输入 DINOv3 特征）+ 视觉语言主干，**推理时不再跑视频模型**；Action Expert 10 步去噪出 16 步块执行 10 步
- **规模**：1.4B（部署策略）
- **速度**：A100 bs=1、JAX 每块 **25.1 ms**（约 39.8 queries/s），PyTorch 63.1 ms
- **成绩**：LIBERO **98.4%**；LIBERO-Plus **84.6%**
- **开源**：未见公开
- **看点**：名字就是主张——**把世界模型从推理路径里完全拿掉**

### 3.20 TurboWAM — 单 DiT-block 动作头
**机构**：华为诺亚方舟 ｜ **arXiv** 2610.33941 ｜ 2026-11
- **框架**：Wan2.2-5B 预训练视频世界模型（VAE + 世界模型）+ T5 文本编码器；**单 DiT-block 动作头**，动作块 H=32
- **规模**：未公开
- **速度**：LIBERO 每块 **49.7 ms**（torch.compile 16.8 ms）；RoboTwin 47.1 ms（编译版 21.8 ms）
- **成绩**：LIBERO **99.0%**；RoboTwin 2.0 **90.5%**（Clean 90.4 / Rand 90.5）
- **开源**：未见公开
- **看点**：动作头只有 1 个 DiT block 就能 99.0%——动作头复杂度可能被高估了

### 3.21 DFM-WAM — 离散 flow matching
**机构**：上海交大 ｜ **arXiv** 2611.39651 ｜ 2026-11
- **框架**：**URSA-1.7B 离散视频主干**（FSQ 视觉 token，离散 flow matching）+ 0.6B DFM Action Expert（在**量化动作 bin** 上做离散 flow matching）
- **规模**：2.3B（1.7B 视频 + 0.6B 动作）
- **速度**：未报控制频率或延迟（文中 30/15/10/5 Hz 是**训练数据采样帧率**）
- **成绩**：LIBERO **95.35%**（无具身预训练）；RoboTwin 2.0 50 任务 91.47%（Full）/ 54.74%（C2R）
- **开源**：未见公开
- **看点**：全离散路线（连动作都量化），C2R 54.74% 暴露了分布漂移问题

### 3.22 WEVO — 用 DreamDojo 世界模型给 VLA 做评估
**机构**：Amazon ｜ **arXiv** 2611.25251 ｜ 2026-11
- **框架**：**DreamDojo**（基于 Cosmos 的动作条件视频世界模型）+ **GR00T N1.7** VLA；flow-matching 动作头输出 H=40 全身目标块
- **规模**：2B（沿用 DreamDojo 2B_G1_post-train 权重）
- **速度**：策略 **20 Hz** 执行全身动作块；世界模型视频 10 fps；WBC 内环 50 Hz
- **成绩**：真实 Unitree G1 三任务（Bottle 抓放 / 转放 / 双臂搬篮）**75.0%**
- **开源**：未见公开
- **看点**：把世界模型当**评测器**用，而不是当策略的一部分——这个用法很少见

### 3.23 La-JEPA — 冻结 V-JEPA 2.1，不用 VLM
**机构**：Huawei Technologies ｜ **arXiv** 2611.08156 ｜ 2026-11
- **框架**：**冻结 V-JEPA 2.1 ViT-L** 特征编码器（**不用 VLM、不用视频生成主干**）+ Action DiT flow matching（LIBERO 执行 10 个、RoboTwin 24 个）
- **规模**：0.10B / 0.34B / 1.14B（S/B/L 可训练），XL 2.14B
- **速度**：L 十步 **59.72 ms**、B 25.16 ms、S 17.78 ms（单卡）；未给控制频率
- **成绩**：LIBERO **98.1%**；LIBERO-Plus（修正指令）**88.0%**
- **开源**：code open / weights unknown
- **看点**：**连视频生成都不要**，只用 JEPA 特征——最极简的 WAM 形态

### 3.24 Being-M0.7 — 人形，动作查询 1.67 Hz
**机构**：BeingBeyond ｜ **arXiv** 2610.11283 ｜ 2026-10
- **框架**：视频-运动先验模型（30 层 / d=768 / 24 头，MoT 双流）+ DINO、DistilBERT 冻结编码器；未来条件化动作专家（30 层 / d=1024 / 32 头，flow matching）
- **规模**：未公开
- **速度**：命令执行间隔 0.02 s（**50 Hz**），chunk 长 30；**动作查询约 0.6 s / ~1.67 Hz**，先验预测 5 Hz
- **成绩**：SIMPLE（仿真 6 任务 ×3 难度）**71.1%**；真机 G1 loco-manipulation
- **开源**：未见公开
- **看点**：执行 50 Hz 但**决策只有 1.67 Hz**——这个区分很多论文不写清楚

### 3.25 E0.5 — 用 3D 基础模型当主干
**机构**：未公开 ｜ **arXiv** 2610.36011 ｜ 2026-10
- **框架**：**VGGT-Omega**（预训练 3D 基础模型，作主干的几何表示）+ WAN2.2 DiT 结构 action expert（hidden 1024）+ flow matching；另有**原生几何头**预测未来深度/点图/相机参数
- **规模**：2.32B（policy core）
- **速度**：未给控制频率；10 步去噪、动作块 32 步、数据 30 Hz，几何目标为动作块末帧（约 1.067 s 后）
- **成绩**：RoboTwin 2.0（Clean，C2R 协议）**89.90%**；Randomized 50.09%
- **开源**：未见公开
- **看点**：几何头同时预测深度/点图/相机参数——比只预测 RGB 更贴近控制需求

### 3.26 GreenWAM — 蒸馏到 28.3 Hz
**机构**：Sber Robotics Center ｜ **arXiv** 2610.18774 ｜ 2026-10
- **框架**：**Cosmos 3 Edge 4B**（MoT 的 reasoner + generator 双塔，因果视频 VAE，rectified flow）；从 generator 拆出 action expert（79 个解剖槽位，腿/躯干/头/臂/手指）
- **规模**：4B
- **速度**：蒸馏后单步 student **35.4 ms → 28.3 Hz**（未蒸馏 435.9 ms → 2.3 Hz，**12.32× 加速**），RTX 4090
- **成绩**：RoboTwin 2.0（leaderboard 协议）**86.98%** / 48.10%
- **开源**：partial/partial
- **看点**：12.32× 加速是蒸馏类工作里比较实在的

### 3.27 UniWALM — 动作、语言、视频同步去噪
**机构**：Amazon ｜ **arXiv** 2610.28626 ｜ 2026-10
- **框架**：Wan2.2 视频主干（与 FastWAM 同主干同规模）+ 动作 DiT 头，与**语言 DiT 头、视频头在同一去噪过程里同步 co-denoise**，配 Flow Matching with Correction（FMC）
- **规模**：0.5B（仅新增语言专家；主干与动作专家未公开）
- **速度**：正文**既无 Hz 也无延迟**；动作块 N=32、视频 horizon H=5、20 步去噪、每次前向生成 64 个语言 token
- **成绩**：MolmoB0t v2（Pick / Pick&Place / Pick&Place-NextTo，每任务 1000 episodes）**49.2% / 68.0% / 38.8%**
- **开源**：未见公开
- **看点**：把语言也放进同一个去噪过程——三种模态一起收敛

### 3.28 LAW — 模态私有专家
**机构**：北京大学 ｜ **arXiv** 2610.23334 ｜ 2026-10
- **框架**：Fast-WAM 世界动作模型骨干（可换 OpenWAM-α）+ 2B 冻结 VLM（LoRA 角色专家）；**MoTE-WAM**：视频/动作共享专家 + 模态私有专家，联合扩散
- **规模**：2B（VLM 部分）
- **速度**：未给控制频率数值，只说规划/动作选择/执行监控按不同频率异步
- **成绩**：RoboTwin 50 任务 **94.21%**（换 OpenWAM-α 骨干后 **95.56%**）；真机 3 个长程任务 65%
- **开源**：code open / weights unknown
- **看点**：换 OpenWAM-α 骨干涨 1.35 pp——**跨论文复用骨干真的有效**

### 3.29 VPP 2 — 视频预测策略第二代
**机构**：星动纪元 Robotera / 清华 / 港科大（广州）/ UC Berkeley / 上海交大 ｜ **arXiv** 2610.10270 ｜ 2026-10
- **框架**：**Wan2.1-I2V-14B-480p** 视频底座（先继续预训练，再后训练 + **一致性蒸馏成单步视觉规划器**，LoRA 适配）+ **0.9B DiT 动作专家**经 MoT 接入，5 步去噪，在预测的未来潜变量上做隐式逆动力学
- **规模**：14B 视频底座 + 0.9B 动作专家
- **速度**：单步视频 **0.12 s** + 动作专家 5 步 **0.1 s** ≈ **0.22 s/action chunk**（bfloat16 + torch.compile）
- **成绩**：LIBERO-ID **98.8%**；**LIBERO-Pro（位置/任务扰动，零额外训练）45.0%**；LIBERO-OOD 63.9%；RoboDojo 32.26 / 39.26；真机 ALOHA 58.5%
- **开源**：✅ open/open（MIT）
- **看点**：LIBERO-ID 98.8% 但 **LIBERO-Pro 只有 45.0%**——这个落差（53.8 pp）是全文最值得记的数字，说明「标准 benchmark 高分」和「真抗扰动」是两件事

---

## 4. 横向对比

### 4.1 速度：谁真的能实时跑

只列**论文明确给出**的数字，单位统一到「每动作块延迟」。空着的是论文没报。

| 模型 | 每 chunk 延迟 | 闭环频率 | 硬件 | 备注 |
| --- | --- | --- | --- | --- |
| **Parvulus** | — | **128.4 Hz** | 单 GPU | 9.9M 参数，C++/CUDA engine |
| **TurboWAM** | 16.8 ms（编译版） | 未报 | — | 单 DiT-block 动作头 |
| **LeanWAM** | 25.1 ms | 未报 | A100 | JAX 实现 |
| **G0.7** | 60 ms | 未报 | RTX 5090 FP8 | Fast 模式 5 步 |
| **InternW0** | 60.73 ms | **16.47 Hz** | — | 关键路径口径 |
| **M-WAM** | 81.39 ms | 未报 | RTX 4090 | |
| **CogACT2** | 93 ms | 未报 | RTX 5090 | 10 步 flow |
| **SomaWAM** | 113.7 ms | 50 Hz 执行 | RTX 4090 | 16 步 chunk |
| **SANA-Robot** | 115–135 ms | **30 Hz** | RTX 5090 / Jetson Thor 288 ms | NVFP4 / FP8 |
| **InternW0-Δ** | 152.8 ms | — | RTX 5090 | 往返延迟 |
| **BFA-WAM** | 194.3 ms（2 步） | 未报 | H20 | 10 步版 524.9 ms |
| **ζ0** | 212 ms | 50 Hz 网格 | RTX 4090 | |
| **MemE-WAM** | 244 ms | 未报 | — | 比 LingBot-VA 快 2.8× |
| **VPP 2** | 220 ms | 未报 | — | 视频 0.12 s + 动作 0.1 s |
| **Praxis-1** | — | 3 Hz（视频 15 Hz） | 单 GPU | 27B MoE |
| **RoMA** | 4750 ms | 未报 | 2×H100 | 代码式动作，离线级 |

**结论**：能同时做到 **≥20 Hz 闭环 + 大模型（>1B）** 的只有 **SANA-Robot**（30 Hz / 4.5B）和 **InternW0**（16.47 Hz / 5B 级）。**Parvulus 用 9.9M 参数跑到 128 Hz**，说明「小模型 + 工程优化」这条路被严重低估。

### 4.2 成功率：不能横向比，只能看同 benchmark 内的相对位置

| Benchmark | 领先者 | 成绩 | 注意 |
| --- | --- | --- | --- |
| LIBERO（四套件平均） | LaST 0.5 **99.5%** ｜ CogACT2 99.4% ｜ BFA-WAM 99.0% ｜ TurboWAM 99.0% | 已饱和 | 差距在 0.1–0.5 pp，**统计上不可区分** |
| LIBERO-Plus（抗扰动） | CogACT2 **94.6%** ｜ SANA-Robot 94.0% ｜ InternW0-Δ 92.8% | 有区分度 | 这个指标比 LIBERO 有意义得多 |
| LIBERO-Pro | SANA-Robot **68.1%** ｜ RoMA 56.07% ｜ VPP 2 45.0% | 远未解决 | 最好的也只有 68% |
| RoboTwin 2.0 Clean | LAW **94.21%**（换 OpenWAM-α 95.56%）｜ M-WAM 93.10% ｜ LingBot-VA 92.93% | 接近饱和 | |
| RoboTwin 2.0 C2R（分布漂移） | SANA-Robot **82.6%** ｜ InternW0-Δ 71.9% ｜ DFM-WAM 54.74% | **差距最大** | 从 82.6% 到 54.7%，说明抗漂移能力分化严重 |
| GM-100（真机通用） | LingBot-VLA-2 **34.4%**（Agilex）｜ LingBot-VLA 16.87% | 很低 | 真机跨本体通用仍是硬骨头 |
| 灵巧手 / DexJoCo | DexLaWAM **42.7%** ｜ Spark-0 36.86%（SparkArena-Sim） | 很低 | 灵巧操作整体远未实用 |

**最有信息量的一条**：**LIBERO 99% 但 LIBERO-Pro 45%（VPP 2）**，以及 **RoboTwin Clean 90% 但 C2R 54.7%（DFM-WAM）**。这两个落差说明——**2026 年的 WAM 在「见过的情况」上已经饱和，在「没见过的情况」上还差 40–50 个百分点**。

### 4.3 开源：真正能拿到权重和代码的

| 完全开源（权重 + 代码） | 仅代码（权重未放或只有主干） | 未见公开 |
| --- | --- | --- |
| InternW0（MIT）、InternW0-Δ、OpenWAM 官方（**Apache-2.0**）、OpenWAM Stanford（**AGPL-3.0**）、**SANA-Robot**（CC BY-NC-ND）、LingBot-VLA / VLA-2 / VA（Apache）、Parvulus、CogACT2、Concertina、Praxis-1、Rho、Spark-0、RynnVLA-Latent、DexLaWAM、VPP 2（MIT）、RoMA | NestedVLA、La-JEPA、LAW、**M-WAM**、P2P-T、HACo、EgoHumanoid-V2、GreenWAM（partial）、SmolVLA-MoE（partial，仓库 404） | Contact-WAM、BiWAM、GSWAM、SomaWAM、MemE-WAM、UA-WAM、LongContextVLA、LaST 0.5、GigaWorld-Policy-0.6、AWAM-0、BFA-WAM、DINO-WAM、Gravis、ScaleVLA、G0.7、ζ0、DASH、LeanWAM、TurboWAM、DFM-WAM、WEVO、CoDex、Being-M0.7、E0.5、UniWALM、HAF-VLA、Movens-Zero、IronMind |

**统计**：本文覆盖的 55 个工作里，**18 个完全开源（33%）、9 个仅代码（16%）、28 个未见公开（51%）**。全库口径（191 条）是 73 条权重开源，约 **38%**。

**四个 license 陷阱**：

- **SANA-Robot 是 CC BY-NC-ND 4.0** —— 禁止商用、**禁止改作**（ND = NoDerivatives），比其他家严格得多。想改结构再训练是不允许的。
- **OpenWAM Stanford 版是 AGPL-3.0**，而**官方版是 Apache-2.0**。两个同名工作连 license 都不同：AGPL 是强 copyleft，**只要通过网络提供服务就要开源全部衍生代码**——商用前必须找法务确认。这是本文最容易踩的坑。
- **GreenWAM / P2P-T / HACo / SmolVLA-MoE** 是 `partial`，通常意味着「只放了主干或基座，没放完整策略权重」。
- **SmolVLA-MoE 的官方仓库链接已 404** —— 引用时要注意，别当成可复现工作。

---

## 5. 观察

### 5.1 范式已经收敛，但收敛到了一个「不便宜」的答案

30 篇 WAM 对 18 篇 VLA，比例接近 2:1。共识是：**先预测未来，再出动作**。但代价很明显——视频主干动辄 5B、14B，推理要 100–500 ms。所以近三个月的论文有**一半篇幅在讲怎么把速度抢回来**：

- **把预测移出推理路径**：LeanWAM（推理时不跑视频模型）、DINO-WAM（移除 world 流）、GigaWorld-Policy（只走动作分支）
- **把预测藏进执行时间**：InternW0 / InternW0-Δ 的异步双工、LingBot-VA 的 KV cache 异步、G0.7 的 real-time chunking
- **把多步去噪压成单步**：Contact-WAM 的 ODE decoder（4.3×）、VPP 2 的一致性蒸馏、GreenWAM 的蒸馏（12.32×）、TurboWAM 的单 block 头

**这三条路线的效果已经能量化了**：InternW0-Δ 的优化阶梯证明从 781 ms 压到 152.8 ms 只掉 0.18 pp 成功率。**「实时」和「性能」在这个范式下不是硬取舍**——这是 2026 年最重要的工程结论。

### 5.2 Wan2.2-TI2V-5B 变成了事实标准

Contact-WAM、SomaWAM、MemE-WAM、GigaWorld-Policy、BFA-WAM、Gravis、TurboWAM、UniWALM、InternW0-Δ、LaST 0.5（Cosmos）、GreenWAM（Cosmos 3）——**几乎全是 Wan 系或 Cosmos 系**。差异只剩三个维度：**动作专家怎么接、记忆怎么管、推理怎么加速**。

这对新入场者是好事（不用从零训视频骨干），也是风险（**整个领域的多样性在收缩**）。值得注意的是 **La-JEPA 完全不用视频生成主干**（只用冻结 V-JEPA 2.1 特征）却做到 LIBERO 98.1%，以及 **Parvulus 连预训练 VLM 都不用**（9.9M 参数）做到 90.88% + 128 Hz——这两条「非主流」路线的性价比可能被低估了。

### 5.3 「标准 benchmark 高分」正在失去意义

| 落差 | 数字 |
| --- | --- |
| VPP 2：LIBERO-ID → LIBERO-Pro | 98.8% → **45.0%**（−53.8 pp） |
| DFM-WAM：RoboTwin Full → C2R | 91.47% → **54.74%**（−36.7 pp） |
| LingBot-VLA-2：Agilex → Galaxea（同为 GM-100） | 34.4% → **15.6%**（−18.8 pp） |
| OpenWAM Stanford：非因果 → 因果视频骨干 | 68.4% → **97.8%**（+29.4 pp，反向证明架构选择比调参重要） |

**LIBERO 已经饱和**（前四名 99.0–99.5%，差 0.5 pp），继续在这个榜上刷分没有信息量。真正有区分度的是 **LIBERO-Plus / LIBERO-Pro / RoboTwin C2R / 真机跨本体** 这四类。

### 5.4 记忆是 2026 下半年突然爆发的一个点

- **SANA-Robot**：混合线性注意力，**常数成本**维持分钟级记忆
- **MemE-WAM**：当前/中期/长期**三尺度**历史
- **InternW0-Δ**：**稀疏锚点**（anchor / recent / current）
- **G0.7**：**滑动 KV cache**，最长 5 分钟
- **LongContextVLA**：干脆用 **262K 原生上下文**硬吃

五种完全不同的解法，说明**「怎么记住过去」还没有共识**。而且注意：LongContextVLA 走的是「上下文变长」，SANA-Robot 走的是「成本不变」——后者在边缘部署上明显更有优势。

### 5.5 触觉与接触正在从「加分项」变成「必需项」

- **HACo**：真机五任务，**GR00T 基线 15% → 加触觉 83%**（+68 pp）
- **Contact-WAM**：10.4B，把触觉专家直接接进 MoT
- **DexLaWAM**：灵巧手 42.7%，靠 Q-Former 抽手-物几何

HACo 那个 15% → 83% 的跨度，是本文所有数字里最夸张的。**接触丰富任务里，没有触觉的 VLA 基本不可用**。

### 5.6 三个我觉得被高估 / 被低估的方向

**被高估**：
- **参数规模**。ScaleVLA 552B、Praxis-1 27B、AWAM-0 27B、RoMA 27B——但 AWAM-0 在 RoboDojo 只有 14.26%，RoMA 单轮要 4.75 s。**大模型在具身上没有兑现规模红利**。
- **LIBERO 榜单**。已经饱和，0.5 pp 的差距不值得写进 abstract。

**被低估**：
- **小模型 + 工程优化**。Parvulus 9.9M / 128 Hz / 90.88%，DINO-WAM 0.4B / 97.6%，BiWAM 0.44B / 2 GB 显存。**边缘部署的真需求在这里**。
- **「不要视频生成」的路线**。La-JEPA 只用 JEPA 特征到 98.1%，LeanWAM 推理时不跑视频模型到 98.4%。如果世界模型的收益主要来自**训练时的表征学习**而非**推理时的未来预测**，那整个 WAM 的推理架构都该重设计。

### 5.7 给你做决策的三条

1. **要做落地**：看 **SANA-Robot**（30 Hz + 边缘卡 + 分钟记忆，但 CC BY-NC-ND 禁商用）和 **Parvulus**（9.9M + 128 Hz + Apache）。前者性能强但有license风险，后者便宜且快。
2. **要做研究**：**LIBERO 别再刷了**，去打 LIBERO-Pro / RoboTwin C2R / 真机跨本体。另外 **「为什么因果视频骨干能涨 29.4 pp」** 这个问题还没有理论解释，是个好切口。
3. **要省算力**：**OpenWAM-α 可以直接当骨干用**（UA-WAM、LAW 都这么干了），比自己从 Wan2.2 改省几个月。

---

## 附：数据来源与核对说明

**本文数字的来源分三类**：

1. **已入库条目**（44 篇）：来自 `data/radar.json`，每条数字都有 `evidence.quote`，且经过 `merge-verified.mjs` 的**逐字闸门**校验——引文必须能在 `data/cache/<id>.full.txt` 的论文正文里逐字找到，找不到就拒绝合并。当前全库 **2017 条引文全部命中**。
2. **本轮新核 4 篇**（InternW0、InternW0-Δ、OpenWAM ×2）：现场跑 `tools/extract.mjs` 抓正文后逐条摘录。
3. **开源状态**：一律查**官方仓库 / HuggingFace 模型卡**，不只看论文正文。本文因此修正了一处错误——**SANA-Robot 原本被记为 unknown，实际代码在 `NVlabs/Sana` 的 `robot` 分支、权重在 HF `Efficient-Large-Model/sana-robot`**。

**几处容易误读的地方，我在正文里都标了**：

| 容易误读 | 实际情况 |
| --- | --- |
| InternW0 是 4B 模型 | 论文里的「~4B、最终 <1B」是**未来目标**，不是这一版规模 |
| LingBot-VLA 跑到 XX Hz | 论文**全文 0 次出现 Hz**，没有可引用的控制频率 |
| GM-100 的 16.87% 很差 | 那是**真机 4 平台 100 任务**的通用性测试，和 RoboTwin 的 88% 不是一个口径 |
| EgoHumanoid-V2 是 50 Hz | 50 Hz 是**动捕同步采样率**，不是控制器频率 |
| VPP 2 是 VLA | 论文开篇自称 WAM，同时生成视频与动作，已归 WAM |
| 两个 OpenWAM 是同一个 | **不是**。官方版 arXiv 2609.07398（★1233），Stanford 版 arXiv 2610.07922（★262） |

**没有收录的**：综述、教程、纯 benchmark、纯数据/场景生成管线。近三个月因此剔除了 SAGE（场景生成）、Agentic LongLive（通用视频生成）、BiTacMan / FreeTacMan（触觉数据采集）、BeTTER（诊断 benchmark）等——它们混进来会让类别统计失真。
