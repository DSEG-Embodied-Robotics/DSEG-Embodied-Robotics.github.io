# 数据来源与核对记录

- 数据版本：**2026-12-03**
- 收录窗口：2022-01-01 ~ 2026-12-03
- 条目：**140** 条
- 带正文引用：**140/140**　高可信度：**68**
- 有参数量：91　有控制频率：45　有 benchmark 成绩：137

## 怎么核的

每个数字都在论文**正文**（arXiv HTML 全文）里定位，并把原句抄进条目的 `evidence` 字段；
正文里找不到的一律写“未公开”，不用常识补全、不估算。成功率一律带 benchmark 名，不做跨榜排名；
控制频率一律附硬件与精度口径。热度分是机器采样（GitHub Stars / HF 下载 / 点赞 / OpenAlex 引用），不经过模型判断。

## 总表

| 模型 | 类别 | 发布 | 机构 | 参数量 | 速度 | 主要成绩 | 开源(权重/代码) | 引用数 | 可信度 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
[Contact-WAM](https://arxiv.org/abs/2612.01086) | WAM | 2026-12 | Northeastern University / University of Houston / Roboforce AI | 10.4B 可训练（摘要记 10.5B） | 未公开 | UniVTAC（单 checkpoint 多任务） 90.3% | 未公开 / 未公开 | 9 | medium
[BiWAM](https://arxiv.org/abs/2612.01138) | WAM | 2026-12 | 上海交通大学（School of AI）/ Quicrobot / 浙江大学 | 0.44B 激活（BiWAM-L 0.84B） | 20.05 Hz | RoboTwin 2.0（clean-only 训练，0.44B，clean / randomized） 71.18% / 49.30% | 未公开 / 未公开 | 8 | high
[GSWAM](https://arxiv.org/abs/2612.01342) | WAM | 2026-12 | 哈尔滨工业大学（深圳） | 未公开 | 未公开 | LIBERO（四 suite 平均） 85.4% | 未公开 / 未公开 | 7 | medium
[DexLaWAM](https://arxiv.org/abs/2612.00916) | WAM | 2026-12 | 上海交通大学 | 未公开 | 30 Hz | DexJoCo（五任务平均，rand-obj，8 seeds × 50 rollouts） 42.7%（LaWAM 34.4% / pi_0.5 31.9% / GR00T-N1.5 21.1%） | open / open | 10 | medium
[GigaEvo-Robotics](https://arxiv.org/abs/2612.02290) | EmbodiedAgent | 2026-12 | Cognitive AI Systems Lab（MIRAI / NUST MISIS） | 未公开 | 未公开 | BEHAVIOR-1K（14 个报告任务，任务级 Q-score） 0.689 | 未公开 / 未公开 | 10 | high
[TouchMem](https://arxiv.org/abs/2612.01109) | EmbodiedAgent | 2026-12 | 复旦大学 Institute of Trustworthy Embodied AI（上海市多模态具身智能重点实验室 / NeoteAI） | 未公开 | 未公开 | TouchMem-Bench 表示评测（8 任务，Avg. SR） 86.3% | 未公开 / open | 8 | high
[OnQue](https://arxiv.org/abs/2612.01380) | EmbodiedAgent | 2026-12 | Chung-Ang University, Seoul, Korea（韩国中央大学） | 未公开 | 未公开 | ScanRefer val（3D 开放词表 grounding） 62.17%（3D mIoU 29.41） | 未公开 / 未公开 | 8 | high
[VimRobo](https://arxiv.org/abs/2611.37268) | EmbodiedAgent | 2026-12 | 未公开 | 4B / 9B | 未公开 | NaVQA（Qwen3.5-9B，描述准确率 Overall） 72.0% | 未公开 / 未公开 | 7 | high
[BioAVNav](https://arxiv.org/abs/2612.01439) | VLN | 2026-12 | 未公开 | 未公开 | 未公开 | 多源音视导航测试集（Matterport3D+SoundSpaces，Overall） SR 50.4% / SPL 29.2% | 未公开 / 未公开 | 8 | high
[KARD（KnowinAgent-for-RoboDojo）](https://arxiv.org/abs/2612.01893) | EmbodiedAgent | 2026-12 | 未公开 | 未公开 | 未公开 | RoboDojo（54 任务变体 / 270 episode，GPT-6 Astra 综合分） 87.60/100 | 未公开 / 未公开 | 8 | high
[LaST 0.5](https://arxiv.org/abs/2611.14048) | WAM | 2026-11 | 北京大学 多媒体信息处理国家重点实验室（State Key Laboratory of Multimedia Information Processing） | 未公开 | 未公开 | LIBERO 99.5% | 未公开 / 未公开 | 16 | medium
[GigaWorld-Policy-0.6](https://arxiv.org/abs/2611.40739) | WAM | 2026-11 | GigaAI | 5B（Wan2.2-TI2V-5B 主干 + 动作专家，总参数未单列） | 30 Hz | Bench2Dex（26 个任务-本体设置 × 4 评估通道，5,200 episodes） 51.37%（SR 均值） | 未公开 / 未公开 | 13 | high
[AWAM-0](https://arxiv.org/abs/2611.39553) | WAM | 2026-11 | 未公开 | 27B（推理骨干 Qwen3.5-27B，冻结）+ Wan2.2-5B 世界-动作骨干 | 未公开 | RoboDojo（五维平均，Score/SR） 14.26%（Score 20.08） | 未公开 / 未公开 | 8 | medium
[Parvulus](https://arxiv.org/abs/2611.37870) | WAM | 2026-11 | Huawei Technologies Canada | 9.9M（推理）；辅助头 29.02M 仅训练时存在 | 128.4 Hz | LIBERO（40 任务，3 seeds × 2,000 trials，均值） 90.88% ± 0.37% | open / open | 11 | high
[M-WAM](https://arxiv.org/abs/2611.37674) | WAM | 2026-11 | 上海交通大学 / 新加坡国立大学 / A*STAR / 上海创智学院 | 未公开 | 未公开 | RoboTwin 2.0（Clean + Randomized 平均，50 任务） 93.10% | 未公开 / open | 10 | medium
[BFA-WAM](https://arxiv.org/abs/2611.38496) | WAM | 2026-11 | 武汉大学 / 地平线（Horizon Robotics） | 未公开 | 未公开 | LIBERO（四 suite 平均，无具身预训练） 99.0% | 未公开 / 未公开 | 7 | medium
[DINO-WAM](https://arxiv.org/abs/2611.41489) | WAM | 2026-11 | Purdue University | 0.4B（推理激活 228.8M） | 未公开 | LIBERO（四 suite 平均，无具身预训练） 97.6% | 未公开 / 未公开 | 9 | medium
[Gravis](https://arxiv.org/abs/2611.40617) | WAM | 2026-11 | 清华大学 / GensPI Technology / 北京航空航天大学 | 8.33B 可训练（不含冻结编码器） | 未公开 | RoboTwin 2.0（Clean-only 训练，C2C / C2R 平均，50 任务） 75.24%（87.08% / 63.40%） | 未公开 / 未公开 | 9 | medium
[ScaleVLA](https://arxiv.org/abs/2611.21607) | VLA | 2026-11 | Tsinghua University | 552B | 未公开 | LIBERO（四 suite 平均） 96.1% | 未公开 / 未公开 | 15 | medium
[G0.7](https://arxiv.org/abs/2611.31822) | WAM | 2026-11 | Galaxea AI（Galaxea Team） | 未公开 | 未公开 | 五个仿真套件平均（LIBERO w.OOD / RoboTwin 2.0 / VLABench / RMBench / RoboDojo） 70.8 | 未公开 / 未公开 | 18 | medium
[ζ0](https://arxiv.org/abs/2611.29277) | WAM | 2026-11 | Tongji University | 2.59B（2.13B 冻结骨干 + 461M 部署任务模块） | 50 Hz | HumanoidArena（7 任务联合，GR00T N1.7 基座） 79.5% | 未公开 / 未公开 | 14 | high
[CogACT2](https://arxiv.org/abs/2611.37948) | VLA | 2026-11 | Microsoft Research Asia | 2.4B | 未公开 | LIBERO 99.4% | open / open | 13 | medium
[UNMAKE](https://arxiv.org/abs/2611.41012) | EmbodiedAgent | 2026-11 | Heriot-Watt University | 未公开 | 未公开 | HDD / mini PC / laptop 三机平均自主目标步骤完成率（45 试次，含扰动初始条件） 89.7% | 未公开 / 未公开 | 9 | high
[RA-RT](https://arxiv.org/abs/2611.40946) | EmbodiedAgent | 2026-11 | Peking University（北京大学，第一单位）；BeingBeyond、Zhejiang University | 9B（Qwen3.5-9B 学生规划器） | 未公开 | LIBERO（40 任务，800 s 预算） 97.5% | 未公开 / 未公开 | 8 | high
[Demo2Skill](https://arxiv.org/abs/2611.39453) | EmbodiedAgent | 2026-11 | Shanghai Jiao Tong University（上海交通大学，第一单位）；Meituan、NUS、Tsinghua | 27B（Qwen 27B agent） | 未公开 | EgoDex 仿真任务执行成功率（对比 Do as I Do / CHORD） 83.3% | 未公开 / 未公开 | 8 | high
[STRING](https://arxiv.org/abs/2611.39251) | EmbodiedAgent | 2026-11 | 未公开 | 未公开 | 未公开 | 双臂灵巧机器人十任务平均成功率（一段演示，每任务 20 试次） 50.0% | 未公开 / 未公开 | 8 | high
[ATLAS](https://arxiv.org/abs/2611.39194) | EmbodiedAgent | 2026-11 | UC Berkeley（加州大学伯克利分校，第一单位）；NVIDIA、The University of Hong Kong、Stanford University | 未公开 | 50 Hz | SIMPLE 基准三任务全身抓取（一段人类视频共用，30 试次） 29/30、28/30、30/30 | 未公开 / 未公开 | 8 | high
[RoboNoid](https://arxiv.org/abs/2611.41507) | EmbodiedAgent | 2026-11 | Beijing Academy of Artificial Intelligence (BAAI) | 4B / 8B（System 1 规划器） | 未公开 | 未公开 | 未公开 / 未公开 | 7 | medium
[RoboVerify](https://arxiv.org/abs/2611.40769) | EmbodiedAgent | 2026-11 | 未公开（致谢列 Stanford 各实验室与 Stanford HAI，正文未标单位） | 未公开 | 25 Hz | TakeOver-520（RoboDojo+RoboCasa+PolaRiS，520 集，恢复成功率） 46.0%（单样本 19.8%；前沿 GPT-6 Astra 51.4%） | 未公开 / 未公开 | 11 | high
[Frontier-as-Token (FaT)](https://arxiv.org/abs/2611.40343) | VLN | 2026-11 | University of North Carolina at Chapel Hill | 未公开 | 未公开 | HM3Dv2 ObjectNav（零样本） SR 79.1% / SPL 0.401 | 未公开 / partial | 9 | high
[MobileCopilot](https://arxiv.org/abs/2611.38523) | EmbodiedAgent | 2026-11 | Massachusetts Institute of Technology (MIT) | 未公开 | 未公开 | 移动机器人设计基准（50 任务，仿真中完成既定行为的系统比例，Codex gpt-6-astra） 82%（直接写 ROS/Gazebo 为 40%） | 未公开 / 未公开 | 7 | high
[AgentAssemble](https://arxiv.org/abs/2611.40798) | EmbodiedAgent | 2026-11 | Alaya Lab（第一单位）、The University of Tokyo | 未公开 | 未公开 | ArtiAssembly 测试集（40 物体，Pass Rate，全关节正确的物体比例） 52.5%（种子 Skill 30.0%） | 未公开 / open | 11 | high
[Concertina](https://arxiv.org/abs/2611.07513) | VLA | 2026-11 | University of Sydney | 4.46B（动作接口仅 0.21%，无独立动作生成层） | 30 Hz | LIBERO（四 suite 平均） 98.15% | open / open | 11 | high
[DASH](https://arxiv.org/abs/2611.11854) | VLA | 2026-11 | XPENG Robotics（小鹏机器人） | 0.8B–8B（VLM 主干）；动作头为 12 层 / 1024 宽 DiT | 20 Hz | RoboTwin 50 任务（异步延迟计费） 69.5%（4B 主干） | 未公开 / 未公开 | 6 | high
[SANA-Robot](https://arxiv.org/abs/2611.28943) | WAM | 2026-11 | NVIDIA | 4.5B（SANA-Robot-AR） | 30 Hz | LIBERO-Plus 94.0% | 未公开 / 未公开 | 10 | high
[LeanWAM](https://arxiv.org/abs/2611.31740) | WAM | 2026-11 | University of Michigan | 1.4B（部署策略） | 未公开 | LIBERO 98.4% | 未公开 / 未公开 | 7 | medium
[TurboWAM](https://arxiv.org/abs/2610.33941) | WAM | 2026-11 | Huawei Noah's Ark Lab | 未公开 | 未公开 | LIBERO 99.0% | 未公开 / 未公开 | 6 | medium
[DFM-WAM](https://arxiv.org/abs/2611.39651) | WAM | 2026-11 | Shanghai Jiao Tong University | 2.3B（1.7B 视频专家 + 0.6B 动作专家） | 未公开 | LIBERO 95.35%（无具身预训练） | 未公开 / 未公开 | 5 | medium
[WEVO](https://arxiv.org/abs/2611.25251) | WAM | 2026-11 | Amazon | 2B（沿用 DreamDojo 2B_G1_post-train 权重） | 20 Hz | 真实 Unitree G1 三任务（Bottle 抓放 / 转放 / 双臂搬篮） 75.0% | 未公开 / 未公开 | 8 | high
[La-JEPA](https://arxiv.org/abs/2611.08156) | WAM | 2026-11 | Huawei Technologies | 0.10B / 0.34B / 1.14B（S/B/L 可训练），XL 2.14B | 未公开 | LIBERO 98.1% | 未公开 / open | 8 | medium
[RoMA](https://arxiv.org/abs/2611.41797) | VLA | 2026-11 | S-Lab, Nanyang Technological University | 27B | 未公开 | LIBERO-Pro 56.07% | open / open | 8 | medium
[CoDex](https://arxiv.org/abs/2611.37396) | VLA | 2026-11 | University of Waterloo | 未公开 | 未公开 | RoboTwin 2.0（15 任务，OOD 全任务成功率） 79% | 未公开 / 未公开 | 5 | medium
[LingBot-Touch](https://arxiv.org/abs/2611.12806) | VLA | 2026-11 | Robbyant | 21.76M（Small）/ 5.46M（Tiny），含 tokenizer 与共享 HaT 主干，不含预训练 predictor 与下游任务头 | 未公开 | 真机 26 任务（Sharpa Wave 20 + XHand1 6，每任务 20 trials；LingBot-VLA 为底模） 48.3% → 73.1% | open / open | 13 | high
[LingBot-Map 2.0](https://arxiv.org/abs/2611.36099) | Perception | 2026-11 | Robbyant | 未公开 | 未公开 | VBR（长轨迹，在线流式） 17.01 m | open / open | 13 | high
[LingBot-Navi](https://arxiv.org/abs/2611.35914) | VLN | 2026-11 | Robbyant | 4B（Qwen3.5-4B 骨干） | 未公开 | GOAT-Bench Val-Unseen（匹配子集，模拟器几何，目标预测组） 68.60% | open / open | 10 | high
[Being-M0.7](https://arxiv.org/abs/2610.11283) | WAM | 2026-10 | BeingBeyond Team | 未公开 | 50 Hz | SIMPLE（仿真 6 任务 ×3 难度，180 试） 71.1%（128/180） | 未公开 / 未公开 | 7 | medium
[E0.5](https://arxiv.org/abs/2610.36011) | WAM | 2026-10 | 未公开 | 2.32B（policy core） | 未公开 | RoboTwin 2.0（Clean，C2R 协议） 89.90% | 未公开 / 未公开 | 12 | medium
[GreenWAM](https://arxiv.org/abs/2610.18774) | WAM | 2026-10 | Brain Team, Sber Robotics Center | 4B | 28.3 Hz | RoboTwin 2.0（leaderboard 协议） 86.98% | partial / partial | 16 | high
[UniWALM](https://arxiv.org/abs/2610.28626) | WAM | 2026-10 | Amazon | 未公开 | 未公开 | MolmoB0t v2（Pick / Pick&Place / Pick&Place-NextTo，每任务 1000 episodes） 49.2% / 68.0% / 38.8% | 未公开 / 未公开 | 11 | medium
[LAW](https://arxiv.org/abs/2610.23334) | WAM | 2026-10 | 北京大学（Peking University） | 2B（VLM 部分） | 未公开 | RoboTwin 50 任务 94.21%（换 OpenWAM-α 骨干后 95.56%） | 未公开 / open | 12 | medium
[SmolVLA-MoE](https://arxiv.org/abs/2610.30732) | VLA | 2026-10 | Huazhong Agricultural University | 500M 激活（含冻结 VLM 骨干） | 未公开 | LIBERO（四 suite 平均） 84.25% | 未公开 / partial | 14 | medium
[RynnVLA-Latent](https://arxiv.org/abs/2610.34356) | VLA | 2026-10 | CUHK（Hong Kong Embodied AI Lab）+ Alibaba DAMO Academy | 2.51B / 5.04B（VLM 2.13B / 4.44B + 动作专家 0.38B / 0.60B） | 未公开 | LIBERO 98.8% | open / open | 16 | medium
[NestedVLA](https://arxiv.org/abs/2610.23271) | VLA | 2026-10 | The Hong Kong Polytechnic University | 3.61B（π0.5 基线；超网络可训 430M，三技能总存储 1.5×） | 未公开 | MetaWorld（success_once） 37.9% | 未公开 / open | 14 | medium
[Spark-0](https://arxiv.org/abs/2610.22342) | VLA | 2026-10 | Xspark AI | 未公开 | 未公开 | SparkArena-Sim（7 个视觉-only 灵巧任务） 36.86% | open / open | 13 | medium
[HAF-VLA](https://arxiv.org/abs/2610.26584) | VLA | 2026-10 | Peking University | 未公开 | 未公开 | 真实人形六任务主要基准（Tian Gong 3.0/2.0，归一化任务分平均，10 次 rollout） 68.3% | 未公开 / 未公开 | 12 | medium
[Movens-Zero](https://arxiv.org/abs/2610.41877) | VLA | 2026-10 | Zhejiang University | 0.06B–0.91B（动作专家）+ 3B 主干 | 50 Hz | Movens-Intent 文本条件 62.57% | 未公开 / 未公开 | 10 | high
[Rho](https://arxiv.org/abs/2609.38164) | VLA | 2026-09 | Microsoft Research | 5B（VLM 4.68B + 动作专家 542M） | 18 Hz | LIBERO（适配后 Rho-base，四 suite 平均） 97.9% | open / open | 14 | high
[IronMind](https://arxiv.org/abs/2609.39403) | VLA | 2026-09 | XPENG Robotics | 未公开 | 10 Hz | IRON-R01 真机 6 个 OOD 任务（未见物体/可供性/推理提示） 55.0% | 未公开 / 未公开 | 10 | medium
[Galaxea G0.5](https://arxiv.org/abs/2608.11739) | VLA | 2026-08 | Galaxea | 2B | 未公开 | LIBERO 98.9% | partial / 未公开 | 10 | medium
[Motus2](https://arxiv.org/abs/2608.30237) | WAM | 2026-08 | GensPI / Tsinghua University | 未公开 | 30 Hz | 真机灵巧操作（5 任务×20 rollouts，Motus2 Midtrain-SFT 平均） 84% | 未公开 / 未公开 | 9 | medium
[RynnBrain 1.1](https://arxiv.org/abs/2607.17977) | VLA | 2026-07 | DAMO Academy, Alibaba Group | 2B / 9B / 122B-A10B | 30 Hz | 真机长程任务（Table 6，3 任务×20 试次，跨 Astribot/Tianji-Wuji/G1 平均） 86.67% | open / open | 13 | high
[WorldBagel](https://arxiv.org/abs/2607.03461) | WAM | 2026-07 | Georgia Institute of Technology | 未公开 | 未公开 | LIBERO（四 suite 平均） 98.0% | partial / partial | 5 | medium
[TurboVLA](https://arxiv.org/abs/2607.27205) | VLA | 2026-07 | Huazhong University of Science and Technology | 0.2B（DINOv3 ViT-B 版）/ 0.4B（ViT-L 版） | 32 Hz | LIBERO（四 suite 平均，0.2B） 97.6% | open / open | 14 | high
[World Models → WAM (教程)](https://arxiv.org/abs/2607.00836) | WorldModel | 2026-07 | 南方科技大学自动化与智能制造学院（Southern University of Science and Technology） | 未公开 | 未公开 | 未公开 | 未公开 / partial | 5 | medium
[LingBot-VLA-2](https://arxiv.org/abs/2607.06403) | VLA | 2026-07 | Robbyant | 6B（官方发布权重 lingbot-vla-v2-6b；论文正文未给总参数量） | 未公开 | GM-100 双臂通用策略（9 任务混合训练，Agilex Cobot Magic） 66.2 / 34.4 | open / open | 12 | medium
[LingBot-World-2](https://arxiv.org/abs/2607.07534) | WorldModel | 2026-07 | Robbyant | 14B 主模型 + 1.3B 轻量版 | 未公开 | 交互式世界模型对比（Table 1，对比 M-G 3.0 / D-W / LingBot-World / HappyOyster / Genie 3） Hours (Infinite)；五个基线均为 Minutes | open / open | 12 | medium
[LingBot-Video](https://arxiv.org/abs/2607.07675) | WorldModel | 2026-07 | Robbyant | MoE 30B-A3B（默认发布，总参 30.08B / 激活 3B）；缩放族 13B-A1.4B / 30B-A3B / 60B-A6B / 120B-A11B；另有 Dense 1.3B | 未公开 | RBench（650 条 text-image prompt，平均分） 0.620（开源第一，Cosmos3 Super 0.581） | open / open | 10 | high
[LingBot-Vision](https://arxiv.org/abs/2607.05247) | Perception | 2026-07 | Robbyant | 1.1B（ViT-g/16 教师）；蒸馏学生 ViT-L / ViT-B / ViT-S，其中 0.3B 学生对齐 7B DINOv3 的 NYUv2 精度 | 未公开 | NYUv2 单目深度（线性探针，RMSE 越低越好） 0.296 | open / open | 8 | high
[Cosmos 3](https://arxiv.org/abs/2606.02800) | WAM | 2026-06 | NVIDIA | Edge 4B（2B 稠密 transformer）/ Nano 16B（8B）/ Super 64B（32B） | 15 Hz | RoboLab（120 任务×10 rollouts，specific 指令） 39.7% | open / open | 12 | high
[Guava](https://arxiv.org/abs/2606.18363) | VLA | 2026-06 | University of Maryland College Park | 4B | 未公开 | 自建 agentic 仿真 benchmark（15 任务×30 试次，overall） 87.1% | open / open | 9 | medium
[Kairos](https://arxiv.org/abs/2606.16533) | WAM | 2026-06 | 未公开 | 4B（Kairos-4B） | 未公开 | RoboTwin 2.0 平均 96.1%（Clean 96.9 / Randomized 95.2） | open / open | 11 | medium
[MotionWAM](https://arxiv.org/abs/2606.09215) | WAM | 2026-06 | Mondo Robotics（+ 香港科技大学广州校区） | 2.5B（可训练参数） | 4.9 Hz | 真机 9 项 Unitree G1 全身 loco-manipulation 任务 76.1% | 未公开 / 未公开 | 8 | high
[Wh0](https://arxiv.org/abs/2606.22136) | VLA | 2026-06 | 上海创智学院（Shanghai Innovation Institute） | 未公开 | 未公开 | 真机 18 项灵巧操作任务（4 个场景，均为未见过任务，零样本，每任务 20 trials） 38.9% | 未公开 / open | 10 | medium
[PAIWorld](https://arxiv.org/abs/2606.18375) | WorldModel | 2026-06 | 中国科学院工业人工智能研究院 | 约 14B | 未公开 | WorldArena（多视角世界模型） 72.31%（第 1） | 未公开 / 未公开 | 8 | medium
[Qwen-VLA](https://arxiv.org/abs/2605.30280) | VLA | 2026-05 | Qwen Team（阿里巴巴） | 约 5.15B（Qwen3.5-4B 主干 + 1.15B 动作专家） | 未公开 | LIBERO 97.9% | 未公开 / open | 7 | medium
[DeMaVLA](https://arxiv.org/abs/2605.31286) | VLA | 2026-05 | 美的集团 AIRC（Midea Group） | 6.6B（视觉 0.4B + 语言 4.0B + 动作专家 2.2B） | 未公开 | RoboTwin 2.0（50 仿真任务） Clean 88.42% / Randomized 86.78% | open / open | 12 | medium
[PokéVLA](https://arxiv.org/abs/2604.20834) | VLA | 2026-04 | CASIA（中科院自动化所） | 1.22B | 未公开 | LIBERO（四 suite 合计） 98.2% | partial / partial | 9 | medium
[Being-H0.7](https://arxiv.org/abs/2605.00078) | WAM | 2026-04 | BeingBeyond Team | 3B | 20 Hz | LIBERO 99.2% | 未公开 / 未公开 | 9 | high
[HY-Embodied-0.5](https://arxiv.org/abs/2604.07430) | VLA | 2026-04 | Tencent Robotics X × HY Vision Team | 2B 激活 / 4B 总参；32B 激活 / 407B 总参 | 未公开 | 真机 Precision Plug-in Packing（20 trials） 85% | open / open | 14 | medium
[JoyAI-RA 0.1](https://arxiv.org/abs/2604.20100) | VLA | 2026-04 | Joy Future Academy, JD | 未公开 | 未公开 | RoboTwin 2.0（Easy） 90.48% | 未公开 / 未公开 | 12 | medium
[XEmbodied](https://arxiv.org/abs/2604.18484) | VLA | 2026-04 | 清华大学（Tsinghua University） | 30B（MoE 激活 3B） | 未公开 | Ego3D-Bench 59.53 | partial / partial | 17 | medium
[Motubrain](https://arxiv.org/abs/2604.27792) | WAM | 2026-04 | 未公开 | 未公开 | 11 Hz | RoboTwin 2.0（50 任务平均，clean 场景） 95.8% | 未公开 / open | 10 | medium
[LingBot-Map](https://arxiv.org/abs/2604.14141) | Perception | 2026-04 | Robbyant | 未公开 | 未公开 | Oxford Spires（稀疏设置 320 帧，位姿精度） 63.22 | open / open | 12 | high
[Ψ0](https://arxiv.org/abs/2603.12263) | VLA | 2026-03 | USC Physical Superintelligence (PSI) Lab | >2.5B（Qwen3-VL-2B 主干 + ~500M 动作专家） | 30 Hz | 真机人形 Task 7（Hold/Turn/Squat/Put，10 试，Table III） Overall 9/10 | partial / partial | 8 | high
[ABot-PhysWorld](https://arxiv.org/abs/2603.23376) | WorldModel | 2026-03 | AMAP CV Lab | 14B | 未公开 | PBench（PAI-Bench 机器人子集） 0.9306 | 未公开 / open | 12 | medium
[UniDex-VLA](https://arxiv.org/abs/2603.22264) | VLA | 2026-03 | 上海期智研究院（Shanghai Qizhi Institute） | 未公开 | 未公开 | 真机 5 项工具使用任务（7-DoF Franka + 两类灵巧手，每任务 20 trials） 最终成功率 76.0% | open / open | 12 | medium
[RynnBrain](https://arxiv.org/abs/2602.14979) | VLA | 2026-02 | DAMO Academy, Alibaba Group | 2B / 8B / 30B-A3B（MoE） | 未公开 | 真机多物体抓取（RynnBrain-VLA，Table 8，3 任务×10 试次，Overall SR） 77% | open / open | 11 | medium
[Xiaomi-Robotics-0](https://arxiv.org/abs/2602.12684) | VLA | 2026-02 | Xiaomi Robotics | 4.7B | 30 Hz | LIBERO 98.7% | partial / partial | 11 | high
[DM0](https://arxiv.org/abs/2602.14974) | VLA | 2026-02 | Dexmal & StepFun | 2B | 未公开 | RoboChallenge Table30（Specialist） 62.0% | open / partial | 7 | medium
[ABot-N0](https://arxiv.org/abs/2602.11598) | VLA | 2026-02 | AMAP CV Lab | 未公开 | 10 Hz | SocNav（闭环点目标导航） 88.3% | 未公开 / 未公开 | 14 | medium
[StemVLA](https://arxiv.org/abs/2602.23721) | VLA | 2026-02 | 未公开 | 未公开 | 未公开 | LIBERO（各 suite 平均） 92.0% | 未公开 / partial | 5 | unverified
[RDT2](https://arxiv.org/abs/2602.03310) | VLA | 2026-02 | Tsinghua University | 7B VLM + 400M 动作专家 | 未公开 | 真机 Cloth Folding（衣物折叠，成功率） 77% | 未公开 / 未公开 | 18 | medium
[Being-H0.5](https://arxiv.org/abs/2601.12993) | VLA | 2026-01 | BeingBeyond Team | 2B（InternVL-3.5 主干） | 未公开 | LIBERO 98.9% | partial / partial | 8 | medium
[PointWorld](https://arxiv.org/abs/2601.03782) | WorldModel | 2026-01 | Stanford University | 1B（PointWorld-1B；另有 411M 小模型） | 20 Hz | 真机 Franka 八项任务（刚体推 / 变形物 / 铰接物 / 工具使用，Figure 8） 未公开（仅图内标注，正文无数值） | partial / partial | 11 | medium
[InternVLA-A1](https://arxiv.org/abs/2601.02456) | VLA | 2026-01 | 上海人工智能实验室（Shanghai AI Laboratory） | 1.8B（2B 版）/ 3.2B（3B 版） | 13 Hz | 真机 10 项静态操作任务（AgiBot Genie-1 / ARX Lift-2 / ARX AC One，每任务 30 rollouts） 3B 版 75.1%；2B 版 64.7% | open / open | 12 | high
[LingBot-VLA](https://arxiv.org/abs/2601.18692) | VLA | 2026-01 | Robbyant | 4B（官方发布权重 lingbot-vla-4b；论文正文未给总参数量） | 未公开 | GM-100 真机（4 平台 × 100 任务，130 条/任务后训练；w/ depth） 平均 SR 16.87% / PS 35.16%（w/o depth 16.20% / 34.32%） | open / open | 14 | high
[LingBot-VA](https://arxiv.org/abs/2601.21998) | WAM | 2026-01 | Robbyant | 5.3B（视频流 Wan2.2-5B + 动作流约 350M） | 未公开 | RoboTwin 2.0（50 任务，Easy 固定初始位姿） 92.93% | open / open | 13 | high
[LingBot-World](https://arxiv.org/abs/2601.20540) | WorldModel | 2026-01 | Robbyant | 28B（两个约 14B 专家，每个去噪步只激活 1 个，推理算力与显存等同稠密 14B） | 未公开 | VBench（100 段 >30 s 生成视频，对比 Yume-1.5 / HY-World 1.5） 0.6683 / 0.5660 / 0.8857 | open / open | 11 | high
[LingBot-Depth](https://arxiv.org/abs/2601.17895) | Perception | 2026-01 | Robbyant | 未公开 | 未公开 | iBims 深度补全（Protocol 1 块状掩码，极端档） 0.345 m（REL 0.083） | open / open | 10 | high
[Gemini Robotics 1.5](https://arxiv.org/abs/2510.03342) | VLA | 2025-10 | Gemini Robotics Team, Google DeepMind | 未公开 | 未公开 | 长程 agent 评测（ALOHA / 双臂 Franka，GR 1.5 Agent 进度分） 约 80% | closed / closed | 11 | medium
[X-VLA](https://arxiv.org/abs/2510.10274) | VLA | 2025-10 | Tsinghua University, Institute for AI Industry Research (AIR) | 0.9B（X-VLA-0.9B 实例） | 未公开 | LIBERO（仅调 9M 参数适配后） 93% | open / open | 11 | medium
[WALL-OSS](https://arxiv.org/abs/2509.11766) | VLA | 2025-09 | X Square Robot（自变量机器人） | 未公开 | 未公开 | Block-spell（自建真机任务，指令跟随准确率） 数字块 95%、字母块 87%（多模态共训） | open / open | 11 | medium
[Video Generators are Robot Policies](https://arxiv.org/abs/2508.00795) | WAM | 2025-08 | Columbia University（与 Toyota Research Institute 合作） | 未公开 | 未公开 | RoboCasa 验证集（多任务平均） 66% | partial / partial | 12 | medium
[Genie Envisioner](https://arxiv.org/abs/2508.05635) | WAM | 2025-08 | AgiBot Genie Team（智元机器人；另有 LV-NUS Lab、北航合作） | GE-Act 动作解码器 160M；GE-Base 基于 2B 级视频 DiT（LTX-Video 2B 或 COSMOS2 2B） | 30 Hz | AgiBot G1 红柱抓取入纸杯（305 条示教，40k 步，含通用视频预训练） SR 76% / E2E 89% | partial / partial | 10 | high
[Genie 3](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/) | WorldModel | 2025-08 | Google DeepMind | 未公开 | 未公开 | 未公开 | closed / closed | 12 | high
[GR-3](https://arxiv.org/abs/2507.15493) | VLA | 2025-07 | ByteDance Seed | 4B | 未公开 | 长程桌面清理（table bussing，IF 设定） 97.5% | 未公开 / 未公开 | 9 | medium
[Being-H0](https://arxiv.org/abs/2507.15597) | VLA | 2025-07 | Peking University（BeingBeyond） | 1B / 8B / 14B（InternVL3 三规模） | 未公开 | 真机 Pour-Cup（20 试次） 100% | 未公开 / 未公开 | 10 | medium
[SmolVLA](https://arxiv.org/abs/2506.01844) | VLA | 2025-06 | Hugging Face / Sorbonne University | 450M（动作专家约 100M）；另有 0.24B / 2.25B 变体 | 未公开 | LIBERO（四类任务平均） 87.3% | open / open | 14 | medium
[WorldVLA](https://arxiv.org/abs/2506.21539) | WAM | 2025-06 | DAMO Academy, Alibaba Group | 未公开 | 未公开 | LIBERO（四套件平均，512×512） 81.8% | open / open | 9 | medium
[V-JEPA 2](https://arxiv.org/abs/2506.09985) | WAM | 2025-06 | FAIR at Meta | 编码器最大 1B（ViT-g）；V-JEPA 2-AC 300M | 未公开 | Franka 真机零样本 抓取（Table 2 平均） 100% | open / open | 11 | medium
[UniVLA](https://arxiv.org/abs/2505.06111) | VLA | 2025-05 | The University of Hong Kong（OpenDriveLab / AgiBot） | 约 123M 可训练参数（含 12.6M 动作头）；VLM 主干为 Prismatic-7B | 10 Hz | LIBERO（四套件平均，全量数据预训练） 95.2% | partial / open | 13 | high
[DreamGen](https://arxiv.org/abs/2505.12705) | WorldModel | 2025-05 | NVIDIA | 未公开 | 未公开 | RoboCasa 24 任务平均（300 条真机轨迹 + 神经轨迹） 57.61% | 未公开 / 未公开 | 12 | medium
[GR00T N1.5](https://nvidianews.nvidia.com/news/nvidia-powers-humanoid-robot-industry-with-cloud-to-robot-computing-platforms-for-physical-ai) | VLA | 2025-05 | NVIDIA | 3B（GR00T-N1.5-3B 为中等规模版，safetensors 标注 3B params）；其中 VLM 为 2.1B | 未公开 | Sim 语言条件基准 Language Table（从零训练，GR00T N1.5） 93.2%（N1 52.8%） | open / open | 34 | high
[π0.5](https://arxiv.org/abs/2504.16054) | VLA | 2025-04 | Physical Intelligence | 2B VLM + 300M action expert（正文未给总参数量） | 50 Hz | 真机家庭评测（3 个厨房 + 3 个卧室，均为训练未见场景）多阶段清洁/整理任务 未公开 | open / open | 10 | medium
[Unified World Models (UWM)](https://arxiv.org/abs/2504.02792) | WAM | 2025-04 | University of Washington（Paul G. Allen School） | 未公开 | 10 Hz | LIBERO-10 五个任务（OOD 初始化，3 seeds×50 init） 79%（平均，±0.11） | 未公开 / partial | 10 | medium
[GR00T N1](https://arxiv.org/abs/2503.14734) | VLA | 2025-03 | NVIDIA | 2.2B（其中 VLM 1.34B） | 120 Hz | RoboCasa（每任务 100 条演示） 32.1% | open / open | 18 | high
[OpenVLA-OFT](https://arxiv.org/abs/2502.19645) | VLA | 2025-02 | Stanford University | OpenVLA 7.5B | 25 Hz | LIBERO 四个任务套件（平均，Table II） 97.1% | open / open | 13 | high
[DexVLA](https://arxiv.org/abs/2502.05855) | VLA | 2025-02 | Midea Group（美的 AI Lab，与 East China Normal University、Shanghai University 合作） | Qwen2-VL 2B + 1B 扩散专家 | 60 Hz | LIBERO（Spatial / Object / Goal 平均） 97.3% | 未公开 / open | 13 | high
[Helix](https://www.figure.ai/news/helix) | VLA | 2025-02 | Figure AI | S2 7B + S1 80M | 200 Hz | 零样本拾取家用小物件（官方系统性测试） 数千件（页面未给成功率） | closed / closed | 18 | high
[π0-FAST](https://arxiv.org/abs/2501.09747) | VLA | 2025-01 | Physical Intelligence | π0-FAST = PaliGemma-3B 骨干（自回归解码用其中 2B 语言模型），无独立 300M action expert | 50 Hz | 真机评测（T-Shirt Folding 50 Hz / Table Bussing 20 Hz / DROID 15 Hz，每策略 44 trials，按任务进度 rubric 打分） 未公开 | open / open | 12 | medium
[SpatialVLA](https://arxiv.org/abs/2501.15830) | VLA | 2025-01 | Fudan University | 3.5B（对比 55B 的基线，参数少一个量级） | 20 Hz | LIBERO（四套件平均） 78.1% | 未公开 / partial | 11 | high
[NVIDIA Cosmos](https://arxiv.org/abs/2501.03575) | WorldModel | 2025-01 | NVIDIA | 扩散 WFM 7B / 14B；自回归 WFM 4B / 5B / 12B / 13B | 未公开 | RealEstate10K（相机控制后训练，位姿重估成功率） 82.0% | open / open | 15 | medium
[CogACT](https://arxiv.org/abs/2411.19650) | VLA | 2024-11 | Tsinghua University / Microsoft Research Asia | 约 7B VLM + 最大 300M 动作 DiT | 未公开 | SIMPLER Google Robot（Visual Matching 四任务平均） 74.8% | open / open | 18 | medium
[Embodied Agent Interface（EAI）](https://arxiv.org/abs/2410.07166) | EmbodiedAgent | 2024-10 | Stanford University | 未公开 | 未公开 | BEHAVIOR（100 任务）四模块平均 74.9%（o1-preview，最佳；次优 64.2%） | 未公开 / open | 7 | high
[π0](https://arxiv.org/abs/2410.24164) | VLA | 2024-10 | Physical Intelligence | 3.3B（PaliGemma 3B + 300M action expert；另有 470M 的 π0-small 对照） | 50 Hz | 预训练后 5 项灵巧任务（shirt folding / bussing easy / bussing hard / grocery bagging / toast out of toaster，每任务 10 trials 平均分） >50%（满分 1.0） | open / open | 11 | high
[RDT-1B](https://arxiv.org/abs/2410.07864) | VLA | 2024-10 | Tsinghua University | 1.2B（消融版 RDT-small 仅 166M） | 未公开 | 真机 Wash Cup（unseen cup 2，总成功率） 50% | open / open | 16 | high
[GR-2](https://arxiv.org/abs/2410.06158) | WAM | 2024-10 | ByteDance Research | 230M（默认，其中 95M 可训练）；缩放实验 GR-2-S/B/L/XL 可训练参数分别为 30M/95M/312M/719M | 未公开 | 真机 105 任务多任务学习（Simple 设置） 97.7% | 未公开 / 未公开 | 13 | medium
[TinyVLA](https://arxiv.org/abs/2409.12514) | VLA | 2024-09 | East China Normal University（与 Midea Group AI Lab、Shanghai University 合作） | TinyVLA-S 422M / -B 740M / -H 1.3B（可训练参数 101M / 138M / 143M） | 未公开 | Meta-World 50 任务（平均） 31.6% | partial / open | 14 | medium
[OpenVLA](https://arxiv.org/abs/2406.09246) | VLA | 2024-06 | Stanford University | 7B | 6 Hz | BridgeData V2 WidowX 17 任务全套（170 rollouts，Table 4） 70.6% ± 3.2% | open / open | 11 | high
[Octo](https://arxiv.org/abs/2405.12213) | VLA | 2024-05 | UC Berkeley | 27M（Octo-small）/ 93M（Octo-base） | 15 Hz | 6 个真机域微调平均（Table I，每域约 100 条演示） 72% | open / open | 14 | high
[NaVid](https://arxiv.org/abs/2402.15852) | VLN | 2024-02 | Peking University | 7B（Vicuna-7B + EVA-CLIP） | 未公开 | VLN-CE R2R Val-Unseen（仅 RGB） 37.4%（SPL 35.9%） | 未公开 / open | 10 | high
[OK-Robot](https://arxiv.org/abs/2401.12202) | EmbodiedAgent | 2024-01 | New York University | 未公开 | 未公开 | 10 个未见真实家庭（杂乱） 58.5%（约为此前工作的 1.8 倍） | 未公开 / open | 8 | high
[Open X-Embodiment (RT-X)](https://arxiv.org/abs/2310.08864) | VLA | 2023-10 | Open X-Embodiment Collaboration（21 家机构联合） | RT-1-X 35M；RT-2-X 55B | 10 Hz | Bridge@IRIS（WidowX）RT-2-X（Table I） 50% | open / open | 11 | high
[VoxPoser](https://arxiv.org/abs/2307.05973) | EmbodiedAgent | 2023-07 | Stanford University | 未公开 | 5 Hz | 真机日常操作 5 任务（每任务 10 trials，静态 / 扰动两设置） 88.0%（静态）、70.0%（扰动）；动作原语基线 24.0% / 0.0% | 未公开 / open | 8 | high
[RT-2](https://arxiv.org/abs/2307.15818) | VLA | 2023-07 | Google DeepMind | 55B（RT-2-PaLI-X-55B 最大；另有 5B 与 PaLM-E-12B 版本） | 3 Hz | RT-1 机器人评测：seen tasks（Table 6，RT-2-PaLI-X-55B） 91% | 未公开 / 未公开 | 10 | high
[Voyager](https://arxiv.org/abs/2305.16291) | EmbodiedAgent | 2023-05 | UT Austin | 未公开 | 未公开 | Minecraft 技术树（每关 3 次试验，上限 160 次提示迭代） 木/石/铁 3/3，钻石 1/3（唯一解锁钻石的方法；基线 0/3） | 未公开 / open | 8 | high
[PaLM-E](https://arxiv.org/abs/2303.03378) | EmbodiedAgent | 2023-03 | Robotics at Google | 562B（540B PaLM + 22B ViT）；另有 12B（8B LLM + 4B ViT）、84B（62B LLM + 22B ViT）变体 | 1 Hz | TAMP 仿真规划（3-5 物体，state 输入，LLM 未预训练） p1 97.2%、p2 95.5%（SayCan + oracle affordance 仅 38.7% / 33.3%） | 未公开 / 未公开 | 9 | high
[Code as Policies（CaP）](https://arxiv.org/abs/2209.07753) | EmbodiedAgent | 2022-09 | Robotics at Google | 未公开 | 未公开 | 仿真桌面操作（14 任务 × 50 trials） 未见指令 + 未见属性（UA UI）：Long-Horizon 80.00%、Spatial-Geometric 62.00%（NL 规划器同设置 64.00% / N/A） | 未公开 / open | 9 | high
[Inner Monologue](https://arxiv.org/abs/2207.05608) | EmbodiedAgent | 2022-07 | Robotics at Google | 1.3B（InstructGPT）；厨房实验用 540B（PaLM） | 未公开 | Ravens 仿真桌面重排（每任务 50 episodes，测试时扰动） “Pick and place”任务 Object + Success 变体 90.0%（CLIPort 基线 24.0%） | 未公开 / 未公开 | 8 | high
[SayCan（PaLM-SayCan）](https://arxiv.org/abs/2204.01691) | EmbodiedAgent | 2022-04 | Robotics at Google | 540B（PaLM）；消融 8B/62B/540B 与 137B FLAN | 未公开 | 真机厨房 101 条指令（7 个指令族，PaLM-SayCan） 规划成功率 84%、执行成功率 74%（训练厨房）；真实厨房 81% / 60% | 未公开 / partial | 6 | high

## 逐条明细

### Contact-WAM（`contact-wam`）

- 论文：https://arxiv.org/abs/2612.01086
- 机构 / 发布：Northeastern University / University of Houston / Roboforce AI · 2026-12
- 框架：共享 transformer（宽 3,072，28 层）+ 触觉专家经 Mixture-of-Transformers 接入；视频/动作流由 F3A 初始化，Qwen3-VL 文本编码器、视频 VAE、DINOv3 均冻结 + flow matching 训练 + ODE decoder 单次前向解出整个 action chunk（比 few-step flow decoding 快 4.3×）
- 参数量：10.4B 可训练（摘要记 10.5B）　速度：未公开　训练数据：1,354 小时多本体 visuotactile 中训（UR5e / Flexiv Rizon4s / ARX X5 单双臂，30 Hz）+ 88 小时接触密集数据继续训练
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY-SA 4.0（论文）
- 来源：<https://arxiv.org/abs/2612.01086>

正文核对：
- **params** — “In total the model has 10.4 billion trainable parameters.”
- **backbone** — “The shared transformer has width 3072 and processes every non-tactile stream, while the tactile expert processes touch”
- **actionHead** — “Contact-WAM therefore adds an ODE decoder [ 13 ], a small network that, instead of denoising the chunk, learns how the action changes from one control tick to the next”
- **benchmark** — “Contact-WAM achieves state-of-the-art average success rates of 90.3% on UniVTAC and 77.1% on OpenViTac.”
- **benchmark** — “Contact-WAM succeeds in 90% of USB and 80% of Ethernet insertions against 23% and 13% for pi_0.5”
- **benchmark** — “removing touch at test time lowers its average success from 85% to 28.3%”
- **trainingData** — “mid-train Contact-WAM on 1,354 hours of multi-embodiment data, and continue training it on contact-rich data with diverse tactile sensors.”
- **hz** — “which makes each action chunk 4.3x faster than few-step flow decoding of the same model, with higher success.”
- **license** — “License: CC BY-SA 4.0”

### BiWAM（`biwam`）

- 论文：https://arxiv.org/abs/2612.01138
- 机构 / 发布：上海交通大学（School of AI）/ Quicrobot / 浙江大学 · 2026-12
- 框架：冻结 Florence-2 视觉-语言编码器（base；BiWAM-L 换 large、输入 384×384）+ 共享 action expert + flow matching 4 步去噪，生成双臂 action chunk
- 参数量：0.44B 激活（BiWAM-L 0.84B）　速度：20.05 Hz　训练数据：RoboTwin 2.0 50 任务 clean-only 训练；RoboDojo 五能力评测；真机双臂包裹分拣
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可
- 来源：<https://arxiv.org/abs/2612.01138>

正文核对：
- **params** — “BiWAM, a lightweight world-action model for bimanual manipulation with only 0.44 B active parameters.”
- **backbone** — “a shared Florence-2 encoder [ 47 ] produces a visual-language representation X_t”
- **actionHead** — “In the local RTX 4090 profile, it generates a bimanual action chunk using four flow-matching steps”
- **benchmark** — “BiWAM (0.44B) achieves 71.18% clean and 49.30% randomized success on RoboTwin 2.0, surpassing pi_0.5 (70.70% and 46.00%) at about 13% of its size.”
- **benchmark** — “BiWAM-L (0.84B), with a larger backbone and higher resolution, further improves success to 75.36% and 62.74%.”
- **benchmark** — “BiWAM x 0.44 7.93 4.38”
- **hz** — “BiWAM 0.44 1.96 20.05”
- **compute** — “Training uses eight NVIDIA H20 GPUs.”

### GSWAM（`gswam`）

- 论文：https://arxiv.org/abs/2612.01342
- 机构 / 发布：哈尔滨工业大学（深圳） · 2026-12
- 框架：GSVAE 把 3D Gaussian Splatting 场景压成几何一致的 3D-anchor latent（由预训练图像 VAE 初始化）+ 3D-anchor 空间 diffusion transformer + flow matching 联合建模未来场景 latent 与动作，场景/动作使用解耦 flow timestep；动作 token 绑定末端 3D anchor
- 参数量：未公开　速度：未公开　训练数据：LIBERO 四 suite；RLBench 10 任务；真机 Franka 五任务；GSVAE 额外在 ScanNet++ 上训练
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可
- 来源：<https://arxiv.org/abs/2612.01342>

正文核对：
- **backbone** — “Architecturally, GSVAE is initialized from a pretrained image VAE [ 17 ] to reuse its representation prior.”
- **actionHead** — “we design a 3D-anchor-based spatial diffusion transformer, and use flow matching [ 38 ] to jointly model the velocity fields of future scene latents and robot actions”
- **benchmark** — “GSWAM achieves the highest average success rate of 85.4% on the LIBERO benchmark.”
- **benchmark** — “GSWAM achieves average success rates of 65.7% and 74.3% under the single-view and multi-view settings, respectively”
- **benchmark** — “GSWAM achieves an average success rate of 61.6% across five real-world robotic manipulation tasks”
- **compute** — “All experiments are conducted on an Intel Xeon Silver 4316 @ 2.30GHz CPU and an NVIDIA A100-PCIE-40GB GPU.”
- **trainingData** — “All GSWAM variants additionally use a GSVAE trained on ScanNet++”

### DexLaWAM（`dexlawam`）

- 论文：https://arxiv.org/abs/2612.00916
- 机构 / 发布：上海交通大学 · 2026-12
- 框架：LaWAM 预训练 latent action model + VLM；2-block Q-Former 从当前/预测 DINO 特征抽手-物几何，压成固定数量 interaction token + flow action expert 通过 cross-attention 读 interaction token，生成 action chunk；推理不需要显式物体位姿
- 参数量：未公开　速度：30 Hz　训练数据：DexJoCo 五个双臂任务（Hanoi / Microwave cook / Photograph / Assembly / Unlock iPad），每任务 100 条演示，演示 20 Hz、控制 30 Hz
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0（ModelScope 模型卡；GitHub 仓库未附 LICENSE）
- 来源：<https://arxiv.org/abs/2612.00916> · <https://github.com/jiduster/DexLaWAM>

正文核对：
- **backbone** — “and use a 2-block Q-Former to extract the hand-object geometry out of the original dense visual features via a set of learned queries”
- **actionHead** — “The action expert keeps its original visual, language, and dense feature conditioning, and additionally attends to the compact tokens.”
- **benchmark** — “DexLaWAM reaches a task-average success rate of 42.7%, against 34.4% for LaWAM, 31.9% for pi_0.5 [ 11 ], and 21.1% for GR00T-N1.5 [ 12 ]”
- **benchmark** — “DexLaWAM reaches 37.6% on average, 7.1 points above LaWAM (30.5%). It is better on four of the five tasks”
- **benchmark** — “Table 5 lists the per-task success rates. DexLaWAM has the highest average at 63.3%, followed by GR00T-N1.7 (61.4%), LaWAM (60.5%), and pi_0.5 (52.1%).”
- **hz** — “Data/control rate 30 Hz”
- **trainingData** — “We use all 100 episodes to train a single-task policy for each task.”
- **compute** — “The training is run on 4 NVIDIA A800 40GB GPUs with a global batch size of 32.”
- **code** — “「注」https://github.com/jiduster/DexLaWAM（来源：官方仓库，非论文正文）”
- **weights** — “「注」ModelScope model weights → https://www.modelscope.cn/models/YuhengZhao/DexLaWAM（来源：官方仓库 README，非论文正文）”

### GigaEvo-Robotics（`gigaevo-robotics`）

- 论文：https://arxiv.org/abs/2612.02290
- 机构 / 发布：Cognitive AI Systems Lab（MIRAI / NUST MISIS） · 2026-12
- 框架：编码智能体：Claude Opus 5.5（medium 思考档）与 GPT-6 Astra（high 档），正文 Table 18 记为「Agent and effort」 + 生成/变异可执行 Python 控制器程序，调用感知、导航、操作原语，在 RGB/RGB-D + 本体感觉上闭环跑；不训练策略网络
- 参数量：未公开　速度：未公开　训练数据：不训参数；经验来自 rollout。BEHAVIOR-1K 分 scratch / development / validation / held-out 四套 episode；RoboMME-Plus Demo-only 轨道只给 50 条已发布训练演示
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2612.02290>

正文核对：
- **backbone** — “Agent and effort Explicit choice Claude Opus 5.5, medium GPT-6 Astra, high”
- **actionHead** — “evolve executable closed-loop controllers operating on RGB or RGB-D observations and proprioception”
- **architecture** — “Experience accumulated during search is distilled into a persistent library of executable skills, textual insights, and complete planners”
- **hzNote** — “Physics advances at 200 Hz and cameras publish at 30 Hz”
- **benchmarks** — “with evolved planners achieving a mean task-level Q-score of 0.689 across the 14 reported BEHAVIOR-1K tasks”
- **benchmarks** — “achieve 98.36% success across 90 MIKASA-Robo-VLA tasks and 99.63% on RoboMME Original”
- **benchmarks** — “frozen planners complete 43 of 90 trials of individual kitchen tasks in new kitchens”
- **benchmarks** — “The frozen controllers succeed in 112/800 test slots (14.00%)”
- **trainingData** — “the coding agent had access to 50 released training demonstrations across the suite”
- **license** — “License: CC BY 4.0”

### TouchMem（`touchmem`）

- 论文：https://arxiv.org/abs/2612.01109
- 机构 / 发布：复旦大学 Institute of Trustworthy Embodied AI（上海市多模态具身智能重点实验室 / NeoteAI） · 2026-12
- 框架：CaP-X 多轮 Python sandbox 内由 GPT-6-Astra 生成控制程序（开 visual differencing）；离线技能蒸馏另用 Claude Code + code-as-policies：冻结 VLM 在 CaP-X 闭环里生成 Python 控制程序，程序直接查询触觉物理特征并调用感知/控制原语
- 参数量：未公开　速度：未公开　训练数据：初始技能库 B_0 由 50 条专家轨迹离线蒸馏出 30 个基础技能；评测为 TouchMem-Bench 8 任务仿真 + 2 个真机任务，每任务 20 试次
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2612.01109> · <https://github.com/FVL-Repo/TouchMem>

正文核对：
- **backbone** — “a unified CaP-X [ 7 ] multi-turn Python sandbox powered by GPT-6-Astra”
- **actionHead** — “Within the CaP-X closed loop, a frozen VLM synthesizes tactile-guided control programs”
- **architecture** — “Memory compression remembers interaction histories under a limited context budget as concise contact records and reusable skills”
- **trainingData** — “contains 30 foundational skills constructed offline from 50 expert trajectories”
- **benchmarks** — “TouchMem reaches 86.3% and 77.5% average success in representation and memory evaluations on TouchMem-Bench”
- **hzNote** — “a 1 kHz Franka Emika Panda arm”
- **code** — “A robotic manipulation framework that enables VLM-based coding agents to acquire, remember, and reuse tactile manipulation skill（来源：官方仓库，非论文正文）”
- **links.github** — “「注」https://github.com/FVL-Repo/TouchMem（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### OnQue（`onque`）

- 论文：https://arxiv.org/abs/2612.01380
- 机构 / 发布：Chung-Ang University, Seoul, Korea（韩国中央大学） · 2026-12
- 框架：GPT-6 Luna（OpenAI，reasoning effort 设为 low）驱动 Node / Edge / Review 三个 agent；消融另比 Qwen3.5-27B 与 Qwen3-VL-8B-Instruct + 不直接出机器人动作：三个 agent 在临时 Q-Graph 上输出被查询物体/部件对应的 Gaussian 区域作为 grounding 结果，随后 Q-Release 释放该图
- 参数量：未公开　速度：未公开　训练数据：免训练：直接用预训练感知与推理模型，无任务特定训练、无场景特定语义优化；评测用 ScanRefer val（9,508 query / 141 场景）、Multi3DRefer（2,757 query / 133 场景）、ScanNet++、SURPRISE3D
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2612.01380>

正文核对：
- **backbone** — “By default, the Node Agent, Edge Agent, and Review Agent use GPT-6 Luna through separate calls with role-specific instructions”
- **actionHead** — “OnQue returns the target Gaussian regions, Q-Release discards Q-Graph and retains the PSM for subsequent queries.”
- **architecture** — “OnQue separates Persistent Spatial Memory (PSM) from Transient Semantic Structure (TSS), preserving scene geometry and appearance in an incrementally updated Gaussian map.”
- **trainingData** — “OnQue uses pretrained perception and reasoning models without task-specific training or scene-specific optimization of semantic representations.”
- **benchmarks** — “OnQue (Ours) 3.84 8.70 3 29.41 63.45 62.17 16.86 59.97 56.67”
- **benchmarks** — “OnQue (Ours) 1.87 6.82 1 44.75 78.75 78.75 19.23 42.07 40.80”
- **hzNote** — “Larger limits increase VLM time per query while yielding lower accuracy than the one-attempt setting”
- **org** — “Chung-Ang University, Seoul, Korea”

### VimRobo（`vimrobo`）

- 论文：https://arxiv.org/abs/2611.37268
- 机构 / 发布：未公开 · 2026-12
- 框架：Qwen3.5-4B / Qwen3.5-9B 多模态大模型，经 SFT + RL 训练成具身推理模型 + 不直接输出低层动作：以「感知 / 检索 / 作答」动作在上下文内重构场景关系，并调用任务专用技能与工具组织、视觉核验证据
- 参数量：4B / 9B　速度：未公开　训练数据：自建具身 Q&A 合成管线（3 s 片段、2 fps）+ 人工核验的 RoboMemBench 诊断集；用 SFT 与 RL 对齐推理与上下文塑形
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.37268>

正文核对：
- **backbone** — “For embodied reasoning model, we use Qwen3.5-4B and Qwen3.5-9B [ 25 ] for training and inference.”
- **architecture** — “we propose visual and motion memory from embodied experience and design multi-perspective memory retrieval to distinguish semantically similar observations”
- **actionHead** — “using task-specific skills to organize and visually verify retrieved evidence within this memory, shaping the agent’s context for reasoning about scene relations”
- **trainingData** — “we develop a Q&A synthesis pipeline and construct RoboMemBench to assess cross-instance reasoning”
- **benchmark** — “VimRobo (Ours) 69.0 71.1 80.0 72.0 26.3 / 68.4 15.0 / 55.0 21.9 / 46.9 21.1 / 54.9 55.6 / 77.8 66.7 / 75.0 44.4 / 72.2 53.8 / 74.4”
- **benchmark** — “VimRobo (Ours) 46.7 20.0 / 24.4 60.0 22.2 / 46.7”
- **benchmark** — “At the 9B scale, VimRobo improves relaxed spatio-temporal accuracy by 17.8 percentage points over ReMEmbR”

### BioAVNav（`bioavnav`）

- 论文：https://arxiv.org/abs/2612.01439
- 机构 / 发布：未公开 · 2026-12
- 框架：非 LLM：视觉编码器 + OWLv2 开放词表检测 + 音频编码器（卷积层 + BiLSTM 的定位-语义映射网络） + 输出导航动作/航点：由 PFC 式控制器结合当前多感官证据与多尺度空间记忆选择决策相关历史后动作
- 参数量：未公开　速度：未公开　训练数据：Habitat + Matterport3D + SoundSpaces 渲染，音频取自 BeDAViN；多源干扰测试集 10 场景 × 100 episode（每集约 5.8 个同类视觉干扰、2.9 个音频干扰）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文许可）
- 来源：<https://arxiv.org/abs/2612.01439>

正文核对：
- **backbone** — “A visual encoder extracts the feature z_t^V from the RGB-D observation, and OWLv2 detects candidate regions in a shared vision–language semantic space”
- **architecture** — “A congruency gate inspired by the superior temporal sulcus (STS) scores audio–visual event pairs using target identity, spatial agreement, and task-schema relevance”
- **architecture** — “A controller inspired by the prefrontal cortex (PFC) uses the task goal and inferred scene schema to filter current multi-sensory evidence and query multi-scale spatial memory”
- **trainingData** — “We conduct all experiments in the Matterport3D indoor environments ( Chang et al. 2017 ) using the Habitat simulation platform.”
- **benchmark** — “BioAVNav 50.4% 29.2% 40.0% 5.4 63.5% 29.8% 51.9% 4.1 64.4% 38.0% 52.7% 3.3”
- **benchmark** — “BioAVNav 49.4% 30.5% 37.5% 4.4 41.5% 27.1% 30.7% 6.1 31.3% 19.4% 21.9% 9.5”
- **license** — “License: CC BY 4.0”
- **family** — “「注」按任务性质归类：BioAVNav（音视导航），属视觉语言导航（VLN），不是通用智能体规划”

### KARD（KnowinAgent-for-RoboDojo）（`kard`）

- 论文：https://arxiv.org/abs/2612.01893
- 机构 / 发布：未公开 · 2026-12
- 框架：固定编码 VLM：主用 GPT-6 Astra（xhigh reasoning），开源侧用 Qwen3.8-Flash-Next + 任务 agent 写短 Python 程序，经程序化运行时为每条臂排动作队列（共享控制步）；毫米级接触对齐交给带步数/动作上限的本地 agent
- 参数量：未公开　速度：未公开　训练数据：无演示、无权重更新；在 RoboDojo 上按技能积累 practice episode（中位数 2 集/技能），跨任务族、跨仿真器、跨本体迁移
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文许可）
- 来源：<https://arxiv.org/abs/2612.01893>

正文核对：
- **backbone** — “KARD connects a fixed coding vision-language model (VLM) to a dual-arm robot through a programmatic runtime”
- **actionHead** — “the task agent writes short Python programs that coordinate per-arm motion queues, assign arms by kinematic reachability, and pair motions with immediate outcome checks”
- **architecture** — “the agent edits and reloads instructions and Python helpers mid-episode during a few scored practice runs, and cross-run review removes scene-specific coordinates”
- **trainingData** — “Our main RoboDojo evaluation covers five episodes per task variant (54 variants, 270 episodes in total)”
- **benchmark** — “On RoboDojo ( Chen et al., 2026a ) across 54 task variants (270 episodes), KARD with GPT-6 Astra achieves an overall score of 87.60/100”
- **benchmark** — “KARD reaches 95.0% test success across unseen Clean and Randomized scenes”
- **benchmark** — “KARD improves the RoboDojo score from 31.4 (uni-robot-agent ( Yuan et al., 2026 ) ) to 36.8 under the same multi-seed protocol”
- **license** — “License: CC BY 4.0”

### LaST 0.5（`last-0.5`）

- 论文：https://arxiv.org/abs/2611.14048
- 机构 / 发布：北京大学 多媒体信息处理国家重点实验室（State Key Laboratory of Multimedia Information Processing） · 2026-11
- 框架：World expert = Cosmos-Predict2.5-2B 扩散 Transformer；latent expert 由 Janus 初始化；另有 VLM 分支 + action expert 由与 latent expert 相同的语言主干初始化，独立参数，用 flow-matching 精修整个动作块；双 noise token + MLP 头分别输出腕部运动与执行器指令
- 参数量：未公开　速度：未公开　训练数据：超 14k 小时机器人数据（附录表：2,479,441 条 episode / 14,892.6 小时），全部重采样到 10 Hz；来源含 AgiBot、InternData-A1、DROID、RoboMIND 等
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2611.14048>

正文核对：
- **backbone** — “We instantiate it with Cosmos-Predict2.5-2B ( Ali et al. 2025 ) , a pretrained diffusion transformer.”
- **backbone.latent** — “we introduce a latent expert initialized from Janus ( Wu et al. 2025a ) , a unified multimodal understanding and generation model.”
- **actionHead** — “Initialized from the same language backbone as the latent expert but maintaining independent parameters”
- **actionHead.flow** — “it jointly refines the entire action chunk using a flow-matching objective mathcalL_act .”
- **architecture** — “These three experts operate within a unified attention stream of a Mixture-of-Transformers (MoT) architecture”
- **training.data** — “we pretrain LaST 0.5 on a large-scale robotic data corpus comprising over 14k hours of data”
- **training.data.hours** — “14,892 hours , all standardized to 10  Hz”
- **training.compute** — “All models are trained across tasks in a multi-task setting on an 8x NVIDIA H20 GPU cluster”
- **perf.hzNote** — “first resample every trajectory to 10  Hz”
- **benchmarks.libero** — “On LIBERO, it achieves a 99.5% average success rate”
- **benchmarks.rlbench** — “LaST 0.5 reaches a peak mean success rate of 88.0%”
- **benchmarks.real** — “LaST 0.5 achieves a leading average success rate of 63.8% across real-world bimanual tasks”
- **org** — “State Key Laboratory of Multimedia Information Processing,”
- **org.school** — “School of Computer Science, Peking University”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **released** — “arXiv:2611.14048v1 [cs.RO] 10 Nov 2026”

### GigaWorld-Policy-0.6（`gigaworld-policy-0-6`）

- 论文：https://arxiv.org/abs/2611.40739
- 机构 / 发布：GigaAI · 2026-11
- 框架：Wan2.2-TI2V-5B 扩散 Transformer 作视频-动作主干（30 层、24 头，动作专家隐维 1024） + 独立动作专家，适配 94 维统一动作空间，与视频共享联合 flow-matching 目标；动作块 H=32
- 参数量：5B（Wan2.2-TI2V-5B 主干 + 动作专家，总参数未单列）　速度：30 Hz　训练数据：预训练三源：Lightwheel EgoSuite 244,741 条 / 7,830.80 小时自我中心人类数据（带手部与 EEF 动作）+ 7 组真机数据集（AgiBot World、ActionNet、DECO-50、G1 BrainPickApple/Dex3、GR00T Teleop G1、T-Rex）+ 仿真（RoboTwin2.0 27,500 条 / 56.25 h、RoboDojo 3,500 条 / 20.66 h）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2611.40739>

正文核对：
- **org** — “GigaAI 
 Tsinghua University”
- **backbone** — “GigaWorld-Policy-0.6 is built on the Wan2.2-TI2V-5B diffusion Transformer and uses an action expert adapted to 94-dimensional unified action space.
The model contains 30”
- **actionHead** — “uses an action expert adapted to 94-dimensional unified action space.
The model contains 30 Transformer layers with 24 attention heads and an action-expert hidden
dimension of”
- **architecture** — “The model contains 30 Transformer layers with 24 attention heads and an action-expert hidden
dimension of 1,024.
It receives three RGB views, consisting of one head-camera view”
- **params** — “GigaWorld-Policy-0.6 is built on the Wan2.2-TI2V-5B diffusion Transformer and uses an action expert adapted to 94-dimensional unified action space.
The model contains 30”
- **data** — “The portion used in our pretraining comprises 244,741 episodes and 7,830.80 hours of manipulation. In addition to RGB observations, these trajectories provide arm end-effector”
- **controlHz** — “Steps/plan is the number
of 30-Hz control steps generated per policy query.”
- **benchmarks** — “As shown in Table 2 , GigaWorld-Policy-0.6 achieves
the strongest aggregate performance, with an SR of 51.37%”
- **benchmarks** — “As shown in Table 3 , GigaWorld-Policy-0.6 achieves
the highest overall success rate (30.6%)”
- **benchmarks** — “with an average PS of 87.5% and an average SR
of 65.0%.”
- **released** — “arXiv:2611.40739v1 [cs.RO] 30 Nov 2026
 GigaWorld-Policy-0.6: Learning Dexterous Manipulation from Human Videos
 GigaAI 
 Tsinghua University 
 Project Page:”
- **site** — “Project Page: https://open-gigaai.github.io/giga-world-policy/ 
 GigaWorld Team (alphabetical order) :
Angyuan Ma 
 Boyuan Wang
 Bingyao Yu
 Chaojun Ni
 Fengnian Zhang
 Guan”
- **license** — “License: CC BY 4.0
arXiv:2611.40739v1 [cs.RO] 30 Nov 2026
 GigaWorld-Policy-0.6: Learning Dexterous Manipulation from Human Videos
 GigaAI 
 Tsinghua University 
 Project Page:”

### AWAM-0（`awam-0`）

- 论文：https://arxiv.org/abs/2611.39553
- 机构 / 发布：未公开 · 2026-11
- 框架：推理脑：Qwen3.5-27B（AWAM-Pro 换 DeepSeek-V4.1-Flash），两者都冻结；世界-动作脑：视频 DiT / 文本编码器 / VAE 由 Wan2.2-5B 初始化 + 在世界潜变量上做扩散策略（diffusion policy），配物理证据引导的动作推理与 30 层、隐维 1024 的动作 Transformer
- 参数量：27B（推理骨干 Qwen3.5-27B，冻结）+ Wan2.2-5B 世界-动作骨干　速度：未公开　训练数据：自建 Task–Skill–Primitive 数据管线：把机器人示教转成层级任务知识、primitive 条件动作监督与物理标签，供经验记忆与监督式世界-动作学习；评测 RoboDojo、BiCoord 与真机
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2611.39553>

正文核对：
- **params** — “The Agentic Reasoning Brain uses Qwen3.5-27B in AWAM and
DeepSeek-V4.1-Flash in AWAM-Pro.”
- **backbone** — “Wan2.2-5B ( Team Wan et al., 2025 ) . Given a primitive
intent, the world model predicts a future representation.”
- **actionHead** — “A 30-layer
action Transformer with a hidden dimension of 1024 uses the resulting
future context and the current robot state to generate a 32-step action
chunk.”
- **benchmarks** — “AWAM (Ours) 
 Agent+WAM 
 18.13/ 11.53 
 14.21/ 6.31 
 40.74/ 29.92 
 25.22/ 21.69 
 2.13/ 1.85 
 20.08/ 14.26”
- **benchmarks** — “AWAM (Ours) 
 (25/30) 83.3 
 (23/30) 76.7 
 (26/30) 86.7 
 (25/30) 83.3 
 (23/30) 76.7 
 81.3”
- **released** — “arXiv:2611.39553v1 [cs.RO] 29 Nov 2026
 AWAM-0: Agentic World Action Model for
 Embodied Intelligence
 Ruiqi Song*
 Baiyong Ding*
 Shimin Shu
 Chenming Zhang
 Ruilin Wang
 Dujun”
- **site** — “https://ruiqi-song.github.io/AWAM/ 
 Figure 1: Comparison of VLA, WAM, and AWAM architectures. AWAM couples agentic reasoning with world action brain via a dual-brain closed loop.”
- **license** — “License: CC BY 4.0
arXiv:2611.39553v1 [cs.RO] 29 Nov 2026
 AWAM-0: Agentic World Action Model for
 Embodied Intelligence
 Ruiqi Song*
 Baiyong Ding*
 Shimin Shu
 Chenming Zhang”

### Parvulus（`parvulus`）

- 论文：https://arxiv.org/abs/2611.37870
- 机构 / 发布：Huawei Technologies Canada · 2026-11
- 框架：双视角 4-stage CNN 编码器 + CVMixer 跨视角融合 + AttnPool2d 池化为 16 token；不使用预训练 VLM 或视频骨干 + 4 层 Transformer flow-matching 动作头（D=256，8 头），预测 8 步 action chunk，执行前 4 步
- 参数量：9.9M（推理）；辅助头 29.02M 仅训练时存在　速度：128.4 Hz　训练数据：LIBERO（1,693 条演示，333k transitions），从零训练，不做互联网预训练
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0（HF 模型卡）
- 来源：<https://arxiv.org/abs/2611.37870> · <https://github.com/aasivas/Parvulus>

正文核对：
- **params** — “Trained from scratch on the LIBERO corpus, our 9.9M parameter policy, Parvulus , achieves a 90-92% success rate.”
- **backbone** — “Dual-perspective observations ( I_agent,I_wrist ) and language instruction e_text are encoded by a 4-stage CNN backbone with intermediate cross-view mixing ( CVMixer ) and pooled via AttnPool2d into a 16-token visual bank”
- **actionHead** — “The action decoder is a 4-layer Transformer ( D=256 , 8 attention heads). Each layer applies temporal self-attention across the 8 trajectory steps and cross-attention over mathcalZ_vis .”
- **benchmark** — “our policy achieves 90.88% +- 0.37% success across 6,000 multi-seed trials”
- **benchmark** — “Parvulus achieves 70.94% within a single unified 9.9M architecture.”
- **hz** — “Deploying our C++/CUDA engine with CUDA graphs drops chunk latency to 7.79 ms ( 13.75 x speedup, 1,027.2 Hz action bandwidth) in 20 MB of memory.”
- **trainingData** — “We train strictly on the modest LIBERO corpus [ 15 , 16 ] (1,693 demonstrations, 333k transitions)”
- **compute** — “All models train from scratch without pretraining using Distributed Data Parallel (DDP) across four GPUs.”
- **weights** — “license: apache-2.0 … PARVULUS is an ultra-efficient 10M-parameter Flow Matching World Action Model（来源：官方模型卡，非论文正文）”
- **code** — “Project Page: https://github.com/aasivas/Parvulus”
- **license** — “license: apache-2.0（来源：官方模型卡，非论文正文）”

### M-WAM（`m-wam`）

- 论文：https://arxiv.org/abs/2611.37674
- 机构 / 发布：上海交通大学 / 新加坡国立大学 / A*STAR / 上海创智学院 · 2026-11
- 框架：预训练 PixelDiT 图像生成骨干，把像素对齐的 3D 点轨迹组织成 image-like motion map + diffusion-transformer 动作分支（action expert）；部署时直接出动作，不预测未来运动
- 参数量：未公开　速度：未公开　训练数据：RoboTwin 2.0：50 任务 20,000 条演示；LIBERO 四 suite；真机 ARX5 三任务各 200 条演示
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.37674> · <https://github.com/WHUZhaoDingyi/M-WAM>

正文核对：
- **backbone** — “aligned, image-like motion maps let a pretrained PixelDiT ( Yu et al., 2025 ) backbone model object and gripper trajectories.”
- **actionHead** — “M-WAM uses an image-generation backbone for 3D motion prediction and a diffusion-transformer action branch for control.”
- **benchmark** — “Averaged over Clean and Randomized conditions, M-WAM reaches 93.10%, 1.27 points above Fast-WAM”
- **benchmark** — “On LIBERO, its 98.3% average is within 0.2 points of the highest-scoring baseline, LingBot-VA.”
- **benchmark** — “M-WAM achieves an average of 84.6%, improving over ImageWAM by 1.7 points and Fast-WAM by 33.1 points.”
- **benchmark** — “Its mean success rate is 46.7%, twice the 23.3% achieved by LingBot-VA”
- **latency** — “Its forward pass requires 673.84 GFLOPs and 81.39 ms, with 3.54 GB peak memory.”
- **trainingData** — “RoboTwin training uses 20,000 demonstrations across 50 tasks”
- **code** — “All code and data will be publicly released.”
- **github** — “「注」https://github.com/WHUZhaoDingyi/M-WAM（来源：官方仓库，非论文正文）”

### BFA-WAM（`bfa-wam`）

- 论文：https://arxiv.org/abs/2611.38496
- 机构 / 发布：武汉大学 / 地平线（Horizon Robotics） · 2026-11
- 框架：World DiT 初始化自 Wan2.2-TI2V-5B，30 层，hidden 3,072 + Action DiT 30 层、hidden 1,024；复用单次 world pass 的 KV 与 layer-wise 调制
- 参数量：未公开　速度：未公开　训练数据：LIBERO 四 suite（10 epoch）；RoboTwin 2,500 clean + 25,000 randomized 演示，50 任务
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文）
- 来源：<https://arxiv.org/abs/2611.38496>

正文核对：
- **backbone** — “We initialize the World DiT from Wan2.2-TI2V-5B, using 30 blocks with a hidden dimension of 3,072.”
- **actionHead** — “Continuous actions are modeled by a 30-block Action DiT with a hidden dimension of 1,024.”
- **benchmark** — “BFA-WAM achieves 99.0% average success without embodied pretraining and reaches at least 98.2% on every suite.”
- **benchmark** — “Total latency 299.3 524.9 194.3 SR (%) 49.5 81.1 79.3”
- **latency** — “Compared with the original Fast-WAM, BFA-WAM-Fast reduces mean policy latency from 299.3 to 194.3 ms per call on NVIDIA H20”
- **trainingData** — “The RoboTwin training set contains 2,500 clean-scene and 25,000 randomized-scene demonstrations.”
- **compute** — “Training runs on eight NVIDIA H20 GPUs in bfloat16, with four samples per GPU and four gradient accumulation steps.”

### DINO-WAM（`dino-wam`）

- 论文：https://arxiv.org/abs/2611.41489
- 机构 / 发布：Purdue University · 2026-11
- 框架：Mixture-of-Transformers：context / action / world 三专家共享注意力；视觉特征用冻结 DINOv2 ViT-S/14 + flow-matching action expert 出 action chunk；world 头预测未来 DINO 特征，推理时整条 world 流移除
- 参数量：0.4B（推理激活 228.8M）　速度：未公开　训练数据：LIBERO 演示；真机 4 个接触密集拆解任务，各 100 条 10 Hz 遥操演示
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可
- 来源：<https://arxiv.org/abs/2611.41489>

正文核对：
- **params** — “Despite using only 0.4B parameters and no embodied pretraining, DINO-WAM achieves 97.6% average success on LIBERO, 74.4% on zero-shot LIBERO-Plus”
- **backbone** — “f_theta is parameterized with a Mixture-of-Transformers backbone [ 27 ] containing modality-specific context, action, and world experts”
- **actionHead** — “DINO-WAM simultaneously generates an action chunk and future DINOv2 [ 32 ] features using a Mixture-of-Transformers”
- **benchmark** — “DINO-WAM achieves a 97.6% average success rate, matching the substantially larger Fast-WAM (97.6%)”
- **benchmark** — “DINO-WAM achieves a 74.4% average success rate, outperforming all other non-pretrained WAM baselines”
- **benchmark** — “DINO-WAM achieves the highest average success rate at 79.2% (95/120)”
- **latency** — “processing only 44 tokens per denoising step with a latency of 91.8 ms”
- **compute** — “Unless otherwise specified, all experiments are trained on a single NVIDIA A100 40GB GPU.”
- **trainingData** — “Each task is specified by a natural-language instruction and contains 100 human-teleoperated demonstrations recorded at 10 Hz.”

### Gravis（`gravis`）

- 论文：https://arxiv.org/abs/2611.40617
- 机构 / 发布：清华大学 / GensPI Technology / 北京航空航天大学 · 2026-11
- 框架：Wan2.2 视频 DiT：26 层三流 transformer，总 8.20B，视频生成通路 5.45B；文本用 T5Gemma + action stream 替换 audio stream，flow matching 联合去噪视频与动作；1–6 层分离，7–26 层动作 query 额外 attend 视频/文本
- 参数量：8.33B 可训练（不含冻结编码器）　速度：未公开　训练数据：互联网真实视频（81% 通用 / 19% 具身，自视角占具身子集 59%）+ 机器人 / UMI / 人类演示；RoboTwin 每任务 50 clean，或 50 clean + 500 random
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文）
- 来源：<https://arxiv.org/abs/2611.40617>

正文核对：
- **params** — “It contains 8.33B trainable parameters, including view embeddings and geometry projections but excluding frozen encoders.”
- **backbone** — “The 26-block transformer comprises video, audio, and text streams with 8.20B total parameters; the video-generation pathway, including text processing and shared time conditioning, contains 5.45B.”
- **actionHead** — “Gravis-WAM inherits the video and text pathways and time conditioning, replacing audio with a newly initialized action stream.”
- **benchmark** — “Gravis-WAM achieves 87.08% C2C and 63.40% C2R, averaging 75.24%”
- **benchmark** — “the 94.22% mean leads the compared methods by 0.12 points”
- **benchmark** — “Gravis-WAM achieves 62.5% success and 76.1 stage-completion score (0–100)”
- **benchmark** — “Gravis-WAM achieves 80.42% overall success, exceeding the strongest baseline by 5.69 percentage points”
- **benchmark** — “averaging 68.33% and 86.00%—20.0 and 14.7 points above the strongest baseline”
- **trainingData** — “The retained videos are mixed with egocentric human manipulation, robot demonstrations, and simulated interactions.”

### ScaleVLA（`scalevla`）

- 论文：https://arxiv.org/abs/2611.21607
- 机构 / 发布：Tsinghua University · 2026-11
- 框架：DeepSeek-V4.1-Flash-1017（MoE，552B，冻结；只读 20 层 causal encoder 特征，不跑 decoder） + GR00T N1.7 式 action DiT：32 层 self/cross-attention，flow matching 4 步去噪出动作 chunk
- 参数量：552B　速度：未公开　训练数据：LIBERO 全量演示（另做 5/10/25 条少样本扫描）、LIBERO-PRO 扰动评测、RoboCasa Gen-30/100、DexJoCo 5 任务×100 演示、真机 Plug In Charger 遥操作
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2611.21607>

正文核对：
- **params** — “as the vision-language backbone, a mixture-of-experts model with 552B parameters”
- **backbone** — “We run the causal encoder and read the features supplied to the attention operation of the next layer”
- **actionHead** — “The action head follows the GR00T N1.7 architecture [ 58 ]”
- **architecture** — “The action DiT has 32 layers that alternate self-attention and cross-attention.”
- **benchmarks.LIBERO** — “and reaches 96.1 for ScaleVLA, above the three policies from prior work”
- **benchmarks.LIBERO-PRO** — “under LIBERO-PRO perturbations, it achieves 45.1% average success, compared with at most 31.3% for the smaller backbones”
- **benchmarks.RoboCasa** — “whereas ScaleVLA reaches 30.7% and 54.9%”
- **benchmarks.DexJoCo** — “then to 42.1% for ScaleVLA”
- **benchmarks.real-robot** — “compared with 9 of 10 and 8 of 15 for ScaleVLA”
- **controlHz** — “It achieves a median inference latency of 216 ms per action chunk using four H200 GPUs ( table 6 ).”
- **hzNote** — “ScaleVLA predicts 16-step chunks for LIBERO, where eight commands are executed before replanning, and 30-step chunks for DexJoCo.”
- **training.compute** — “Policies are trained on 64 NVIDIA H200 GPUs (eight nodes with eight GPUs each), with a global batch size of 640 and policy-training seed 42.”
- **org** — “1]Tsinghua University”
- **released** — “arXiv:2611.21607v1 [cs.RO] 16 Nov 2026”
- **openness.license** — “License: CC BY 4.0”

### G0.7（`g0-7`）

- 论文：https://arxiv.org/abs/2611.31822
- 机构 / 发布：Galaxea AI（Galaxea Team） · 2026-11
- 框架：双专家 WAM：language expert 逐层调制共享 vision/action expert，上下文为视频 VAE latent 的滑动 KV cache（最长 5 分钟） + flow-matching 动作专家，16 步 action chunk；Fast 模式 5 步去噪直接出动作，IDM 模式先生成未来帧
- 参数量：未公开　速度：未公开　训练数据：Galaxea R1 Pro/R1 Lite 遥操作 + DROID / RoboMIND / BridgeData + 第一人称人类 ego 视频；三层语言标注（episode/sub-goal/atomic）+ 动作质量过滤
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-SA 4.0
- 来源：<https://arxiv.org/abs/2611.31822>

正文核对：
- **framework.architecture** — “G0.7 builds on a standard dual-expert world action model architecture (Figure 1 )”
- **framework.backbone** — “A language expert encodes the task instruction and visual context, conditioning at every layer a shared vision/action expert that operates over causal video VAE latents”
- **framework.actionHead** — “Fast mode skips video generation altogether and denoises the 16-step action chunk directly from the cached context in five steps”
- **controlHz** — “running in 60 ms per 16-step action chunk on a single RTX 5090”
- **hzNote** — “in FP8 on a single RTX 5090 (156 ms vs. 457 ms in unoptimized BF16 eager mode) and integrating directly with real-time chunking (RTC)”
- **benchmarks.mean** — “G0.7 achieves a 70.8 mean score across five simulation benchmark suites”
- **benchmarks.LIBERO** — “On LIBERO w. OOD, G0.7 reaches 83.5%”
- **benchmarks.LIBERO-Plus** — “reaching 92.5% on LIBERO-Plus (vs. 85.7%) and 88.3% on LIBERO-Para (vs. 71.4%)”
- **benchmarks.RMBench** — “where G0.7 reaches 86.2% while single-frame baselines stay below 12%”
- **benchmarks.RoboTwin** — “G0.7 also leads by a wide margin on RoboTwin 2.0 (79.4% vs. 69.0% for OpenWAM) and VLABench (63.3% vs. 58.9%)”
- **benchmarks.RoboDojo** — “On RoboDojo, G0.7 scores 41.46, more than double the strongest baseline (18.95 for G0.5)”
- **benchmarks.zero-shot** — “G0.7 succeeds in 12 of 25 trials (48%) on R1 Pro and 27 of 50 trials (54%) on R1 Lite”
- **benchmarks.ICL** — “ICL mid-training brings G0.7 to 96.7% ID and 93.3% OOD success across both tasks”
- **benchmarks.real-world** — “G0.7 achieves 86.9% mean task progress, compared with 64.3% for G0.5”
- **training.data** — “The robot corpus combines trajectories from our Galaxea R1 Pro and R1 Lite fleets with public datasets including DROID [ 13 ] , RoboMIND [ 22 ] , and BridgeData [ 20 ]”
- **org** — “Galaxea Team”
- **released** — “arXiv:2611.31822v2 [cs.CV] 25 Nov 2026”
- **openness.license** — “License: CC BY-NC-SA 4.0”

### ζ0（`zeta0`）

- 论文：https://arxiv.org/abs/2611.29277
- 机构 / 发布：Tongji University · 2026-11
- 框架：冻结 VLM 骨干 2.13B（部署版；基于 GR00T N1.7 与另一开源人形 VLA 基座） + flow-matching 动作专家 + 共享因果 predictor：同时预测未来视觉特征与 29 个关节角（0.2/0.4/0.6 s）
- 参数量：2.59B（2.13B 冻结骨干 + 461M 部署任务模块）　速度：50 Hz　训练数据：HumanoidArena 7 个任务（仿真）+ 6 个真机任务（Unitree G1）；每任务 20,000 updates，与基座同演示同评测协议
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2611.29277>

正文核对：
- **params** — “The deployed ( ) has 2.59B parameters, of which 2.13B form the frozen backbone and 461M the task modules.”
- **controlHz** — “execution uses a 30-step planning window at 50 Hz: the controller executes 24 steps and retains the last six as the committed prefix of the next chunk”
- **hzNote** — “On one RTX 4090, a policy call takes 212 ms on average and 221 ms at the 95th percentile, using 6.3 GiB”
- **framework.actionHead** — “forecast the 29 joint angles”
- **framework.architecture** — “a teacher conditioned on recorded futures provides a reference action response, and dual-response transfer trains the causal predictor to match it”
- **benchmarks.HumanoidArena/GR00T** — “(GR00T) reaches 79.5% versus 70.5% for GR00T N1.7, a 9.0-point gain”
- **benchmarks.HumanoidArena/base** — “( ) reaches 63.6% mean success versus 44.8%”
- **benchmarks.real/GR00T** — “(GR00T) reaches 85.0% versus 75.0% for GR00T N1.7, gains of 16.7 and 10.0 points over the bases”
- **benchmarks.real/base** — “( ) reaches 78.3% mean success versus 61.7%”
- **training.data** — “each is trained separately on each task with the same demonstrations and 20,000 updates”
- **links.site** — “Project page: https://chenyizhi123.github.io/zeta0-project/ .”
- **org** — “Affiliation: Tongji University”
- **released** — “arXiv:2611.29277v1 [cs.RO] 22 Nov 2026”
- **openness.license** — “License: CC BY 4.0”

### CogACT2（`cogact2`）

- 论文：https://arxiv.org/abs/2611.37948
- 机构 / 发布：Microsoft Research Asia · 2026-11
- 框架：RynnBrain1.1-2B VLM（保留全部 final-layer 视觉/语言 token，不池化、不加 summary query） + action transformer：全 self-attention，AdaLN 注入状态 / 相机 FOV / flow time，10 步 flow-matching 出 chunk
- 参数量：2.4B　速度：未公开　训练数据：异源机器人演示约 9.8K 小时 / 2.5M episodes（统一到相机空间）+ egocentric 人手数据 + ImageAct 静图几何监督
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2611.37948> · <https://github.com/microsoft/cogact2>

正文核对：
- **params** — “Our model combines a vision-language model with an action transformer and contains only 2.4B total parameters.”
- **framework.backbone** — “We use RynnBrain1.1-2B [ 37 ] as the pretrained VLM to jointly encode the images and instruction.”
- **framework.actionHead** — “At inference, we use 10 flow-matching steps to transform the initial noise into an action chunk”
- **benchmarks.LIBERO** — “It achieves 99.4%, 94.6%, and 63.2% success on LIBERO, LIBERO-Plus, and LIBERO-Pro, respectively, leading all three comparisons ( Tab. 3 ).”
- **benchmarks.RoboTwin** — “it achieves 94.6% on LIBERO-Plus [ 20 ] , and 74.0% on RoboTwin 2.0 [ 17 ] under clean-to-random transfer and 95.3% under its mixed clean/randomized training setting”
- **controlHz** — “Our model achieves a median inference latency of 93 ms per action chunk on a single NVIDIA GeForce RTX 5090 GPU”
- **training.data** — “The resulting corpus contains about 9.8K hours of demonstrations spanning 2.5M episodes.”
- **training.compute** — “Pretraining takes approximately 6 days on 32 NVIDIA B200 GPUs.”
- **openness.weights** — “Models: https://huggingface.co/collections/microsoft/cogact2”
- **openness.code** — “Code: https://github.com/microsoft/cogact2”
- **org** — “Microsoft Research Asia Peking University Tsinghua University Eastern Institute of Tech., Ningbo”
- **released** — “arXiv:2611.37948v1 [cs.RO] 27 Nov 2026”
- **openness.license** — “License: CC BY 4.0”

### UNMAKE（`unmake`）

- 论文：https://arxiv.org/abs/2611.41012
- 机构 / 发布：Heriot-Watt University · 2026-11
- 框架：GPT-5.1，装在 LangGraph 里跑 ReAct 语言智能体 + 从 3 个预编程技能 Unscrew / Pick-and-Extract / Flip 中选技能 + 目标 id，参数化后交双臂执行层生成轨迹；低层仍是常规编程控制
- 参数量：未公开　速度：未公开　训练数据：三个感知网络各自训练：场景级 800 张原图、局部紧固件 800 张、状态验证 175 张（Roboflow 标注，70/20/10 划分）；语言智能体本身不训练
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2611.41012>

正文核对：
- **backbone** — “The policy pi is implemented as a language agent in LangGraph [ 39 ] with GPT-5.1 [ 40 ]”
- **actionHead** — “The corresponding planner-facing skill signatures are Unscrew(id) , Pick-and-Extract(id) , and Flip(id) .”
- **architecture** — “The structured world state is the sole dynamic interface between perception and planning.”
- **trainingData** — “The scene-level and local fastener datasets each contain 800 raw images, and the state-verification dataset contains 175 raw images”
- **benchmarks** — “increased device-averaged autonomous target-step completion from 58.1% for a scripted fixed-sequence baseline to 89.7%”
- **benchmarks** — “UNMAKE achieves 90.9% autonomous completion”
- **benchmarks** — “Pick-and-Extract achieves initial-invocation success rates of 87.2% on the HDD, 86.2% on the mini PC, 76.7% on the laptop”
- **hzNote** — “These gains come at a 22.2% increase in device-averaged cycle time, from 258.0 s to 315.3 s, which includes planner inference”
- **org** — “Heriot-Watt University, Edinburgh, UK”

### RA-RT（`ra-rt`）

- 论文：https://arxiv.org/abs/2611.40946
- 机构 / 发布：Peking University（北京大学，第一单位）；BeingBeyond、Zhejiang University · 2026-11
- 框架：本地部署 Qwen3.5-9B 规划器；教师为 DeepSeek-V4.1-Flash，经时间对齐 DAgger 蒸馏 + 调用 RPent 技能库：每次技能调用立刻返回 pending receipt，用 run_if 预承诺后继技能，读写分离 dispatch + 执行护栏
- 参数量：9B（Qwen3.5-9B 学生规划器）　速度：未公开　训练数据：2,593 条轨迹蒸馏出 55,412 个决策样本构成 D_SFT，另加时间对齐 DAgger 数据与成功 rollout 精炼数据
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2611.40946>

正文核对：
- **backbone** — “We fine-tune Qwen3.5-9B under DeepSeek-V4.1-Flash supervision”
- **actionHead** — “each skill invocation immediately returns a pending receipt indicating that execution is ongoing”
- **architecture** — “Through run_if , the planner can schedule follow-up skills that execute automatically once their predecessors satisfy specified conditions”
- **params** — “Our locally deployed 9B planner achieves higher completion rates in less time than prior baselines.”
- **trainingData** — “The surviving 2,593 trajectories yield mathcalD_SFT with 55,412 decision samples”
- **benchmarks** — “RA-RT (Qwen3.5-9B) 90.0 92.5 97.5 48.8 57.5 72.5 82.1 89.3 96.4 73.6 79.8 88.8”
- **benchmarks** — “RA-RT (Qwen3.5-9B, Async) 395 7/10 4/5 5/10 5/5 7/10 5/5 1/5 3/5 0/5 37/60 (61.7%)”
- **hzNote** — “at sub- 0.4 s TTFT on one RTX PRO 5000”

### Demo2Skill（`demo2skill`）

- 论文：https://arxiv.org/abs/2611.39453
- 机构 / 发布：Shanghai Jiao Tong University（上海交通大学，第一单位）；Meituan、NUS、Tsinghua · 2026-11
- 框架：Qwen 27B 作调用技能的 robo-use agent；负责 real-to-sim 重建与轨迹合成的 coding agent 具体模型正文未点名 + 把验证过的控制程序蒸馏成可调用技能（参数化手腕位姿与指关节目标），由 agent 调用；也可直接执行轨迹或用作 VLA 微调数据
- 参数量：27B（Qwen 27B agent）　速度：未公开　训练数据：每数据集 25 段第一视角视频（DexYCB、HOI4D、OakInk2）；EgoDex 任务；参数化随机场景下的成功 rollout 作为 VLA 微调数据
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2611.39453>

正文核对：
- **backbone** — “We deploy Qwen 27B in a general pick-and-place framework with a generic five-finger pinch-grasping skill.”
- **actionHead** — “The agent also distills successful interactions into reusable skills, which a vision-language agent can invoke for new objects and tasks.”
- **architecture** — “Demo2Skill comprises three connected modules: agentic code-based real-to-sim, agent-driven dexterous trajectory synthesis, and dexterous skill acquisition.”
- **trainingData** — “using 25 videos from each dataset”
- **benchmarks** — “Demo2Skill achieves an 83.3% success rate, compared with 50.0% for Do as I Do and 41.6% for CHORD.”
- **benchmarks** — “Full-task success rises from 9.1% (1/11) to 72.7% (8/11).”
- **benchmarks** — “Grasp success rises from 27.3% (3/11) with the generic skill to 81.8% (9/11) with the specialized skill.”
- **org** — “1]Shanghai Jiao Tong University”

### STRING（`string`）

- 论文：https://arxiv.org/abs/2611.39251
- 机构 / 发布：未公开 · 2026-11
- 框架：Codex thread 跑论文自建 harness；对照基线是 GPT-6 Astra（max effort）、Claude Opus 5.5 与 Fable 5.1（high effort） + physical schema 谓词 + subgoal 序列驱动真机：实时 3D 重建定位 subgoal 目标，套用手部测量位姿并执行参考轨迹；不用策略网络、不用遥操作数据
- 参数量：未公开　速度：未公开　训练数据：每个任务仅 1 段人类演示（三机标定录制），无遥操作数据；STRING World 为自建多物理求解器（固体/薄壳/断裂/颗粒/液体/绳与声/空气）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2611.39251>

正文核对：
- **backbone** — “The agent is a Codex thread running the harness of Sec. 3.5 .”
- **actionHead** — “the robot reproduces the task from a real-time 3D reconstruction of the scene, with no teleoperation data or policy network”
- **architecture** — “The schemas and their subgoals carry from simulation to reality”
- **trainingData** — “Each of ten tasks ( Tab. 3 ) is demonstrated once by a person and recorded by three calibrated cameras”
- **benchmarks** — “STRING reaches 50.0% average success over ten tasks”
- **benchmarks** — “On the four hardest tasks it reaches 43.8%, against 27.5% for the best fine-tuned policy.”
- **benchmarks** — “for 2.5%, 2.0% and 1.0% on average”
- **hzNote** — “Explicit MPM is the cheapest, 1.3 to 7.6 ms for 0.16 to 0.9 million particles”

### ATLAS（`atlas`）

- 论文：https://arxiv.org/abs/2611.39194
- 机构 / 发布：UC Berkeley（加州大学伯克利分校，第一单位）；NVIDIA、The University of Hong Kong、Stanford University · 2026-11
- 框架：Claude Opus 5.5 作 harness 内的 pretrained agent（消融另跑 Haiku 5.5 / Sonnet 5.5 / GPT-6.2 Astra / Qwen3-VL-32B） + 把人类动作参考按物体 affordance 与感知几何编辑后交给冻结的 whole-body tracker 跟踪；快系统用在线 model-based RL 学机器人响应并实时纠正
- 参数量：未公开　速度：50 Hz　训练数据：每任务 1 段人类视频 + 1 条 prompt，无任务专属机器人演示；对照 VLA/WAM/模仿策略用每任务 100 条机器人演示微调
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2611.39194>

正文核对：
- **backbone** — “We use Claude Opus 5.5 as the agent.”
- **actionHead** — “a frozen whole-body tracker then follows the edited reference”
- **architecture** — “online model-based RL mitigates the tracking gap between the edited reference and the robot’s motion, while a slow system lets the agent refine the harness’s grounding”
- **controlHz** — “follows both the walking and the interaction references at 50 Hz without switching policies”
- **benchmarks** — “ATLAS succeeds in 29, 28 and 30 of 30 episodes with onboard sensing”
- **benchmarks** — “On real-robot floor picks of three objects, online correction raises success from 25% to 63%.”
- **trainingData** — “from one human video demonstration and one prompt”
- **org** — “1 UC Berkeley 2 Autonomous System & Physical AI Research Group, NVIDIA 3 The University of Hong Kong 4 Stanford University”

### RoboNoid（`robonoid`）

- 论文：https://arxiv.org/abs/2611.41507
- 机构 / 发布：Beijing Academy of Artificial Intelligence (BAAI) · 2026-11
- 框架：System 1 空间动作规划器基于 Qwen3-VL（4B 或 8B）；System 2 高层规划与自反思层的具体 LLM 未指明 + System 0 物理实现层：由策略、工具、模型与控制器组成的模块化技能库执行；System 1 输出参数化移动/视角指令与操作请求，由技能库落地
- 参数量：4B / 8B（System 1 规划器）　速度：未公开　训练数据：以 RGB 为中心的可规模化视觉数据（跨来源、跨本体采集）；正文未报具体数据量
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-SA 4.0（论文许可，非代码许可）
- 来源：<https://arxiv.org/abs/2611.41507>

正文核对：
- **backbone** — “The model is based on Qwen3-VL (4B or 8B) and can produce parameterized movement and viewpoint commands, manipulation requests, and actions related to human interaction.”
- **architecture** — “Interacting agentic loops coordinate deliberation and adaptation (System 2), spatial grounding and verification (System 1), and physical realization and control (System 0).”
- **architecture** — “we propose a composable agent architecture that allows capabilities to be independently developed, jointly evaluated, and progressively co-evolved”
- **actionHead** — “Physical realization (System 0) The execution side comprises policies, tools, models, and controllers rather than necessarily one universal motor policy.”
- **trainingData** — “The former motivates an RGB-centric approach to learning, making use of visual data that can be acquired at scale across diverse sources and embodiments.”
- **org** — “Beijing Academy of Artificial Intelligence (BAAI)”
- **license** — “License: CC BY-NC-SA 4.0”

### RoboVerify（`roboverify`）

- 论文：https://arxiv.org/abs/2611.40769
- 机构 / 发布：未公开（致谢列 Stanford 各实验室与 Stanford HAI，正文未标单位） · 2026-11
- 框架：System 2 为工具调用型 LLM 智能体，主用 DeepSeek-V4.1-Flash，前沿对照为 GPT-6 Astra；System 1 为 π0.5 VLA 策略 + VLA 策略执行多数操作步；失败时 agent 发工具调用给出目标位姿，机器人端 IK 服务器转成关节目标并按 25 Hz 跟踪；一轮=20 控制步（0.8 s）
- 参数量：未公开　速度：25 Hz　训练数据：无训练、不用失败数据：TakeOver-520 由 π0.5 在 RoboDojo/RoboCasa/PolaRiS 中的真实失败回放构成（520 集 / 35 任务）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.40769>

正文核对：
- **backbone** — “a vision-language-action (VLA) policy (System 1) executes most manipulation steps, and a tool-using agent (System 2) takes over only when it fails”
- **backbone** — “On TakeOver-520, RoboVerify closes 83% of the gap in recovery success between DeepSeek-V4.1-Flash and the frontier agent GPT-6 Astra”
- **architecture** — “the verifier judges candidates against code-computed geometric evidence pooled across samples, not their explanations”
- **actionHead** — “a server on the robot host converts the targets into joint targets by inverse kinematics and tracks them at 25 Hz. A round spans 20 control steps (0.8 s)”
- **controlHz** — “converts the targets into joint targets by inverse kinematics and tracks them at 25 Hz”
- **trainingData** — “we build TakeOver-520, a benchmark of 520 real pi_0.5 failures in three simulation suites (RoboDojo, RoboCasa, PolaRiS)”
- **benchmark** — “Over all 520 episodes, RoboVerify raises recovery success from 19.8% to 46.0%, against 51.4% for Astra”
- **benchmark** — “On RoboDojo, it raises recovery success from 25.0% to 50.5%, against 55.0% for Astra”
- **benchmark** — “On RoboCasa, it raises recovery success from 9.4% to 33.3% ( Astra : 38.3%), and on PolaRiS from 25.8% to 56.7% ( Astra : 64.2%)”
- **benchmark** — “On the real robot, RoboVerify raises the success rate from 20.8% with a single sample to 75.0%, close to the frontier agent’s 79.2%”
- **compute** — “at 7.4–10.3 x lower cost”

### Frontier-as-Token (FaT)（`frontier-as-token`）

- 论文：https://arxiv.org/abs/2611.40343
- 机构 / 发布：University of North Carolina at Chapel Hill · 2026-11
- 框架：Qwen3-VL-8B 做前沿候选的比较式推理；YOLOE 做开放词表检测 + 输出前沿选择与 STOP 决策：前沿 token 化后由 VLM 在 Set-of-Marks 表征上排序，贝叶斯证据累积决定终止；5 cm/cell 占据栅格图
- 参数量：未公开　速度：未公开　训练数据：零样本，无训练；评测用 HM3Dv1（20 场景/2000 集）、HM3Dv2（36 场景/1000 集）、MP3D（11 场景/2195 集）
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.40343>

正文核对：
- **backbone** — “We use YOLOE [ 25 ] (0.4 confidence threshold) for open-vocabulary detection and Qwen3-VL-8B [ 9 ] for VLM reasoning.”
- **architecture** — “FaT assigns persistent identities to frontier tokens and constructs a structured multimodal representation that enables comparative VLM reasoning over spatially grounded candidates”
- **actionHead** — “FaT replaces threshold-based stopping with Bayesian evidence accumulation, integrating detection confidence, geometric consistency, and VLM verification”
- **org** — “Mulang Shi and Mingyu Ding are with the Department of Computer Science, University of North Carolina at Chapel Hill.”
- **trainingData** — “HM3Dv1 [ 30 ] (6 categories, 20 validation scenes, 2000 episodes), HM3Dv2 [ 31 ] (6 categories, 36 validation scenes, 1000 episodes), and MP3D [ 32 ]”
- **benchmark** — “FaT achieves state-of-the-art performance across all benchmarks, reaching 79.1% SR and 0.401 SPL on HM3Dv2 and 63.2% SR / 0.348 SPL on HM3Dv1”
- **benchmark** — “Ours (FaT) 63.2 star .348 79.1 .401 41.8 .196”
- **openness** — “Code and models will be released.”
- **family** — “「注」按任务性质归类：Frontier-as-Token（ObjectNav），属视觉语言导航（VLN），不是通用智能体规划”

### MobileCopilot（`mobilecopilot`）

- 论文：https://arxiv.org/abs/2611.38523
- 机构 / 发布：Massachusetts Institute of Technology (MIT) · 2026-11
- 框架：LLM 编码智能体：Codex（gpt-5.6-sol / gpt-6-astra）与 Claude Code（claude-opus-4-8） + 不直接控机器人：把需求写成 MobileDSL 程序，编译器推导装配变换与依赖配置、检查跨模块约束并生成控制器与导航参数，再由 Gazebo 仿真执行
- 参数量：未公开　速度：未公开　训练数据：无训练；自建 50 个移动机器人设计任务基准 + 仿真执行检查 harness
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文许可）
- 来源：<https://arxiv.org/abs/2611.38523>

正文核对：
- **backbone** — “We compare Codex with gpt-5.6-sol or gpt-6-astra, and Claude Code with claude-opus-4-8.”
- **architecture** — “Given a user request, a coding agent retrieves components, writes a program, and refines the design using compiler feedback.”
- **actionHead** — “The agent selects components and specifies their assembly and behavior in a MobileDSL program; the compiler derives assembly transforms”
- **trainingData** — “We develop a benchmark of 50 mobile robot design tasks and an evaluation harness that runs the generated systems in simulation.”
- **benchmark** — “gpt-6-astra MobileDSL 100 82 46.8 39.06 419.05 382.84 36.21 2.52 151 0.871 ROS/Gazebo 78 40”
- **benchmark** — “MobileDSL increases the proportion of systems that complete their programmed behavior by 42–50 percentage points, while reducing API cost by approximately 33–61%”
- **org** — “Massachusetts Institute of Technology (MIT)”

### AgentAssemble（`agentassemble`）

- 论文：https://arxiv.org/abs/2611.40798
- 机构 / 发布：Alaya Lab（第一单位）、The University of Tokyo · 2026-11
- 框架：Executor 为 LLM 智能体（gpt-6-astra / gpt-6.1-sol，迁移实验另用 claude-opus-5-5、gpt-6.1-terra）；Skill Evolver 为另一个 LLM + 通过工具调用操作持久 Python 会话里的自建仿真/渲染引擎 SDK 与冻结的 Assembly SDK，自写几何辅助工具完成关节装配
- 参数量：未公开　速度：未公开　训练数据：自建 ArtiAssembly：300 个程序生成、带 GT URDF 与清理后部件网格的关节物体；测试集 40 个（Easy 11 / Medium 15 / Hard 14）
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 CC BY 4.0（论文许可）
- 来源：<https://arxiv.org/abs/2611.40798> · <https://github.com/AlayaLab/AgentAssemble>

正文核对：
- **backbone** — “The Executor is the LLM agent implementing the policy pi_S . It reads the Skill S and one object x , and acts through tool calls to a persistent Python session”
- **architecture** — “the Skill Evolver proposes a revised Skill for the next round”
- **architecture** — “on train objects followed by a validation gate, keeps only the edits that improve the Skill”
- **trainingData** — “we introduce the ArtiAssembly benchmark, a set of 300 procedurally generated articulated objects with ground-truth URDFs”
- **benchmark** — “AgentAssemble raises the fitness on objects of held-out categories from 0.474 to 0.681”
- **benchmark** — “Full method ( S_9 ) 0.681 52.5 +0.207+- 0.041”
- **benchmark** — “S_9 reaches 93.6% of the joints and 92.5+- 3.9% of the objects correct, against 75.0+- 6.9% of the objects”
- **benchmark** — “it raises the fitness of gpt-6.1-terra by 0.256+- 0.039 and its Pass Rate from 18.3% to 39.2%”
- **org** — “1]Alaya Lab 2]The University of Tokyo”
- **github** — “\code https://github.com/AlayaLab/AgentAssemble”
- **site** — “\project https://alaya-lab.github.io/AgentAssemble/”

### Concertina（`concertina`）

- 论文：https://arxiv.org/abs/2611.07513
- 机构 / 发布：University of Sydney · 2026-11
- 框架：BARD-VL 扩散 VLM（复用其 masked blockwise corrupt-and-reconstruct 算子），4.46B + 无独立动作头：位置逐维 action encoder 把完整 D 维动作投进隐藏空间成 1 个连续 latent action token（占 4.46B 的 0.21%）
- 参数量：4.46B（动作接口仅 0.21%，无独立动作生成层）　速度：30 Hz　训练数据：多具身预训练混合 146,433 episodes / 80.2M 帧，五个来源（AgiBotWorld-Alpha、DROID 30Hz 对齐、RoboMIND Franka/AgileX/FR3）
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.07513> · <https://github.com/lose4578/Concertina>

正文核对：
- **params** — “Active action projections account for only 0.21% of parameters in the 4.46B model with zero separate action-generator layers”
- **backbone** — “Concertina initializes F_ from BARD-VL ( Chen et al., 2026 ) , reusing its masked blockwise corrupt-and-reconstruct operator”
- **actionHead** — “a lightweight position-wise action encoder maps the complete D -dimensional action vector into a single continuous latent action token”
- **training.data** — “Multi-embodiment pretraining dataset mixture totaling 146,433 episodes and 80.2M frames across five robot manipulation sources.”
- **training.compute** — “8 GPUs; global batch size 1,536 (192/GPU) for pretraining and CALVIN finetuning; global batch size 448 (56/GPU) for LIBERO finetuning”
- **perf.controlHz** — “the robot executes one coherent K=10 action block ( H_exec=10 , corresponding to 0.33s at 30Hz )”
- **benchmarks.LIBERO** — “Concertina achieves 98.15% average success on regular LIBERO, 85.9% on the 10,030-task LIBERO-Plus benchmark”
- **benchmarks.CALVIN** — “Concertina reaches an average completed chain length of 4.142 across 1,000 chains, achieving 98.6% SR@1 and 93.8% SR@2”
- **links.github** — “https://github.com/lose4578/Concertina”
- **links.hf** — “https://huggingface.co/collections/Traly/concertina”
- **links.github** — “「注」https://github.com/lose4578/Concertina（来自 arXiv HTML 页面的代码链接，不在正文文本中）”

### DASH（`dash`）

- 论文：https://arxiv.org/abs/2611.11854
- 机构 / 发布：XPENG Robotics（小鹏机器人） · 2026-11
- 框架：Qwen3.5-0.8B / Qwen3-VL-2B/4B/8B（慢系统 VLM，冻结） + 12 层、1024 宽 DiT + ResNet-152 视觉编码器，4 步 flow matching
- 参数量：0.8B–8B（VLM 主干）；动作头为 12 层 / 1024 宽 DiT　速度：20 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2611.11854>

正文核对：
- **params** — “The backbone is Qwen3.5-0.8B or Qwen3-VL-2B/4B/8B; the action head is the 12-layer, 1024-wide DiT with ResNet-152 and 4-step flow matching.”
- **controlHz** — “whereas DASH holds 20  Hz at every size”
- **architecture** — “DASH splits the policy into a slow vision-language model (System 2) and a fast flow-matching action head (System 1)”
- **benchmark** — “with the largest gain and the highest success ( 69.5% ) at 4B, the sweet spot of this suite.”
- **benchmark** — “DASH succeeds in 23/24 pick-and-place trials against 16/24 for the synchronous pipeline.”
- **controlHz** — “DASH holds a 50  ms action path and 20  Hz”

### SANA-Robot（`sana-robot`）

- 论文：https://arxiv.org/abs/2611.28943
- 机构 / 发布：NVIDIA · 2026-11
- 框架：Sana-Video 2 混合线性扩散 Transformer（8 组 GDN 线性注意力 + softmax 交替） + 同一扩散 Transformer 联合生成未来视频与动作，按动作块自回归写入记忆
- 参数量：4.5B（SANA-Robot-AR）　速度：30 Hz　训练数据：23.8K 原始小时 → 19.4K 过滤小时、1.33 亿训练 chunk（真机遥操作 + 人类视频 + 仿真）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-ND 4.0
- 来源：<https://arxiv.org/abs/2611.28943>

正文核对：
- **params** — “A request runs K denoising steps of the 4.5B-parameter backbone, plus the prefill”
- **controlHz** — “achieves closed-loop, real-time asynchronous robot control at 30 Hz on edge devices”
- **controlHz** — “In real-world deployment, SANA-Robot takes 135 ms per action chunk on an RTX 5090 with FP8 GEMMs and 115 ms with NVFP4 GEMMs”
- **benchmark** — “On LIBERO-Plus ( Table 5 ), SANA-Robot-AR succeeds in 94.0% of all perturbed episodes”
- **benchmark** — “On LIBERO-Pro ( Table 7 ), it achieves the best average, 68.1% against 64.0% for the next best method”
- **benchmark** — “On LIBERO-Max ( Table 7 ), it achieves the highest success rate in both the base (88.3%) and the dynamic rollouts (76.1%)”
- **benchmark** — “SANA-Robot-AR | 
 91.8 | 
 73.3 | 
 82.6 |”
- **benchmark** — “SANA-Robot-AR achieves the best average among them, 34.31 / 27.09%.”
- **trainingData** — “From 23.8K raw hours, the pipeline produces 19.4K filtered hours and 133M training chunks”
- **compute** — “The base model is trained with a global batch size of 4,096 on 64 GB300 GPUs.”

### LeanWAM（`leanwam`）

- 论文：https://arxiv.org/abs/2611.31740
- 机构 / 发布：University of Michigan · 2026-11
- 框架：预训练视频模型（World Expert 输入 DINOv3 特征）+ 视觉语言主干，推理时不再跑视频模型 + Action Expert，10 步去噪输出 16 步动作块、执行其中 10 步
- 参数量：1.4B（部署策略）　速度：未公开　训练数据：只用基准演示：LIBERO + RoboTwin 2.0 十个任务（5,338 条 / 1,161,718 帧），无大规模具身预训练
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2611.31740>

正文核对：
- **params** — “With 1.4B parameters and no large-scale embodied pretraining, LeanWAM outperforms strong vision-language-action (VLA) and WAM baselines”
- **benchmark** — “LeanWAM reaches 98.4% average success, the highest in Table 1 , without large-scale embodied pretraining.”
- **benchmark** — “LeanWAM (ours) | 
 1.4B | 
 ✗ | 
 25.1 | 
 90.9 | 
 61.8 | 
 81.3 | 
 96.4 | 
 88.4 | 
 97.1 | 
 79.8 | 
 84.6 |”
- **benchmark** — “LeanWAM (ours) | 
 93.9 | 
 92.3 | 
 93.1 |”
- **latency** — “LeanWAM achieves the lowest latency in this comparison at 25.1 ms per action chunk.”
- **compute** — “Both stages of LeanWAM are trained on a single node with 8 NVIDIA A100 GPUs (80 GB)”
- **trainingData** — “which leaves 5,338 demonstrations with 1,161,718 frames, and train a single model on all 10 tasks.”

### TurboWAM（`turbowam`）

- 论文：https://arxiv.org/abs/2610.33941
- 机构 / 发布：Huawei Noah's Ark Lab · 2026-11
- 框架：Wan2.2-5B 预训练视频世界模型（VAE + 世界模型）+ T5 文本编码器 + 单 DiT-block 动作头，动作块长度 H=32
- 参数量：未公开　速度：未公开　训练数据：LIBERO 四个 suite 各 500 条演示；RoboTwin 2.0 2,500 条干净 + 25,000 条随机化演示
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2610.33941>

正文核对：
- **backbone** — “We adopt the VAE and video world model from the pretrained Wan2.2-5B [ 20 ] and employ T5 [ 19 ] as the text encoder.”
- **benchmark** — “on LIBERO, TurboWAM achieves the best average success rate of 99.0% and provides 6.8 x /1.5 x inference speedups over Fast-WAM/Faster-WAM.”
- **benchmark** — “TurboWAM (ours) | 
 ✗ | 
 99.4 | 
 99.8 | 
 98.6 | 
 98.0 | 
 99.0 | 
 49.7 | 
 90.4 | 
 90.5 | 
 90.5 | 
 47.1 |”
- **compute** — “We train TurboWAM for 10 epochs on LIBERO and 5 epochs on RoboTwin2.0 with 4 GPUs.”
- **trainingData** — “we train TurboWAM using 2,500 demonstrations from clean scenes and 25,000 demonstrations from randomized scenes across all 50 tasks”
- **site** — “https://turbowam.github.io/”

### DFM-WAM（`dfm-wam`）

- 论文：https://arxiv.org/abs/2611.39651
- 机构 / 发布：Shanghai Jiao Tong University · 2026-11
- 框架：URSA-1.7B 离散视频主干（FSQ 视觉 token，离散 flow matching） + 0.6B DFM Action Expert，在量化动作 bin 上做离散 flow matching
- 参数量：2.3B（1.7B 视频专家 + 0.6B 动作专家）　速度：未公开　训练数据：约 8,800 小时；2.61 亿机器人训练窗口 + 2.97 亿纯视频窗口（InternData-A1 / AgiBot World / EgoDex / RoboMIND / DROID / Bridge 等）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2611.39651>

正文核对：
- **params** — “a compact 2.3B model pairing a 1.7B Discrete Flow Matching (DFM) Video Expert with a 0.6B DFM Action Expert”
- **benchmark** — “With only 2.3B parameters, DFM-WAM achieves 95.35% on LIBERO [ 25 ] without embodied pretraining, and scales with embodied pretraining to 91.47% (Full) and 54.74%”
- **benchmark** — “to 99.7% and RoboTwin eight-task success from 83.25% to 92.97%”
- **trainingData** — “The corpus contains 261,397,585 robot training windows and 296,530,527 video-only training windows.”
- **compute** — “Each optimizer step uses a global batch of 1,024, with one microbatch of 32 samples on each of 32 GPUs.”

### WEVO（`wevo`）

- 论文：https://arxiv.org/abs/2611.25251
- 机构 / 发布：Amazon · 2026-11
- 框架：DreamDojo（基于 Cosmos 的动作条件视频世界模型）+ GR00T N1.7 VLA + flow-matching 动作头，输出 H=40 全身目标块
- 参数量：2B（沿用 DreamDojo 2B_G1_post-train 权重）　速度：20 Hz　训练数据：LEGS 仿真每任务 200 条合成示教 + 500 条 play 轨迹（11 小时）+ 每任务 20 条真机自主 rollout
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2611.25251>

正文核对：
- **params** — “We initialize from DreamDojo’s released 2B_G1_post-train checkpoint [ 41 ] and train in two stages.”
- **controlHz** — “the WM is fine-tuned at 10  fps, whereas policy targets are executed at 20  Hz”
- **benchmarks** — “video WM RL raises mean success from 23.3% to 75.0% , compared with 48.3% for real robot RL”
- **actionHead** — “A flow-matching action head generates an action chunk by integrating a learned velocity field”
- **compute** — “Training takes 3.5 hours on 8 NVIDIA H100 GPUs.”
- **hzNote** — “Within each target interval, this feedback loop runs at 50  Hz”
- **org** — “Affiliation: Amazon  Stanford University  The University of Texas at Austin”
- **license** — “License: CC BY 4.0”

### La-JEPA（`la-jepa`）

- 论文：https://arxiv.org/abs/2611.08156
- 机构 / 发布：Huawei Technologies · 2026-11
- 框架：冻结 V-JEPA 2.1 ViT-L 特征编码器（不用 VLM/视频生成主干） + Action DiT，flow matching 去噪动作块（LIBERO 执行 10 个，RoboTwin 24 个）
- 参数量：0.10B / 0.34B / 1.14B（S/B/L 可训练），XL 2.14B　速度：未公开　训练数据：目标示教为主：LIBERO、LIBERO-Plus、RoboTwin 2.0，加真机 4 任务各 100 条（10 Hz 采集）
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.08156> · <https://github.com/mt-clemente/lajepa>

正文核对：
- **params** — “which correspond to 0.10, 0.34, and 1.14 B trainable parameters respectively”
- **benchmarks** — “and success increases monotonically from S to a 2.1B-parameter XL, which reaches the highest mean among policies without embodied pretraining (93.7, against 93.4 for ImageWAM)”
- **benchmarks** — “La-JEPA L (ours) | 
 scratch | 
 1.14 | 
 1.78 | 
 98.1 | 
 88.0 | 
 84.1 |”
- **hzNote** — “Table 16: Policy-call latency (ms): batch size one, median of 100 calls after 20 warm-ups on one consumer GPU.”
- **architecture** — “The model is made of two diffusion transformers (DiTs)”
- **org** — “Affiliation: Huawei Technologies Ltd.  University of Toronto  McGill University”
- **code** — “is available at https://github.com/mt-clemente/lajepa”
- **data** — “We record camera observations, robot state, end-effector pose, and gripper state at 10 Hz, collecting 100 demonstrations per task”

### RoMA（`roma`）

- 论文：https://arxiv.org/abs/2611.41797
- 机构 / 发布：S-Lab, Nanyang Technological University · 2026-11
- 框架：Qwen3.8-27B（视觉编码器冻结），VLM 以代码方式输出 Cartesian 原始动作 + 无独立动作头：每轮以文本推理 + 2D 定位 + 标定射线几何直接产出动作
- 参数量：27B　速度：未公开　训练数据：5000 个 VLM 自建仿真环境（自动成功校验），零外部机器人数据与人类示教
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.41797> · <https://github.com/vlm-as-policy/RoMA>

正文核对：
- **params** — “RoMA-27B is an end-to-end robot manipulation policy post-trained from Qwen3.8-27B [51] inside”
- **benchmarks** — “100 to 5,000 environments lifts LIBERO-Pro success from 11.07% to 56.07%, with Spatial”
- **benchmarks** — “RoMA-27B achieves the highest overall success at 39.3% and a 53.0 Score, outperforming both”
- **benchmarks** — “In the real world, it achieves 76.7% success”
- **hzNote** — “turn inference latency to 4.75 s, an 8.9× speedup over PEAR-27B (Table 6), which is sufficient”
- **code** — “https://github.com/vlm-as-policy/RoMA”
- **weights** — “https://huggingface.co/collections/h-siyuan/roma”
- **org** — “S-Lab, Nanyang Technological University”

### CoDex（`codex`）

- 论文：https://arxiv.org/abs/2611.37396
- 机构 / 发布：University of Waterloo · 2026-11
- 框架：冻结视觉与视觉语言编码器（正文未指明具体 VLM 型号） + 左右臂各自 DiT 扩散策略，输出动作块并做 real-time chunking
- 参数量：未公开　速度：未公开　训练数据：RoboTwin 2.0 的 15 个双臂任务示教，OOD 场景（未见摆放/光照/背景）评测
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.37396>

正文核对：
- **benchmarks** — “CoDex averages 79% , level with pi_0.5 ( 80% ) and slightly behind DM0.5 ( 87% )”
- **architecture** — “Separate left-arm and right-arm conditioners and denoisers share no parameters”
- **actionHead** — “Each policy is parameterized as a conditional diffusion model over action chunks of horizon”
- **hzNote** — “Successive chunks are made consistent by real-time chunking [ 24 ]”
- **org** — “N. Sun and R. Firoozi are with the University of Waterloo, Waterloo, ON, Canada”

### LingBot-Touch（`lingbot-touch`）

- 论文：https://arxiv.org/abs/2611.12806
- 机构 / 发布：Robbyant · 2026-11
- 框架：JEPA 式触觉表征：模态专属 tokenizer（压阻/磁/视触觉）+ 共享 Haptic Transformer（HaT，12 层），统一到 canonical fingertip space + 不直接出动作：冻结编码器把 16 帧触觉窗口编码为每手 40 个 token，经可训练 cross-attention readout 线性投影进 Diffusion Policy / π0.5 / LingBot-VLA / T-Rex 的条件输入
- 参数量：21.76M（Small）/ 5.46M（Tiny），含 tokenizer 与共享 HaT 主干，不含预训练 predictor 与下游任务头　速度：未公开　训练数据：约 5,000 小时触觉语料：464K episodes、13.3 亿帧，来自人类触觉手套与遥操作机器人手，覆盖压阻、磁、光学三类传感、24 个任务类别
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2611.12806> · <https://github.com/Robbyant/lingbot-touch>

正文核对：
- **params** — “We pretrain two sizes of the Haptic Transformer: LingBot-Touch-Tiny and LingBot-Touch-Small, with 5.46M and 21.76M parameters, respectively”
- **backbone** — “trained with Tactile-JEPA, a latent-prediction objective adapted to sparse, unlabeled tactile signals”
- **actionHead** — “40 tokens per hand, which are linearly projected to each policy’s conditioning dimension”
- **architecture** — “Tactile-JEPA, a latent-prediction objective adapted to sparse, unlabeled tactile signals through a mask warm-up and layout augmentation”
- **benchmark** — “raise the success rate of Diffusion Policy from 21.6% to 35.6%, of π0.5 from 48.1% to 69.9%, of LingBot-VLA from 48.3% to 73.1%”
- **benchmark** — “reinforcement learning on LingBot-Touch features succeeds on 69% of attempts across twelve dexterous tasks”
- **trainingData** — “5,000 hours of recordings, 464K episodes, and 1.33 billion frames”
- **hz** — “16-frame tactile windows sampled at 30 Hz”
- **code** — “https://github.com/robbyant/lingbot-touch”
- **weights** — “Tiny 与 Small 检查点托管在 HF/ModelScope（robbyant/lingbot-touch-tiny、-small），下载需有该模型仓库权限的账号；LICENSE 为 Apache-2.0（来源：官方仓库 README，非论文正文）”
- **license** — “仓库 LICENSE 徽章 Apache-2.0（来源：官方仓库 README，非论文正文）”
- **data** — “The inference code, a small set of sample tactile recordings, and checkpoints for the Tiny and Small”
- **hz** — “「注」controlHz 记「未公开」——触觉表征模块不闭环控制，正文只给 30 Hz 采样率”

### LingBot-Map 2.0（`lingbot-map-2`）

- 论文：https://arxiv.org/abs/2611.36099
- 机构 / 发布：Robbyant · 2026-11
- 框架：24 层 frame attention / GCA 交替骨干，前 12 层 committed 保持因果、后 12 层 revisable；图像编码器从 LingBot-Vision-L 初始化，patch 16、长边 512 + 无动作输出。输出相机位姿、内参、深度与置信度
- 参数量：未公开　速度：未公开　训练数据：36 个真实与合成数据源（Table 1），覆盖室内房间、室外街道、航拍与物体中心采集，并排除全部评测 benchmark
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 CC BY-NC 4.0
- 来源：<https://arxiv.org/abs/2611.36099> · <https://github.com/Robbyant/lingbot-map-v2>

正文核对：
- **backbone** — “The image encoder is initialized from LingBot-Vision-L[24], whose local geometric representations outperform DINOv3-L[66]under strict pose thresholds”
- **architecture** — “The two modes share identical weights and differ only in the use of causal versus bidirectional attention”
- **hzNote** — “Among causal methods that preserve long-horizon geometry, Ours(Online)runs in real time at 27.51 views/s while achieving 77.28 AUC@30”
- **benchmark** — “nearly halving ATE on VBR from 29.21 m to 17.01 m”
- **benchmark** — “reducing ATE to 4.72 m on VBR, 3.92 m on Oxford Spires, and 9.42 m on KITTI without place retrieval or pose-graph optimization”
- **benchmark** — “Context Reconsolidation more than doubles AUC@5 over the strongest loop-closure competitors on VBR(37.94)and Oxford Spires(74.71), while still leading on KITTI at 41.00”
- **benchmark** — “Consolidating keyframes in a unified world frame online allows Ours(Online)to reach 67.03 F1 on CroCoDL and 94.63 F1 on Oxford Spires”
- **benchmark** — “reconsolidation halves Acc from 0.18 m to 0.09 m to reach 97.71 F1”
- **benchmark** — “edging past pi^3 and DA3 on Tanks and Temples at 93.33 AUC@15 and establishing a clear lead across all 57 Princeton365 scanning sequences with 53.17 AUC@15”
- **params** — “HF 模型卡 robbyant/lingbot-map-v2-base-streaming 的 numParameters 为 1156796676（约 1.16B）（来源：官方仓库，非论文正文）”
- **weights** — “README：Release model weights ✅，HF collection 名为 LingBot-Map-V2「Geometric Streaming Base Model」（来源：官方仓库，非论文正文）”
- **weights** — “「注」已发布的是 geometric streaming base model（不含 GCR 代码路径），因此重固化（Reconsolidation）那一列成绩不能开箱复现；本条目 weights/code 仍判 open（权重与流式代码均可下载）”
- **license** — “README 徽标为 License: CC BY-NC 4.0（来源：官方仓库，非论文正文）”

### LingBot-Navi（`lingbot-navi`）

- 论文：https://arxiv.org/abs/2611.35914
- 机构 / 发布：Robbyant · 2026-11
- 框架：Qwen3.5-4B（40 亿参数视觉语言模型，权重公开）做视觉-语言内核，ViT 冻结 + trajectory decoder 用 learned queries 表示路线位置并以 flow matching 生成场景级路点，再由 local planner 执行；不直接出低层关节指令
- 参数量：4B（Qwen3.5-4B 骨干）　速度：未公开　训练数据：511 个实采场景 / 7 个域 / 超 103,000 m² 可通行面积，36 个场景留作评测；单次训练提供 53,855 个物体实例、7,396,283 个候选相机位姿、139,663 个探索起点
- 开源：权重 open / 代码 open / 数据 open / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2611.35914> · <https://github.com/Robbyant/lingbot-navi>

正文核对：
- **params** — “Qwen3.5-4B , a four-billion-parameter vision-language model(VLM)with publicly available weights”
- **actionHead** — “We use flow matching for scene-level routes”
- **architecture** — “The spatial memory encoder processes surface tokens, the vision-language decoder processes the request and its images”
- **trainingData** — “we collect a dataset comprising 511 captured scenes across seven domains, covering over 103,000 m 2 of mapped free floor area”
- **benchmark** — “With simulator geometry, LingBot-Navi reaches 68.60% SR and 38.04% SPL. Its SR exceeds MSGNav’s by 10.36 percentage points on this subset”
- **benchmark** — “LingBot-Navi has higher SR than GPT-6 Astra(56.09% versus 51.97%), and GPT-6 Astra has higher SPL(39.28% versus 28.98%”
- **benchmark** — “LingBot-Navi reaches 47.78% SR on the subset and 47.76% on the full split”
- **benchmark** — “With the same sensor inputs, LingBot-Navi reaches 30.65% SR and 15.73%”
- **hzNote** — “encoding 18,846 points in three blocks took 3.002 s on a Jetson Thor(T5000)and 1.859 s on an RTX A6000”
- **weights** — “README News：2026-11-26 First public release of LingBot-Navi, including the inference code, model weights, and dataset；Model 页 robbyant/lingbot-navi（来源：官方仓库，非论文正文）”

### Being-M0.7（`being-m07`）

- 论文：https://arxiv.org/abs/2610.11283
- 机构 / 发布：BeingBeyond Team · 2026-10
- 框架：视频-运动先验模型（30 层 / d=768 / 24 头，MoT 双流）+ DINO、DistilBERT 冻结编码器 + 未来条件化动作专家（30 层 / d=1024 / 32 头，flow matching）
- 参数量：未公开　速度：50 Hz　训练数据：超过 10,000 小时人类中心原始数据（Ego4D、Xperience、Nymeria、Bones-SEED、SnapMoGen、HumanML3D、Lafan1 等）+ 自采 G1 遥操作多任务轨迹
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2610.11283>

正文核对：
- **framework.backbone** — “Transformer layers 30 Hidden width 768 Attention heads 24”
- **framework.actionHead** — “Action Expert Transformer layers 30 Hidden width 1024 Attention heads 32”
- **perf.controlHz** — “Command-execution interval / rate 0.02 s / 50 Hz”
- **perf.benchmarks.SIMPLE** — “128/180 successes ( 71.1% )”
- **perf.benchmarks.真机** — “achieves 13/15 successful trials ( 86.7% )”
- **training.data** — “more than 10,000 hours of raw human-centric data”
- **training.compute** — “Effective batch sizes include all eight GPUs”

### E0.5（`e0.5`）

- 论文：https://arxiv.org/abs/2610.36011
- 机构 / 发布：未公开 · 2026-10
- 框架：VGGT-Omega（预训练 3D 基础模型，作主干的几何表示） + WAN2.2 DiT 结构的 action expert（hidden 1024）+ flow-matching；另有原生几何头预测未来深度/点图/相机参数
- 参数量：2.32B（policy core）　速度：未公开　训练数据：AgiBotWorld-Beta 上 160,010 条轨迹 / 177 个任务，约 2,645.64 小时（30 Hz 采样、285,728,736 同步时间步）；深度伪标签用 Depth Anything 3
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2610.36011>

正文核对：
- **params** — “Despite its comparatively small 2.32B-parameter policy core and the absence of embodied-data pretraining, E0.5 achieves 89.90% and 50.09% success rates”
- **backbone** — “Our implementation uses VGGT-Omega ( Wang et al., 2026a ) as an example of a pretrained 3D foundation model.”
- **actionHead** — “The action expert follows the DiT architecture of WAN2.2 ( Team Wan et al., 2025 ) , with the hidden dimension reduced to 1024.”
- **architecture** — “VGGT-Omega and the action expert are coupled through a mixture-of-transformers (MoT) architecture”
- **training.data** — “the training corpus contains 160,010 trajectories spanning 177 tasks, corresponding to approximately 2,645.64 hours of robot demonstrations”
- **training.data.steps** — “285,728,736 synchronized time steps”
- **training.compute** — “Training uses 7 servers, each equipped with eight PRO6000 GPUs with 96 GB of memory, for a total of 56 GPUs.”
- **perf.inference** — “At inference time, we use 10 denoising steps with a classifier-free guidance (CFG) scale of 1.0.”
- **benchmarks.robotwin** — “E0.5 achieves 89.90% and 50.09% success rates in the Clean and Randomized settings, respectively”
- **benchmarks.piper.id** — “robot-pretrained E0.5 achieves 100% mouse-placement SR on both platforms”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **released** — “arXiv:2610.36011v1 [cs.RO] 26 Oct 2026”

### GreenWAM（`greenwam`）

- 论文：https://arxiv.org/abs/2610.18774
- 机构 / 发布：Brain Team, Sber Robotics Center · 2026-10
- 框架：Cosmos 3 Edge 4B（MoT 的 reasoner + generator 双塔，因果视频 VAE，rectified flow） + 从 generator 上拆出的 action expert（共享动作投影，79 个解剖槽位，腿/躯干/头/臂/手指）
- 参数量：4B　速度：28.3 Hz　训练数据：20 个机器人族的公开数据合成语料，单一族最大占比 15%（Cosmos 3 为 81% 来自 AgiBot World）；79 个解剖槽位；单目或三路同步相机
- 开源：权重 partial / 代码 partial / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2610.18774>

正文核对：
- **params** — “We initialize GreenWAM from the released Cosmos 3 Edge 4B checkpoint [58].”
- **backbone** — “backbone (Figure 3) couples a reasoner and a generator, with a causal video VAE and rectified-flow train”
- **actionHead** — “a policy is obtained by splitting an action expert off this genera”
- **architecture** — “GreenWAM maps the states of different robots into shared anatomical coordinates and trains one generator”
- **architecture.slots** — “its 79 anatomical slots cover legs, base, torso, head, arm joints and finger joints”
- **training.data** — “Cartesian states of 20 robot families, with the joints in a shared anatomical action space.”
- **training.compute** — “training runs on 64 H100 GPUs with a global batch of 256 examples”
- **training.compute.steps** — “36 500 optimizer steps”
- **perf.controlHz** — “+ distillation 35.4 28.3 ×12.32”
- **perf.controlHz.latency** — “the distilled policy answers in 35.4 ms, 3.8 times faster than the optimized teacher and 12.3 times faster”
- **benchmarks.robotwin** — “Our RoboTwin policy reaches 86.98% clean and 48.10% randomized success, averaging 67.54%, over 50”
- **benchmarks.libero** — “enters through the same interface and reaches 4.64 on CALVIN and 97.4% on LIBERO.”
- **benchmarks.humanoid** — “GreenWAM succeeds in 95.6% of ID and 84.0% of OOD trials”
- **openness.release** — “We release the weights of the RoboTwin 2.0, LIBERO and CALVIN policies and of the WorldArena”
- **org** — “Brain Team, Sber Robotics Center”
- **openness** — “「注」论文声称开放但未给出仓库/权重链接，降级为 partial”

### UniWALM（`uniwalm`）

- 论文：https://arxiv.org/abs/2610.28626
- 机构 / 发布：Amazon · 2026-10
- 框架：Wan2.2 视频主干（与 FastWAM 同主干、同动作专家规模） + 动作 DiT 头，与语言 DiT 头、视频头在同一去噪过程里同步 co-denoise；配 Flow Matching with Correction（FMC）目标
- 参数量：未公开　速度：未公开　训练数据：MolmoSpaces 221K 轨迹混合（15k 步）+ RMBench 官方示教（100k 步 / batch 448）+ 真机三任务示教（每任务 50 demos / 100 rollout episodes）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-ND 4.0
- 来源：<https://arxiv.org/abs/2610.28626>

正文核对：
- **org** — “Rahul Sajnani
 Affiliation: Brown University
 Affiliation: Amazon”
- **backbone** — “UniWALM and FastWAM [ 52 ] share the same Wan2.2 video backbone and action-expert size; UniWALM adds language generation, FMC, LoRA finetuning, and (only for RMBench) the anchor”
- **actionHead** — “The language and action DiT are initialized from scratch.
We turn off video generation during inference, similar to FastWAM, and the language DiT runs synchronously with the”
- **params** — “These gains come from merely adding a 0.5B-parameter language expert.
The language decoding paradigm (AR vs.”
- **data** — “15k steps on the 221K-trajectory MolmoSpaces mixture (the ablation in Tab. 4 uses a 38K Pick&Place subset).
Our model generates 64 language tokens for each diffusion forward”
- **compute** — “on 12 H200 nodes with 8 gpus each for 44 hours.
We use an image resolution of 224 x 448 for simulator (two views) and 224 x 672 (three views) for real world experiments.
The”
- **benchmarks** — “UniWALM (Ours) 
 Video 
 49.2 +- 3.10 
 51.0 +- 3.10 
 68.0 +- 2.89 
 70.8 +- 2.81 
 38.8 +- 3.02”
- **benchmarks** — “UniWALM reaches 34.5% without pretrained language or reasoning model, improving over same-backbone FastWAM (13.3%) by +21.2 points and above Mem-0’s keyframe-equipped setup”
- **benchmarks** — “UniWALM (Ours) 
 95.0 [85, 100] 
 50.0 [30, 70] 
 61.1 [39.6, 82.6] 
 68.7 [56.8, 80.6]”
- **released** — “arXiv:2610.28626v1 [cs.RO] 20 Oct 2026
 UniWALM: Unified World Action Language Model for Embodied Robot Control
 Rahul Sajnani
 Affiliation: Brown University
 Affiliation: Amazon”
- **license** — “License: CC BY-NC-ND 4.0
arXiv:2610.28626v1 [cs.RO] 20 Oct 2026
 UniWALM: Unified World Action Language Model for Embodied Robot Control
 Rahul Sajnani
 Affiliation: Brown”

### LAW（`law`）

- 论文：https://arxiv.org/abs/2610.23334
- 机构 / 发布：北京大学（Peking University） · 2026-10
- 框架：Fast-WAM 世界动作模型骨干（可换 OpenWAM-α）+ 2B 冻结 VLM 骨干（LoRA 角色专家） + MoTE-WAM：视频/动作共享专家 + 模态私有专家，联合扩散生成动作块
- 参数量：2B（VLM 部分）　速度：未公开　训练数据：RoboTwin 50 任务（每任务 50 clean + 500 随机化示教）+ RoboDojo 3,500 条轨迹 + 真机 3 任务各 300 条遥操轨迹
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 CC BY-NC-SA 4.0
- 来源：<https://arxiv.org/abs/2610.23334> · <https://github.com/hey-cjj/LAW>

正文核对：
- **params** — “Despite having only 2B parameters, our VLM also outperforms variants using Embodied-R1.5 and GPT-5.5 High.”
- **architecture** — “The LAW agent uses a hybrid-expert VLM with role-selected planner, state, and value experts on a shared frozen backbone.”
- **actionHead** — “Within the world-action model, Mixture-of-Transformer Experts integrates modality-specific and shared computation for joint video–action modeling.”
- **hzNote** — “The LAW agent coordinates planning, action selection, and execution monitoring at different frequencies, using feedback to continue or switch subtasks.”
- **benchmarks** — “LAW achieves 94.21% average success across 50 RoboTwin tasks. Replacing the WAM backbone with OpenWAM- alpha further raises the average success rate to 95.56%”
- **benchmarks** — “On three long-horizon real-robot tasks, LAW achieves 65% average success, compared with 28.33% for pi_0.5 and 25% for Fast-WAM.”
- **data** — “its public Aloha-AgileX release provides 50 clean and 500 domain-randomized demonstrations per task”
- **data** — “The official RoboDojo training release contains 3,500 trajectories across 35 task directories”
- **data** — “we collect 300 teleoperated trajectories per task on the AgileX Cobot Magic platform, totaling 900 trajectories”
- **org** — “1 State Key Laboratory of Multimedia Information Processing, School of Computer Science, Peking University”
- **license** — “License: CC BY-NC-SA 4.0”
- **links** — “Webpage: https://hey-cjj.github.io/LAW-project/ Code: https://github.com/hey-cjj/LAW”

### SmolVLA-MoE（`smolvla-moe`）

- 论文：https://arxiv.org/abs/2610.30732
- 机构 / 发布：Huazhong Agricultural University · 2026-10
- 框架：SmolVLM2-500M（SigLIP 视觉编码器 + 语言模型，训练时冻结） + MoE 动作专家：每层 dense FFN 换成 4 个路由专家 + 共享专家 + token 级 router（top-1 激活），flow matching 10 步
- 参数量：500M 激活（含冻结 VLM 骨干）　速度：未公开　训练数据：LIBERO 四个 suite（Spatial / Object / Goal / LIBERO-10），每任务 10 rollouts 评测
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2610.30732> · <https://github.com/dudu435/smolvla-moe>

正文核对：
- **params** — “with a total activated parameter count of 500M including the frozen VLM backbone”
- **params.total** — “benefiting from the multi-expert representational capacity provided by 800M total stored parameters”
- **framework.architecture** — “SmolVLA-MoE replaces dense FFN layers with multiple parallel expert FFNs and a token-level router”
- **benchmarks.LIBERO** — “SmolVLA-MoE achieves an average success rate of 84.25% across all four suites, outperforming the dense baseline SmolVLA (82.75%)”
- **benchmarks.LIBERO-per-suite** — “SmolVLA-MoE matches SmolVLA on Spatial (87%) and Object (93%), while achieving a 5 percentage point improvement on Goal”
- **benchmarks.LIBERO-10** — “and a 2 percentage point gain on LIBERO-10 (63% 65%)”
- **controlHz** — “while maintaining comparable inference efficiency”
- **training.data** — “We evaluate SmolVLA-MoE on the LIBERO benchmark [ 19 ] , which provides four task suites (Spatial, Object, Goal, and LIBERO-10)”
- **training.compute** — “All experiments are conducted on a single NVIDIA RTX 4090 GPU (24GB VRAM).”
- **openness.code** — “Our code is publicly available at https://github.com/dudu435/smolvla-moe .”
- **org** — “College of Informatics, Huazhong Agricultural University”
- **released** — “arXiv:2610.30732v1 [cs.CV] 22 Oct 2026”
- **openness.license** — “License: arXiv.org perpetual non-exclusive license”
- **links.github** — “「注」论文写 "our code is publicly available at https://github.com/dudu435/smolvla-moe"，但该 URL 在核对时返回 404，故 code 记为 partial”

### RynnVLA-Latent（`rynnvla-latent`）

- 论文：https://arxiv.org/abs/2610.34356
- 机构 / 发布：CUHK（Hong Kong Embodied AI Lab）+ Alibaba DAMO Academy · 2026-10
- 框架：RynnBrain VLM（2B/4B 两档，Mixture-of-Transformers 双流） + 窄宽 flow-matching action expert（与 VLM 同深、d_model=768、d_ff=2752）
- 参数量：2.51B / 5.04B（VLM 2.13B / 4.44B + 动作专家 0.38B / 0.60B）　速度：未公开　训练数据：25 个视频源约 30.1K 小时 / 3.057B 帧，产出 745.52M latent-action 描述子；后训练再加目标机器人示教与本体感知
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2610.34356> · <https://github.com/alibaba-damo-academy/RynnVLA-Latent>

正文核对：
- **params** — “RynnVLA-Latent-4B 36 2560 4.44 B 768 0.60 B 5.04 B”
- **params.twoVariants** — “We instantiate RynnVLA-Latent with 2B and 4B VLM backbones while keeping the action expert narrow.”
- **backbone** — “The VLM backbone is RynnBrain ( Li et al., 2026a ) .”
- **actionHead** — “The action expert is a randomly initialized transformer stream with the same depth as the VLM but a smaller hidden width.”
- **actionHead.width** — “The action expert matches the VLM depth but uses a smaller width ( d_model=768 , d_ff=2752 )”
- **architecture** — “RynnVLA-Latent adopts a Mixture-of-Transformers (MoT) architecture ( Liang et al., 2024 ) that couples a pretrained vision-language model with a narrow action expert.”
- **training.data** — “We apply RynnLAM to 30.1K hours of human, robot, and simulation videos, producing 745.52M latent-action descriptors.”
- **training.data.corpus** — “The corpus contains approximately 30.1K hours and 3.057B frames and yields 745.52M latent-action descriptors.”
- **perf.controlHz** — “This evaluation measures closed-loop task success; inference speed is not an evaluation metric.”
- **benchmarks.LIBERO** — “The resulting 4B policy achieves 98.8% success on LIBERO, 84.7% on LIBERO-Plus without benchmark-specific adaptation”
- **benchmarks.VLABench** — “51.9% average success across five VLABench tracks”
- **benchmarks.RoboTwin** — “88.6% average success on the RoboTwin 2.0 bimanual benchmark”
- **org** — “Affiliation: Hong Kong Embodied AI Lab,”
- **org.coAffiliation** — “Affiliation: DAMO Academy, Alibaba Group,”
- **links.github** — “https://github.com/alibaba-damo-academy/RynnVLA-Latent”
- **links.hf** — “https://huggingface.co/collections/Alibaba-DAMO-Academy/rynnvla-latent”

### NestedVLA（`nestedvla`）

- 论文：https://arxiv.org/abs/2610.23271
- 机构 / 发布：The Hong Kong Polytechnic University · 2026-10
- 框架：π0.5（PaliGemma VLM 半 3.21B + 0.40B 动作专家），冻结基线；每个任务的 VLM 增量单独存为 1-bit top-10% 稀疏 patch + 超网络按任务生成动作专家权重增量（162 个张量、per-task LoRA rank 1024 + 每任务 FC 头）
- 参数量：3.61B（π0.5 基线；超网络可训 430M，三技能总存储 1.5×）　速度：未公开　训练数据：三个经 FlowSDE 强化学习微调的 π0.5 检查点（MetaWorld 32 任务 / ManiSkill 25 任务 / CALVIN），合并时不需要原训练数据
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2610.23271> · <https://github.com/WanyuGroup/NeurIPS2026-NestedVLA>

正文核对：
- **params** — “The total backbone is 3.61 B parameters.”
- **backbone** — “a 3.21 B-parameter VLM half (a PaliGemma backbone with vision tower, language model, and projectors)”
- **actionHead** — “Total trainable params 430 M”
- **actionHead.lora** — “Per-task LoRA rank r 1024”
- **architecture** — “Instead of merging all updates into one checkpoint, a hypernetwork embedded in the VLA generates action-expert weight updates for a selected task.”
- **training.data** — “We evaluate NestedVLA by consolidating three policies fine-tuned with reinforcement learning on MetaWorld, ManiSkill, and CALVIN.”
- **training.compute** — “All experiments fit on a single NVIDIA A6000 GPU (48 GB memory).”
- **training.compute.wallclock** — “NVIDIA A6000 GPU ( 48 GB) at 10 h wall-clock per run”
- **perf.controlHz** — “We report success_once (%) for MetaWorld and ManiSkill, and success_at_end (%) for CALVIN, averaged over 3 evaluation seeds”
- **benchmarks.table** — “NestedVLA 1.5 37.9 87.2 75.0 66.7”
- **benchmarks.avg** — “attains an average success rate of 66.7%”
- **benchmarks.ManiSkill** — “On ManiSkill , the multi-task hypernetwork reaches 87.2%”
- **benchmarks.CALVIN** — “NestedVLA reaches 75.0% success_at_end”
- **links.github** — “Code is available at https://github.com/WanyuGroup/NeurIPS2026-NestedVLA”

### Spark-0（`spark-0`）

- 论文：https://arxiv.org/abs/2610.22342
- 机构 / 发布：Xspark AI · 2026-10
- 框架：Qwen3-VL-4B-Instruct（FlashAttention-2）；预训练另有冻结 Depth-Anything-3 几何教师提供 patch 特征 + 36 层 DiT 动作专家（width 1024、16 头、64 个 action query），逐层 cross-attend VLM 特征，flow matching 出 H=50 动作块
- 参数量：未公开　速度：未公开　训练数据：HumanTouch：1,000 小时全掌触觉人类操作（100+ 任务、32 名操作者、60 Hz 同步）＋自视角视频、机器人数据与仿真
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2610.22342> · <https://github.com/XsparkAI/Spark-0>

正文核对：
- **params** — “Qwen3-VL-4B-Instruct; FlashAttention-2”
- **backbone** — “It pairs Qwen3-VL-4B with a layerwise flow-matching action expert”
- **actionHead** — “The action expert has L=36 DiT blocks of width 1024 , matching the VLM”
- **architecture** — “In parallel, a tactile pathway encodes regional force histories and 3D taxel states to condition the action expert.”
- **architecture.trainOnly** — “these objectives are removed at inference”
- **training.data** — “we build HumanTouch , a 1,000 -hour dataset of full-hand tactile human manipulation, and pretrain Spark-0 on it together with egocentric video, robot data, and simulation.”
- **training.compute** — “Training uses 12 nodes with 8 GPUs each.”
- **perf.controlHz** — “tracking, and head and wrist cameras synchronized at 60 Hz.”
- **benchmarks.SparkArena-Sim** — “Spark-0 reaches 36.86% success and a 39.74 completion score”
- **benchmarks.EgoHumanoid** — “with an overall mean of 71.72%”
- **benchmarks.SparkArena-Real** — “Spark-0 reaches 52.00% success”
- **links.github** — “https://github.com/XsparkAI/Spark-0”
- **openness.weights** — “「注」<a href="https://huggingface.co/TianxingChen/Spark-0">[Checkpoint]</a> （来源：官方仓库/模型卡，非论文正文）”

### HAF-VLA（`haf-vla`）

- 论文：https://arxiv.org/abs/2610.26584
- 机构 / 发布：Peking University · 2026-10
- 框架：PaliGemma（语言主干除 LoRA 外冻结，LoRA r=16/alpha=16，视觉编码器不冻结）＋gemma_300m 动作专家 + π0.5 式 flow-matching action expert，改成三阶段分层去噪（腿+头 → 腰 → 手臂+手），每阶段 10 步去噪，跨阶段 KV-cache 条件
- 参数量：未公开　速度：未公开　训练数据：Tian Gong 3.0 / 2.0 人形真机同构遥操作，每任务 120 条示教；6 个主任务 + Box Carry 消融任务
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2610.26584>

正文核对：
- **params** — “The action expert uses the gemma_300m variant and remains trainable.”
- **backbone** — “The original weights of the PaliGemma language backbone are frozen except for the LoRA parameters.”
- **actionHead** — “The action expert uses the gemma_300m variant and remains trainable.”
- **architecture** — “HAF-VLA progressively denoises a shared whole-body action space: first locomotion and head commands, then waist refinement, and finally full-body manipulation.”
- **training.data** — “We collect 120 teleoperated demonstrations for each task.”
- **training.compute** — “Unless otherwise specified, the model is trained for 50k steps with a global batch size of 64.”
- **actionHead.stages** — “HAF-VLA performs three sequential denoising stages with 10 flow-matching steps per stage”
- **perf.controlHz** — “the complete three-stage inference takes approximately 0.12 seconds on a single RTX 5090 GPU, supporting real-time closed-loop humanoid loco-manipulation”
- **perf.hzNote.horizon** — “The robot executes the first 40 steps before the next inference call.”
- **benchmarks.avg** — “Average 68.3 53.3 37.8 25.0 25.6”
- **benchmarks.avgNarrative** — “achieves the best or tied-best normalized score on all six tasks”
- **benchmarks.BoxTransfer** — “Box Transfer 80 [49, 94]”

### Movens-Zero（`movens-zero`）

- 论文：https://arxiv.org/abs/2610.41877
- 机构 / 发布：Zhejiang University · 2026-10
- 框架：Qwen2.5-Omni-3B 全模态编码器（冻结，条件 token 预计算） + flow-matching 动作专家：S 64.2M / M 187.9M / L 500.1M / XL 910.5M
- 参数量：0.06B–0.91B（动作专家）+ 3B 主干　速度：50 Hz　训练数据：Movens-5M：1500 万条人体动作、500 万条可执行人形动作，>10000 小时，配文本/视频/语音/音乐
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2610.41877>

正文核对：
- **params** — “We train four action-expert variants—S (64.2M), M (187.9M), L (500.1M), and XL (910.5M)—on the full Movens-5M training set”
- **controlHz** — “with 50 Hz control and four 0.005 s MuJoCo substeps”
- **hzNote** — “Execute / overlap | 
 20 / 10 frames | 
 0.4 / 0.2 s”
- **benchmarks** — “it achieves a text-conditioned R@3 of 62.57% (Table 3 )”
- **benchmarks** — “achieves a speech-conditioned R@3 of 74.30%, exceeding the strongest baseline by 11.90 percentage points”
- **backbone** — “We initialize E_psi from Qwen2.5-Omni-3B”
- **benchmarks** — “and Tracking Score increases from 0.18 to 0.72”
- **org** — “Zhejiang University  2  Unitree Robotics”
- **data** — “It contains 15 million human-motion sequences and 5 million physically executable humanoid-motion sequences spanning over 10,000 hours”
- **license** — “License: CC BY 4.0”

### Rho（`rho`）

- 论文：https://arxiv.org/abs/2609.38164
- 机构 / 发布：Microsoft Research · 2026-09
- 框架：物理接地 Phi-family 骨干：SigLIP 2 视觉编码器 + 32 层、宽 3,072 的语言解码器（32 query heads / 32 KV heads，100,352 token 词表） + flow matching 动作专家：12 个宽 transformer block + grouped-query 自注意力 + 对 VLM 的交叉注意力，10 步 Euler 积分出连续 action chunk，542M 参数
- 参数量：5B（VLM 4.68B + 动作专家 542M）　速度：18 Hz　训练数据：Rho-Tomyum 预训练混合：机器人部分跨十几个单臂/双臂本体（XMI 520 h@30 Hz、YAM Box 1004 h@30 Hz、UR AI Trainer 263 h@50 Hz、FR3 Duo 278 h@30 Hz 等）+ 视觉-语言协同训练数据（RoboPoint / RefSpatial 等 VQA）
- 开源：权重 open / 代码 open / 数据 partial / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2609.38164> · <https://github.com/microsoft/rhobotics>

正文核对：
- **params** — “This report introduces Rho, an open-weights family of 5B-parameter physical AI models for bimanual robotic manipulation”
- **params** — “Full vision-language model 4.68B parameters”
- **params** — “the resulting action expert contains 542 million parameters”
- **backbone** — “Physically grounded Phi-family backbone”
- **actionHead** — “couples it to a flow-matching action expert that generates continuous action chunks”
- **controlHz** — “The execution horizon during evaluation was 1080 steps (60 seconds at 18 Hz)”
- **controlHz** — “The prediction horizon and control frequency are configurable properties of a training recipe rather than fixed architectural constants.”
- **trainingData** — “Its robot-data portion spans more than a dozen single- and dual-arm embodiments”
- **compute** — “The full pretraining run uses 48 NVIDIA B200 GPUs.”
- **benchmark** — “The adapted Rho-base policy reaches 97.9% average success across LIBERO’s 4 task suites”
- **benchmark** — “Rho-base reaches 73.4% average success on RoboEval, outperforming the next-best baseline by 6.3 percentage points”
- **license** — “License: CC BY 4.0”
- **github** — “https://github.com/microsoft/rhobotics”
- **hf** — “https://huggingface.co/collections/microsoft/rho”

### IronMind（`ironmind`）

- 论文：https://arxiv.org/abs/2609.39403
- 机构 / 发布：XPENG Robotics · 2026-09
- 框架：理解专家由预训练 VLM 初始化（论文未点名具体型号）+ 独立参数的流匹配动作专家，共享注意力组成双专家 MoT + 流匹配（flow-matching）动作专家，在相机空间（camera-space）动作表示上解码动作块
- 参数量：未公开　速度：10 Hz　训练数据：预训练语料 >10,000 小时（自我中心人类视频 + 异构机器人数据），不含 IRON-R01 示教；后训练约 40,000 条 IRON-R01 遥操 episode
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2609.39403>

正文核对：
- **org** — “World Model Team
 XPENG Robotics
 Affiliation: 
 Project: https://xpeng-robotics.github.io/ironmind/”
- **backbone** — “Initialized from a pretrained vision-language backbone, the understanding expert processes the head-camera RGB image and the natural-language instruction.”
- **architecture** — “We introduce a dual-expert Mixture-of-Transformers backbone with flow-matching action decoding and explore optional world-prior supervision through future-frame prediction using a”
- **actionHead** — “flow-matching action decoding and explore optional world-prior supervision through future-frame prediction using a video generation model alongside semantic [ Siméoni et al., 2025”
- **data** — “we curate a pretraining corpus totaling more than 10,000 hours of egocentric human video and heterogeneous robot data using rule-based filtering, atomic task re-annotation, and”
- **controlHz** — “with the policy running in closed loop at 10  Hz under contact dynamics and sensor feedback.
 4.3 Pretraining Experience Scaling
 Figure 7: Pretraining data scaling.”
- **benchmarks** — “After post-training, the 10,000-hour model achieves 55.0% success across six out-of-distribution tasks and outperforms the torso-frame baseline ( 55.0% vs. 26.7% ).”
- **released** — “arXiv:2609.39403v1 [cs.RO] 30 Sep 2026
 IronMind: Scaling Humanoid Dexterous Manipulation 
 via Camera-Space Ego-Centric Pretraining
 World Model Team
 XPENG Robotics”
- **site** — “Project: https://xpeng-robotics.github.io/ironmind/ 
 Abstract
 Egocentric human video offers a scalable data source for dexterous manipulation, yet using it to train humanoid”
- **license** — “License: arXiv.org perpetual non-exclusive license
arXiv:2609.39403v1 [cs.RO] 30 Sep 2026
 IronMind: Scaling Humanoid Dexterous Manipulation 
 via Camera-Space Ego-Centric”

### Galaxea G0.5（`galaxea-g0-5`）

- 论文：https://arxiv.org/abs/2608.11739
- 机构 / 发布：Galaxea · 2026-08
- 框架：Qwen3.5 2B 初始化，单个 transformer decoder 同时出 reasoning token 与 action token（同一套权重、同一目标函数） + 自回归动作 token：学习式 VQ tokenizer 把 action chunk 压成离散码，配 active-DoF 预测只给需要动的关节出 token；27 维统一动作空间共享一个输出头
- 参数量：2B　速度：未公开　训练数据：14 个本体（真实+仿真）的机器人预训练混合数据（不含 DROID，DROID 只用于后续后训练）+ 通用 web VQA / 具身 VQA 协同训练 + 多粒度自动标注（Gemini 3 / Doubao Seed 2.0 Pro）+ CoT 监督
- 开源：权重 partial / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-SA 4.0
- 来源：<https://arxiv.org/abs/2608.11739>

正文核对：
- **params** — “Our model is initialized from Qwen3.5 2B [ 30 ]”
- **actionHead** — “A learning-based VQ tokenizer compresses action chunks into compact discrete codes, while active degree-of-freedom prediction avoids spending tokens”
- **architecture** — “a unified model with a single set of weights that generates both reasoning and actions within a single autoregressive token stream”
- **trainingData** — “The robot portion of the pre-training mixture covers 14 embodiments across diverse real-world and simulated robot ontologies.”
- **benchmark** — “98.9% on LIBERO, 93.3% on RoboTwin 2.0, 87.3% on SimplerEnv-Bridge”
- **benchmark** — “82.5% on DROID with environment- and object-level zero-shot transfer, and 76.7% on the R1-Lite and R1-Pro platforms”
- **benchmark** — “the 2025 BEHAVIOR Challenge on 50 long-horizon household mobile manipulation tasks using a generalist policy (31.4% vs. 26.3% for pi_0.5 and 26.1% for the challenge winner)”
- **openness** — “the pretrained backbone we release provides a useful starting point for future work”
- **license** — “License: CC BY-NC-SA 4.0”
- **site** — “https://opengalaxea.github.io/G05/”

### Motus2（`motus2`）

- 论文：https://arxiv.org/abs/2608.30237
- 机构 / 发布：GensPI / Tsinghua University · 2026-08
- 框架：同一套 video–action 骨干从 foundation video diffusion model 初始化（UniDiffuser 式视频-动作联合建模），立体视频 latent 共享时间/垂直坐标、分占水平 RoPE 区间 + 动作 chunk 作为与视频同一骨干的模态直接生成；配轻量 tactile expert 做触觉条件动作细化与触觉预测，滑动窗口/全局自回归/混合工作记忆扩展上下文
- 参数量：未公开　速度：30 Hz　训练数据：自建约 13 万小时第一视角（单目+立体）语料（Egocentric-100K 100,500 h、Egocentric-10K 10,000 h、EgoVerse 1,200 h 等）+ 机器人域中训练数据
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2608.30237>

正文核对：
- **backbone** — “Both stages use the same backbone initialized from a foundation video diffusion model [ 48 ]”
- **architecture** — “Motus2 jointly models executable action chunks, action-conditioned future observations, and task-progress values within a shared-parameter video–action model”
- **architecture** — “The policy proposes candidate action chunks, the simulator predicts their visual consequences, and the evaluator assesses”
- **controlHz** — “At the action rate of 30 Hz, the chunk is divided into eight six-action sub-chunks, each spanning 0.2 seconds”
- **trainingData** — “We construct an approximately 130K-hour egocentric corpus from open-source and procured data”
- **benchmark** — “Motus2 (Midtrain-SFT) further increases the average to 84%, a 33-point gain over Pretrain-SFT”
- **benchmark** — “Motus2 + MBRL + Planning 
 70% 
 80% 
 75.0%”
- **license** — “License: CC BY 4.0”
- **site** — “https://motus-robotics.github.io/motus2”

### RynnBrain 1.1（`rynnbrain-1-1`）

- 论文：https://arxiv.org/abs/2607.17977
- 机构 / 发布：DAMO Academy, Alibaba Group · 2026-07
- 框架：LLM 骨干从 Qwen3.5 变体初始化（2B/9B/122B-A10B 三档），视觉编码器 + VL projector + decoder + flow matching 出 action chunk（32 步）；VLM 与动作 token 在同一 packed 序列里做单流 DiT 去噪，支持 Real-Time Chunking
- 参数量：2B / 9B / 122B-A10B　速度：30 Hz　训练数据：通用 MLLM + 多维认知 + 时空定位 + 3D-grounded + 接触点 + 物理感知规划；VLA 后训练用统一跨本体动作空间数据，真机在 Unitree G1、Astribot-S1、Tianji-Wuji 上采数
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2607.17977> · <https://github.com/alibaba-damo-academy/RynnBrain>

正文核对：
- **params** — “We release RynnBrain 1.1, a new family of embodied foundation models spanning 2B, 9B, and 122B-A10B parameter scales.”
- **backbone** — “large language model (LLM) backbone initialized from Qwen3.5 variants”
- **actionHead** — “A flow matching framework is adopted to predict an action chunk Black et al. [2024] at each step.”
- **actionHead** — “Runs the VLA policy to produce a 32-step action chunk in the standard action space.”
- **controlHz** — “a low-frequency loop (30 Hz) coordinating inference timing, the user interface, and action source switching”
- **controlHz** — “a high-frequency loop (200 Hz) that interpolates the model’s action chunk to the target control frequency”
- **benchmark** — “Its average process score improves from 68.33% to 91.28%, while the average final success rate increases from 60.00% to 86.67%”
- **benchmark** — “VSI-Bench 
 75.0   
 60.9”
- **benchmark** — “our RynnBrain 1.1-122B-A10B surpasses all proprietary models as well as open-source models on VSI-Bench, MMSI, and RefSpatial-Bench”
- **compute** — “performed locally on a workstation equipped with a single NVIDIA GeForce RTX 4090 GPU”
- **trainingData** — “Table 2: Pretraining data mixture for RynnBrain 1.1.”
- **github** — “https://github.com/alibaba-damo-academy/RynnBrain”
- **hf** — “https://huggingface.co/collections/Alibaba-DAMO-Academy/rynnbrain-11”

### WorldBagel（`worldbagel`）

- 论文：https://arxiv.org/abs/2607.03461
- 机构 / 发布：Georgia Institute of Technology · 2026-07
- 框架：BAGEL（两塔 GEN/UND 统一多模态模型） + FFAD 傅里叶特征动作解码器（K=32 个傅里叶带）+ FFAT 动作 tokenizer
- 参数量：未公开　速度：未公开　训练数据：LIBERO、Language Table 与 IsaacSim 里的 Franka 操作环境（多任务 + 跨域实验）
- 开源：权重 partial / 代码 partial / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2607.03461>

正文核对：
- **framework.backbone** — “we introduce WorldBagel , a unified VLAW framework built on BAGEL, a modern multimodal unified model”
- **framework.actionHead** — “FFAD is implemented as a lightweight adapter (33M parameters) on top of the BAGEL backbone”
- **perf.benchmarks.LIBERO** — “reaching an average success rate of 98.0%”
- **training.compute** — “All experiments are performed on 8 x H200 GPUs, while results are averaged over five seeds.”
- **openness.code** — “The code and model checkpoints will become available after acceptance.”

### TurboVLA（`turbovla`）

- 论文：https://arxiv.org/abs/2607.27205
- 机构 / 发布：Huazhong University of Science and Technology · 2026-07
- 框架：视觉：DINOv3 ViT-B（LIBERO，0.2B）/ ViT-L（RoboTwin 2.0，0.4B）；语言：BERT 指令编码器；不用 LLM 主干 + ACT 风格动作块解码器，输出连续动作块（chunk）
- 参数量：0.2B（DINOv3 ViT-B 版）/ 0.4B（ViT-L 版）　速度：32 Hz　训练数据：LIBERO：OpenVLA 的 no_noops RLDS 数据，ViT-B 混训，40k 步 / batch 128；RoboTwin 2.0：2,500 clean + 25,000 randomized 示教，ViT-L，150k 步 / batch 512；真机：4×65 条遥操示教微调 12.5k 步
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2607.27205> · <https://github.com/H-EmbodVis/TurboVLA>

正文核对：
- **org** — “Huazhong University of Science and Technology
 {hengyi_xie, yaochenfei, dkliang, xbai}@hust.edu.cn 
 https://github.com/H-EmbodVis/TurboVLA 
 https://H-EmbodVis.github.io/TurboVLA”
- **backbone** — “we jointly train TurboVLA with a DINOv3 ViT-L backbone on 2,500 clean and 25,000 randomized demonstrations. Training lasts 150k steps with a batch size of 512.”
- **actionHead** — “We use an ACT-style decoder ( Zhao et al., 2023 ) to predict continuous action chunks from the resulting representations.”
- **params** — “TurboVLA achieves 97.6% average success with 0.2B parameters, 31.2 ms inference latency, and 0.9 GiB inference VRAM on LIBERO ( Liu et al., 2023 ) .”
- **data** — “We use the modified no_noops RLDS datasets released with OpenVLA ( Kim et al., 2024 ) and jointly train one mixed-suite model with a DINOv3 ViT-B backbone.”
- **compute** — “150,000 steps with an effective batch size of 512 on 8 NVIDIA H100 GPUs for RoboTwin 2.0. Both benchmarks use linear learning-rate warm-up followed by a constant learning rate.”
- **controlHz** — “TurboVLA: Real-Time Vision-Language-Action Model at 32 Hz on an RTX 4090 with <1 GB VRAM 
 Skip to main content 
 Report GitHub Issue
 × 
 Title: 
 Content selection saved.”
- **benchmarks** — “On LIBERO, TurboVLA achieves 97.6% average success with only 0.2B parameters, 31.2 ms inference latency, and 0.9 GiB inference VRAM on a consumer-grade RTX 4090.”
- **benchmarks** — “Notably, a 0.4 B TurboVLA achieves 88.06% success on RoboTwin 2.0”
- **benchmarks** — “TurboVLA achieves 87.5% average success across four manipulation tasks, performing comparably to pi_0.5 , as shown in Fig. 4 .”
- **released** — “arXiv:2607.27205v3 [cs.CV] 27 Sep 2026
 TurboVLA: Real-Time Vision-Language-Action Model at 32 Hz on an RTX 4090 with <1 GB VRAM
 Hengyi Xie , Chenfei Yao * , Xianjin Wu,”
- **code** — “https://github.com/H-EmbodVis/TurboVLA 
 https://H-EmbodVis.github.io/TurboVLA 
 † † thanks: Equal contribution, listed alphabetically by surname.˜ ˜ $†$ Project Lead.”
- **license** — “License: arXiv.org perpetual non-exclusive license
arXiv:2607.27205v3 [cs.CV] 27 Sep 2026
 TurboVLA: Real-Time Vision-Language-Action Model at 32 Hz on an RTX 4090 with <1 GB”
- **openness.weights** — “2026.09.27：TurboVLA achieves an 88.06% average success rate on RoboTwin 2.0. The paper, code, and checkpoints have been updated. （来源：官方仓库/模型卡，非论文正文）”

### World Models → WAM (教程)（`world-models-to-world-action-models-tutorial`）

- 论文：https://arxiv.org/abs/2607.00836
- 机构 / 发布：南方科技大学自动化与智能制造学院（Southern University of Science and Technology） · 2026-07
- 框架：无自有模型（综述/教程）：给出 world / task / policy / world model 的统一定义与设计空间 + 未公开
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2607.00836>

正文核对：
- **summary** — “Rather than providing an exhaustive survey, this paper presents a concise tutorial on world models and world action models for robotics.”
- **architecture** — “A one-step world model can be written as y_t+1~ p_theta(cdotmid o_t,a_t)”
- **code** — “Github page: World (Action) Models .”
- **org** — “Xiaoxiong Zhang Affiliation: School of Automation and Intelligent Manufacturing, Southern University of Science and Technology, Shenzhen, China”
- **released** — “License: CC BY 4.0 arXiv:2607.00836v8 [cs.RO] 08 Sep 2026”

### LingBot-VLA-2（`lingbot-vla-2`）

- 论文：https://arxiv.org/abs/2607.06403
- 机构 / 发布：Robbyant · 2026-07
- 框架：更强的 VLM 主干（正文只说 “a stronger VLM backbone”，未点名）；官方仓库训练配置为 Qwen3-VL-4B-Instruct + 动作专家内嵌 token 级稀疏 MoE（SwiGLU 专家、sigmoid 路由、共享专家隔离、auxiliary-loss-free 负载均衡），仍走 Flow Matching 出动作 chunk
- 参数量：6B（官方发布权重 lingbot-vla-v2-6b；论文正文未给总参数量）　速度：未公开　训练数据：约 60,000 小时预训练数据：50,000 小时机器人轨迹（20 种构型，单臂/双臂/移动）+ 10,000 小时第一视角人类视频；统一动作表征覆盖臂、末端、夹爪、灵巧手、腰、头、移动底盘
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2607.06403> · <https://github.com/Robbyant/lingbot-vla-v2>

正文核对：
- **actionHead** — “we instantiate token-level sparse MoE layers within the action expert, enabling each action token to adaptively select experts based on its intrinsic features”
- **architecture** — “we introduce a token-level loss-free MoE architecture for large-scale multi-embodiment VLA pretraining”
- **backbone** — “adopts a stronger VLM backbone with enhanced grounding capability”
- **params** — “官方发布权重为 lingbot-vla-v2-6b（6B），训练从 Qwen3-VL-4B-Instruct 初始化；论文正文未给总参数量（来源：官方仓库 README，非论文正文）”
- **benchmark** — “Overall average 36.3 17.8 59.1 32.2 58.2 30.0 66.2 34.4”
- **benchmark** — “Overall average 16.4 5.6 27.4 8.9 32.7 15.6 34.6 15.6”
- **benchmark** — “Astribot S1 Sort objects into refrigerator In-domain 77.1 / 60.0”
- **benchmark** — “Cobot Magic-ARX X5 Stove cleaning In-domain 84.3 / 66.7”
- **trainingData** — “curate around 60,000 hours of data for pretraining”
- **weights** — “模型卡 lingbot-vla-v2-6b 与 lingbot-vla-v2-6b-robotwin 已发布；LICENSE 徽章 Apache-2.0（来源：官方仓库 README，非论文正文）”
- **code** — “https://github.com/robbyant/lingbot-vla-v2”
- **hz** — “「注」controlHz 记「未公开」——正文无 Hz、无推理时延、无动作块频率”

### LingBot-World-2（`lingbot-world-2`）

- 论文：https://arxiv.org/abs/2607.07534
- 机构 / 发布：Robbyant · 2026-07
- 框架：自研因果 DiT 视频主干（14B），配 Mixture of Bidirectional and Autoregressive Attention Mask 与因果 cross-attention；蒸馏出 1.3B 轻量实时版 + 不输出机器人动作：交互输入为相机位姿与文本 prompt；外层 pilot agent 决定角色行为、director agent 生成新环境事件
- 参数量：14B 主模型 + 1.3B 轻量版　速度：未公开　训练数据：自采第一视角视频 + 游戏/Unreal Engine 合成数据 + 大规模网络视频；三阶段数据引擎做技术过滤、VLM 质量画像与多粒度（全局 caption / chunk 级局部 caption）标注
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 CC BY-NC-SA 4.0
- 来源：<https://arxiv.org/abs/2607.07534> · <https://github.com/Robbyant/lingbot-world-v2>

正文核对：
- **params** — “We pair our primary 14B model with a lightweight 1.3B counterpart, which supports effortless deployment on a single GPU”
- **backbone** — “we propose Mixture of Bidirectional and Autoregressive Attention Mask”
- **actionHead** — “we support two forms of user input, camera poses and prompts, as actions, enabling rich interactive control”
- **architecture** — “a causal self-attention mask where a bidirectional component is appended to the teacher forcing [ 50 ] mask”
- **benchmark** — “Generation Duration Minutes Minutes Minutes Minutes Minutes Hours (Infinite)”
- **benchmark** — “distill a real-time model that sustains an unbounded, drift-free world at 720p and 60 fps”
- **hz** — “generate a single uninterrupted session of over one hour”
- **hz** — “720p video streams at 60 fps”
- **code** — “https://github.com/robbyant/lingbot-world-v2”
- **weights** — “权重 lingbot-world-v2-14b-causal-pretrain / 14b-causal-fast / 1.3b-causal-fast 已发布；LICENSE.txt 为 CC BY-NC-SA 4.0（来源：官方仓库 README，非论文正文）”
- **license** — “LICENSE.txt 为 CC BY-NC-SA 4.0（非商用）（来源：官方仓库 README，非论文正文）”
- **hz** — “「注」controlHz 记「未公开」——世界模型不闭环控制，只给分辨率与帧率”

### LingBot-Video（`lingbot-video`）

- 论文：https://arxiv.org/abs/2607.07675
- 机构 / 发布：Robbyant · 2026-07
- 框架：单流扩散 Transformer（DiT）：视觉与条件 token 走同一条序列，只按模态做轻量输入投影；FFN 换成 token-choice 稀疏 MoE（默认 E=128 专家，细粒度专家切分 + 共享专家隔离） + 无动作输出。纯视频生成（T2I/T2V/TI2V）；另有 LingBot-Video-A2V 以动作为条件做 action-to-video 后训练，产出的是视频而非控制指令
- 参数量：MoE 30B-A3B（默认发布，总参 30.08B / 激活 3B）；缩放族 13B-A1.4B / 30B-A3B / 60B-A6B / 120B-A11B；另有 Dense 1.3B　速度：未公开　训练数据：互联网视频 + 机器人向素材（操作、导航、第一视角）非对称处理；全部训练数据配 dense structured JSON 标注，覆盖图像/视频/VLA 视频等四类；README 称含 70,000+ 小时具身数据
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2607.07675> · <https://github.com/Robbyant/lingbot-video>

正文核对：
- **params** — “increasing the total parameter count from 13 B to 120 B , with active parameters scaled proportionally from 1.4 B to 11 B”
- **params** — “both MoE 13B-A1.4B and MoE 30B-A3B consistently outperform dense models with roughly twice their active parameter scale”
- **backbone** — “adopt a streamlined single-stream diffusion transformer backbone”
- **architecture** — “Sparse MoE Architecture. In each transformer block, we preserve the single-stream FFN residual branch structure”
- **trainingData** — “we annotate all training data with dense structured JSON captions”
- **benchmark** — “LingBot-Video open-source 0.620 0.578 0.643 0.444 0.634 0.505 0.636 0.639 0.758 0.689”
- **benchmark** — “LingBot-Video obtains a Physics-IQ Verified score of 40.4, ranking first among the evaluated open-source models and narrowly surpassing Cosmos 3(39.5)”
- **hzNote** — “the speed ratios against Dense 6B , Dense 14B , and Dense 30B reach 1.50x , 2.59x , and 3.18x , respectively”
- **weights** — “| 💪 LingBot-Video-MoE | MoE (30B-A3B) + Refiner | T2I, T2V, TI2V, Refinement | 🤗 Huggingface & ModelScope |（来源：官方仓库，非论文正文）”
- **license** — “GitHub 仓库 Robbyant/lingbot-video 的 license 为 Apache-2.0；HF 模型页 robbyant/lingbot-video-moe-30b-a3b 可下载（来源：官方仓库，非论文正文）”

### LingBot-Vision（`lingbot-vision`）

- 论文：https://arxiv.org/abs/2607.05247
- 机构 / 发布：Robbyant · 2026-07
- 框架：ViT-g/16（SwiGLU FFN、fp32 RoPE、4 个 register token），约 1.1B 参数；再蒸馏出 ViT-L / ViT-B / ViT-S 学生 + 无动作输出。自监督视觉表征骨干，下游接线性探针、深度头或作为 LingBot-Depth 2.0 的编码器初始化
- 参数量：1.1B（ViT-g/16 教师）；蒸馏学生 ViT-L / ViT-B / ViT-S，其中 0.3B 学生对齐 7B DINOv3 的 NYUv2 精度　速度：未公开　训练数据：从约 2B 张原始图检索筛选出约 161M 张语料（沿用 DINOv2/DINOv3 的 curation 管线）
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2607.05247> · <https://github.com/Robbyant/lingbot-vision>

正文核对：
- **params** — “LingBot-Vision uses a ViT-g/16 backbone of roughly 1.1B parameters with SwiGLU feed-forward layers, rotary position embeddings computed in fp32, and four register to”
- **params** — “the 0.3B student matches the NYU-Depth v2 accuracy of the 7B DINOv3 with roughly 23x fewer parameters”
- **trainingData** — “we assemble a corpus of roughly 161M images, selected from 2B raw ones”
- **benchmark** — “LingBot-Vision attains the best NYUv2 RMSE of the entire table(0.296), ahead of the 7B-parameter DINOv3(0.309)and the 2B-parameter V-JEPA 2.1(0.307)”
- **benchmark** — “On KITTI, LingBot-Vision obtains the best RMSE among models below 2B parameters(2.552), surpassed only by the 7B DINOv3(2.346)and the 2B V-JEPA 2.1(2.461)”
- **benchmark** — “it trails by 1.3 mIoU on ADE20K(53.5 vs. 54.8)while matching it on Cityscapes and leading on VOC12”
- **benchmark** — “obtaining leading performance on 14 depth completion benchmarks”
- **weights** — “README：All released weights are backbone-only .pt checkpoints，ViT-g/16 教师约 1.1B，并蒸馏出 ViT-L/B/S（来源：官方仓库，非论文正文）”

### Cosmos 3（`cosmos-3`）

- 论文：https://arxiv.org/abs/2606.02800
- 机构 / 发布：NVIDIA · 2026-06
- 框架：从预训练 VLM 初始化，Mixture-of-Transformers（MoT）双塔结构：自回归子序列 + 扩散子序列双流联合注意力；图像/视频/音频/动作各有 encoder + 动作作为一等模态：专用的 action token 类，走扩散子序列生成；策略后训练时直接回归 32 步绝对关节位置动作（并同时出 RGB 视频帧）
- 参数量：Edge 4B（2B 稠密 transformer）/ Nano 16B（8B）/ Super 64B（32B）　速度：15 Hz　训练数据：推理器数据（空间/时序理解、2D grounding、机器人、驾驶、基建、医疗）+ 生成器数据（图像/视频/音频/动作，含 DROID、MolmoAct 轨迹与自建合成数据集）；多阶段课程逐步引入新模态
- 开源：权重 open / 代码 open / 数据 partial / 许可 OpenMDW-1.1
- 来源：<https://arxiv.org/abs/2606.02800> · <https://github.com/nvidia/cosmos>

正文核对：
- **params** — “Edge is a 4B-parameter model built upon a dense 2B-parameter transformer, Nano is a 16B-parameter model built upon a dense 8B-parameter transformer”
- **params** — “and Super is a 64B-parameter model built upon a dense 32B-parameter transformer”
- **backbone** — “All variants are initialized from pre-trained vision-language models (VLMs) and adopt the Mixture-of-Transformers (MoT) architecture”
- **architecture** — “omnimodal world models designed to jointly process and generate language, image, video, audio, and action sequences”
- **actionHead** — “Cosmos 3 treats action as a core modality, introducing a dedicated class of action tokens.”
- **controlHz** — “The policy is trained to predict 32 future absolute joint-position actions, along with auxiliary RGB video frames as additional outputs, operating at 15Hz.”
- **compute** — “Cosmos3-Nano was trained on 31.05 T tokens using 1024 NVIDIA GB200 GPUs, while Cosmos3-Super was trained on 17.86 T tokens using 2048 NVIDIA GB200 GPUs”
- **benchmark** — “our policy achieves a 39.7% average success rate across 120 tasks with 10 rollouts per task, outperforming pi_0.5 at 28.1% and DreamZero at 25.2%”
- **benchmark** — “it ranked first on RoboLab ( Yang et al., 2026a ) , RoboArena ( Atreya et al., 2025 ) , and MolmoSpaces ( Kim et al., 2026 )”
- **license** — “we make our code, model checkpoints, curated synthetic datasets, and evaluation benchmark available under the Linux Foundation’s OpenMDW-1.1 License”
- **github** — “github.com/nvidia/cosmos”
- **site** — “research.nvidia.com/labs/cosmos-lab/cosmos3”

### Guava（`guava`）

- 论文：https://arxiv.org/abs/2606.18363
- 机构 / 发布：University of Maryland College Park · 2026-06
- 框架：Qwen3.5-4B（从该预训练 VLM 微调成 Guava-4B） + 无连续动作头：走 agentic 路线，每轮输出 reasoning + 语义化 tool call（感知/机器人操作工具），执行后拿回结构化反馈再规划
- 参数量：4B　速度：未公开　训练数据：2,268 条仿真生成、物理验证过的 teacher 交互轨迹（其中 714 条扰动/恢复分支），覆盖 7 个 seen + 8 个 unseen 任务；另有 LIBERO-PRO 零样本评测
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2606.18363> · <https://github.com/hdacnw/guava-release>

正文核对：
- **params** — “Using GPT-5.4 as the teacher, we collect 2,268 interaction trajectories and fine-tune Qwen3.5-4B to obtain Guava-4B”
- **actionHead** — “The agent conditions on images, end-effector state, tool feedback, and interaction history to generate reasoning and a semantic tool call.”
- **trainingData** — “we collect 2,268 physically validated interaction trajectories, including 714 perturbation branches”
- **latency** — “local Guava-4B inference on a single RTX 5090 reduces mean model-call latency by a factor of 7.10”
- **benchmark** — “Guava-4B achieves 87.1% overall success, substantially improving over Qwen3.5-4B (22.2%) and approaching GPT-5.4 (90.4%)”
- **benchmark** — “Guava-4B achieves 90.8% success on unseen tasks, compared with 20.8% for Qwen3.5-4B and 93.8% for GPT-5.4”
- **benchmark** — “Guava-4B achieves average success rates of 0.41 under both position and task perturbations, approaching GPT-5.4 (0.45 and 0.44)”
- **github** — “Code: https://github.com/hdacnw/guava-release”
- **openness.weights** — “「注」<a href="https://huggingface.co/AIcell/guava-v13b-qwen3.5-4b">🤗 Guava-4B Model</a> （来源：官方仓库/模型卡，非论文正文）”

### Kairos（`kairos`）

- 论文：https://arxiv.org/abs/2606.16533
- 机构 / 发布：未公开 · 2026-06
- 框架：原生统一理解–生成–预测的 DiT：Video DiT + Action DiT，混合线性注意力（Gated DeltaNet + 滑窗/膨胀滑窗） + Action DiT 预测未来动作 token，与 Video DiT 经混合注意力耦合进同一序列
- 参数量：4B（Kairos-4B）　速度：未公开　训练数据：阶段式数据课程：百万小时级互联网视频 + 约 10^5 小时人类第一视角数据 + 机器人数据（AgiBotWorld-Beta、Droid）
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2606.16533> · <https://github.com/kairos-agi/kairos>

正文核对：
- **params** — “Despite having only 4B parameters, Kairos-4B attains the best overall performance, outperforming substantially larger competitors”
- **actionHead** — “The Action DiT predicts future action tokens and follows the same architectural logic while using a smaller scale for deployment efficiency.”
- **architecture** — “By using Video DiT for future visual tokens, Action DiT for future action tokens, and mixed attention to couple video and action streams”
- **hzNote** — “Kairos-4B demonstrates outstanding efficiency: it consumes only 23.5 GB of memory”
- **benchmarks** — “It leads on the Clean setting (96.9) and achieves the highest average success rate (96.1), while MotuBrain attains the best Randomized score (96.1).”
- **benchmarks** — “Kairos 95.5 72.6 86.8 97.7 95.8 96.8 81.5 89.0 Kairos-joint 95.9 74.6 95.3 97.1 97.1 95.4 83.8 90.8”
- **data** — “Open-world videos (Phase I, on the order of millions of hours of internet-scale clips) provide broad physical regularities”
- **data** — “Human-centric data (Phase II, on the order of 10^5 hours of human behavioral and ego-centric data) provides intentional behavior”
- **links** — “[Code] https://github.com/kairos-agi/kairos”
- **links** — “[Hugging Face] https://huggingface.co/kairos-agi”
- **license** — “License: arXiv.org perpetual non-exclusive license”

### MotionWAM（`motionwam`）

- 论文：https://arxiv.org/abs/2606.09215
- 机构 / 发布：Mondo Robotics（+ 香港科技大学广州校区） · 2026-06
- 框架：Cosmos-Predict2.5-2B 视频 DiT 世界模型，三阶段适配第一视角与人形本体 + MotionDiT（DiT-B）扩散头，输出 66 维 Unitree G1 全身动作块
- 参数量：2.5B（可训练参数）　速度：4.9 Hz　训练数据：约 2,136 小时第一视角人类视频 + 人形机器人视频预训练，再跨本体动作后训练与 G1 全身遥操微调
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2606.09215>

正文核对：
- **params** — “MotionWAM (Ours) 2.5B 4.9 Hz Table 3: Deployment efficiency with a single NVIDIA A100.”
- **controlHz** — “The reported frequency is the chunk-wise rate at which the policy emits a whole action chunk.”
- **benchmarks** — “MotionWAM wins on every task and lifts the overall success rate from 43.9% (the strongest baseline, GR00T-N1.7) to 76.1%”
- **backbone** — “The Video DiT backbone is initialised from Cosmos-Predict2.5-2B [ 39 ] , with text and VAE encoders frozen throughout all three stages.”
- **actionHead** — “we modify the action head to generate a 66-dimensional action vector for the Unitree G1, which includes the two gripper states.”
- **data** — “We assemble roughly 2,136 hours of egocentric human video and humanoid-robot video, and pretrain the video branch alone on future-frame generation.”
- **org** — “Affiliation: Mondo Robotics Affiliation: HKUST (GZ) Teli Ma Affiliation: Mondo Robotics”
- **license** — “License: CC BY 4.0”

### Wh0（`wh0`）

- 论文：https://arxiv.org/abs/2606.22136
- 机构 / 发布：上海创智学院（Shanghai Innovation Institute） · 2026-06
- 框架：PaliGemma 视觉-语言骨干（VITRA 风格策略，FoV 作为辅助 token） + 扩散动作解码器，在 MANO 统一动作空间输出 102 维双手动作
- 参数量：未公开　速度：未公开　训练数据：WM-H 5 万条生成视频（50k）+ 400 条真机遥操示教；骨干在 VITRA 人类视频（Ego4D 等）上预训练
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2606.22136> · <https://github.com/chenyt31/Wh0>

正文核对：
- **benchmarks** — “Wh0 improves zero-shot success on unseen tasks from 8.3% to 38.9%”
- **architecture** — “a PaliGemma [ 4 ] vision-language backbone encodes the current observation and language instruction (with FoV as an auxiliary token for viewpoint cues)”
- **data** — “We then co-finetune on a 125:1 mixture of 50k WM-H samples and 400 real teleoperated robot demonstrations.”
- **data** — “a 50k-episode dataset of egocentric human-object interaction videos”
- **compute** — “Training is conducted on 4 NVIDIA H200 GPUs with a per-GPU batch size of 64, giving a total batch size of 256.”
- **hzNote** — “At inference, the policy is deployed on a single NVIDIA RTX 4090 GPU, using DDIM sampling with 10 steps and classifier-free guidance with scale 5.0.”
- **org** — “Affiliation: Shanghai Innovation Institute Affiliation: Nanjing University”
- **links** — “Videos and open-source code can be found on our project website: https://chenyt31.github.io/wh0.github.io/”
- **license** — “License: CC BY 4.0”
- **links.github** — “「注」https://github.com/chenyt31/Wh0（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### PAIWorld（`paiworld`）

- 论文：https://arxiv.org/abs/2606.18375
- 机构 / 发布：中国科学院工业人工智能研究院 · 2026-06
- 框架：Cosmos-Predict2.5 flow-matching DiT 视频世界模型，文本用 Cosmos-Reason1 编码 + 无独立动作头：动作作为条件输入，生成动作条件化的多视角未来视频
- 参数量：约 14B　速度：未公开　训练数据：约 250 万条多视角操作视频（AgiBot-World 35% / RoboMIND 20% / Galaxea 15% / RoboTwin 15% / RoboCOIN 15%）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2606.18375>

正文核对：
- **params** — “Our full model has approximately 14B parameters.”
- **backbone** — “We build PAIWorld upon Cosmos-Predict2.5 [ 53 ] , a flow-matching diffusion transformer (DiT) world foundation model operating in the latent space of a pretrained video VAE.”
- **data** — “We curate a large-scale multi-view robotic manipulation dataset of approximately 2.5M video clips from five sources”
- **compute** — “All training experiments are conducted with NVIDIA H200 GPU and takes approximately 30k GPU-hours.”
- **benchmarks** — “2nd on the AgiBot-Challenge2026 leaderboard (EWMScore 82.45%)”
- **benchmarks** — “it ranks 1st on the WorldArena benchmark (best overall EWMScore 72.31%, with the best Motion Quality among all entries)”
- **org** — “The PAIWorld Team Affiliation: Institute of AI for Industries, Chinese Academy of Sciences”
- **license** — “License: arXiv.org perpetual non-exclusive license”

### Qwen-VLA（`qwen-vla`）

- 论文：https://arxiv.org/abs/2605.30280
- 机构 / 发布：Qwen Team（阿里巴巴） · 2026-05
- 框架：Qwen3.5-4B（原生多模态，early-fusion ViT） + DiT flow-matching 动作专家（16 个 DiT block，约 1.15B）
- 参数量：约 5.15B（Qwen3.5-4B 主干 + 1.15B 动作专家）　速度：未公开　训练数据：公开+自采机器人操作轨迹、人类自我中心示教、InternData-A1 / GR00T-X-Embodiment-Sim 合成数据（约 7.2M 轨迹、>14,000 小时）、VLN 数据与视觉语言数据；交互数据合计 >10,000 小时
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2605.30280> · <https://github.com/QwenLM/Qwen-VLA>

正文核对：
- **framework.backbone** — “Built on the Qwen3.5-4B vision-language backbone with a DiT-based flow-matching policy head”
- **framework.params** — “our action expert contains approximately 1.15B parameters”
- **perf.benchmarks** — “Qwen-VLA-Instruct simultaneously achieves 97.9% on LIBERO, 73.7% on Simpler-WidowX, 86.1/87.2% on RoboTwin-Easy/Hard, 69.0% OSR on R2R, and 59.6% SR on RxR”
- **perf.benchmarks.DOMINO** — “76.9% average OOD success in real-world ALOHA experiments and 26.6% zero-shot success rate on DOMINO dynamic manipulation”
- **training.data** — “amounting to over 10,000 hours of interaction data across heterogeneous embodiments and task scenarios”
- **perf.hzNote** — “The control frequency is {FPS} Hz.”
- **openness.code** — “「注」https://github.com/QwenLM/Qwen-VLA（代码仓库可访问；HF 模型页返回 401，权重未公开）（来源：官方仓库/模型卡，非论文正文）”

### DeMaVLA（`demavla`）

- 论文：https://arxiv.org/abs/2605.31286
- 机构 / 发布：美的集团 AIRC（Midea Group） · 2026-05
- 框架：Qwen3-VL 骨干（视觉编码器 0.4B + 语言模型 4.0B） + 层对齐剪枝的动作专家（2.2B），flow matching 输出连续双臂动作块
- 参数量：6.6B（视觉 0.4B + 语言 4.0B + 动作专家 2.2B）　速度：未公开　训练数据：约 5,000 小时真机双臂示教预训练 + 混合折叠数据与 DAgger 纠错轨迹后训练
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2605.31286> · <https://github.com/midea-ai/DeMaVLA>

正文核对：
- **params** — “Module Name Total Params Vision Encoder 0.4B Base Language Model 4.0B Action Expert 2.2B Total Model 6.6B”
- **backbone** — “DeMaVLA adopts Qwen3-VL [ 1 ] as the VLM backbone.”
- **actionHead** — “our action expert is built from the LLM component of Qwen3-VL, enabling it to share the same transformer architecture as the language backbone”
- **architecture** — “DeMaVLA follows a VLM-conditioned action-generation architecture for real-world bimanual manipulation”
- **hzNote** — “Standard action-chunking policies may suffer from inference latency: while the model is generating the next action chunk”
- **benchmarks** — “DeMaVLA achieves the best average performance under both settings, reaching 88.42% in the clean setting and 86.78% in the randomized setting.”
- **benchmarks** — “DeMaVLA achieves a higher average SR than pi_0 across the four tasks, improving from 76.3% to 92.5%”
- **data** — “DeMaVLA is first pre-trained on approximately 5,000 hours of selected real-world dual-arm demonstrations”
- **org** — “1]AIRC, Midea Group 2]Tongji University”
- **links** — “[Project Page] https://demavla.github.io/”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **links.github** — “「注」https://github.com/midea-ai/DeMaVLA（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### PokéVLA（`pokevla`）

- 论文：https://arxiv.org/abs/2604.20834
- 机构 / 发布：CASIA（中科院自动化所） · 2026-04
- 框架：Prismatic-VLM 架构：Qwen2.5-0.5B 语言模型骨干 + MLP projector + SigLIP/DinoV2 双视觉编码器 + transformer 动作头：对动作 latent 做自注意力，再分别对 VLM query 嵌入+机器人状态、视觉隐状态、<SEG> 嵌入做交叉注意力，一次出 T 步动作 chunk
- 参数量：1.22B　速度：未公开　训练数据：约 240 万条自建多模态样本（通用理解 665K、推理 511K、grounding 694K 等，来自开源数据与仿真器）+ LIBERO/LIBERO-Plus 后训练数据
- 开源：权重 partial / 代码 partial / 数据 partial / 许可 未公开
- 来源：<https://arxiv.org/abs/2604.20834>

正文核对：
- **params** — “even with only 1.22B parameters”
- **backbone** — “a Qwen2.5-0.5B [ 54 ] language model backbone, a projector composed of MLPs, and a dual-component visual encoder comprising pretrained SigLIP”
- **actionHead** — “the action head consists of L layers, each comprising four modules responsible for”
- **trainingData** — “approximately 2.4 million samples, curated from open-source data and simulators”
- **compute** — “we train PokeVLA across 8 GPUs with a per-GPU batch size of 8, resulting in an effective global batch size of 64”
- **benchmark** — “on the standard LIBERO benchmark, PokeVLA achieves a total success rate of 98.2% with only 1.22 billion parameters”
- **benchmark** — “PokeVLA exhibits comprehensive and significant performance advantages, achieving a new state-of-the-art of 83.5% overall success rate”
- **openness** — “we will open-source our code, model weights, and the scripts for the curated pre-training dataset”
- **site** — “https://getterupper.github.io/PokeVLA”

### Being-H0.7（`being-h07`）

- 论文：https://arxiv.org/abs/2605.00078
- 机构 / 发布：BeingBeyond Team · 2026-04
- 框架：InternVL3.5 作理解专家 + Qwen3 作动作专家，视觉嵌入用 V-JEPA2.1 + flow matching 动作专家（Qwen3），latent query 作推理接口，不生成未来帧
- 参数量：3B　速度：20 Hz　训练数据：按 UniHand 2.0 统一序列格式混合人类与机器人操作轨迹；预训练用大规模自我中心视频
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2605.00078>

正文核对：
- **framework.backbone** — “with InternVL3.5 [ 108 ] as the understanding expert and Qwen3 [ 109 ] as the action expert”
- **framework.params** — “Being-H0.7 3B 99.2 82.1 84.8 62.1 49.2 4.67 4.48 90.2/89.6”
- **perf.controlHz** — “PND Adam-U Upper-body humanoid 19 Linkerbot O6 (6 DoF) 31 2 ego-view cameras 20 Hz”
- **perf.benchmarks.LIBERO** — “On LIBERO , Being-H0.7 reaches a 99.2% average success rate”
- **perf.benchmarks.RoboCasa-50** — “our model achieves an exceptional 62.1% success rate”
- **perf.benchmarks.LIBERO-plus** — “Being-H0.7 secures a 82.1% zero-shot success rate”
- **perf.benchmarks.GR1** — “dexterous humanoid manipulation with a 49.2% average success rate”
- **perf.benchmarks.RoboTwin 2.0** — “sustaining an 89.6% success rate under severe visual domain randomization”
- **training.data** — “Pretraining is performed on mixed human and robot manipulation trajectories following the unified sequence format of UniHand 2.0”

### HY-Embodied-0.5（`hy-embodied-0.5`）

- 论文：https://arxiv.org/abs/2604.07430
- 机构 / 发布：Tencent Robotics X × HY Vision Team · 2026-04
- 框架：HY-ViT 2.0 原生分辨率视觉编码器 + MoT（2B 档）/ MoE（32B 档）；含 visual latent tokens + Action Expert（沿用 π0 / π0.5 结构），与 MoT-2B 基座组成 VLA
- 参数量：2B 激活 / 4B 总参；32B 激活 / 407B 总参　速度：未公开　训练数据：预训练语料 389B tokens 通用理解 + 236B tokens 具身与感知（其中空间与机器人数据占 43%），超 100M 训练样本
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2604.07430> · <https://github.com/Tencent-Hunyuan/HY-Embodied>

正文核对：
- **params.small** — “(2B activated / 4B total parameters) optimized for real-time responsiveness and edge deployment”
- **params.large** — “(32B activated / 407B total parameters) engineered to tackle complex visual perception and embodied reasoning tasks”
- **backbone** — “The ViT model used in HY-Embodied-0.5 is an upgraded version of HY-ViT.”
- **actionHead** — “we extend the Action Expert module following the structural design of pi 0 / pi 0.5 , resulting in the Vision-Language-Action (VLA) model for robot control experiments”
- **training.data** — “the training corpus comprises 389 billion tokens of general understanding data and 236 billion tokens of embodied and perception data”
- **training.data.samples** — “we build high-quality perception and embodied pre-training data of over 100M training samples”
- **training.compute** — “We use a per-GPU batch size of 32 across 32 GPUs, for a total of 200K iterations.”
- **benchmarks.packing** — “For the Precision Plug-in Packing task, HY-Embodied-0.5 achieves a success rate of 85%, matching the performance of pi 0.5 and surpassing pi 0 (80%).”
- **benchmarks.stacking** — “our model attains an 80% success rate”
- **benchmarks.mug** — “HY-Embodied-0.5 demonstrates superior control capabilities, achieving a success rate of 75%”
- **org** — “Tencent Robotics X x HY Vision Team”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **links.github** — “https://github.com/Tencent-Hunyuan/HY-Embodied”
- **released** — “arXiv:2604.07430v1 [cs.CV] 08 Apr 2026”

### JoyAI-RA 0.1（`joyai-ra-0.1`）

- 论文：https://arxiv.org/abs/2604.20100
- 机构 / 发布：Joy Future Academy, JD · 2026-04
- 框架：VLM（论文未指名具体基座）+ 独立 perception-action expert + Perceiver 结构的 perception-action expert，在 flow-matching 下预测动作块速度场（AdaLN + 残差注意）
- 参数量：未公开　速度：未公开　训练数据：四源多源预训练：多模态网页数据（Cambrian-10M、RefSpatial、Galaxea、Cosmos-Reason1-SFT 等）、自建自我中心人类操作视频 EgoLive（1,969 物体类 / 1,796 动作类、超 10k 任务）、仿真生成轨迹、真机数据 JDAgibot
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2604.20100>

正文核对：
- **backbone** — “a vision-language model (VLM) handles vision-language understanding, and a perception-action expert, built upon a Perceiver [ 20 ] architecture”
- **actionHead** — “we formulate the perception-action expert as a conditional velocity field predictor under a flow-matching framework”
- **training.data** — “JoyAI-RA leverages a large-scale multi-source pretraining dataset built from four complementary sources: multi-modal web data, egocentric human manipulation videos”
- **training.data.egolive** — “spanning 1,969 object categories and 1,796 action categories”
- **benchmarks.robotwin** — “JoyAI-RA consistently outperforms all strong baselines under both the Easy and Hard settings, achieving average success rates of 90.48% and 89.28%”
- **benchmarks.robocasa** — “JoyAI-RA achieves a new state-of-the-art average success rate of 63.2%”
- **benchmarks.agibot** — “improving the cross-task average from 0.62 to 0.74”
- **org** — “Joy Future Academy”
- **org.parent** — “JD”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **links.site** — “https://joyai-ra.github.io/”
- **released** — “arXiv:2604.20100v2 [cs.RO] 23 Apr 2026”

### XEmbodied（`xembodied`）

- 论文：https://arxiv.org/abs/2604.18484
- 机构 / 发布：清华大学（Tsinghua University） · 2026-04
- 框架：Qwen3-VL-30B-A3B-Instruct（30B 总参 / 3B 激活 MoE）+ VGGT 3D 编码器几何流 + 未公开
- 参数量：30B（MoE 激活 3B）　速度：未公开　训练数据：聚合通用 / 自动驾驶 / 机器人多源 VQA：OmniDrive、SURDS、DriveLMM-o1、DrivingVQA、LingoQA、MapLMv2、BDD、RoboVQA、RoboRefIt、RefCOCO、VQAv2、GQA 等；策展流水线日处理超 1000 万样本
- 开源：权重 partial / 代码 partial / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2604.18484>

正文核对：
- **params** — “XEmbodied (Full), 30B [3B]”
- **backbone** — “We use Qwen3-VL-30B-A3B-Instruct as the pre-trained model [ 2 ]”
- **backbone.geometry** — “Geometry Stream (VGGT 3D Encoder)”
- **architecture** — “XEmbodied introduces a 3D Adapter for structured token-level integration of 3D representations”
- **training.data** — “we aggregate multi-source VQA-style datasets from general, autonomous driving, and robotics domains”
- **training.data.pipeline** — “processing over 10 million samples daily”
- **training.compute** — “which supports large-scale training on 128 NVIDIA H20 GPUs”
- **perf.latency** — “6.89 x slower than our final model (0.46 s/sample)”
- **benchmarks** — “Stage-2 GRPO further enables end-to-end joint optimization, achieving 77.01, 57.33, and 59.53/6.83 accuracy/RMSE, respectively.”
- **benchmarks.ego3d** — “reducing the previous best Ego3D RMSE from 15.70 to 6.83”
- **benchmarks.cosmosr1** — “it reaches 81.50 on the OOD Cosmos-R1 benchmark”
- **org** — “Tsinghua University”
- **org.co** — “Automotive and Robotics, Xiaomi Corporation”
- **license** — “License: CC BY 4.0”
- **links.github** — “https://github.com/xiaomi-research/xiaomi_spatialembodied”
- **released** — “arXiv:2604.18484v2 [cs.CV] 30 Sep 2026”
- **openness** — “「注」论文声称开放但未给出仓库/权重链接，降级为 partial”

### Motubrain（`motubrain`）

- 论文：https://arxiv.org/abs/2604.27792
- 机构 / 发布：未公开 · 2026-04
- 框架：构建在 Vidu 视频生成基础模型之上（Vidu VAE 编码观测），再扩展为统一视频-动作骨干 + 动作流与视频流同为 flow matching 速度场预测；统一相对 EEF 动作块，每帧 10 维（位置 3 + 6D 旋转 + 夹爪）
- 参数量：未公开　速度：11 Hz　训练数据：四级数据金字塔（互联网视频 → 自我中心视频 → 异构双臂本体 → 目标本体）；RoboTwin 2.0 用 2,500 条 clean + 25,000 条 randomized 示教；真机每任务 100 条轨迹
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2604.27792> · <https://github.com/shengshu-ai/Motubrain>

正文核对：
- **backbone** — “Starting from the pretrained Vidu weights [ 3 ] , we perform two-stage pre-training corresponding to the second and third levels of the data pyramid.”
- **architecture** — “Motubrain introduces a three-stream Mixture-of-Transformers (MoT) architecture with a text stream, a video stream, and an action stream.”
- **actionHead** — “The video and action streams are both trained with flow matching, predicting the velocity fields of video latents and action tokens, respectively.
 The inputs consist of text”
- **data** — “all models are trained with 2,500 demonstrations collected from clean scenes (50 per task) together with 25,000 demonstrations from heavily randomized scenes (500 per task).”
- **controlHz** — “and the optimized system reaches a real-time inference frequency of 11 Hz. Crucially, we verify on the RoboTwin2.0 and real-world tasks that this speedup is essentially lossless:”
- **benchmarks** — “On RoboTwin 2.0, Motubrain achieves average success rates of 95.8% and 96.1% under the clean and randomized settings, respectively, with the randomized score exceeding 95% .”
- **benchmarks** — “achieving an overall score of 98.54, with only a single atomic action failure observed.
 Table 6 : Per-step performance evaluation of the bimanual Making Oden task.”
- **released** — “arXiv:2604.27792v5 [cs.RO] 15 Jul 2026
 Motubrain: An Advanced World Action Model
 for Robot Control
 Motubrain Team 
 Project Page: https://www.genspi.com/en/motubrain 
 GitHub:”
- **code** — “GitHub: https://github.com/shengshu-ai/Motubrain 
 1 Introduction
 Recent progress in embodied foundation models has been driven by Vision-Language-Action (VLA) policies [ 20 , 6”
- **license** — “License: arXiv.org perpetual non-exclusive license
arXiv:2604.27792v5 [cs.RO] 15 Jul 2026
 Motubrain: An Advanced World Action Model
 for Robot Control
 Motubrain Team 
 Project”

### LingBot-Map（`lingbot-map`）

- 论文：https://arxiv.org/abs/2604.14141
- 机构 / 发布：Robbyant · 2026-04
- 框架：ViT 骨干从 DINOv2-Large（patch 14）初始化，后接 24 个 frame attention / cross-frame attention 交替 block（VGGT 式）；流式阶段把全局注意力换成 Geometric Context Attention（GCA） + 无动作输出。几何重建模型：输出相机位姿、深度与稠密点云
- 参数量：未公开　速度：未公开　训练数据：两阶段渐进课程：Stage 1 多样短序列 / 无序多视角，Stage 2 长轨迹视频；覆盖室内、室外、物体中心等数据集（Table 1）
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2604.14141> · <https://github.com/Robbyant/lingbot-map>

正文核对：
- **backbone** — “We initialize the ViT backbone from DINOv2-Large[48]with a patch size of 14 pixels, followed by 24 alternating blocks of frame attention and cross-frame attention”
- **architecture** — “an anchor context for coordinate and scale grounding, a local pose-reference window that retains dense visual features from recent frames”
- **architecture** — “a trajectory memory that compresses the full observation history into compact per-frame tokens for global consistency”
- **compute** — “This stage takes approximately two weeks on 64 GPUs, or about 21,500 GPU”
- **hzNote** — “enabling stable efficient inference at around 20 FPS on 518x 378 resolution inputs over long sequences exceeding 10,000 frames”
- **hzNote** — “yields an ATE of 5.3 while running at 20 FPS on an H800 and 12 FPS on an RTX 4090”
- **benchmark** — “LingBot-Map achieves an AUC@15 of 63.22, substantially exceeding the best offline method DA3[38](49.84)and more than doubling VGGT”
- **benchmark** — “LingBot-Map reduces ATE from 12.87(DA3)and 24.78(VGGT)to 5.37”
- **benchmark** — “On ETH3D, LingBot-Map reaches an F1 of 86.80, outperforming the runner-up Wint3R(77.28)by 9.52 points”
- **benchmark** — “On 7-Scenes, LingBot-Map achieves the best F1 of 82.38, exceeding Wint3R(78.81)by 3.57 points”
- **benchmark** — “On NRGBD, LingBot-Map achieves an F1 of 65.10, improving over Wint3R(56.96)by 8.14 points”
- **weights** — “README：Model Download 提供 robbyant/lingbot-map 权重（HF + ModelScope），License Apache-2.0（来源：官方仓库，非论文正文）”

### Ψ0（`psi-0`）

- 论文：https://arxiv.org/abs/2603.12263
- 机构 / 发布：USC Physical Superintelligence (PSI) Lab · 2026-03
- 框架：Qwen3-VL-2B-Instruct + MM-DiT flow-matching 动作专家（约 500M，SD3 式结构）
- 参数量：>2.5B（Qwen3-VL-2B 主干 + ~500M 动作专家）　速度：30 Hz　训练数据：约 800 小时人类自我中心视频（EgoDex）+ 30 小时真机人形数据；post-training 用约 300 万帧真机遥操作数据（Humanoid Everyday）
- 开源：权重 partial / 代码 partial / 数据 未公开 / 许可 CC BY-NC-SA 4.0（论文）
- 来源：<https://arxiv.org/abs/2603.12263>

正文核对：
- **framework.backbone** — “We pre-train the Qwen3-VL-2B-Instruct variant using 64 A100 GPUs with a global batch size of 1024”
- **framework.actionHead** — “post-train the action expert, containing approximately 500M parameters, on the Humanoid Everyday dataset”
- **framework.params** — “Our Psi_0 model similarly comprises over 2.5 billion parameters, with a single forward pass taking approximately 160 ms.”
- **perf.controlHz** — “The Control Loop (30Hz) coordinates observation updates and action dispatch”
- **perf.benchmarks.Task7-8** — “Psi_0 (Ours) 10/10 5/10 10/10 9/10 5/10 10/10 9/10 9/10 9/10 9/10”
- **perf.benchmarks.ablation** — “9/10 9/10 9/10 9/10 TABLE I: Ablation Studies”
- **training.data** — “Psi_0 achieves the best performance using only about 800 hours of human video data and 30 hours of real-world robot data”
- **openness.code** — “We will open-source the entire ecosystem to the community, including a data processing and training pipeline, a humanoid foundation model, and a real-time action inference engine.”

### ABot-PhysWorld（`abot-physworld`）

- 论文：https://arxiv.org/abs/2603.23376
- 机构 / 发布：AMAP CV Lab · 2026-03
- 框架：Wan2.1-I2V-14B-480P（Diffusion Transformer）+ 因果视频 VAE + 无动作输出：动作经 action map 注入 VACE 并行的 context 分支，条件化生成视频
- 参数量：14B　速度：未公开　训练数据：约 300 万条真实操作视频片段，合并 5 个公开具身数据集（BridgeData V2、AgiBot、Open X-Embodiment 等），带 physics-aware 标注
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2603.23376> · <https://github.com/amap-cvlab/ABot-PhysWorld>

正文核对：
- **params** — “a 14B Diffusion Transformer model that generates visually realistic, physically plausible, and action-controllable”
- **backbone** — “we build upon Wan2.1-I2V-14B [ 5 ]”
- **actionHead** — “A parallel context block enables precise spatial action injection for cross-embodiment control.”
- **architecture** — “we adopt the VACE framework on the fine-tuned TI2V model. We duplicate specific Diffusion Transformer layers”
- **training.data** — “We integrate three million real-world manipulation clips from five major open-source embodied datasets”
- **training.compute** — “We conduct all experiments on a cluster of 128 Nvidia H20 GPUs.”
- **benchmarks.PBench.domain** — “our DPO-augmented model achieves the highest average score (0.8491) and sets a new state-of-the-art Domain Score (0.9306)”
- **benchmarks.EZSbench** — “our model achieves the highest overall average score (0.8030)”
- **org** — “AMAP CV Lab”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **links.github** — “Code Repository: https://github.com/amap-cvlab/ABot-PhysWorld”
- **released** — “arXiv:2603.23376v2 [cs.CV] 27 Mar 2026”

### UniDex-VLA（`unidex-vla`）

- 论文：https://arxiv.org/abs/2603.22264
- 机构 / 发布：上海期智研究院（Shanghai Qizhi Institute） · 2026-03
- 框架：PaliGemma + Uni3D 点云编码器替换 SigLIP（沿用 pi_0 结构） + 条件 flow-matching 动作专家，推理用 forward-Euler 积分出动作块
- 参数量：未公开　速度：未公开　训练数据：UniDex-Dataset：9M 图文点云动作帧、5 万+ 轨迹、8 种灵巧手；下游任务每任务仅 50 条示教
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2603.22264> · <https://github.com/unidex-ai/UniDex>

正文核对：
- **architecture** — “The UniDex-VLA architecture largely follows pi_0 [ 7 ] , with modifications for pointcloud inputs.”
- **actionHead** — “We train the policy with a conditional flow-matching objective and generate denoised action chunks at inference time via forward–Euler integration”
- **data** — “UniDex-Dataset is a unified foundation dataset comprising 9M paired image–pointcloud–action frames and over 50K trajectories across eight dexterous hand platforms”
- **compute** — “During pre-training, we use 8 NVIDIA H800 GPUs with a total batch size of 128.”
- **compute** — “trained for 3 epochs ( ~ 30k steps), which takes around 24 hours”
- **benchmarks** — “Final Success Rate (avg) 22.0+- 22.5% 30.0+- 18.7% 35.0+- 10.0% 23.0+- 12.0% 76.0+- 17.8%”
- **benchmarks** — “with only 50 demonstrations per task, UniDex-VLA attains high success rates on these challenging, long-horizon tool-use tasks”
- **hzNote** — “Each task/algorithm uses 20 trials”
- **org** — “Affiliation: Shanghai Qizhi Institute”
- **links** — “https://unidex-ai.github.io/”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **links.github** — “「注」https://github.com/unidex-ai/UniDex（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### RynnBrain（`rynnbrain`）

- 论文：https://arxiv.org/abs/2602.14979
- 机构 / 发布：DAMO Academy, Alibaba Group · 2026-02
- 框架：Qwen3-VL 系列（Qwen3-VL-2B/8B/30B-A3B-Instruct）初始化：视觉编码器 + VL projector + LLM decoder，另加 DeepStack / Interleaved MRoPE + flow matching 预测 action chunk；VLM 骨干当单流 DiT，把条件与带噪动作拼成一个 packed 序列，加 3 个线性投影对齐维度
- 参数量：2B / 8B / 30B-A3B（MoE）　速度：未公开　训练数据：通用 MLLM 数据 + 多维度认知数据（物体/空间/计数/OCR/第一视角任务）+ 时空定位数据（框/区域/affordance/轨迹/抓取位姿）+ 物理感知规划数据；语料规模超 2000 万样本
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache 2.0
- 来源：<https://arxiv.org/abs/2602.14979> · <https://github.com/alibaba-damo-academy/RynnBrain>

正文核对：
- **params** — “RynnBrain family comprises three foundation model scales (2B, 8B, and 30B-A3B MoE) and four post-trained variants tailored for downstream embodied tasks”
- **backbone** — “It comprises a vision encoder, a vision-language projector, and a large language model (LLM) backbone initialized from Qwen3-VL variants (Qwen3-VL-2B/8B/30B-A3B-Instruct).”
- **actionHead** — “Generally, we adopt a flow matching framework to predict an action chunk Black et al. [2024] at each step.”
- **trainingData** — “enabling the training corpus to scale over 20 million samples”
- **benchmark** — “on the spatial reasoning benchmark VSI-Bench, RynnBrain-8B achieves 71.0 score, surpassing the previous best result of 60.3”
- **benchmark** — “On RefSpatial-Bench, it achieves 59.2, surpassing the base model (Qwen3-VL) by 5.8%”
- **benchmark** — “Achieving a top-ranked SR of 58.6% and the second-best SPL of 49.6% and the lowest NE of 4.92”
- **benchmark** — “RynnBrain-VLA 
 0.8 
 1.0 
 0.8 
 0.7 
 1.0 
 0.7 
 0.9 
 0.9 
 0.8 
 0.8 
 0.97 
 0.77”
- **license** — “By openly releasing the full model family under the Apache 2.0 license”
- **github** — “https://github.com/alibaba-damo-academy/RynnBrain”
- **site** — “https://alibaba-damo-academy.github.io/RynnBrain.github.io”

### Xiaomi-Robotics-0（`xiaomi-robotics-0`）

- 论文：https://arxiv.org/abs/2602.12684
- 机构 / 发布：Xiaomi Robotics · 2026-02
- 框架：Qwen3-VL-4B-Instruct（MoT 双流） + DiT flow-matching 动作头（action chunk T=10）
- 参数量：4.7B　速度：30 Hz　训练数据：跨本体机器人轨迹（约 200M timesteps）+ 80M 视觉语言样本；自采 Lego Disassembly 338 小时、Towel Folding 400 小时遥操作数据
- 开源：权重 partial / 代码 partial / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2602.12684>

正文核对：
- **framework.backbone** — “It consists of a pre-trained vision-language model (VLM) ( i.e. , Qwen3-VL-4B-Instruct [ 1 ] ) and a diffusion transformer (DiT)”
- **framework.params** — “In total, the model has 4.7B parameters.”
- **perf.controlHz** — “we synchronize all input modalities by resampling them to a unified 30Hz timeline using timestamps”
- **perf.hzNote** — “Deployed on an NVIDIA GeForce RTX 4090 GPU, the model achieves an inference latency of”
- **perf.benchmarks.LIBERO** — “it achieves an average success rate of 98.7% on LIBERO”
- **perf.benchmarks.SimplerEnv** — “Xiaomi-Robotics-0 achieves average success rates of 85.5% and 74.7% in the Google Robot evaluations under Visual Matching and Variant Aggregation”
- **perf.benchmarks.SimplerEnv.WidowX** — “as well as 79.2% in the WidowX evaluations”
- **perf.benchmarks.CALVIN** — “improves the average length of completing 5 tasks in a row from 4.54 to 4.75 and from 4.67 to 4.80”
- **training.data** — “the entire robot trajectory dataset contains about 200M timesteps for training”
- **openness.code** — “code and model checkpoints are open-sourced at https://xiaomi-robotics-0.github.io”
- **openness** — “「注」论文声称开放但未给出仓库/权重链接，降级为 partial”

### DM0（`dm0`）

- 论文：https://arxiv.org/abs/2602.14974
- 机构 / 发布：Dexmal & StepFun · 2026-02
- 框架：Qwen3-1.7B + Perception Encoder（PE）视觉编码器 + flow-matching 动作专家（动作 horizon 50 步）
- 参数量：2B　速度：未公开　训练数据：多源预训练语料（web 知识、GUI、自动驾驶、具身交互）+ 跨本体机器人数据（UR5、Franka、ARX5、ALOHA）+ 仿真数据（LIBERO 四 suite、RoboTwin2.0 50 任务、自采导航轨迹）
- 开源：权重 open / 代码 partial / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2602.14974>

正文核对：
- **framework.backbone** — “a VLM built on the Qwen3-1.7B large language model (LLM)”
- **framework.params** — “despite having only 2B parameters”
- **perf.benchmarks.Specialist** — “DM0 -Specialist achieves an average 62.0% success rate for thirty Table30 tasks”
- **perf.benchmarks.Generalist** — “DM0 -Generalist produces an average 37.3% success rate”
- **training.compute** — “Mid-training runs for one epoch on 64 x NVIDIA H20 GPUs”
- **openness.code** — “Github : https://github.com/Dexmal/dexbotic”
- **openness.code** — “「注」论文给的是团队通用代码库 https://github.com/Dexmal/dexbotic（非 DM0 专属仓库），故 code 记 partial”

### ABot-N0（`abot-n0`）

- 论文：https://arxiv.org/abs/2602.11598
- 机构 / 发布：AMAP CV Lab · 2026-02
- 框架：Qwen3-4B（预训练 LLM 作 Cognitive Brain） + Flow Matching Action Expert（输出连续轨迹）
- 参数量：未公开　速度：10 Hz　训练数据：16.9M 专家轨迹 + 5.0M 推理样本，覆盖 7,802 个高保真 3D 场景（10.7 km²）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2602.11598>

正文核对：
- **backbone** — “The backbone of ABot-N0 is a pre-trained LLM (Qwen3-4B [ 59 ] ).”
- **actionHead** — “pairing an LLM-based Cognitive Brain for semantic reasoning with a Flow Matching-based Action Expert for precise, continuous trajectory generation”
- **architecture** — “our Agentic Navigation System integrates a planner with hierarchical topological memory”
- **perf.controlHz** — “achieving 2Hz VLA inference and 10Hz closed-loop control in complex, dynamic real-world environments.”
- **perf.controlHz.deploy** — “Ultimately, the edge-side VLA model achieves an onboard inference speed of 2Hz while suffering only a 3% reduction in performance.”
- **training.data** — “curating 16.9M expert trajectories and 5.0M reasoning samples across 7,802 high-fidelity 3D scenes”
- **benchmarks.SocNav** — “It attains an 88.3% Success Rate, nearly doubling the performance of the baseline (47.8%).”
- **benchmarks.R2R-CE** — “On the R2R-CE Val-Unseen split, ABot-N0 achieves an SR of 66.4%”
- **benchmarks.RxR-CE** — “SR and SPL reach 69.3% and 60.0%”
- **benchmarks.STT** — “it achieves an SR of 86.9%”
- **org** — “AMAP CV Lab”
- **license** — “License: CC BY 4.0”
- **links.site** — “https://amap-cvlab.github.io/ABot-Navigation/ABot-N0/”
- **released** — “arXiv:2602.11598v1 [cs.RO] 12 Feb 2026”

### StemVLA（`stemvla`）

- 论文：https://arxiv.org/abs/2602.23721
- 机构 / 发布：未公开 · 2026-02
- 框架：预训练 video-geometry transformer 主干处理历史帧，提取隐式 3D 世界表征（摘要口径） + 未公开
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2602.23721>

正文核对：
- **backbone** — “we feed historical image frames into a pretrained video-geometry transformer backbone to extract implicit 3D world representations, and further aggregate them across time using a”
- **architecture** — “StemVLA forecasts structured 3D future spatial-geometric world knowledge, enabling the model to anticipate upcoming scene geometry and object configurations.”
- **benchmarks** — “Stem-VLA achieves an average accuracy of 92.0% across the LIBERO subsets, and 86.0% on the long-horizon LIBERO-Long subset.”
- **openness** — “StemVLA:An Open-Source Vision-Language-Action Model with Future 3D Spatial Geometry Knowledge and 4D Historical Representation 
 Skip to main content 
 Search 
 Submit 
 Donate”
- **released** — “Submitted on 27 Feb 2026 ( v1 ), last revised 30 Jun 2026 (this version, v2)]
 Title: StemVLA:An Open-Source Vision-Language-Action Model with Future 3D Spatial Geometry Knowledge”

### RDT2（`rdt2`）

- 论文：https://arxiv.org/abs/2602.03310
- 机构 / 发布：Tsinghua University · 2026-02
- 框架：Qwen2.5-VL 7B 预训练 VLM；视觉与语言走 Qwen encoder，动作走自训 RVQ tokenizer + 400M 参数的 RDT-1B 变体动作专家（换成降延迟的注意力结构），flow-matching 训练后再蒸馏成单步生成器
- 参数量：7B VLM + 400M 动作专家　速度：未公开　训练数据：自采 UMI 数据 10,000+ 小时人类演示（覆盖 100+ 家庭）+ 1,200 万视觉问答对（互联网视觉语言数据 + 具身 QA）
- 开源：权重 未公开 / 代码 未公开 / 数据 partial / 许可 arXiv.org perpetual non-exclusive license（论文）
- 来源：<https://arxiv.org/abs/2602.03310>

正文核对：
- **params** — “We introduce RDT2, a robotic foundation model built upon a 7B parameter VLM desi”
- **framework.backbone** — “RDT2 is built upon a 7 B pretrained VLM, Qwen2.5-VL ”
- **framework.actionHead** — “This expert, a 400M parameter variant of RDT-1B (”
- **framework.architecture** — “We reserved the 1024 least frequent entries in the vocabulary to represent these action tokens. The VLA model was trained fo”
- **training.data** — “over 10,000 hours of demonstrations in diverse families—”
- **training.compute** — “We trained for 128 K steps on 7 nodes (8 GPUs ea”
- **perf.hzNote** — “we employ diffusion distillation ( Salimans and Ho, 2022 ; Chen et al., 2023 ) to convert the expert policy trained in Stage 2 into a single-step generator. As ”
- **perf.benchmarks(ClothFolding)** — “Cloth 
 Folding 
 Success Rate(%) 
 77 
 36 
 29 ”
- **perf.benchmarks(Unzipping)** — “Unzipping 
 Success Rate(%) 
 45 
 13 
”
- **perf.benchmarks(TableTennis)** — “88 / 85 / 
 76 / 69 / 
 6”
- **openness.data** — “we collected one of the largest open-source robotic datasets—ove”
- **links.site** — “See project page for more information.
”
- **org** — “Affiliation: Tsinghua University”
- **openness.license** — “License: arXiv.org perpetual non-exclusive licens”
- **released** — “Submitted on 3 Feb 2026”
- **links.site** — “「注」https://rdt-robotics.github.io/rdt2/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://rdt-robotics.github.io/rdt2/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://rdt-robotics.github.io/rdt2/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### Being-H0.5（`being-h05`）

- 论文：https://arxiv.org/abs/2601.12993
- 机构 / 发布：BeingBeyond Team · 2026-01
- 框架：InternVL-3.5（2B 主干） + Mixture-of-Flow（MoF）动作专家，flow matching 生成动作 chunk
- 参数量：2B（InternVL-3.5 主干）　速度：未公开　训练数据：UniHand-2.0：35,000 小时 / 120B tokens / 4 亿样本，含 16K 小时人类自我中心视频、14K 小时机器人操作（30 种本体）、5K 等效小时 VLM 数据
- 开源：权重 partial / 代码 partial / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2601.12993>

正文核对：
- **framework.backbone** — “The backbone of Being-H0.5 is initialized from InternVL-3.5”
- **framework.params** — “uses RGB-only observations at 224 x 224 resolution with a 2B backbone”
- **training.data** — “35,000+ hours of data and 120 billion tokens, totaling more than 400 million samples”
- **training.compute** — “45k steps on 4 x A800 GPUs”
- **perf.hzNote** — “10 Hz tabletop manipulators to 50 Hz humanoids”
- **perf.benchmarks.LIBERO** — “LIBERO (98.9%) and RoboCasa (53.9%)”
- **openness.weights** — “we provide a comprehensive open-source release encompassing our model weights, training pipeline, and simulation scripts”
- **openness** — “「注」论文声称开放但未给出仓库/权重链接，降级为 partial”

### PointWorld（`pointworld`）

- 论文：https://arxiv.org/abs/2601.03782
- 机构 / 发布：Stanford University · 2026-01
- 框架：冻结 DINOv3 场景特征 + PointTransformerV3 点云骨干（PTv3-50M/132M/411M/1B 规模化对比） + 无动作头：以 3D 点流（per-pixel 位移）为统一状态-动作表示，输出未来点流供 MPC 采样优化
- 参数量：1B（PointWorld-1B；另有 411M 小模型）　速度：20 Hz　训练数据：自建 3D 交互数据集：约 2M 轨迹 / 500 小时，覆盖单臂 Franka、双臂人形、全身/移动操作，真实（DROID）与仿真（BEHAVIOR-1K）混合
- 开源：权重 partial / 代码 partial / 数据 partial / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2601.03782>

正文核对：
- **org** — “Wenlong Huang
 Affiliation: Stanford University”
- **backbone** — “Scene points are featurized with a frozen DINOv3 encoder, robot points with temporal embeddings, and a point cloud backbone predicts full-scene 3D point flows.”
- **architecture** — “PointWorld forecasts per-pixel displacements in 3D that respond to the given actions.
By representing actions as 3D point flows instead of embodiment-specific action spaces (e.g.,”
- **params** — “We train the 1B-parameter version of PointWorld on both BEHAVIOR-1K and DROID, with configuration and PointTransformerV3 (PTv3) design summarized in Table 8 and Table 8 ,”
- **data** — “totaling about 2M trajectories and 500 hours across a single-arm Franka and a bimanual humanoid.
Through rigorous, large-scale empirical studies of backbones, action”
- **compute** — “128 NVIDIA H100 GPUs 
 Training time 
 20 days 
 Table 5: Training Configuration for PointWorld -1B. 
 Component 
 Values 
 Grid size 
 1.5 cm 
 Encoder depth 
 (4, 4, 8, 8, 12,”
- **controlHz** — “we run position control at 20  Hz: each predicted target pose is clipped to a predefined workspace, then linearly interpolated from the current pose with steps of 5  mm in”
- **benchmarks** — “Tasks and success rates are shown in Figure 8 ,
indicating the pre-trained PointWorld captures transferable interaction dynamics,
including contact reasoning under partial”
- **openness** — “Code, dataset, and pre-trained checkpoints will be open-sourced.
 point-world.github.io 
 Figure 1 : PointWorld is a large pre-trained 3D world model that predicts full-scene 3D”
- **released** — “arXiv:2601.03782v1 [cs.RO] 07 Jan 2026
 PointWorld: Scaling 3D World Models for In-The-Wild Robotic Manipulation
 Wenlong Huang
 Affiliation: Stanford University
 Yu-Wei Chao”
- **license** — “License: arXiv.org perpetual non-exclusive license
arXiv:2601.03782v1 [cs.RO] 07 Jan 2026
 PointWorld: Scaling 3D World Models for In-The-Wild Robotic Manipulation
 Wenlong Huang”

### InternVLA-A1（`internvla-a1`）

- 论文：https://arxiv.org/abs/2601.02456
- 机构 / 发布：上海人工智能实验室（Shanghai AI Laboratory） · 2026-01
- 框架：MoT 三专家共用掩码自注意力：理解专家 InternVL3-1B（2B 版）/ Qwen3-VL-2B（3B 版） + Qwen2.5 / Qwen3 动作专家，flow matching 输出连续动作
- 参数量：1.8B（2B 版）/ 3.2B（3B 版）　速度：13 Hz　训练数据：预训练混合：InternData-A1 仿真 396M 帧 + AgiBot-World 206M + EgoDex 68M + RoboTwin 17M + RoboMind 5M
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2601.02456> · <https://github.com/InternRobotics/InternVLA-A1>

正文核对：
- **params** — “we instantiate InternVLA-A1 at 2B and 3B parameter scales”
- **params** — “InternVLA-A1 (2B) 1.8B InternVL3 (0.94B) Qwen2.5 (0.36B) Qwen2.5 (0.36B) ~ 13 Hz InternVLA-A1 (3B) 3.2B”
- **controlHz** — “both InternVLA-A1 (2B) and InternVLA-A1 (3B) run at approximately 13 Hz with torch.compile on one RTX 4090 GPU”
- **architecture** — “This model employs a unified Mixture-of-Transformers architecture, coordinating three experts for scene understanding, visual foresight generation, and action execution.”
- **benchmarks** — “our smaller InternVLA-A1 (2B) achieves an average success rate of 64.7%, surpassing the 60.6% average of the larger pi_0 (3.3B) baseline”
- **benchmarks** — “InternVLA-A1 (3B) delivers a clear performance gain, reaching an average success rate of 75.1%”
- **benchmarks** — “Overall, InternVLA-A1 (3B) achieves an average success rate of 86.7% across these two dynamic tasks.”
- **data** — “InternData-A1 Sim. 396M 0.64 RoboTwin Sim. 17M 0.08 AgiBot-World (Beta) Real 206M 0.18 RoboMind Real 5M 0.02 EgoDex Human 68M 0.08”
- **hzNote** — “it generates 209.7 hours of simulation data per day on 8 RTX 4090 GPUs”
- **org** — “1 1 footnotetext: Shanghai AI Laboratory”
- **license** — “License: CC BY 4.0”
- **links.github** — “「注」https://github.com/InternRobotics/InternVLA-A1（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### LingBot-VLA（`lingbot-vla`）

- 论文：https://arxiv.org/abs/2601.18692
- 机构 / 发布：Robbyant · 2026-01
- 框架：Qwen2.5-VL 预训练 VLM（论文正文点名）；发布权重为 lingbot-vla-4b + “action expert” 动作专家 + Flow Matching 条件流匹配生成连续动作 chunk（预训练 chunk 长度 50）
- 参数量：4B（官方发布权重 lingbot-vla-4b；论文正文未给总参数量）　速度：未公开　训练数据：约 20,000 小时真机多本体数据，覆盖 9 种常见双臂机器人构型；GM-100 用 100 任务 × 4 平台评测
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2601.18692> · <https://github.com/Robbyant/lingbot-vla>

正文核对：
- **backbone** — “LingBot-VLA integrates the pre-trained VLM ( i.e. , Qwen2.5-VL [ 2 ] ) with an initialized action generation module called ‘action expert’”
- **actionHead** — “We employ Flow Matching [ 16 ] for continuous action modeling”
- **architecture** — “organized via a Mixture-of-Transformers (MoT) architecture like BAGEL [ 10 ] , where vision-language and action modalities are processed through distinct transformer pathways”
- **params** — “官方发布权重为 lingbot-vla-4b（4B），论文正文只点名 Qwen2.5-VL 主干、未给总参数量（来源：官方仓库，非论文正文）”
- **benchmark** — “16.20% 34.32% 16.87 % 35.16 %”
- **benchmark** — “Average SR 82.74% 86.50% 88.56%”
- **benchmark** — “Average SR 76.76% 85.34% 86.68%”
- **trainingData** — “pre-trained on an extensive corpus approximate 20,000 hours of multi-embodiment data”
- **compute** — “achieves a throughput of 261 samples per second on an 8-GPU cluster”
- **weights** — “we provide open access to the code, base model, and benchmark data”
- **code** — “https://github.com/robbyant/lingbot-vla”
- **license** — “LICENSE 徽章为 Apache-2.0；GM-100 benchmark 数据另放 huggingface.co/datasets/robbyant/gm100（来源：官方仓库 README，非论文正文）”
- **data** — “只放了 GM-100 benchmark 数据（huggingface.co/datasets/robbyant/gm100），2 万小时预训练语料未发布，故记 partial（来源：官方仓库 README，非论文正文）”
- **hz** — “「注」controlHz 记「未公开」——正文没有闭环控制频率、也没有每 chunk 延迟，只有训练吞吐”

### LingBot-VA（`lingbot-va`）

- 论文：https://arxiv.org/abs/2601.21998
- 机构 / 发布：Robbyant · 2026-01
- 框架：视频流初始化自 Wan2.2-5B（d_v=3072、30 层）；动作流同深度、宽度 d_a=768 + 动作流单层 MLP 编解码（hidden 256）+ 线性投影头；条件流匹配，推理 Euler 3 步出视频、10 步出动作，chunk K 训练时取自 [1,4]
- 参数量：5.3B（视频流 Wan2.2-5B + 动作流约 350M）　速度：未公开　训练数据：先在整理的 in-the-wild 视频 + 机器人动作数据上预训练 1.4T tokens；下游用 RoboTwin 2.0（2,500 clean + 25,000 randomized 演示）与 LIBERO 四套件微调
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2601.21998> · <https://github.com/Robbyant/lingbot-va>

正文核对：
- **backbone** — “a video stream initialized from Wan2.2-5B (a large-scale pretrained video generation model with dimension d_v”
- **params** — “resulting in approximately 350M additional parameters and a total model size of 5.3B parameters”
- **actionHead** — “The action encoder phi and decoder are implemented as single-layer MLPs with hidden dimension 256”
- **architecture** — “we employ a Mixture-of-Transformers (MOT) architecture [ 5 , 43 , 19 ] , where video and action tokens are processed by separate transformer blocks at each layer”
- **benchmark** — “achieves an average success rate of 92.9% (Easy) and 91.6% (Hard)”
- **benchmark** — “we obtain an average success rate of 98.5%”
- **hz** — “We downsample the original 50 Hz video to 12.5 Hz while maintaining the action frequency at 50Hz”
- **trainingData** — “We pretrain LingBot-VA on the curated dataset for 1.4T tokens”
- **weights** — “https://github.com/robbyant/lingbot-va”
- **code** — “https://github.com/robbyant/lingbot-va”
- **license** — “LICENSE.txt 为 Apache-2.0；权重 lingbot-va-base 与 post-train 权重、RoboTwin/LIBERO 后训练数据集均已发布（来源：官方仓库 README，非论文正文）”
- **data** — “只发布后训练数据集 robbyant/robotwin-clean-and-aug-lerobot 与 robbyant/libero-long-lerobot，1.4T token 预训练语料未放，故记 partial（来源：官方仓库 README，非论文正文）”
- **hz** — “「注」controlHz 记「未公开」——正文只给训练时的动作频率，没有闭环控制频率”

### LingBot-World（`lingbot-world`）

- 论文：https://arxiv.org/abs/2601.20540
- 机构 / 发布：Robbyant · 2026-01
- 框架：14B Wan2.2 图生视频扩散模型做初始化，沿用其两专家 MoE 设计（高噪声专家管全局结构、低噪声专家管细节） + 不输出机器人动作：相机旋转用 Plücker embedding、键盘离散输入用 multi-hot，拼接后经 AdaLN 注入 DiT block 做动作条件生成
- 参数量：28B（两个约 14B 专家，每个去噪步只激活 1 个，推理算力与显存等同稠密 14B）　速度：未公开　训练数据：大规模开放域视频 + 机器人交互视频，经 VLM 语义分析筛质量；渐进课程把序列时长从 5 s 拉到 60 s；动作条件阶段注入相机位姿与键盘动作
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2601.20540> · <https://github.com/Robbyant/lingbot-world>

正文核对：
- **params** — “Each expert contains approximately 14B parameters, resulting in a total model size of 28B parameters, while only one expert is activated at each denoising timestep”
- **backbone** — “we adopt the 14B-parameter Wan2.2 image-to-video diffusion model [ 77 ] as our pre-trained model”
- **actionHead** — “we represent camera rotation using Plücker embeddings, which provide a geometric representation suitable for continuous 3D transformations”
- **architecture** — “We replace full temporal attention with block causal attention, combining local bidirectional dependencies within chunks and global causality across chunks”
- **benchmark** — “Ours 0.6683 0.5660 0.8857 0.9895 0.9648 0.2178”
- **benchmark** — “achieving a score of 0.8857 compared to 0.7612 for Yume-1.5 and 0.7217 for HY-World 1.5”
- **hz** — “achieving a latency of under 1 second when producing 16 frames per second”
- **hz** — “16 fps throughput when processing 480p videos on a system with one GPU node”
- **code** — “https://github.com/robbyant/lingbot-world”
- **weights** — “权重 lingbot-world-base-cam 与 lingbot-world-fast 已发布在 HF/ModelScope；LICENSE.txt 为 Apache-2.0（来源：官方仓库 README，非论文正文）”
- **hz** — “「注」controlHz 记「未公开」——世界模型不闭环控制，只报生成帧率与交互延迟”

### LingBot-Depth（`lingbot-depth`）

- 论文：https://arxiv.org/abs/2601.17895
- 机构 / 发布：Robbyant · 2026-01
- 框架：ViT-Large（ViT-L/14，24 层 self-attention）编码 RGB-D token，另留 [cls] token；深度由浅层 Transformer 解码器从 patch token 重建 + 无动作输出。输出精修后的 metric 深度图，供抓取/跟踪等下游使用
- 参数量：未公开　速度：未公开　训练数据：3M 自采 RGB-D（2M 真实 + 1M 合成）+ 开源深度数据集，共约 10M 训练样本；数据管线另从 442 个室内场景渲染了 10M 合成样本；数据已随仓库发布
- 开源：权重 open / 代码 open / 数据 open / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2601.17895> · <https://github.com/Robbyant/lingbot-depth>

正文核对：
- **backbone** — “which are fed into a ViT-Large encoder with 24 self-attention blocks”
- **architecture** — “we present LingBot-Depth , a depth completion model which leverages visual context to refine depth maps through masked depth modeling”
- **trainingData** — “Using 3 million self-curated RGB-D samples together with open-source depth datasets”
- **trainingData** — “total of 10M training samples for masked depth modeling”
- **benchmark** — “Ours 0.175 0.020 0.223 0.038 0.289 0.060 0.345 0.083 0.089 0.014 0.124 0.021 0.146 0.027 0.181 0.033”
- **benchmark** — “reducing RMSE by 47%(indoor)and 38%(outdoor)compared to the best baseline”
- **benchmark** — “our model achieves a 50% success rate by producing geometrically plausible depth estimates, despite occasional inaccuracies on highly transparent surfaces”
- **data** — “We release the code, checkpoint, and 3M RGB-depth pairs(including 2M real data and 1M simulated data”
- **weights** — “README Model Zoo 列出 LingBot-Depth-v0.5 / v0.1 / LingBot-Depth-DC 三个 HF 权重，Apache-2.0（来源：官方仓库，非论文正文）”
- **data** — “README：The curated 3M RGB-D dataset is now available at Hugging Face（robbyant/mdm_depth）（来源：官方仓库，非论文正文）”

### Gemini Robotics 1.5（`gemini-robotics-1-5`）

- 论文：https://arxiv.org/abs/2510.03342
- 机构 / 发布：Gemini Robotics Team, Google DeepMind · 2025-10
- 框架：基于新一代 Gemini 的 VLA（GR 1.5）；配套 Gemini Robotics-ER 1.5 VLM 作 orchestrator + 输出代表机器人动作的连续数值；Thinking VLA 先出自然语言思考 trace 再出动作
- 参数量：未公开　速度：未公开　训练数据：多本体机器人数据（ALOHA、双臂 Franka、Apollo 人形）+ 真实与合成人类视频（无需动作标注即可用）；正文未给数据规模与配比
- 开源：权重 closed / 代码 closed / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2510.03342>

正文核对：
- **framework.backbone** — “Gemini Robotics 1.5 features a novel architecture and a Motion Transfer (MT) mechanism, w”
- **framework.actionHead** — “generates continuous numerical values that represent robot actions, and additiona”
- **framework.architecture** — “We refer to the new training recipe as Motion Transfer (MT) in our results”
- **training.data** — “control multiple robots, including the ALOHA, Bi-arm Franka, and Apollo humanoid robo”
- **training.compute** — “TPU v4, v5p and v6e.”
- **perf.hzNote** — “run the model at 5Hz and simulate inference late”
- **perf.benchmarks(进度分)** — “frequently achieves scores near 8”
- **perf.benchmarks(失败率)** — “Total failure rates 
 44.5% 
 ”
- **org** — “Gemini Robotics Team, Google DeepMind”
- **openness.license** — “License: CC BY 4.0
”
- **released** — “Submitted on 2 Oct 2025”

### X-VLA（`x-vla`）

- 论文：https://arxiv.org/abs/2510.10274
- 机构 / 发布：Tsinghua University, Institute for AI Industry Research (AIR) · 2025-10
- 框架：soft-prompted 标准 Transformer 编码器（不用 VLM 解码器）；每个本体/相机/频率组合对应一段可学习 soft prompt + flow matching 动作头（紧凑架构，由标准 Transformer 编码器输出驱动）
- 参数量：0.9B（X-VLA-0.9B 实例）　速度：未公开　训练数据：290K episode 异构混合：Droid + Robomind + Agibot，覆盖 7 个数据源、多个本体
- 开源：权重 open / 代码 open / 数据 partial / 许可 CC BY-NC-ND 4.0
- 来源：<https://arxiv.org/abs/2510.10274>

正文核对：
- **params** — “We implement X-VLA-0.9B , a 0.9B instantiation of X-VLA”
- **backbone** — “relies exclusively on soft-prompted standard Transformer encoders, enjoying both scalability and simplicity”
- **actionHead** — “a neat flow-matching-based VLA architecture”
- **trainingData** — “a curated heterogeneous data mixture comprising 290K episodes from Droid”
- **compute** — “The pretraining of X-VLA-0.9B was carried out on 64 NVIDIA A100 GPUs with a global batch size of 1024, spanning approximately 4 days”
- **benchmark** — “X-VLA-0.9B achieves 93% success rate on LIBERO and 54% on Simpler-WidowX”
- **benchmark** — “our X-VLA-0.9B model achieves a throughput of nearly 100% success rate and 33 completed folds per hour”
- **dataRelease** — “Importantly, we will release the dataset to facilitate future research in dexterous manipulation”
- **site** — “https://thu-air-dream.github.io/X-VLA/”
- **license** — “License: CC BY-NC-ND 4.0”
- **openness.weights** — “We have released the LoRA fine-tuning code, along with checkpoints and the associated inference code. （来源：官方仓库/模型卡，非论文正文）”

### WALL-OSS（`wall-oss`）

- 论文：https://arxiv.org/abs/2509.11766
- 机构 / 发布：X Square Robot（自变量机器人） · 2025-09
- 框架：QwenVL2.5-3B 主主干；用静态路由 MoE 给不同任务分配不同 FFN，形成紧耦合跨模态结构 + flow matching 连续动作分支（与 VLM 共享同一主干，非外挂解码头）
- 参数量：未公开　速度：未公开　训练数据：自采真机动作数据 + 开源动作数据（DROID、BC-Z、BRIDGE 等）+ 多模态/具身 VQA；语料超 10,000 小时
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2509.11766> · <https://github.com/X-Square-Robot/wall-x>

正文核对：
- **backbone** — “We adopt QwenVL2.5-3B as the main backbone.”
- **architecture** — “we adopt a single-model Uni - CoT formulation that learns end-to-end mappings from instruction to CoT, sub-tasks, and continuous actions”
- **actionHead** — “Integration focuses on high-frequency continuous control with flow matching over real and unified open-source trajectories”
- **trainingData** — “The corpus exceeds 10,000 hours and comprises three complementary components”
- **benchmark** — “Letter 87% 26% 9% Number 95% 80% 35%”
- **benchmark** — “WALL-OSS 91.6% 87.6% 69.0%”
- **benchmark** — “the pre-trained models—WALL-OSS and pi_0 —achieve a 100% success rate on the in-distribution (ID) task”
- **release** — “we also open-source comprehensive training code and model checkpoints”
- **github** — “https://github.com/X-Square-Robot/wall-x”
- **site** — “https://x2robot.com/en/research/68bc2cde8497d7f238dde690”
- **license** — “License: CC BY 4.0”

### Video Generators are Robot Policies（`video-policy`）

- 论文：https://arxiv.org/abs/2508.00795
- 机构 / 发布：Columbia University（与 Toyota Research Institute 合作） · 2025-08
- 框架：Image-To-Video Stable Video Diffusion（SVD）视频 U-Net + 冻结 SVD VAE，CLIP 文本嵌入经 cross-attention 条件化 + 1D CNN 动作 U-Net（改自 Diffusion Policy），以视频 U-Net 第 9/14/17/20/23 解码层特征的 CNN adapter 向量为条件；动作损失梯度不回传视频支路
- 参数量：未公开　速度：未公开　训练数据：RoboCasa / Libero10 每个任务 50 条人类示教（仿真，256×256）；真机 5 个任务每任务 200 条手持夹爪示教
- 开源：权重 partial / 代码 partial / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2508.00795>

正文核对：
- **backbone** — “Building off of the Image-To-Video Stable Video Diffusion (SVD) [ 12 ] architecture, we condition the Video U-Net mu_theta via cross-attention on the CLIP [ 10 ] embedding phi(c)”
- **actionHead** — “We extend the architecture to decode actions using an action U-Net, alpha_theta , which is conditioned on intermediate features from the video denoising network.”
- **architecture** — “This occurs per denoising step i , tightly integrating the video and action predicting, and allowing actions and videos to be generated simultaneously.”
- **data** — “For each task, 200 demonstrations are collected for training.”
- **compute** — “We fine-tuned the model on eight A100 GPUs over approximately two weeks and observed that training any further did not yield performance improvements.”
- **hzNote** — “On an A100 GPU, a 25 frame video takes around 9 seconds to generate with a resolution of 256 × 256 and 30 diffusion steps.”
- **benchmarks** — “Avg. Task Success Rate 0.06 0.23 0.41 0.43 0.50 0.51 0.57 0.50 0.63 0.66 Table 1”
- **benchmarks** — “Avg. Task Success Rate 0.53 0.58 0.54 0.00 0.85 0.60 0.90 0.94 Table 2”
- **benchmarks** — “Pick and Place 1.0 0.9 0.8 M&Ms to Cup 0.8 0.9 0.2”
- **code** — “We will release our code, models and implementation details for reproducibility.”
- **released** — “License: CC BY 4.0 arXiv:2508.00795v1 [cs.RO] 01 Aug 2025”
- **org** — “Affiliation: Columbia University Toyota Research Institute videopolicy.cs.columbia.edu”

### Genie Envisioner（`genie-envisioner`）

- 论文：https://arxiv.org/abs/2508.05635
- 机构 / 发布：AgiBot Genie Team（智元机器人；另有 LV-NUS Lab、北航合作） · 2025-08
- 框架：GE-Base：指令条件多视角视频扩散 Transformer（DiT），基座选 LTX-Video 2B 或 COSMOS2 2B；三路相机 + 稀疏记忆帧 + 冻结 T5-XXL 文本编码 + GE-Act：160M 参数自回归动作解码器，与视觉 DiT 并行、经 cross-attention 取视觉 latent，flow matching 出动作块（54 步）
- 参数量：GE-Act 动作解码器 160M；GE-Base 基于 2B 级视频 DiT（LTX-Video 2B 或 COSMOS2 2B）　速度：30 Hz　训练数据：AgiBot-World-Beta：约 100 万条真机双臂多视角视频-语言序列，合计 2,967 小时
- 开源：权重 partial / 代码 partial / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2508.05635>

正文核对：
- **params** — “we select LTX-Video 2B ( HaCohen et al., 2024 ) and COSMOS2 2B ( Agarwal et al., 2025 ) as our base models.”
- **actionHead** — “with a lightweight 160M-parameter autoregressive action decoder”
- **data** — “This dataset comprises approximately one million high-quality real-world dual-arm robotic manipulation episodes, totaling 2,967 hours, collected via human teleoperation.”
- **compute** — “The model is trained end-to-end on the AgiBot-World-Beta dataset using 32 NVIDIA A100 GPUs for approximately seven days.”
- **controlHz** — “The video DiT operates at 5 Hz, while the action model runs at 30 Hz, resulting in a temporal resolution ratio of 1 to 6.”
- **controlHz** — “the forward pass for 54 steps is completed in 200 ms on an onboard NVIDIA RTX 4090 GPU mounted on a real-world robot”
- **benchmarks** — “In contrast, in-domain pretraining achieves 64 SR and 81 E2E, which further improve to 76% and 89% when combined with general video pretraining.”
- **code** — “All code, models, and benchmarks will be released publicly.”
- **released** — “License: CC BY 4.0 arXiv:2508.05635v3 [cs.RO] 04 Nov 2025”
- **org** — “Affiliation: AgiBot Genie Team”

### Genie 3（`genie-3`）

- 论文：https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/
- 机构 / 发布：Google DeepMind · 2025-08
- 框架：未公开 + 未公开
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 closed / 代码 closed / 数据 未公开 / 许可 未公开
- 来源：<https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/>

正文核对：
- **released** — “August 5, 2025”
- **family** — “a general purpose world model that can generate an unprecedented diversity of interactive environments”
- **perf.hzNote** — “Genie 3 can generate dynamic worlds that you can navigate in real time at 24 frames per second, retaining consistency for a few minutes at a resolution of 720p.”
- **perf.hzNote** — “with visual memory extending as far back as one minute ago”
- **perf.hzNote** — “The model can currently support a few minutes of continuous interaction, rather than extended hours.”
- **framework.architecture** — “During the auto-regressive generation of each frame, the model has to take into account the previously generated trajectory that grows with time.”
- **framework.architecture** — “which we refer to as promptable world events”
- **framework.architecture** — “Other methods such as NeRFs and Gaussian Splatting also allow consistent navigable 3D environments, but depend on the provision of an explicit 3D representation.”
- **openness.weights** — “we are announcing Genie 3 as a limited research preview, providing early access to a small cohort of academics and creators”
- **links.site** — “「注」https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### GR-3（`gr-3`）

- 论文：https://arxiv.org/abs/2507.15493
- 机构 / 发布：ByteDance Seed · 2025-07
- 框架：VLM 主干（技术报告未点名具体 VLM）；动作 DiT 层数为骨干一半，并只取骨干后半段层的 KV cache + flow matching 动作 DiT，DiT 内用 causal attention mask 建模 action chunk 内的时序依赖
- 参数量：4B　速度：未公开　训练数据：机器人轨迹 + 视觉语言数据共训；泛化任务采 35k 轨迹 / 101 个物体 / 69 小时，另用人类轨迹做 few-shot
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2507.15493>

正文核对：
- **params** — “In total, GR-3 contains 4B parameters.”
- **backbone** — “the action DiT contains half the number of layers compared to the VLM backbone and utilizes only the KV cache from the latter half of the VLM layers”
- **actionHead** — “GR-3 employs flow matching for action prediction”
- **architecture** — “GR-3 is co-trained on both robot trajectories and vision-language data with a flow-matching objective”
- **trainingData** — “we collected 35k robot trajectories covering 101 objects, accounting for a total of 69 hours for this task”
- **benchmark** — “especially in the IF setting (53.8% vs 97.5% in terms of success rate)”
- **benchmark** — “It boosts the success rate from 40% to 77.1% in Unseen Instructions and from 40% to 57.8% in Unseen Objects.”
- **org** — “GR-3 Technical Report ByteDance Seed”
- **site** — “https://seed.bytedance.com/GR3”

### Being-H0（`being-h0`）

- 论文：https://arxiv.org/abs/2507.15597
- 机构 / 发布：Peking University（BeingBeyond） · 2025-07
- 框架：InternVL3（InternViT-300M 视觉编码器 + 2 层 MLP projector）；1B/8B/14B 三个规模 + 部件级 GRQ 手部运动 tokenizer（每只手每秒 128 token），与视觉/语言共享注意力做自回归输出
- 参数量：1B / 8B / 14B（InternVL3 三规模）　速度：未公开　训练数据：UniHand：>440K 任务轨迹、>1.3 亿帧、>1,100 小时视频，生成 >1.65 亿 运动-指令对
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2507.15597>

正文核对：
- **params** — “we consider three scales of InternVL3 (1B, 8B, and 14B) as the backbone”
- **backbone** — “This backbone comprises a pre-trained InternViT-300M as the visual encoder and a 2-layer MLP as the projector.”
- **actionHead** — “we introduce an effective part-level motion tokenization based on grouped residual quantization (GRQ)”
- **trainingData** — “contains more than 440K task trajectories, covering over 130 million frames and over 1,100 hours of video”
- **trainingData** — “produces over 165 million motion-instruction pairs, offering large-scale supervision for dexterous VLA learning”
- **benchmark** — “Being-H0 0.75 0.65 0.60 0.85 0.60 1.00 0.75”
- **benchmark** — “Table 7 : Performance comparison: Success rates (%) of Being-H0 versus baseline models on real-world dexterous manipulation tasks.”
- **org** — “1 Peking University 2 Renmin University of China 3 BeingBeyond”
- **site** — “https://beingbeyond.github.io/Being-H0”
- **license** — “License: arXiv.org perpetual non-exclusive license”

### SmolVLA（`smolvla`）

- 论文：https://arxiv.org/abs/2506.01844
- 机构 / 发布：Hugging Face / Sorbonne University · 2025-06
- 框架：SmolVLM-2（SigLIP 视觉编码 + SmolLM2 语言解码）；只用前 16 层 LLM、每帧视觉 token 限 64 个（不用 image tiling） + flow matching 动作专家（≈100M），交替 cross-attention / self-attention 层，一次出 n=50 步动作 chunk，推理固定 10 步 flow
- 参数量：450M（动作专家约 100M）；另有 0.24B / 2.25B 变体　速度：未公开　训练数据：481 个社区数据集（≈10M episodes）+ 4 个自采真机数据集（SO100 / SO101）
- 开源：权重 open / 代码 open / 数据 open / 许可 arXiv.org perpetual non-exclusive license（论文）
- 来源：<https://arxiv.org/abs/2506.01844>

正文核对：
- **params** — “contains 450 million parameters, with approximately 100 million dedicated to the action e”
- **framework.backbone** — “we choose SmolVLM-2 ( Marafioti et al., 2025 ) , an efficient model optimized for multi-image and video in”
- **framework.actionHead** — “The action expert is trained with flow matching to output chunks of n=50 act”
- **framework.architecture** — “an Action Expert of alternating cross-attention (gold) and self-attention (light yellow) blocks,”
- **training.data** — “we selected a subset of 481 community datasets obtained from Hugging Fa”
- **training.compute** — “the project consumed approximately 30k GPU hou”
- **perf.hzNote** — “we introduce an asynchronous inference stack decoupling perception and action prediction from action execution, allowing higher control rates with chunked action generati”
- **perf.benchmarks(LIBERO)** — “SmolVLA (0.45B) 
 No 
 90 
 96 
 92 
 71 ”
- **perf.benchmarks(MetaWorld)** — “SmolVLA (0.45B) 
 No 
 82.5 
 41.8 
 45.0 
 60.”
- **perf.benchmarks(SO100)** — “SmolVLA (0.45B) 
 75 
 90 
 70 
 ”
- **openness.weights** — “an open-source initiative featuring a compact yet capable VLA model, released alongside reproducible and efficient training and inference recipes”
- **org** — “Hugging Face, Sorbonne University”
- **openness.license** — “License: arXiv.org perpetual non-exclusive licens”
- **released** — “Submitted on 2 Jun 2025”

### WorldVLA（`worldvla`）

- 论文：https://arxiv.org/abs/2506.21539
- 机构 / 发布：DAMO Academy, Alibaba Group · 2025-06
- 框架：Chameleon（理解+生成统一模型）：图像用 VQ-GAN、文本用 BPE、动作单独 tokenizer，三者共享同一词表与 LLM + 离散动作 token（每维 256 bin、共 7 token/步）+ action attention masking 做 action chunk
- 参数量：未公开　速度：未公开　训练数据：LIBERO（LIBERO-90 做预训练，按 OpenVLA 口径过滤失败轨迹与空动作）
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 CC BY-NC-SA 4.0
- 来源：<https://arxiv.org/abs/2506.21539> · <https://github.com/alibaba-damo-academy/WorldVLA>

正文核对：
- **backbone** — “We initilize the model from Chameleon ( Team, 2024 ) since it is a unified model for image understanding and generation.”
- **actionHead** — “The action tokenizer discretizes each dimension of continuous robot actions into one of 256 bins”
- **architecture** — “an autoregressive action world model for unified action and image understanding and generation”
- **trainingData** — “LIBERO-90 provides 90 short-horizon tasks for pretraining.”
- **benchmark** — “WorldVLA (512 * 512) ✗ 87.6 96.2 83.4 60.0 81.8”
- **benchmark** — “WorldVLA (256 * 256) ✗ 85.6 89.0 82.6 59.0 79.1”
- **github** — “https://github.com/alibaba-damo-academy/WorldVLA”
- **license** — “License: CC BY-NC-SA 4.0”
- **openness.weights** — “「注」[![hf_checkpoint](https://img.shields.io/badge/🤗-Checkpoints-9C276A.svg)](https://huggingface.co/Alibaba-DAMO-Academy/RynnVLA-002) （来源：官方仓库/模型卡，非论文正文）”

### V-JEPA 2（`v-jepa-2`）

- 论文：https://arxiv.org/abs/2506.09985
- 机构 / 发布：FAIR at Meta · 2025-06
- 框架：自监督视频编码器 ViT（最大约 1B 参数），预训练语料超过 100 万小时互联网视频；动作条件世界模型 V-JEPA 2-AC 为 300M 块因果注意力 transformer + 无策略头：动作条件预测器自回归预测下一帧表征，靠 MPC/规划优化出动作序列
- 参数量：编码器最大 1B（ViT-g）；V-JEPA 2-AC 300M　速度：未公开　训练数据：>1M 小时互联网视频与图像；动作条件阶段用 Droid 的 62 小时 / 23k 条无标注机器人视频
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2506.09985> · <https://github.com/facebookresearch/vjepa2>

正文核对：
- **params** — “We train the V-JEPA 2 encoder with up to 1 billion parameters and with more than 1 million hours of video.”
- **params** — “Our action-conditioned world model is a 300M-parameter transformer network employing a block-causal attention mechanism”
- **actionHead** — “which autoregressively predicts the representation of the next video frame conditioned on an action and previous states.”
- **data** — “using less than 62 hours of unlabeled robot videos from the Droid dataset”
- **hzNote** — “the V-JEPA 2-AC world model requires only 16 seconds per action and leads to higher performance across all considered robot skills.”
- **benchmarks** — “V-JEPA 2-AC (ours) Lab 1 100% 70% 30% 90% 80% 80% 80% Lab 2 100% 60% 20% 60% 70% 80% 50% Avg 100% 65% 25% 75% 75% 80% 65%”
- **code** — “Code: https://github.com/facebookresearch/vjepa2”
- **site** — “Blogpost: https://ai.meta.com/blog/v-jepa-2-world-model-benchmarks”
- **org** — “Mahmoud Assran Affiliation: FAIR at Meta Core Team”
- **released** — “License: CC BY 4.0 arXiv:2506.09985v1 [cs.AI] 11 Jun 2025”
- **openness.weights** — “You can also use our pretrained checkpoints on Huggingface for V-JEPA 2. （来源：官方仓库/模型卡，非论文正文）”

### UniVLA（`univla`）

- 论文：https://arxiv.org/abs/2505.06111
- 机构 / 发布：The University of Hong Kong（OpenDriveLab / AgiBot） · 2025-05
- 框架：Prismatic-7B VLM（SigLIP 视觉编码器 + Llama LLM），视觉 token 与语言指令投影后自回归建模 + 自回归离散潜动作 token 规划 + 仅 10.8M 参数的轻量解码器还原可执行轨迹；动作头合计 12.6M
- 参数量：约 123M 可训练参数（含 12.6M 动作头）；VLM 主干为 Prismatic-7B　速度：10 Hz　训练数据：OpenX 操作数据子集 + GNM 导航数据 + Ego4D 人类视频；只 Bridge-V2 也能训出 SOTA
- 开源：权重 partial / 代码 open / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2505.06111> · <https://github.com/OpenDriveLab/UniVLA>

正文核对：
- **params** — “With the addition of the action head comprising merely 12.6M parameters, the total number of trainable parameters is approximately 123M.”
- **backbone** — “our generalist policy is built upon the Prismatic-7B [ 37 ] vision-language model (VLM)”
- **actionHead** — “we employ a lightweight decoder with only 10.8M parameters to translate latent actions into executable trajectories”
- **architecture** — “Our recipe for generalist policy consists of three key stages”
- **controlHz** — “closed-loop inference frequency of 10Hz on an NVIDIA RTX 4090 GPU”
- **trainingData** — “We pretrain our full latent action model on manipulation data, navigation data and human videos data, which are a subset of Open X-Embodiment”
- **compute** — “Our approach achieves competitive results with only 960 A100-hours of pretraining”
- **benchmark** — “UniVLA achieves an average performance of 95.2% by pretraining on the full dataset”
- **benchmark** — “Bridge-V2 dataset, UniVLA attains 92.5% average performance”
- **benchmark** — “UniVLA (Full) 93.3 2.87 100.0 2.33 46.7 2.47 86.7 2.87 81.7 2.63”
- **github** — “https://github.com/OpenDriveLab/UniVLA”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **openness.weights** — “univla-latent-action-model（仅潜动作模型权重在 HF 发布，策略权重未列入）（来源：官方仓库/模型卡，非论文正文）”

### DreamGen（`dreamgen`）

- 论文：https://arxiv.org/abs/2505.12705
- 机构 / 发布：NVIDIA · 2025-05
- 框架：以 WAN 2.1 为基座视频世界模型（LoRA 微调到目标机器人本体）；DreamGen Bench 另评测 Hunyuan、CogVideoX、WAN 2.1、Cosmos + 无端到端动作头：用 IDM（SigLIP-2 视觉编码器 + 扩散 Transformer，flow matching）或 LAPA 隐动作模型从生成的视频反解伪动作
- 参数量：未公开　速度：未公开　训练数据：RoboCasa 视频世界模型用 1,200 条人类示教、最多 24 万条神经轨迹；GR1 2,884 条轨迹、DROID 49,895 条；真机每任务 100 条示教（默认只用 10%）；LAPA 训练集合计 438.1M 帧 / 5,721 小时
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2505.12705>

正文核对：
- **backbone** — “For the majority of our downstream robot experiments, we utilize WAN2.1 [ 9 ] as our base video world model.”
- **actionHead** — “For the inverse dynamics model (IDM) architecture, we use diffusion transformers with SigLIP-2 vision encoder and train with a flow matching objective.”
- **data** — “In this particular setup, we train our video world model on 1,200 original human demonstrations”
- **data** — “For real-world experiments, we collect 100 trajectories per task for the four GR1 and three Franka tasks.”
- **compute** — “For instance, generating the 240k-sample RoboCasa dataset took 54 hours on 1500 NVIDIA L40 GPUs.”
- **hzNote** — “we condition the latent action model on the current frame and the future frame (1 second ahead) of the trajectory”
- **benchmarks** — “Average 17.44 32.07 49.59 23.32 39.94 57.61 20.55”
- **benchmarks** — “DreamGen show consistent gains on success rate across all robots: from 37% to 46.4% on average of 4 GR1 humanoid tasks”
- **benchmarks** — “while DreamGen enables 43.2% success rates on new behaviors in seen environments and 28.5% in completely unseen environments”
- **released** — “License: CC BY 4.0 arXiv:2505.12705v2 [cs.RO] 17 Jun 2025”
- **site** — “https://research.nvidia.com/labs/gear/dreamgen Abstract We introduce DreamGen”
- **org** — “Affiliation: NVIDIA”

### GR00T N1.5（`groot-n15`）

- 论文：https://nvidianews.nvidia.com/news/nvidia-powers-humanoid-robot-industry-with-cloud-to-robot-computing-platforms-for-physical-ai
- 机构 / 发布：NVIDIA · 2025-05
- 框架：NVIDIA Eagle VLM（N1.5 起自 Eagle 2.5 调优，预训练与微调全程冻结）编码图像与文本；图像走 SigLIP2 ViT、文本走 T5，本体状态用按 embodiment ID 索引的 MLP 编码 + flow matching 动作变换器（实现为 DiT，用 AdaLN 注入扩散步条件），一次出一段连续 action chunk；动作经每个 embodiment 独立的 MLP 编码/解码，输出为连续值向量，维度随机器人自由度而定
- 参数量：3B（GR00T-N1.5-3B 为中等规模版，safetensors 标注 3B params）；其中 VLM 为 2.1B　速度：未公开　训练数据：预训练混合：内部 GR-1 数据、OpenXE、仿真 GR-1（DexMG）、DreamGen 神经轨迹、AgiBot-Beta；官方另发布含 24,000 条人形运动轨迹的 Open-Source Physical AI Dataset 用于训练 GR00T N 系列（HF 模型卡关联数据集 nvidia/PhysicalAI-Robotics-GR00T-X-Embodiment-Sim）
- 开源：权重 open / 代码 open / 数据 partial / 许可 NVIDIA License（仅限非商用）
- 来源：<https://nvidianews.nvidia.com/news/nvidia-powers-humanoid-robot-industry-with-cloud-to-robot-computing-platforms-for-physical-ai> · <https://github.com/NVIDIA/Isaac-GR00T/tree/main>

正文核对：
- **released** — “May 18, 2025”
- **name** — “NVIDIA today announced NVIDIA Isaac GR00T N1.5”
- **framework.params** — “Isaac GR00T N1.5-3B is the medium-sized version of our model built using pre-trained vision and language encoders”
- **framework.params** — “3B params”
- **framework.params(VLM)** — “GR00T N1.5 VLM 2.1B 40.4 89.6”
- **framework.backbone** — “As with N1, GR00T N1.5 uses an NVIDIA Eagle VLM to encode text and visual observations.”
- **framework.backbone** — “We have updated the VLM of GR00T N1.5, starting from Eagle 2.5 and tuned for better grounding capabilities and physical understanding.”
- **framework.backbone** — “The VLM model is frozen during both pretraining and finetuning.”
- **framework.backbone** — “Red, Green, Blue (RGB) camera frames are processed through a pre-trained vision transformer (SigLip2).”
- **framework.actionHead** — “uses a flow matching action transformer to model a chunk of actions conditioned on vision, language and proprioception”
- **framework.actionHead** — “The flow matching transformer is implemented as a diffusion transformer (DiT), in which the diffusion step conditioning is implemented using adaptive layernorm (AdaLN).”
- **framework.architecture** — “In GR00T-N1.5, the MLP connector between the vision-language features and the diffusion-transformer (DiT) has been modified for improved performance on our sim benchmarks.”
- **framework.architecture** — “In addition to the flow matching loss used by N1, for N1.5 we add Future LAtent Representation Alignment (see FLARE project).”
- **training.compute** — “We trained GR00T N1.5 for 250K steps on 1K H100 GPUs with global batch size 16384.”
- **training.data** — “Our pretraining mixture included internal GR-1 data, OpenXE, simulated GR-1 (a.k.a. DexMG), neural trajectories from DreamGen , and AgiBot-Beta”
- **training.data** — “which now includes 24,000 high-quality humanoid robot motion trajectories used to develop GR00T N models”
- **training.compute** — “in just 36 hours, compared with what would have taken nearly three months of manual human data collection”
- **perf.controlHz** — “to model a chunk of actions conditioned on vision, language and proprioception”
- **perf.benchmarks.LanguageTable** — “Language table 52.8% 93.2%”
- **perf.benchmarks.SimGR1Language** — “Sim GR-1 Language 36.4% 54.4%”
- **perf.benchmarks.realGR1** — “Overall success rate 43.3% 83.0%”
- **perf.benchmarks.unitreeG1** — “Success rate 44.0% 98.8% 84.2%”
- **perf.benchmarks.robocasa** — “RoboCasa, 30 Demos per Task 17.4 47.5”
- **perf.benchmarks.dreamGenVerbs** — “We find that GR00T N1.5 achieved a 38.3% success rate across 12 DreamGen tasks, versus 13.1% for GR00T N1.”
- **openness.weights** — “NVIDIA Isaac GR00T N1.5 is an open foundation model for generalized humanoid robot reasoning and skills.”
- **openness.code** — “GitHub • Model Card”
- **openness.data** — “Our pretraining mixture included internal GR-1 data”
- **openness.license** — “This model is ready for non-commercial use.”
- **links.github** — “「注」https://github.com/NVIDIA/Isaac-GR00T/tree/main（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://research.nvidia.com/labs/gear/gr00t-n1_5/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.github** — “「注」https://github.com/NVIDIA/Isaac-GR00T/tree/main（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://research.nvidia.com/labs/gear/gr00t-n1_5/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.github** — “「注」https://github.com/NVIDIA/Isaac-GR00T/tree/main（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://research.nvidia.com/labs/gear/gr00t-n1_5/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### π0.5（`pi05`）

- 论文：https://arxiv.org/abs/2504.16054
- 机构 / 发布：Physical Intelligence · 2025-04
- 框架：沿用 π0 结构：PaliGemma VLM（2B）+ 独立 action expert + FAST token 自回归预测（含高层子任务）+ flow matching 连续动作积分，双路训练、推理时用 flow 出连续动作
- 参数量：2B VLM + 300M action expert（正文未给总参数量）　速度：50 Hz　训练数据：约 400 小时移动机械臂数据（约 100 个真实家庭）+ 非移动机器人数据 + 实验室任务数据 + 网页数据；97.6% 的首阶段样本来自非移动机械臂
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2504.16054> · <https://github.com/Physical-Intelligence/openpi>

正文核对：
- **backbone** — “builds upon pi_0 and adopts the PaliGemma VLM [ 5 ] as the backbone for visual-language understanding as well as an “action expert” for fast action generation”
- **params** — “for the action expert with 300M parameters”
- **params** — “for the 2B VLM initialized from PaliGemma weights”
- **actionHead** — “trained to predict actions both through autoregressive sampling of tokens (using the FAST tokenizer) and iterative integration of the flow field, combining the best of both worlds”
- **trainingData** — “about 400 hours of data of mobile manipulators performing household tasks in about 100 different home environments”
- **controlHz** — “target base velocities at 50 Hz (with action chunking)”
- **benchmark** — “The results in Figure 7 show that pi_0.5 was able to consistently succeed on a variety of tasks in each home”
- **site** — “https://pi.website/blog/pi05”
- **openness.weights** — “[Sept 2025] We released pi05, an upgraded version of pi0 with better open-world generalization. （来源：官方仓库/模型卡，非论文正文）”
- **openness.weights** — “π₀.₅ | Fine-Tuning | Base π₀.₅ model for fine-tuning | gs://openpi-assets/checkpoints/pi05_base （来源：官方仓库/模型卡，非论文正文）”

### Unified World Models (UWM)（`uwm`）

- 论文：https://arxiv.org/abs/2504.02792
- 机构 / 发布：University of Washington（Paul G. Allen School） · 2025-04
- 框架：diffusion transformer（12 层 / 768 维 / 12 头 + 8 个 register token）；ResNet-18 观测编码器，图像走冻结 SDXL VAE 潜空间 + 动作经浅层 MLP 编成 token，与图像 patch 一起进同一 transformer；动作/图像各用自己的 diffusion 时间步
- 参数量：未公开　速度：10 Hz　训练数据：DROID 机器人数据预训练，可与无动作视频共同训练；仿真实验用 LIBERO-90（4500 条轨迹）
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2504.02792>

正文核对：
- **backbone** — “We then patchify the latent images using a spatiotemporal patchifier of size (4,4,2)”
- **actionHead** — “The actions are encoded to tokens using a shallow MLP encoder share across timesteps.”
- **architecture** — “a UWM integrates an action diffusion process and a video diffusion process within a unified transformer architecture, where independent diffusion timesteps govern each modality”
- **controlHz** — “The robot operates at a control frequency of 10 Hz, allowing us to have responsive and smooth task execution.”
- **trainingData** — “we leverage the DROID dataset [ 25 ] as a source of pretraining data”
- **compute** — “takes 24 hours on 4 NVIDIA A100 GPUs using Pytorch DDP”
- **benchmark** — “UWM (Ours) 0.91 +- 0.07 0.93 +- 0.01 0.80 +- 0.02 0.68 +- 0.02 0.65 +- 0.01 0.79 +- 0.11”
- **benchmark** — “UWM (Ours) 0.86 / 0.92 0.76 / 0.84”
- **code** — “Videos and code are available at https://weirdlabuw.github.io/uwm/”
- **license** — “License: CC BY 4.0”

### GR00T N1（`groot-n1`）

- 论文：https://arxiv.org/abs/2503.14734
- 机构 / 发布：NVIDIA · 2025-03
- 框架：NVIDIA Eagle-2 VLM 作 System 2，取第 12 层表征喂给动作模块 + DiT flow-matching 动作模块（System 1），一次出 16 个动作；含 VLM 的 state/action 编码器以处理不同本体维度
- 参数量：2.2B（其中 VLM 1.34B）　速度：120 Hz　训练数据：88 小时自采遥操作 → 生成 827 小时神经轨迹视频；780,000 条仿真轨迹（≈6,500 小时）；另用 140,000 条外部真机轨迹与人类视频
- 开源：权重 open / 代码 open / 数据 open / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2503.14734> · <https://github.com/NVIDIA/Isaac-GR00T>

正文核对：
- **params** — “our publicly released GR00T-N1-2B model has 2.2B parameters in total, with 1.34B in the VLM”
- **framework.backbone** — “We use the NVIDIA Eagle-2 VLM ( Li et al., 2025 ) as the vision-language backbone.
S”
- **framework.actionHead** — “a DiT-based flow-matching policy that outputs high-frequency action”
- **framework.architecture** — “The System 2 reasoning module is a pre-trained Vision-Language Model (VLM) that runs at 10Hz on an NVIDIA L40 GPU. It”
- **training.data** — “from 88 hours to 827 hours”
- **training.compute** — “The training cluster is equipped with H100 NVIDIA GPUs connected via NVIDIA Quantum-2 InfiniBand”
- **perf.controlHz** — “generates closed-loop motor actions at a higher frequency (120Hz)”
- **perf.hzNote** — “The inference time for sampling a chunk of 16 actions is 63.9ms on an L40 GPU using bf”
- **perf.benchmarks(仿真)** — “GR00T-N1-2B 
 32.1% 
 66.5% 
 50.0% 
 45.0 % ”
- **perf.benchmarks(真机)** — “GR00T-N1-2B (Full Data) 
 82.0 % 
 70.9 % 
 70.0 % 
 82.5 % 
 76.8 % 
”
- **openness.weights** — “Our GR00T-N1-2B model checkpoint, training data, and simulation benchmarks are publicly available here: GitHub and HuggingFace Datasets .
 2 GR0”
- **org** — “An Open Foundation Model for Generalist Humanoid Robots
 NVID”
- **openness.license** — “License: CC BY 4.0
”
- **released** — “Submitted on 18 Mar 2025”
- **links.github** — “「注」https://github.com/NVIDIA/Isaac-GR00T（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.github** — “「注」https://github.com/NVIDIA/Isaac-GR00T（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.github** — “「注」https://github.com/NVIDIA/Isaac-GR00T（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **perf.benchmarks(平均)** — “RoboCasa DexMG GR-1 Average BC Transformer 26.3% 53.9% 16.1% 26.4% Diffusion Policy 25.6% 56.1% 32.7% 33.4% GR00T-N1-2B 32.1% 66.5% 50.0% 45.0 %”

### OpenVLA-OFT（`openvla-oft`）

- 论文：https://arxiv.org/abs/2502.19645
- 机构 / 发布：Stanford University · 2025-02
- 框架：OpenVLA：SigLIP + DINOv2 融合视觉骨干 + Llama-2 7B + 3 层 MLP projector，全参数微调 + 并行解码 + action chunking + 连续动作表示，用 L1 回归单次前向出整段动作（替代自回归离散 token）
- 参数量：OpenVLA 7.5B　速度：25 Hz　训练数据：LIBERO 四个任务套件的专家演示；真机 ALOHA 双臂任务（微调）；另在 BridgeData V2 上验证可扩展性
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2502.19645>

正文核对：
- **params** — “while OpenVLA has 7.5B parameters”
- **backbone** — “We use OpenVLA [ 23 ] as our representative base VLA, a 7B-parameter manipulation policy created by fine-tuning the Prismatic VLM”
- **backbone** — “OpenVLA combines a fused vision backbone (with both SigLIP [ 55 ] and DINOv2 [ 35 ] vision transformers), a Llama-2 7B language model [ 51 ]”
- **actionHead** — “an instantiation of an Optimized Fine-Tuning (OFT) recipe that integrates parallel decoding and action chunking, continuous action representations, and an L1 regression objective”
- **trainingData** — “training once offline on a fixed dataset of expert task demonstrations”
- **compute** — “using a batch size of 64-128 across 8 A100/H100 GPUs”
- **controlHz** — “It operates at 25 Hz (reduced from the original 50 Hz to enable faster training while still maintaining smooth robotic control)”
- **hzNote** — “OpenVLA-OFT+ 77.9 0.321”
- **benchmark** — “OpenVLA-OFT establishes a new state of the art by achieving 97.1% average success rate across four task suites, outperforming both fine-tuned OpenVLA policies [ 23 ] (76.5%)”
- **benchmark** — “OpenVLA-OFT surpasses OpenVLA on average across these tasks (69.2% versus 65.8%, respectively)”
- **openness** — “We release code for OFT and pretrained model checkpoints at https://openvla-oft.github.io”
- **license** — “License: CC BY 4.0”
- **site** — “https://openvla-oft.github.io”

### DexVLA（`dexvla`）

- 论文：https://arxiv.org/abs/2502.05855
- 机构 / 发布：Midea Group（美的 AI Lab，与 East China Normal University、Shanghai University 合作） · 2025-02
- 框架：Qwen2-VL 2B 作 VLM 骨干 + 10 亿参数的 ScaleDP 扩散动作专家（plug-in），32 层、hidden 1280，多头输出适配多本体
- 参数量：Qwen2-VL 2B + 1B 扩散专家　速度：60 Hz　训练数据：约 100 小时自采演示、91 个任务（AgileX 双臂 + Franka 灵巧手），外加跨本体公开数据
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2502.05855> · <https://github.com/juruobenruo/DexVLA>

正文核对：
- **params** — “DexVLA features a novel diffusion-based action expert, scaled to one billion parameters,”
- **framework.backbone** — “We use Qwen2-VL [ 27 ] as the base VLM model.”
- **framework.actionHead** — “Regarding our Diffusion Expert, the total number of parameters for this model is 1 billion parameters”
- **framework.architecture** — “pre-training the diffusion expert on cross-embodiment data, (2) aligning the VLA model to specific embodiments, and (3) post-train”
- **training.data** — “approximately 100 hours of collected data spanning 91 distinct tasks.”
- **training.compute** — “training only the diffusion expert is 2.78 times faster than training the entire VLA model”
- **perf.controlHz** — “runs at 60Hz on a single Nvidia A6000 GPU,”
- **perf.benchmarks(LIBERO)** — “DexVLA 
 97.2 
 99.1 
 95.6 
 97.”
- **perf.benchmarks(折叠)** — “Avg. Score 
 0.17 
 0.63 
 0.92”
- **org** — “1 Midea Group, 2 East China Normal University, 3 Shanghai University
 1”
- **openness.license** — “License: CC BY 4.0
”
- **released** — “Submitted on 9 Feb 2025”
- **openness.code** — “「注」https://github.com/juruobenruo/DexVLA（仓库只提供官方 Qwen2-VL 主干下载，DexVLA 自身策略权重未见发布）（来源：官方仓库/模型卡，非论文正文）”

### Helix（`figure-helix`）

- 论文：https://www.figure.ai/news/helix
- 机构 / 发布：Figure AI · 2025-02
- 框架：S2 为 7B 参数开源开放权重 VLM（互联网规模预训练）；S1 为 80M 参数交叉注意力 encoder-decoder 视觉运动 transformer，视觉骨干是全卷积多尺度网络、由纯仿真预训练初始化 + 无动作 token 化，S1 直接输出 35-DoF 上半身连续控制（腕部位姿、手指屈伸与外展、躯干与头部朝向），并额外附加一个合成的「任务完成百分比」动作让模型自判终止
- 参数量：S2 7B + S1 80M　速度：200 Hz　训练数据：约 500 小时多机器人、多操作员遥操作数据，用自动标注 VLM 生成 hindsight 语言指令；官方称约为既有 VLA 数据集的 <5%
- 开源：权重 closed / 代码 closed / 数据 closed / 许可 未公开
- 来源：<https://www.figure.ai/news/helix>

正文核对：
- **released** — “February 20, 2025”
- **org** — “We find that Figure robots equipped with Helix can pick up virtually any small household object”
- **framework.backbone** — “S2 is built on a 7B-parameter open-source, open-weight VLM pretrained on internet-scale data.”
- **framework.backbone** — “S1, an 80M parameter cross-attention encoder-decoder transformer, handles low-level control.”
- **framework.params** — “Using just one set of neural network weights (7B for System 2, 80M for System 1)”
- **framework.architecture** — “Helix uses a single set of neural network weights to learn all behaviors”
- **framework.architecture** — “System 2 (S2): An onboard internet-pretrained VLM operating at 7-9 Hz for scene understanding and language comprehension”
- **framework.actionHead** — “S1 outputs full upper body humanoid control at 200hz, including desired wrist poses, finger flexion and abduction control, and torso and head orientation targets.”
- **framework.actionHead** — “Helix coordinates a 35-DoF action space at 200Hz”
- **perf.controlHz** — “System 1 (S1): A fast reactive visuomotor policy that translates the latent semantic representations produced by S2 into precise continuous robot actions at 200 Hz.”
- **perf.controlHz** — “S1 executes as a separate real-time process, maintaining the critical 200Hz control loop required for smooth whole upper body action.”
- **perf.hzNote** — “each equipped with dual low-power-consumption embedded GPUs”
- **training.data** — “We collect a high quality, multi-robot, multi-operator dataset of diverse teleoperated behaviors, ~500 hours in total.”
- **training.data** — “We train Helix with ~500 hours of high quality supervised data in total, a small fraction of the size of previously collected VLA datasets (<5%)”
- **perf.benchmarks** — “In systematic testing, the robots successfully handled thousands of novel items in clutter”
- **links.site** — “「注」https://www.figure.ai/news/helix（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://www.figure.ai/news/helix（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://www.figure.ai/news/helix（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### π0-FAST（`pi0-fast`）

- 论文：https://arxiv.org/abs/2501.09747
- 机构 / 发布：Physical Intelligence · 2025-01
- 框架：π0 的 PaliGemma-3B 骨干（同一 VLM），自回归解码用完整 2B 语言模型主干 + FAST（DCT + BPE）动作 token 化 + 自回归 next-token 预测；不额外加 300M action expert
- 参数量：π0-FAST = PaliGemma-3B 骨干（自回归解码用其中 2B 语言模型），无独立 300M action expert　速度：50 Hz　训练数据：沿用 π0 的跨本体混合数据：903M timesteps 自有数据 + 9.1% 开源数据（BRIDGE v2 / DROID / OXE）；FAST+ tokenizer 用约 100 万个 1 秒动作 chunk 训练
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2501.09747> · <https://github.com/Physical-Intelligence/openpi>

正文核对：
- **params** — “use the full 2B parameter language model backbone for autoregressive decoding (vs. a 300M parameter “action expert” for diffusion pi_0 )”
- **backbone** — “For most of our experiments, we use pi_0 [ 7 ] , a VLA based on PaliGemma-3B [ 5 ]”
- **actionHead** — “Based on FAST, we release FAST+, a universal robot action tokenizer, trained on 1M real robot action trajectories”
- **trainingData** — “It includes 903M timesteps from our own datasets. Additionally, 9.1% of the training mixture consists of the open-source datasets BRIDGE v2 [ 60 ] , DROID [ 38 ] , and OXE [ 52 ]”
- **compute** — “required 5x fewer GPU hours for training than the pi_0 model from Black et al. [7]”
- **controlHz** — “T-Shirt Folding (50Hz)”
- **benchmark** — “Each trial is scored with a task progress rubric (e.g., 1 point for picking up the correct object, 1 point for placing it in the correct receptacle)”
- **benchmark** — “pi_0 -FAST matches the performance of diffusion pi_0 while requiring significantly less compute for training”
- **code** — “Code release. We release our pre-trained universal action tokenizer, FAST+, in a convenient HuggingFace AutoProcessor class”
- **license** — “License: CC BY 4.0”
- **site** — “https://pi.website/research/fast”
- **openness.weights** — “π₀-FAST | Fine-Tuning | Base autoregressive π₀-FAST model for fine-tuning | gs://openpi-assets/checkpoints/pi0_fast_base （来源：官方仓库/模型卡，非论文正文）”

### SpatialVLA（`spatialvla`）

- 论文：https://arxiv.org/abs/2501.15830
- 机构 / 发布：Fudan University · 2025-01
- 框架：PaliGemma2 主干（SigLIP 视觉编码器 + LLM）；额外注入 Ego3D Position Encoding 把 3D 位置编码进观测 token + Adaptive Action Grids：把机器人动作按自适应离散网格切成 token，接在 128k 词表后用 next-token 预测出连续动作
- 参数量：3.5B（对比 55B 的基线，参数少一个量级）　速度：20 Hz　训练数据：1.1M 真机 episode（OXE + RH20T）；后训练用 LIBERO、SimplerEnv 与 Franka/WidowX 真机数据
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2501.15830>

正文核对：
- **params** — “while using significantly fewer model parameters (3.5B vs 55B)”
- **backbone** — “The model is initialized from Paligemma2 backbone [ 62 ] and fits with 1.1 Million real robot”
- **actionHead** — “Adaptive Action Grids to represent spatial robot movement actions with adaptive discretized action grids”
- **controlHz** — “runs at approximately 20Hz on one NVIDIA RTX 4090 GPU”
- **hzNote** — “Although SpatialVLA achieves 21Hz inference speed, it is slower than diffusion decoding”
- **trainingData** — “pre-trained with 1.1 Million real-robot demonstrations from the OXE [ 13 ] and RH20T dataset”
- **compute** — “on a cluster of 64 A100 GPUs for 10 days, using a batch size of 2048”
- **benchmark** — “it obtains the highest average success rate of 78.1% and the first rank across all the policies”
- **benchmark** — “SpatialVLA achieves a remarkable 88.2% success rate on the LIBERO-Spatial”
- **benchmark** — “SpatialVLA (fine-tuning) 20.8% 16.7% 29.2% 25.0% 62.5% 29.2% 100.0% 100.0% 42.7%”
- **site** — “https://spatialvla.github.io”

### NVIDIA Cosmos（`nvidia-cosmos`）

- 论文：https://arxiv.org/abs/2501.03575
- 机构 / 发布：NVIDIA · 2025-01
- 框架：两条线：扩散 WFM（Cosmos-Predict1-7B/14B Text2World·Video2World，DiT + Cosmos-Tokenize1 CV8×8×8 连续 tokenizer）与自回归 WFM（4B/5B/12B/13B transformer decoder + DV8×16×16 FSQ tokenizer）；T5-XXL 文本条件 + 无动作输出：只生成未来视频；动作与相机位姿是后训练的条件输入（ActionCond / CameraCond 变体）
- 参数量：扩散 WFM 7B / 14B；自回归 WFM 4B / 5B / 12B / 13B　速度：未公开　训练数据：约 1 亿个 2–60 秒视频片段（取自 2,000 万小时视频库）；后训练用 Cosmos-1X 约 200 小时 / 1.2 万条、Bridge 约 2 万条、RDS 360 万段 20 秒环视片段
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 NVIDIA Open Model License
- 来源：<https://arxiv.org/abs/2501.03575> · <https://github.com/NVIDIA/Cosmos>

正文核对：
- **params** — “we present qualitative results generated by our Cosmos-Predict1-7B-Text2World and Cosmos-Predict1-14B-Text2World models.”
- **params** — “Cosmos-Predict1-4B : a 4B transformer model for next video token prediction.”
- **params** — “Cosmos-Predict1-13B-Video2World : a 13B transformer model derived from Cosmos-Predict1-12B”
- **data** — “We use the pipeline to extract about 100M clips of videos ranging from 2 to 60 seconds from a 20M hour-long video collection.”
- **compute** — “We train all of the WFM models reported in the paper using a cluster of 10,000 NVIDIA H100 GPUs in a time span of three months.”
- **hzNote** — “we report the average token throughput and frame generation speed achieved in this setup”
- **benchmarks** — “Camera Trajectory Alignment Video Generation Quality Pose estimation Rotation Translation FID downarrow FVD downarrow Method success rate (%) uparrow”
- **benchmarks** — “Cosmos-Predict1-7B-Video2World- 82.0% 1.646 0.038 14.30 120.49”
- **weights** — “we make Cosmos open-source and our models open-weight with permissive licenses available via NVIDIA Cosmos-Predict1”
- **license** — “we make our pre-trained world foundation models and tokenizers available under the NVIDIA Open Model License at NVIDIA Cosmos”
- **released** — “License: CC BY 4.0 arXiv:2501.03575v3 [cs.CV] 09 Jul 2025”
- **data** — “It comprises approximately 200 hours of egocentric videos captured by EVE, a humanoid robot from 1x.Tech”
- **org** — “Cosmos World Foundation Model Platform for Physical AI NVIDIA”
- **openness** — “「注」论文声称开放但未给出仓库/权重链接，降级为 partial”
- **links.github** — “「注」https://github.com/NVIDIA/Cosmos（官方仓库，实测 200；论文未印 URL）”

### CogACT（`cogact`）

- 论文：https://arxiv.org/abs/2411.19650
- 机构 / 发布：Tsinghua University / Microsoft Research Asia · 2024-11
- 框架：Prismatic 系 VLM 约 7B：DINOv2 + SigLIP 视觉模块，LLAMA-2 语言模块 + Diffusion Action Transformer（DiT）作动作模块，最大 300M；配 Adaptive Action Ensemble 自适应融合历史动作预测
- 参数量：约 7B VLM + 最大 300M 动作 DiT　速度：未公开　训练数据：Open X-Embodiment 子集：60 个数据集、22 个本体、1M+ 真机轨迹、22.5M 帧；真机微调每任务 100 条演示
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2411.19650>

正文核对：
- **params** — “Our vision and language modules are adapted from an existing VLM from [ 28 ] that has about 7B parameters”
- **framework.backbone** — “It consists of powerful vision transformers, DINOv2 [ 49 ] and SigLIP [ 74 ] ”
- **framework.actionHead** — “we apply a diffusion transformer (DiT) [ 51 ] as a powerful backbone for the action decoding process.
”
- **framework.architecture** — “An Adaptive Action Ensemble (AAE) algorithm is proposed to fuse the past action predictions in an adaptive manner, w”
- **training.data** — “It includes over 1 million real-world robotic trajectories collected from 60 datase”
- **training.compute** — “Training is conducted on 16 NVIDIA A100 GPUs with approximately 5 days ”
- **perf.hzNote** — “We record video frames at 30 Hz for the Realman robot and 5 ~ 6 Hz for the Franka rob”
- **perf.benchmarks(SIMPLER)** — “Ours 
 91.3 
 85.0 
 71.8 
 50.9 
 74.8 ”
- **perf.benchmarks(Realman)** — “Ours 
 75.0 
 50.0 
 87.5 
 70.8 
 95.8 
 68.8 
 82.3 
 87.5 
 33.3 
 60.4 
 71.2 
 Tabl”
- **perf.benchmarks(Franka)** — “Ours 
 63.6 
 72.7 
 72.7 
 36.4 
 61.4 ”
- **openness.code** — “Code and models can be found on our project page ”
- **org** — “Affiliation: Tsinghua University”
- **org(第二单位)** — “Affiliation: Microsoft Research Asia
”
- **openness.license** — “License: CC BY 4.0
”
- **released** — “Submitted on 29 Nov 2024”
- **links.site** — “「注」https://cogact.github.io/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://cogact.github.io/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://cogact.github.io/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### Embodied Agent Interface（EAI）（`embodied-agent-interface`）

- 论文：https://arxiv.org/abs/2410.07166
- 机构 / 发布：Stanford University · 2024-10
- 框架：模型无关的评测基准：横评 18 个 LLM（GPT-4o、o1-preview、Claude-3.5 Sonnet、Gemini 1.5 Pro、Llama-3 70B 等） + LLM 输出结构化形式：目标 → LTL/PDDL 逻辑式、子目标轨迹、动作序列、迁移模型；由 VirtualHome / BEHAVIOR 模拟器与 PDDL 规划器执行
- 参数量：未公开　速度：未公开　训练数据：无训练：VirtualHome 26 个任务 / 338 条指令 / 2960 步，BEHAVIOR 100 个任务 / 100 条指令 / 1460 步；另新标注迁移模型 33 / 30 个
- 开源：权重 未公开 / 代码 open / 数据 open / 许可 arXiv.org perpetual non-exclusive license（论文）；数据 CC-BY-4.0
- 来源：<https://arxiv.org/abs/2410.07166> · <https://github.com/embodied-agent-interface/embodied-agent-interface>

正文核对：
- **backbone** — “o1-preview significantly outperforms others, especially on the BEHAVIOR simulator (74.9% vs. 64.2%”
- **benchmark** — “o1-preview 
 42.7 
 81.6 
 65.2 
 81.0 
 72.5 
 91.0 
 89.4 
 60.0 
 93.2 
 62.0 
 48.0 
 69.5 
 72.4 
 89.0 
 64.4 
 74.9”
- **architecture** — “It focuses on 1) standardizing goal specifications using LTL formulas, 2) unifying decision-making tasks through a standard interface and four fundamental ability modules”
- **trainingData** — “#task name 
 26 
 100 
 #task instruction 
 338 
 100 
 #goal 
 801 
 673”
- **openness.code** — “We have made the codebase publicly available on GitHub ( https://github.com/embodied-agent-interface/embodied-agent-interface/ )”
- **openness.data** — “we are releasing the dataset under CC-BY-4.0”
- **compute** — “approximately 192,280,000 tokens and 84,960 queries across all models, which results in an API cost of $1540.70”

### π0（`pi0`）

- 论文：https://arxiv.org/abs/2410.24164
- 机构 / 发布：Physical Intelligence · 2024-10
- 框架：PaliGemma 3B VLM（论文只给「开源 3B VLM」口径，未拆视觉/语言模块），用预训练权重初始化 + flow matching 动作专家（300M，从零初始化）：用条件向量场积分出连续动作 chunk
- 参数量：3.3B（PaliGemma 3B + 300M action expert；另有 470M 的 π0-small 对照）　速度：50 Hz　训练数据：自有灵巧操作数据约 10,000 小时，覆盖 7 种机器人构型、68 个任务，另混入 OXE/Bridge v2/DROID（占混合比 9.1%）
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2410.24164> · <https://github.com/Physical-Intelligence/openpi>

正文核对：
- **params** — “We add 300M parameters for the action expert (which is initialized from scratch) for a total of 3.3 billion parameters”
- **backbone** — “PaliGemma is an open-source 3 billion parameter VLM that offers a convenient tradeoff between size and performance”
- **actionHead** — “adding a separate action expert that produces continuous actions via flow matching”
- **architecture** — “This design is analogous to a mixture of experts [ 45 , 25 , 12 , 16 ] with two mixture elements”
- **trainingData** — “pre-training on over 10,000 hours of robot data”
- **trainingData** — “Our pre-training mixture consists of 10,000 hours of dexterous manipulation data from 7 different robot configurations and 68 tasks”
- **controlHz** — “This enables our model to control robots at frequencies of up to 50 Hz for dexterous tasks such as laundry folding”
- **benchmark** — “The full pre-trained pi_0 model attains more than 50% of the maximum score across all of the tasks”
- **site** — “https://physicalintelligence.company/blog/pi0”
- **openness.weights** — “For all models, we provide base model checkpoints, pre-trained on 10k+ hours of robot data. （来源：官方仓库/模型卡，非论文正文）”
- **links.github** — “π₀ | Fine-Tuning | Base π₀ model for fine-tuning | gs://openpi-assets/checkpoints/pi0_base （来源：官方仓库/模型卡，非论文正文）”

### RDT-1B（`rdt-1b`）

- 论文：https://arxiv.org/abs/2410.07864
- 机构 / 发布：Tsinghua University · 2024-10
- 框架：Diffusion Transformer（DiT）作可扩展骨干；图像 token 维度 1152，语言指令由冻结 T5-XXL 编码后经 MLP 投影进 token 空间 + DiT 末层把线性解码器换成非线性 MLP 解码器，把 latent 投回物理动作空间，一次出 T_a=64 步 action chunk；推理用 Adaptive Action Ensemble、蒸馏到 5 步
- 参数量：1.2B（消融版 RDT-small 仅 166M）　速度：未公开　训练数据：46 个机器人数据集、1M+ 轨迹、21TB 预训练语料（RT-1 / DROID / RH20T / BridgeData V2 / Calvin / Bimanual 等）；自采 Mobile ALOHA 双臂微调集：300+ 任务、6K+ 轨迹、3M+ 帧
- 开源：权重 open / 代码 open / 数据 open / 许可 MIT
- 来源：<https://arxiv.org/abs/2410.07864> · <https://github.com/thu-ml/RoboticsDiffusionTransformer>

正文核对：
- **params** — “scale it up to 1.2 B parameters, which is the largest diffusion-based pre-trained model for robotic manipulation. To f”
- **framework.backbone** — “RDT employs diffusion transformer (DiT) as its scalable backbone (”
- **framework.actionHead** — “we replace the final linear decoder with a nonlinear MLP decoder as a projection from the latent space back to the physical spac”
- **framework.architecture** — “we further introduce a Physically Interpretable Unified Action Space, which can unify the action representations of various robots”
- **training.data** — “our collection of pre-training datasets includes 46 datasets of various robots, with a total ”
- **training.compute** — “The model is pre-trained on 48 H100 80GB GPUs for a month, gi”
- **perf.controlHz** — “achieving an action chunk inference frequency of 6 Hz (action chunks per second) and an average action inference frequency of 381 Hz (actions”
- **perf.benchmarks** — “RDT ( ours ) 
 50 
 62.5 
 100”
- **perf.benchmarks(任务命名)** — “tasks of Wash Cup (unseen cup 2, total success rate), Pour Water (unseen room 3, total success rate), and Pour Water-L-1/3 (correct amount sub-task). All t”
- **openness.weights** — “We have fully open-sourced all our code, model weights, and fine-tuning dataset”
- **org** — “Affiliation: Department of Computer Science & Technology, Institute for AI, BNRist CenterTsinghua-Bosch Joint ML Center, THBI Lab, Tsinghua University
 ”
- **openness.license** — “License: arXiv.org perpetual non-exclusive licens”
- **released** — “Submitted on 10 Oct 2024”
- **openness** — “We have fully open-sourced all our code, model weights, and fine-tuning datasets.”
- **links.github** — “「注」https://github.com/thu-ml/RoboticsDiffusionTransformer（官方仓库，实测 200；正文未印 URL，按 release 声明与仓库名对应）”
- **controlHz** — “achieving an action chunk inference frequency of 6 Hz (action chunks per second) and an average action inference frequency of 381 Hz (actions per second) on the target robot’s onboard RTX 4090 24GB GPU”

### GR-2（`gr-2`）

- 论文：https://arxiv.org/abs/2410.06158
- 机构 / 发布：ByteDance Research · 2024-10
- 框架：冻结 T5 文本编码器 + 冻结 VQGAN 图像 tokenizer + GPT 式 Transformer，自回归预测未来图像的离散 token + 条件 VAE（cVAE）生成笛卡尔空间动作轨迹，与未来视频 token 在同一模型里联合预测
- 参数量：230M（默认，其中 95M 可训练）；缩放实验 GR-2-S/B/L/XL 可训练参数分别为 30M/95M/312M/719M　速度：未公开　训练数据：预训练 38M 视频片段≈50B token（Howto100M、Ego4D、Something-Something V2、EPIC-KITCHENS、Kinetics-700，另加 RT-1/Bridge）；多任务微调 105 个任务约 40,000 条轨迹（每任务约 400 条）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2410.06158>

正文核对：
- **params** — “If not specified otherwise, the default GR-2 model contains 230M parameters, of which 95M are trainable.”
- **params** — “The number of trainable parameters is 30M (GR-2-S), 95M (GR-2-B), 312M (GR-2-L), and 719M (GR-2-XL), respectively.”
- **backbone** — “The model, built upon a GPT-style transformer, takes the tokenized text and image sequence as inputs and outputs the discrete tokens of future images.”
- **actionHead** — “The action trajectory is generated with a conditional VAE (cVAE) [ 17 , 18 , 19 ] .”
- **architecture** — “After that, we fine-tune GR-2 on robot data to predict action trajectories and videos in tandem”
- **data** — “In total, the number of video clips used for pre-training is 38 million, equivalent to approximately 50 billion tokens.”
- **data** — “In total, we collected about 40,000 trajectories, with an average of 400 trajectories per task.”
- **controlHz** — “Subsequently, the WBC algorithm converts the Cartesian trajectory into low-level joint actions, which are executed on the real robot at a frequency of 200 Hz.”
- **benchmarks** — “GR-2 achieves a success rate of 97.7% on 105 tasks in the Simple setting, showcasing its powerful multi-task learning capability.”
- **benchmarks** — “It improves the success rate of GR-1 from 94.9% to 98.6% for 1 task and from 73.1% to 85.9% for 5 tasks. The average length is increased from 4.21 to 4.64.”
- **released** — “License: CC BY 4.0 arXiv:2410.06158v1 [cs.RO] 08 Oct 2024”
- **site** — “Project page: https://gr2-manipulation.github.io .”
- **org** — “Affiliation: ByteDance Research”

### TinyVLA（`tinyvla`）

- 论文：https://arxiv.org/abs/2409.12514
- 机构 / 发布：East China Normal University（与 Midea Group AI Lab、Shanghai University 合作） · 2024-09
- 框架：自训紧凑 VLM：Pythia 语言模型后端 + 沿用 LLaVA 训练流程的视觉-语言对齐模块，规模 70M–1.4B + Diffusion Policy（DDPM）策略头；VLM 特征经自适应池化 + 3 层 MLP 与本体状态拼接后作为 DP 的条件嵌入
- 参数量：TinyVLA-S 422M / -B 740M / -H 1.3B（可训练参数 101M / 138M / 143M）　速度：未公开　训练数据：真机遥操作数据：Franka 单臂 5 任务 + 双臂 UR5 3 任务；MetaWorld 50 任务每任务 50 条演示；不需要大规模预训练
- 开源：权重 partial / 代码 open / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2409.12514> · <https://github.com/liyaxuanliyaxuan/TinyVLA>

正文核对：
- **params** — “we trained a more compact vision-language model with parameters ranging from 70 million to 1.4 billio”
- **params(表格)** — “TinyVLA-H 
 N/A 
 1.3B 
 143M 
”
- **framework.backbone** — “Our model utilizes Pythia [ 30 ] as the language model backe”
- **framework.actionHead** — “we leverage the Diffusion Policy(DP) [ 3 ] as our policy ”
- **framework.architecture** — “we freeze the pre-trained parts and utilize the parameter-efficient fine-tuning technique LoRA [”
- **training.data** — “eliminating the need for pre-training st”
- **perf.hzNote** — “292 ms rightarrow 140 ms 
 14 m”
- **perf.benchmarks(MetaWorld)** — “TinyVLA-H 
 77.6 
 21.5 
 11.4 
 15.8 
 3”
- **perf.benchmarks(Franka真机)** — “TinyVLA-H 
 N/A 
 1.3B 
 143M 
 90.0 +- 0.2 
 98.3 +- 0.1 
 98.3 +- 0.1 
 96.7 +- 0.3 
 86.7 +- 0.1 ”
- **perf.benchmarks(双臂UR5)** — “TinyVLA-H 
 143M 
 76.7 +- 2.3 
 36.7 +- 2.3 
 30 +- 1 
 F”
- **org** — “are with East China Normal University, Shanghai 200042, China. {jjwen, mjzhu”
- **openness.license** — “License: CC BY 4.0
”
- **released** — “Submitted on 19 Sep 2024”
- **openness.weights** — “All the weights of VLM used in our paper are listed as following（仅 VLM 主干，策略 checkpoint 未发布）（来源：官方仓库/模型卡，非论文正文）”

### OpenVLA（`openvla`）

- 论文：https://arxiv.org/abs/2406.09246
- 机构 / 发布：Stanford University · 2024-06
- 框架：Prismatic-7B VLM：600M 视觉编码器（SigLIP + DinoV2 双路）+ 7B Llama 2 语言模型 + 动作离散化为每维 256 bin，作为语言 token 自回归预测（7 维 + 1 维终止）
- 参数量：7B　速度：6 Hz　训练数据：Open X-Embodiment 中 970k 真实机器人演示（单臂/双臂多种本体）
- 开源：权重 open / 代码 open / 数据 open / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2406.09246>

正文核对：
- **params** — “we introduce OpenVLA, a 7B-parameter open-source VLA trained on a diverse collection of 970k real-world robot demonstrations”
- **backbone** — “we build on the Prismatic-7B VLM [ 44 ] . Prismatic follows the same standard architecture described above, with a 600M-parameter visual encoder”
- **actionHead** — “we discretize each dimension of the robot actions separately into one of 256 bins”
- **trainingData** — “fine-tuned on a large, diverse dataset of 970k robot manipulation trajectories from the Open-X Embodiment [ 1 ] dataset”
- **compute** — “trained on a cluster of 64 A100 GPUs for 14 days, or a total of 21,500 A100-hours, using a batch size of 2048”
- **controlHz** — “runs at approximately 6Hz on one NVIDIA RTX 4090 GPU (without compilation, speculative decoding, or other inference speed-up tricks)”
- **benchmark** — “Mean Success Rate 18.5 +- 2.7% 20.0 +- 2.6% 50.6 +- 3.5% 70.6 +- 3.2%”
- **benchmark** — “Mean Success Rate 33.3 +- 6.1% 26.7 +- 5.8% 78.3 +- 5.4% 85.0 +- 4.6%”
- **openness** — “We release training data, code and model weights for reproducing OpenVLA on top of these components”
- **license** — “License: CC BY 4.0”
- **site** — “https://openvla.github.io”

### Octo（`octo`）

- 论文：https://arxiv.org/abs/2405.12213
- 机构 / 发布：UC Berkeley · 2024-05
- 框架：通用 Transformer 主干（消融显示 ViT 图像编码最好；任务/观测各自 token 化后用块状注意力） + 扩散头（diffusion head）：主干单次前向，多步去噪全在小的 diffusion head 内完成；带 action chunking
- 参数量：27M（Octo-small）/ 93M（Octo-base）　速度：15 Hz　训练数据：800k 机器人演示（从 Open X-Embodiment 约 1.5M episodes 中筛出）
- 开源：权重 open / 代码 open / 数据 open / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2405.12213>

正文核对：
- **params** — “We provide pretrained Octo model checkpoints with 27M and 93M parameters”
- **backbone** — “a transformer backbone, support for both language and goal image specification, and a diffusion head to model expressive action distributions”
- **actionHead** — “after which the multi-step denoising process is carried out entirely within the small diffusion head”
- **trainingData** — “800k robot demonstrations from the Open X-Embodiment dataset”
- **compute** — “The ViT-B was trained for 300k steps with a batch size of 2048 using a TPU v4-128 pod, which took 14 hours”
- **controlHz** — “Actions are predicted at 15 Hz, and executed on the robot using the R2D2 Franka controller”
- **benchmark** — “Octo (Ours) 70% 75% 50% 60% 100% 80% 72%”
- **benchmark** — “In-distribution Put carrot on plate 80% 85% Put eggplant in pot 90%”
- **benchmark** — “Novel skill Flip cup on its side 10% 5% Put block in slot 0%”
- **openness** — “the first generalist robot manipulation policy that is fully open-source, including the training pipeline, model checkpoints, and data”
- **hf** — “OctoModel . load_pretrained ( "hf://rail-berkeley/octo-base" )”
- **org** — “Dibya Ghosh Affiliation: UC Berkeley”
- **license** — “License: CC BY 4.0”
- **site** — “https://octo-models.github.io”

### NaVid（`navid`）

- 论文：https://arxiv.org/abs/2402.15852
- 机构 / 发布：Peking University · 2024-02
- 框架：视频 VLM：EVA-CLIP 视觉编码 + Q-Former 查询生成器 + Vicuna-7B，共 7B + 以自然语言形式输出下一步动作：动作类型（FORWARD / TURN-LEFT / TURN-RIGHT / STOP）+ 定量参数（前进距离、转角），用正则解析后交给机器人执行
- 参数量：7B（Vicuna-7B + EVA-CLIP）　速度：未公开　训练数据：510k 连续环境导航样本（含非 oracle 轨迹与指令推理等辅助任务）+ 763k 大规模网络视频数据
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 MIT（GitHub 仓库，非论文正文）
- 来源：<https://arxiv.org/abs/2402.15852> · <https://github.com/jzhzhang/NaVid-VLN-CE>

正文核对：
- **params** — “send the tokens to the Vicuna-7B then obtain the next-step action”
- **actionHead** — “One of them is the action type, chosen from a discrete set textttFORWARD,textttTURN-LEFT,textttTURN-RIGHT,textttSTOP”
- **backbone** — “we encode this video to a sequence of tokens via the vision encoder (EVA-CLIP [ 92 ]”
- **benchmark** — “Ours 
 ✓ 
 7.63 
 5.47 
 49.1 
 37.4 
 35.9”
- **benchmark** — “achieving about 66% success rate on 200 instructions across four diverse indoor scenes”
- **trainingData** — “We train NaVid with 510k navigation samples collected from continuous environments, including action-planning and instruction-reasoning samples”
- **hzNote** — “the inference time for textual history representation averages approximately 2.7 seconds per action step prediction”
- **links.github** — “VLN-CE evaluation code of NaVid and Uni-NaVid（来源：官方仓库，非论文正文）”
- **links.github** — “「注」https://github.com/jzhzhang/NaVid-VLN-CE（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **family** — “「注」按任务性质归类：NaVid（VLN-CE 视频导航），属视觉语言导航（VLN），不是通用智能体规划”

### OK-Robot（`ok-robot`）

- 论文：https://arxiv.org/abs/2401.12202
- 机构 / 发布：New York University · 2024-01
- 框架：没有 LLM 规划器：CLIP 语义记忆 + OWL-ViT/Lang-SAM 检测分割 + AnyGrasp 抓取 + VoxelMap/A* 导航，全部是公开数据训练的开放知识模型 + 原语序列：语义导航到物体 → 抓取 → 按启发式放置；无学习到的策略、无训练、无代码生成
- 参数量：未公开　速度：未公开　训练数据：零训练：直接用公开数据预训练的开放知识模型（CLIP、Lang-SAM、AnyGrasp、OWL-ViT）；在 10 个未见真实家庭环境评测
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 MIT（GitHub 仓库，非论文正文）
- 来源：<https://arxiv.org/abs/2401.12202> · <https://github.com/ok-robot/ok-robot>

正文核对：
- **backbone** — “Using Open Knowledge models such as CLIP, Lang-SAM, AnyGrasp, and OWL-ViT, OK-Robot achieves a 58.5% success rate across 10 unseen, cluttered home environments”
- **benchmark** — “Over the 10 home environment, OK-Robot achieved a 58.5% success rates in completing full pick-and-drops”
- **benchmark** — “this success rate reaches 82.4%”
- **benchmark** — “nearly 1.8x the performance of prior work”
- **trainingData** — “without requiring any training”
- **openness.code** — “We published our code and robot videos on https://ok-robot.github.io”
- **links.github** — “An open, modular framework for zero-shot, language conditioned pick-and-drop tasks in arbitrary homes（来源：官方仓库，非论文正文）”
- **links.github** — “「注」https://github.com/ok-robot/ok-robot（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### Open X-Embodiment (RT-X)（`open-x-embodiment`）

- 论文：https://arxiv.org/abs/2310.08864
- 机构 / 发布：Open X-Embodiment Collaboration（21 家机构联合） · 2023-10
- 框架：RT-1-X：FiLM 条件化的 EfficientNet + Transformer（35M）；RT-2-X：VLM 骨干（55B） + 动作离散化为 256 bin × 8 维（7 维末端运动 + 1 维终止），统一成 7 DoF 末端执行器动作空间
- 参数量：RT-1-X 35M；RT-2-X 55B　速度：10 Hz　训练数据：60 个数据集、22 种机器人本体、21 家机构，527 类技能（160,266 个任务），统一转为 RLDS 格式；RT-2-X 用约 1:1 的 VLM 数据与机器人数据 co-fine-tuning
- 开源：权重 open / 代码 open / 数据 open / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2310.08864>

正文核对：
- **params** — “RT-1 [ 8 ] is a 35M parameter network built on a Transformer architecture [ 118 ] and designed for robotic control”
- **params** — “RT-2-X (55B)”
- **backbone** — “RT-1-X is an architecture designed for robotics, with a FiLM [ 116 ] conditioned EfficientNet [ 117 ] and a Transformer [ 118 ]”
- **actionHead** — “the action is tokenized into 256 bins uniformly distributed along each of eight dimensions”
- **trainingData** — “We assemble a dataset from 22 different robots collected through a collaboration between 21 institutions, demonstrating 527 skills ( 160266 tasks)”
- **controlHz** — “each model is run at the rate required for the robot (3-10 Hz)”
- **benchmark** — “RT-1 40% 30% 92% RT-1-X 27% 27% 73% RT-2-X (55B) 50% 30% 91%”
- **openness** — “an open-source repository which includes large-scale data along with pre-trained model checkpoints for X-embodied robot learning research”
- **org** — “We propose an open, large-scale dataset for robot learning curated from 21 institutions across the globe”
- **license** — “License: CC BY 4.0”
- **site** — “robotics-transformer-x.github.io”

### VoxPoser（`voxposer`）

- 论文：https://arxiv.org/abs/2307.05973
- 机构 / 发布：Stanford University · 2023-07
- 框架：GPT-4（OpenAI API）生成 LMP 代码 + 视觉模型组合：OWL-ViT 检测、SAM 分割、XMEM 跟踪 + LLM 写的 Python 代码在 100×100×100 体素空间合成 affordance/avoidance/rotation/velocity 值图，再由运动规划器（贪心搜索）解出 6-DoF 轨迹并执行首个 waypoint
- 参数量：未公开　速度：5 Hz　训练数据：零样本：无需任务级训练数据、也无需为 LLM 追加训练；每个 LMP 提示 5-20 个示例；仅动力学模型（可选）用在线经验训练
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 MIT（GitHub 仓库，非论文正文）
- 来源：<https://arxiv.org/abs/2307.05973> · <https://github.com/huangwl18/VoxPoser>

正文核对：
- **backbone** — “We use GPT-4 [ 2 ] from OpenAI API”
- **actionHead** — “they can interact with a vision-language model (VLM) to compose 3D value maps”
- **architecture** — “After a 6-DoF trajectory is synthesized, the first waypoint is executed, and then a new trajectory is re-planned at 5 Hz”
- **benchmark** — “Total 
 24.0% 
 0.0% 
 88.0% 
 70.0%”
- **benchmark** — “UI UA 
 Object Int. 
 0.0% 
 17.5% 
 65.0%”
- **benchmark** — “UI UA 
 Composition 
 0.0% 
 25.0% 
 76.7%”
- **trainingData** — “without requiring additional training data for each task”
- **openness.code** — “We provide an open-sourced implementation of VoxPoser at github.com/huangwl18/VoxPoser based on RLBench [ 134 ]”

### RT-2（`rt-2`）

- 论文：https://arxiv.org/abs/2307.15818
- 机构 / 发布：Google DeepMind · 2023-07
- 框架：两个 VLM 变体：RT-2-PaLI-X（ViT-22B 视觉 + 32B/50 层 encoder-decoder）与 RT-2-PaLM-E（12B） + 把动作写成数字/特殊 token 字符串，直接作为语言输出（每维 256 bin 离散化）
- 参数量：55B（RT-2-PaLI-X-55B 最大；另有 5B 与 PaLM-E-12B 版本）　速度：3 Hz　训练数据：RT-1 机器人演示（移动机械臂、7 类技能指令）+ 网页视觉语言数据（WebLI 等）联合 co-fine-tuning；机器人数据在混合中约占 50%（PaLI-X 版）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2307.15818>

正文核对：
- **params** — “The largest model trained in this work uses 55B parameters”
- **backbone** — “The PaLI-X model architecture consists of a ViT-22B Dehghani et al. (2023) to process images”
- **backbone** — “we adapt two previously proposed VLMs to act as VLA models: PaLI-X ( Chen et al., 2023a ) and PaLM-E ( Driess et al., 2023 )”
- **actionHead** — “representing actions as tokens in the model’s output, which are treated in the same way as language tokens”
- **trainingData** — “The robotics dataset is based on the dataset from Brohan et al. (2022) . This consists of demonstration episodes collected with a mobile manipulation robot”
- **controlHz** — “The largest model we evaluated, the 55B parameter RT-2-PaLI-X-55B model, can run at a frequency of 1-3 Hz”
- **benchmark** — “RT-2-PaLI-X-55B (ours) 91 70 62 96 48 63 35 62”
- **benchmark** — “RT-2-PaLI-X-55B (ours) 93 60 93 82 25 52 48 58 46 53 53 53 60”
- **org** — “Affiliation: Google DeepMind”
- **site** — “https://robotics-transformer2.github.io”

### Voyager（`voyager`）

- 论文：https://arxiv.org/abs/2305.16291
- 机构 / 发布：UT Austin · 2023-05
- 框架：GPT-4（黑盒 API 调用，不微调模型参数） + 生成可执行 JavaScript 代码，通过 Mineflayer API 直接控制游戏内动作
- 参数量：未公开　速度：未公开　训练数据：无训练：全部 in-context 提示；环境为 MineDojo/Mineflayer 的 Minecraft；技能库由自身执行轨迹与自验证结果累积
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 MIT（GitHub 仓库，非论文正文）
- 来源：<https://arxiv.org/abs/2305.16291> · <https://github.com/MineDojo/Voyager>

正文核对：
- **backbone** — “Voyager interacts with GPT-4 via blackbox queries, which bypasses the need for model parameter fine-tuning”
- **architecture** — “1) an automatic curriculum that maximizes exploration, 2) an ever-growing skill library of executable code for storing and retrieving complex behaviors”
- **actionHead** — “leverages Mineflayer [ 52 ] JavaScript APIs for motor controls”
- **benchmark** — “Voyager is the only one to unlock the diamond level of the tech tree”
- **benchmark** — “Fractions indicate the number of successful trials out of three total runs.”
- **benchmark** — “Voyager can consistently solve all the tasks, while baselines cannot solve any task within 50 prompting iterations”
- **links.github** — “An Open-Ended Embodied Agent with Large Language Models（来源：官方仓库，非论文正文）”
- **links.github** — “「注」https://github.com/MineDojo/Voyager（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### PaLM-E（`palm-e`）

- 论文：https://arxiv.org/abs/2303.03378
- 机构 / 发布：Robotics at Google · 2023-03
- 框架：PaLM-E：540B PaLM 解码器 + 22B ViT，图像/状态经编码器与投影器注入 LLM 词空间，端到端多模态具身 LLM + 自回归输出文本子目标（语言 subgoal），交给低层策略（Language-Table 策略 / RT-1）执行；模型本身不直接出动作
- 参数量：562B（540B PaLM + 22B ViT）；另有 12B（8B LLM + 4B ViT）、84B（62B LLM + 22B ViT）变体　速度：1 Hz　训练数据：混合训练：TAMP 96,000 场景、Language-Table 演示（few-shot 每任务 10 demos）、移动操作数据，另混互联网 VQA/语言数据（TAMP 仅占 1%，320 样本/任务）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2303.03378>

正文核对：
- **params** — “We scale PaLM-E up to 562B parameters, integrating the 540B PaLM Chowdhery et al. (2022) LLM and the 22B Vision Transformer (ViT)”
- **backbone** — “a decoder-only LLM that generates textual completions autoregressively given a prefix or prompt”
- **controlHz** — “PaLM-E outputs language subgoals at 1 Hz to the policies from Lynch et al. (2022) , that output low-level robot actions at 5 Hz”
- **benchmark** — “SayCan (w/ oracle affordances) 
 ✓ 
 - 
 - 
 - 
 - 
 38.7 
 33.3”
- **benchmark** — “state 
 ✗ 
 100.0 
 99.3 
 98.5 
 99.8 
 97.2 
 95.5”
- **benchmark** — “12B 
 Single robot 
 ✓ 
 ✗ 
 n/a 
 ✓ 
 20.0 
 30.0 
 50.0 
 2.5 
 6.3 
 2.5 
 11.3 
 16.9 
 28.3”
- **benchmark** — “84B 
 Full mixture 
 ✗ 
 ✓ 
 ✗ 
 ✗ 
 - 
 - 
 90.0 
 - 
 - 
 53.8 
 - 
 - 
 64.4”
- **benchmark** — “Table 4: Mobile manipulation environment: failure detection and affordance prediction (F1 score”
- **trainingData** — “the input representations are trained on a dataset containing 96,000 training scenes of solely the TAMP environment”

### Code as Policies（CaP）（`code-as-policies`）

- 论文：https://arxiv.org/abs/2209.07753
- 机构 / 发布：Robotics at Google · 2022-09
- 框架：OpenAI Codex code-davinci-002（对照 GPT-3 6.7B、InstructGPT 175B、Codex cushman/davinci） + 生成 Python 策略代码（LMP），调用感知 API 取坐标/分割/包围盒，输出 waypoint 或阻抗控制参数；代码可递归定义未定义函数（分层代码生成）
- 参数量：未公开　速度：未公开　训练数据：不训练，few-shot 提示（每任务约 1 条示例 rollout）；仿真沿用 [16,18] 的桌面环境（UR5e + 10 块 10 碗），CLIPort 基线用 30k 演示训练；感知用 MDETR 等 VLM
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2209.07753> · <https://github.com/google-research/google-research/tree/master/code_as_policies>

正文核对：
- **backbone** — “All examples and experiments in this paper, unless otherwise stated, use OpenAI Codex code-davinci-002 with temperature 0”
- **params** — “Two Codex models [ 1 ] : cushman and davinci , trained to generate code. davinci is larger and better. Sizes of Codex models are not public”
- **architecture** — “Central to our approach is prompting hierarchical code-gen (recursively defining undefined functions)”
- **benchmark** — “UA UI 
 Long-Horizon 
 0.00 
 64.00 
 80.00”
- **benchmark** — “UA UI 
 Spatial-Geometric 
 0.01 
 N/A 
 62.00”
- **benchmark** — “improves state-of-the-art to solve 39.8% of problems on the HumanEval [ 1 ] benchmark”
- **openness.code** — “Code and videos are available at https://code-as-policies.github.io”
- **links.github** — “google-research/google-research/tree/master/code_as_policies（来源：官方仓库，非论文正文）”
- **links.github** — “「注」https://github.com/google-research/google-research/tree/master/code_as_policies（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### Inner Monologue（`inner-monologue`）

- 论文：https://arxiv.org/abs/2207.05608
- 机构 / 发布：Robotics at Google · 2022-07
- 框架：InstructGPT 1.3B（仿真桌面与真机桌面两域）；厨房移动操作改用 PaLM 540B + LLM 输出技能名序列，交给预训练低层策略执行（CLIPort / MDETR + 启发式 / 学习到的策略）；不生成连续动作
- 参数量：1.3B（InstructGPT）；厨房实验用 540B（PaLM）　速度：未公开　训练数据：LLM 不微调、纯提示；成功检测器用遥操作演示 + 自主 rollout 的离线数据训练；物体识别用现成 MDETR/ViLD，无需域内微调
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2207.05608>

正文核对：
- **params** — “We use InstructGPT [ 91 ] , a 1.3B parameter language model fine-tuned from GPT-3 [ 9 ] with human feedback, accessed through OpenAI API”
- **params** — “Kitchen Mobile Manipulation (Real) 
 LLM 
 InstructGPT-1.3B 
 InstructGPT-1.3B 
 PALM-540B”
- **architecture** — “We propose that by leveraging environment feedback, LLMs are able to form an inner monologue that allows them to more richly process and plan in robotic control scenarios.”
- **actionHead** — “We use a CLIP-based [ 65 ] Transporter Net [ 75 ] (inspired by CLIPort [ 76 ]”
- **benchmark** — ““Pick and place” 
 24.0% 
 74.0% 
 80.0% 
 90.0%”
- **benchmark** — “Total 
 20% 
 45% 
 40% 
 90%”
- **benchmark** — “Total 
 30.8% 
 48.7% 
 60.4%”
- **trainingData** — “learned success detectors can be trained on real examples of successes and failures in the real world”

### SayCan（PaLM-SayCan）（`saycan`）

- 论文：https://arxiv.org/abs/2204.01691
- 机构 / 发布：Robotics at Google · 2022-04
- 框架：PaLM 540B（540B 参数 LLM）作打分式规划内核；另有 8B/62B/540B 与 137B FLAN 的规模消融 + 不做动作生成：LLM 给「技能文本描述 × 指令」打分，乘上价值函数（affordance）概率后从 551 个预训练技能中选一个，由 RL/BC 策略执行
- 参数量：540B（PaLM）；消融 8B/62B/540B 与 137B FLAN　速度：未公开　训练数据：LLM 冻结、零样本提示不训练；551 个技能（7 个技能族、17 类物体）在 Everyday Robots 仿真中用 MT-Opt + RetinaGAN sim-to-real 训练，真机为 7-DoF 臂 + 两指夹爪的移动操作臂
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2204.01691>

正文核对：
- **params** — “The LLM used herein was PaLM [ 9 ] , a 540B parameter model.”
- **actionHead** — “we can use it to score the likelihood that an individual skill makes progress towards completing the high-level instruction”
- **architecture** — “Once selected, the process proceeds by iteratively selecting a skill and appending it to the instruction.”
- **benchmark** — “PaLM-SayCan achieves a planning success rate of 84% and execution success rate of 74% in the training environment and 81% planning and 60% execution in a real kitchen”
- **trainingData** — “we propose 551 skills that span seven skill families and 17 objects”
- **openness.code** — “We have open-sourced an implementation of SayCan in a Google Colab notebook at say-can.github.io/#open-source”

