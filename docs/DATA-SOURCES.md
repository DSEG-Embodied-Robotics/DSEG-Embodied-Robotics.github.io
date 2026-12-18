# 数据来源与核对记录

- 数据版本：**2026-12-18**
- 收录窗口：2022-01-01 ~ 2026-12-04
- 条目：**352** 条
- 带正文引用：**352/352**　高可信度：**171**
- 有参数量：179　有控制频率：123　有 benchmark 成绩：348

## 怎么核的

每个数字都在论文**正文**（arXiv HTML 全文）里定位，并把原句抄进条目的 `evidence` 字段；
正文里找不到的一律写“未公开”，不用常识补全、不估算。成功率一律带 benchmark 名，不做跨榜排名；
控制频率一律附硬件与精度口径。热度分是机器采样（GitHub Stars / HF 下载 / 点赞 / OpenAlex 引用），不经过模型判断。

## 总表

| 模型 | 类别 | 发布 | 机构 | 参数量 | 速度 | 主要成绩 | 开源(权重/代码) | 引用数 | 可信度 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
[ABot-N0](https://arxiv.org/abs/2602.11598) | VLA | 2026-02 | AMAP CV Lab | 未公开 | 10 Hz | SocNav（闭环点目标导航） 88.3% | 未公开 / 未公开 | 14 | medium
[ABot-PhysWorld](https://arxiv.org/abs/2603.23376) | WorldModel | 2026-03 | AMAP CV Lab | 14B | 未公开 | PBench（PAI-Bench 机器人子集） 0.9306 | 未公开 / open | 12 | medium
[Act2Goal](https://arxiv.org/abs/2512.23541) | WAM | 2025-12 | 智元机器人 AgiBot Research | 1.6B（Genie Envisioner 基座微调；动作专家宽度更小，正文未给其参数量） | 未公开 | Robotwin 2.0 Easy（Move Can / Pick Bottles / Place Cup / Place Shoe） 0.62 / 0.80 / 0.64 / 0.52（π0.5-GC 0.54 / 0.13 / 0.16 / 0.30） | 未公开 / 未公开 | 13 | high
[ADLIB](https://arxiv.org/abs/2612.05833) | EmbodiedAgent | 2026-12 | 佐治亚理工学院 / Neuromeka | 未公开 | 未公开 | 15 个仿真人形 loco-manipulation 任务（150 episodes，成功率） 80.7%（两基线最高 36.7%） | 未公开 / 未公开 | 9 | medium
[AeroChrono](https://arxiv.org/abs/2612.03337) | VLA | 2026-12 | 中科院空天信息创新研究院 / 中国科学院大学 / 百度 / 复旦大学 | 未公开 | 未公开 | UAV-Flow-Sim 开放式指令（closed-loop） 70.33% / 41.18%（OpenVLA-UAV 61.90% / 33.51%） | 未公开 / 未公开 | 14 | high
[AeroWAM](https://arxiv.org/abs/2612.12981) | WAM | 2026-12 | National University of Singapore（新加坡国立大学） | 教师 DiT 约 2.19B → 蒸馏学生 0.66B；视觉编码器 Wan2.1 约 53.6M → 13.5M | 1.3 Hz | IndoorUAV-VLA 全测试集（SR） 64.15%（AeroWAM 教师）；机载学生 AeroWAM-S 62.30%；WorldVLN 41.76% | 未公开 / 未公开 | 18 | high
[AgentAssemble](https://arxiv.org/abs/2611.40798) | EmbodiedAgent | 2026-11 | Alaya Lab（第一单位）、The University of Tokyo | 未公开 | 未公开 | ArtiAssembly 测试集（40 物体，Pass Rate，全关节正确的物体比例） 52.5%（种子 Skill 30.0%） | 未公开 / open | 11 | high
[AMS](https://arxiv.org/abs/2511.17373) | VLA | 2025-11 | 香港大学 / 上海创智学院（OpenDriveLab） | 未公开 | 未公开 | 仿真：动捕数据 / 合成平衡数据 / 全部（IsaacGym） 99.69% / 99.95% / 99.78%（OmniH2O 98.49% / 99.76% / 98.93%；HuB 67.03% / 99.82% / 77.23%） | 未公开 / partial | 8 | high
[AnchorDP3](https://arxiv.org/abs/2506.19269) | VLA | 2025-06 | 京东科技（JD-TFS Team）/ 清华大学 / 复旦大学 / 东南大学 / 中国科学技术大学 | 未公开 | 未公开 | RoboTwin Challenge 仿真赛道 I / II（双臂协作，平均成功率） 98.7%（两个仿真赛道均为最高） | 未公开 / 未公开 | 15 | medium
[Anneal](https://arxiv.org/abs/2612.24835) | Perception | 2026-12 | DexGEM Lab / 上海交通大学 / 同济大学 | 未公开 | 未公开 | 相机系 3D 手部姿态（ARCTIC，35 窗口/240 帧） 15.33 mm（Acc 1.000；PA-p 7.78 mm；Jit 15.87） | closed / partial | 49 | medium
[AnyH](https://arxiv.org/abs/2612.04360) | VLA | 2026-12 | Show Lab, National University of Singapore | 未公开 | 15 Hz | robomimic Square（5 时域专家对比，N=300，3 seed） 0.892（h=8 峰值；专家 0.846） | 未公开 / open | 12 | medium
[AnyWM](https://arxiv.org/abs/2612.11135) | WAM | 2026-12 | 清华大学 THUAI | 未公开 | 未公开 | Peekaboo 33 任务 · 全微调 VLA 平均 78.2%（单独 VLA 52.9%） | 未公开 / 未公开 | 15 | medium
[APG-Planner](https://arxiv.org/abs/2611.15296) | MotionControl | 2026-11 | 未公开 | 未公开 | 10 Hz | Flightmare 森林导航仿真（稀疏 1/25 m⁻²，Table II，50 trials） 94% | 未公开 / 未公开 | 16 | medium
[APXInf-RACE（RACE）](https://arxiv.org/abs/2612.20788) | EmbodiedAgent | 2026-12 | 上海交通大学 / 浙江大学 / Infinigence-AI / 清华大学 / 上海创智学院（Shanghai Innovation Institute） | 未公开 | 未公开 | Libero-Pro（240 集，SR） 86.8%（快模式 85.8%；GPT-6 Astra 云-only 88.3%；small-only 61.7%） | 未公开 / partial | 26 | high
[ArcheOne-3D](https://arxiv.org/abs/2612.19038) | Perception | 2026-12 | 华中科技大学 / ArcheOne AI | 4B（从 Qwen3.5-4B 初始化） | 未公开 | 七类指令 3D grounding 评估集（整体，无深度） 11.2% / 27.3% | open / open | 15 | medium
[AsPa](https://arxiv.org/abs/2612.01879) | WAM | 2026-12 | 西安交通大学 / 深圳Loop研究院 / 中山大学 / 香港理工大学 | 未公开 | 未公开 | LIBERO（平均成功率 %） 98.8% | 未公开 / 未公开 | 11 | medium
[ASPIRE](https://arxiv.org/abs/2607.00272) | EmbodiedAgent | 2026-07 | NVIDIA (NVlabs) | 未公开 | 未公开 | LIBERO-Pro（80 任务平均成功率，Claude Opus 5.5） 99% | 未公开 / open | 6 | high
[Astra](https://arxiv.org/abs/2512.08931) | WorldModel | 2025-12 | 清华大学 · 快手科技 | 基座 Wan2.1-1.3B；可训练参数 366.8M（只调 adapter 与 self-attention） | 未公开 | Astra-Bench（各数据集 20 个 held-out 样本） 0.669（Yume 0.652，MatrixGame 0.268，Wan-2.1 0.061） | open / open | 11 | high
[AsyncVLA](https://arxiv.org/abs/2511.14148) | VLA | 2025-11 | 上海人工智能实验室 / 浙江大学 / Lumos Robotics | 整体 4.08B；confidence rater 为 4 层 transformer + linear rate head，308M（占 7.56%） | 未公开 | LIBERO（Spatial / Object / Goal / Long / Average） 98.4 / 99.2 / 98.6 / 93.4 / 97.4 | 未公开 / open | 11 | medium
[ATLAS](https://arxiv.org/abs/2611.39194) | EmbodiedAgent | 2026-11 | UC Berkeley（加州大学伯克利分校，第一单位）；NVIDIA、The University of Hong Kong、Stanford University | 未公开 | 50 Hz | SIMPLE 基准三任务全身抓取（一段人类视频共用，30 试次） 29/30、28/30、30/30 | 未公开 / 未公开 | 8 | high
[Atom-0.5](https://arxiv.org/abs/2612.15177) | WAM | 2026-12 | The University of Hong Kong / INFIFORCE / Huazhong University of Science and Technology | 未公开 | 未公开 | LIBERO-PLUS（SR） 82.6% | 未公开 / 未公开 | 16 | medium
[AWAM-0](https://arxiv.org/abs/2611.39553) | WAM | 2026-11 | 未公开 | 27B（推理骨干 Qwen3.5-27B，冻结）+ Wan2.2-5B 世界-动作骨干 | 未公开 | RoboDojo（五维平均，Score/SR） 14.26%（Score 20.08） | 未公开 / 未公开 | 8 | medium
[Being-0](https://arxiv.org/abs/2503.12533) | EmbodiedAgent | 2025-03 | 北京大学 / 北京智源 BAAI / BeingBeyond | 未公开 | 未公开 | 真机长程任务完成率（全尺寸人形，Table 1） Fetch-bottle 0.90 / Deliver-basket 0.80 / Prepare-coffee 0.75 / Make-coffee 0.90 / Deliver-coffee 0.87（无 Connector 分别为 0.00 / 0.00 / 0.00 / 0.90 / 0.33） | 未公开 / partial | 15 | medium
[Being-H0](https://arxiv.org/abs/2507.15597) | VLA | 2025-07 | Peking University（BeingBeyond） | 1B / 8B / 14B（InternVL3 三规模） | 未公开 | 真机 Pour-Cup（20 试次） 100% | 未公开 / 未公开 | 10 | medium
[Being-H0.5](https://arxiv.org/abs/2601.12993) | VLA | 2026-01 | BeingBeyond Team | 2B（InternVL-3.5 主干） | 未公开 | LIBERO 98.9% | partial / partial | 8 | medium
[Being-H0.7](https://arxiv.org/abs/2605.00078) | WAM | 2026-04 | BeingBeyond Team | 3B | 20 Hz | LIBERO 99.2% | 未公开 / 未公开 | 9 | high
[Being-M0.7](https://arxiv.org/abs/2610.11283) | WAM | 2026-10 | BeingBeyond Team | 未公开 | 50 Hz | SIMPLE（仿真 6 任务 ×3 难度，180 试） 71.1%（128/180） | 未公开 / 未公开 | 7 | medium
[BFA-WAM](https://arxiv.org/abs/2611.38496) | WAM | 2026-11 | 武汉大学 / 地平线（Horizon Robotics） | 未公开 | 未公开 | LIBERO（四 suite 平均，无具身预训练） 99.0% | 未公开 / 未公开 | 7 | medium
[BioAVNav](https://arxiv.org/abs/2612.01439) | VLN | 2026-12 | 未公开 | 未公开 | 未公开 | 多源音视导航测试集（Matterport3D+SoundSpaces，Overall） SR 50.4% / SPL 29.2% | 未公开 / 未公开 | 8 | high
[BitVLA](https://arxiv.org/abs/2506.07530) | VLA | 2025-06 | 中国科学院计算技术研究所 / 中国科学院大学 | 3.0B（表 I；主干 BitNet b1.58 2B4T 为 2B，视觉编码器与 connector 另计） | 未公开 | LIBERO（Spatial / Object / Goal / Long / Average，成功率 %） 96.6 / 99.0 / 95.4 / 92.8 / 96.0 | open / open | 13 | medium
[BiWAM](https://arxiv.org/abs/2612.01138) | WAM | 2026-12 | 上海交通大学（School of AI）/ Quicrobot / 浙江大学 | 0.44B 激活（BiWAM-L 0.84B） | 20.05 Hz | RoboTwin 2.0（clean-only 训练，0.44B，clean / randomized） 71.18% / 49.30% | 未公开 / 未公开 | 8 | high
[BumbleBee](https://arxiv.org/abs/2506.12779) | VLA | 2025-06 | BeingBeyond | 未公开 | 50 Hz | MuJoCo（过滤后 AMASS，更接近真机） 66.84%（Exbody2 50.19%，其余基线 <40%） | 未公开 / partial | 8 | medium
[Bundled Contact Gradients (BCG)](https://arxiv.org/abs/2609.30951) | MotionControl | 2026-09 | University of Southern California / ETH Zurich / NVIDIA / Zurich University of Applied Sciences | 未公开 | 未公开 | LAFAN1 运动模仿 sim-to-sim（MuJoCo，Table 2，Run） 34.1 ± 0.4 cm | 未公开 / 未公开 | 18 | medium
[Chain-of-Action](https://arxiv.org/abs/2506.09990) | VLA | 2025-06 | 字节跳动 Seed（ByteDance Seed） | 未公开 | 10 Hz | RLBench-18（Table 2） 0.552（ACT 0.389，DP 0.326） | open / open | 13 | medium
[CHIMERA](https://arxiv.org/abs/2612.24612) | EmbodiedAgent | 2026-12 | Mitsubishi Electric Research Laboratories（MERL）/ Mitsubishi Electric Corporation（MELCO） | 未公开 | 未公开 | Unitree G1 真机长程家具装配（30 trials/任务，整体完成率） 80.0%（pi_0.5 基线 0%；平均完成时间 230.2 s） | 未公开 / 未公开 | 32 | high
[ChronoDreamer](https://arxiv.org/abs/2512.18619) | WorldModel | 2025-12 | 威斯康星大学麦迪逊分校 | 约 30–50M（随配置变化） | 未公开 | 未公开 | 未公开 / open | 8 | medium
[Cléo](https://arxiv.org/abs/2612.07934) | EmbodiedAgent | 2026-12 | UC Berkeley / Carnegie Mellon University / Magenta Labs, Impossible Inc. | Qwen3.6-35B-A3B（NAT 动作 token 策略）；Qwen3.8-27B（决策模型）；pi_0.5 后训练策略（参数量正文未报） | 未公开 | 真机抓取（VLA 策略 V1–V6 checkpoint，60 trials/checkpoint） V6 88.3%（53/60；V1 18.3%；仿真 V6 94.3%） | 未公开 / 未公开 | 24 | high
[CLOVER](https://arxiv.org/abs/2409.09016) | VLA | 2024-09 | The University of Hong Kong (OpenDriveLab) / Shanghai AI Laboratory | 未公开 | 未公开 | CALVIN ABC→D 连续 1/2/3/4/5 任务完成率 96.0 / 83.5 / 70.8 / 57.5 / 45.4%，Avg Len 3.53（SOTA，比前作高 8%） | open / open | 5 | high
[Code as Policies（CaP）](https://arxiv.org/abs/2209.07753) | EmbodiedAgent | 2022-09 | Robotics at Google | 未公开 | 未公开 | 仿真桌面操作（14 任务 × 50 trials） 未见指令 + 未见属性（UA UI）：Long-Horizon 80.00%、Spatial-Geometric 62.00%（NL 规划器同设置 64.00% / N/A） | 未公开 / open | 9 | high
[CoDex](https://arxiv.org/abs/2611.37396) | VLA | 2026-11 | University of Waterloo | 未公开 | 未公开 | RoboTwin 2.0（15 任务，OOD 全任务成功率） 79% | 未公开 / 未公开 | 5 | medium
[CogACT](https://arxiv.org/abs/2411.19650) | VLA | 2024-11 | Tsinghua University / Microsoft Research Asia | 约 7B VLM + 最大 300M 动作 DiT | 未公开 | SIMPLER Google Robot（Visual Matching 四任务平均） 74.8% | open / open | 18 | medium
[CogACT2](https://arxiv.org/abs/2611.37948) | VLA | 2026-11 | Microsoft Research Asia | 2.4B | 未公开 | LIBERO 99.4% | open / open | 13 | medium
[CoLa-WAM](https://arxiv.org/abs/2612.26488) | WAM | 2026-12 | 国防科技大学 / 北京大学 / 军事科学院国防科技创新研究院 / 武汉大学 / 深圳大学 / 中国科学院工业人工智能研究所 | 0.5B（CoLa-WAM-B：0.3B 可训练 + 0.2B 冻结；冻结视觉骨干 172.3M，其中 DINOv3 85.7M、DA3 86.6M；不含 Cosmos-Reason1-7B） | 未公开 | LIBERO（4 suites 平均） 98.8%（Spatial 99.4 / Object 100.0 / Goal 98.8 / Long 97.0） | 未公开 / 未公开 | 26 | high
[COMPASS](https://arxiv.org/abs/2502.16372) | VLA | 2025-02 | NVIDIA | 未公开 | 未公开 | 跨本体泛化（未见本体上的成功率 vs IL 基线） 约 5× | 未公开 / 未公开 | 7 | high
[Compass 1](https://arxiv.org/abs/2611.12087) | VLN | 2026-11 | The University of Hong Kong (OpenDriveLab) | 未公开 | 未公开 | 开放世界导航总体成功率（vs 最强基线） 79.4%（最强基线 17.8%） | 未公开 / 未公开 | 6 | medium
[Concertina](https://arxiv.org/abs/2611.07513) | VLA | 2026-11 | University of Sydney | 4.46B（动作接口仅 0.21%，无独立动作生成层） | 30 Hz | LIBERO（四 suite 平均） 98.15% | open / open | 11 | high
[Contact-Aware NRD](https://arxiv.org/abs/2612.21354) | WorldModel | 2026-12 | University of Wisconsin–Madison | 每个 Transformer 网络约 0.8M；3T 总参数 2.40–2.53M（跨六系统；消融对比按 ±3% 匹配） | 未公开 | Pool 4,800 test shots（动力学开环测试） 0.0004 mm（3T）；0.05 mm（1T）；0.39 mm（1M） | open / open | 26 | high
[Contact-WAM](https://arxiv.org/abs/2612.01086) | WAM | 2026-12 | Northeastern University / University of Houston / Roboforce AI | 10.4B 可训练（摘要记 10.5B） | 未公开 | UniVTAC（单 checkpoint 多任务） 90.3% | 未公开 / 未公开 | 9 | medium
[Cosmos 3](https://arxiv.org/abs/2606.02800) | WAM | 2026-06 | NVIDIA | Edge 4B（2B 稠密 transformer）/ Nano 16B（8B）/ Super 64B（32B） | 15 Hz | RoboLab（120 任务×10 rollouts，specific 指令） 39.7% | open / open | 12 | high
[Cosmos-Latent-Policy](https://arxiv.org/abs/2612.23913) | WAM | 2026-12 | NVIDIA / 南洋理工大学 / 北京大学 | 部署策略 9.48B（约 9B）：reasoner 8.15B（视觉 0.58B + Transformer 6.95B + embedding 0.62B）+ query 1.05M + 动作专家 1.33B；Cosmos3-Edge 变体 4B；base WAM Cosmos3-Nano 16B | 15 Hz | LIBERO（4 suites，3 seeds 平均） 99.1%（Spatial 99.2 / Object 100.0 / Goal 99.6 / Long 97.4；Being-H0.7 99.2） | 未公开 / 未公开 | 42 | high
[Cross-Terrain VLA](https://arxiv.org/abs/2612.21441) | VLA | 2026-12 | Central South University（中南大学）/ ACE Robotics | 未公开 | 50 Hz | QuadArmBench 平地四类平均（SR） 68.4%（LMTC；PS 78.2%；LTC 66.4%；MolmoAct2 50.8%） | 未公开 / 未公开 | 27 | high
[CueBridge-WAM](https://arxiv.org/abs/2612.01901) | WAM | 2026-12 | 西安交通大学 / 南方科技大学 / 深圳大学先进技术研究院 / Primotion / 深圳大学 | 未公开 | 30 Hz | RoboTwin（人类视频上下文，未见任务 / 已见任务，成功率 %） 56.0%（未见）/ 90.0%（已见） | 未公开 / 未公开 | 11 | medium
[DASH](https://arxiv.org/abs/2611.11854) | VLA | 2026-11 | XPENG Robotics（小鹏机器人） | 0.8B–8B（VLM 主干）；动作头为 12 层 / 1024 宽 DiT | 20 Hz | RoboTwin 50 任务（异步延迟计费） 69.5%（4B 主干） | 未公开 / 未公开 | 6 | high
[DeMaVLA](https://arxiv.org/abs/2605.31286) | VLA | 2026-05 | 美的集团 AIRC（Midea Group） | 6.6B（视觉 0.4B + 语言 4.0B + 动作专家 2.2B） | 未公开 | RoboTwin 2.0（50 仿真任务） Clean 88.42% / Randomized 86.78% | open / open | 12 | medium
[Demo2Skill](https://arxiv.org/abs/2611.39453) | EmbodiedAgent | 2026-11 | Shanghai Jiao Tong University（上海交通大学，第一单位）；Meituan、NUS、Tsinghua | 27B（Qwen 27B agent） | 未公开 | EgoDex 仿真任务执行成功率（对比 Do as I Do / CHORD） 83.3% | 未公开 / 未公开 | 8 | high
[Depth-Anything-3](https://arxiv.org/abs/2511.10647) | Perception | 2025-11 | ByteDance Seed | DA3-Giant 1.10B（表内 1.130B 主干）/ Large 0.36B / Base 0.11B / Small 更小；Nested 版 1.40B | 未公开 | 位姿估计（Table 2，Auc3 / Auc30） DA3-Giant：HiRoom 80.3/95.9、ETH3D 48.4/91.2、DTU 94.1/99.4、7Scenes 28.5/86.8、ScanNet++ 85.0/98.1 | open / open | 10 | high
[DexIC](https://arxiv.org/abs/2612.01123) | MotionControl | 2026-12 | Meituan（美团）/ 清华大学 / 北京大学 / 北京工业大学 | 未公开 | 50 Hz | G1-Inspire whole-body interaction（固定起始，20 训练/5 留出片段） 34/40（85.0%）训练；留出 6/10（60.0%） | 未公开 / 未公开 | 15 | medium
[Dexify](https://arxiv.org/abs/2611.41056) | MotionControl | 2026-11 | Shanghai Jiao Tong University / Shanghai AI Laboratory / USTC / Zhejiang University | 未公开 | 60 Hz | 自建训练集（37 h 参考 / 3,406 物体，XHAND），训练 clips 69.4% | 未公开 / open | 9 | medium
[DexLaWAM](https://arxiv.org/abs/2612.00916) | WAM | 2026-12 | 上海交通大学 | 未公开 | 30 Hz | DexJoCo（五任务平均，rand-obj，8 seeds × 50 rollouts） 42.7%（LaWAM 34.4% / pi_0.5 31.9% / GR00T-N1.5 21.1%） | open / open | 10 | medium
[DexVLA](https://arxiv.org/abs/2502.05855) | VLA | 2025-02 | Midea Group（美的 AI Lab，与 East China Normal University、Shanghai University 合作） | Qwen2-VL 2B + 1B 扩散专家 | 60 Hz | LIBERO（Spatial / Object / Goal 平均） 97.3% | 未公开 / open | 13 | high
[DexVLG](https://arxiv.org/abs/2507.02747) | VLA | 2025-07 | 北京智源研究院 / Galbot / 清华大学 / 北京大学 | 255M–1B 多规模消融，论文称 320M 为部件精度与效率的折中；正文亦称 billions of parameters | 未公开 | Isaac Gym 仿真零样本抓取成功率（LVIS-Seen / Unseen / SamPart3D） 87.7% / 79.1% / 76.3% | 未公开 / 未公开 | 13 | medium
[DFM-WAM](https://arxiv.org/abs/2611.39651) | WAM | 2026-11 | Shanghai Jiao Tong University | 2.3B（1.7B 视频专家 + 0.6B 动作专家） | 未公开 | LIBERO 95.35%（无具身预训练） | 未公开 / 未公开 | 5 | medium
[DiffGR00T](https://arxiv.org/abs/2611.32665) | MotionControl | 2026-11 | 上海交通大学自动化系 | 未公开 | 50 Hz | HumanoidArena（OpenDoor/Boxing/SitSofa/VisionNavi 四任务平均，60 episodes/任务） 71.7%（Base 59.2%） | partial / 未公开 | 13 | high
[DINO-WAM](https://arxiv.org/abs/2611.41489) | WAM | 2026-11 | Purdue University | 0.4B（推理激活 228.8M） | 未公开 | LIBERO（四 suite 平均，无具身预训练） 97.6% | 未公开 / 未公开 | 9 | medium
[DIRECT](https://arxiv.org/abs/2612.22772) | MotionControl | 2026-12 | Northeastern University（美国东北大学） | 未公开 | 50 Hz | BONES-SEED Unitree G1 文本驱动运动生成（三个 TMR evaluator） one-step DIRECT + Motion RDM：train-only FID 156.6、whole-set R@3 72.7%（KIMODO+SONIC 205.4 / 58.5%）；held-out full-data R@3 92.0%（88.3%）、FID 295.6（302.7）；test-only R@3 87.3%（86.2%）；UniPhys* 基线 held-out full-data R@3 67.8%（state–action）/ 59.3%（action） | open / open | 57 | medium
[DiscoFlow](https://arxiv.org/abs/2612.10500) | VLA | 2026-12 | KAIST（韩国科学技术院） | 27.14 M（论文 Table II，AV-ALOHA） | 20 Hz | AV-ALOHA（5 任务，Easy+Hard） 92.8%（±0.7） | 未公开 / 未公开 | 23 | high
[DM0](https://arxiv.org/abs/2602.14974) | VLA | 2026-02 | Dexmal & StepFun | 2B | 未公开 | RoboChallenge Table30（Specialist） 62.0% | open / partial | 7 | medium
[DreamDojo](https://arxiv.org/abs/2602.06949) | WorldModel | 2026-02 | NVIDIA | 2B 与 14B 两个变体 | 未公开 | 真实机器人策略评测保真度（fruit packing 闭环，vs 真机成功率） r=0.995，MMRV=0.003 | open / open | 10 | high
[DreamGen](https://arxiv.org/abs/2505.12705) | WorldModel | 2025-05 | NVIDIA | 未公开 | 未公开 | RoboCasa 24 任务平均（300 条真机轨迹 + 神经轨迹） 57.61% | 未公开 / 未公开 | 12 | medium
[DreamPulse](https://arxiv.org/abs/2612.01440) | WAM | 2026-12 | 清华大学 / 山东大学 | 未公开 | 15 Hz | LIBERO-Plus（光照变化 Light / 总体，成功率 %） 84.6%（Light）/ 79.6%（overall） | 未公开 / 未公开 | 12 | medium
[DreamVLA](https://arxiv.org/abs/2507.04447) | VLA | 2025-07 | Galbot / 清华大学 / 北京大学 / UIUC 等 | 未公开 | 11 Hz | CALVIN ABC-D（1/2/3/4/5 步成功率与平均完成长度） 98.2 / 94.6 / 89.5 / 83.4 / 78.1，Avg.Len 4.44 | open / open | 13 | medium
[DreamZero](https://arxiv.org/abs/2602.15922) | WAM | 2026-02 | NVIDIA（GEAR Lab） | 14B | 7 Hz | AgiBot G1 已见任务·零样本新环境（平均 task progress） 62.2%（最强预训练 VLA 基线 27.4%） | open / open | 19 | high
[DriveRSI](https://arxiv.org/abs/2612.22613) | WAM | 2026-12 | The University of Hong Kong / University of Science and Technology of China / Fudan University | 9.9B 总参数（simulator 7.18B + policy 1.76B + evaluator 0.82B + 共享条件编码器 0.14B）；policy LoRA rank 16（31.5M 参数） | 4 Hz | NAVSIM navtest（v1，单轨迹）— DriveRSI 92.0 | open / open | 47 | high
[DuplexWAM](https://arxiv.org/abs/2612.20826) | WAM | 2026-12 | 香港科技大学 / 清华深圳国际研究生院 / 上海交大 / 浙江大学 / KlingAI Research | 未公开 | 15 Hz | RMBench（9 任务，50 demos/task，100 trials/task） 72.6%（M(1) 87.0% / M(n) 54.5%；单任务 47–100%；Mem-0 42.0%、Fast-WAM-J 8.0%、LingBot-VA 24.9%） | 未公开 / 未公开 | 38 | high
[DynaFlow+](https://arxiv.org/abs/2612.22298) | MotionControl | 2026-12 | KAIST / Georgia Institute of Technology | 未公开 | 50 Hz | BONES-SEED（25% 子集，32,446 clips） 99.85% | 未公开 / 未公开 | 21 | medium
[DynaMimic](https://arxiv.org/abs/2611.32944) | MotionControl | 2026-11 | Australian National University / AgiBot（澳大利亚国立大学 / 智元机器人） | 未公开 | 50 Hz | LAFAN1（60 full motions / 18 challenging intervals） 0.8301 / 1,045.39 mm（60 段）；0.8123 / 513.07 mm（18 段） | 未公开 / 未公开 | 11 | medium
[DyWA](https://arxiv.org/abs/2503.16806) | WAM | 2025-03 | 北京大学 CFCS & Galbot | 未公开 | 未公开 | 仿真非抓取操作 benchmark（6 条赛道，闭环） 87.9 / 85.0 / 85.8 / 82.3 / 82.2 / 75.0 | open / open | 13 | medium
[E0.5](https://arxiv.org/abs/2610.36011) | WAM | 2026-10 | 未公开 | 2.32B（policy core） | 未公开 | RoboTwin 2.0（Clean，C2R 协议） 89.90% | 未公开 / 未公开 | 12 | medium
[Ego-MINT](https://arxiv.org/abs/2612.19892) | VLA | 2026-12 | 上海交通大学 / 上海创智学院 | PaliGemma-2.6B 骨干 + 300M token 预测器 + 300M 动作专家（总参数量正文未给出） | 未公开 | LIBERO（多任务平均） 98.95%（pi_0.5 96.85%） | 未公开 / 未公开 | 32 | high
[EgoHumanoid](https://arxiv.org/abs/2602.10106) | VLA | 2026-02 | 香港大学 / 上海创智学院 / 北京航空航天大学（OpenDriveLab） | 未公开 | 20 Hz | 真实世界域内（实验室，4 任务 × 20 trials） 78（robot-only 59） | 未公开 / open | 11 | high
[EgoHumanoid-V2](https://arxiv.org/abs/2609.37181) | VLA | 2026-09 | 香港大学 OpenDriveLab / 阿里巴巴 / 上海创智学院 / 复旦大学 / 北京航空航天大学 / 四川大学 / Archon Robotics | 未公开 | 未公开 | 真机 Close Laptop（零样本，200 条人类演示） 53.33% | 未公开 / open | 12 | medium
[EgoTrack](https://arxiv.org/abs/2612.25410) | WAM | 2026-12 | 浙江大学 / 上海人工智能实验室 / 上海交通大学 / 复旦大学 / 清华大学 / 中国科学技术大学 | 6B（5B 视频专家 + 1B 动作专家）；BFM 为冻结 ScaleBFM 加轻量 gated adapters（RL 微调） | 49.5 Hz | Unitree G1 真机三任务（12 trials/任务，Table 1） 平均 63.2%（T1 68.3% / T2 75.0% / T3 46.4%，5 条遥操作示范）；遥操作基线 32.9%；80 条遥操作 44.1% | 未公开 / 未公开 | 57 | high
[Embodied Agent Interface（EAI）](https://arxiv.org/abs/2410.07166) | EmbodiedAgent | 2024-10 | Stanford University | 未公开 | 未公开 | BEHAVIOR（100 任务）四模块平均 74.9%（o1-preview，最佳；次优 64.2%） | 未公开 / open | 7 | high
[EmbodiedGPT](https://arxiv.org/abs/2305.15021) | EmbodiedAgent | 2023-05 | 香港大学 / 上海 AI Lab | 7B（LLaMA 语言主干） | 未公开 | Franka Kitchen（10 / 25 demos） 50.8% / 58.5%（BLIP-2 基线相对提升 1.6×） | 未公开 / open | 9 | high
[Emerge-ICL (RUA-ICL)](https://arxiv.org/abs/2612.22199) | EmbodiedAgent | 2026-12 | Tsinghua University / SUSTech / CUHK-Shenzhen / NTU | 未公开 | 未公开 | RoboDojo 10 tasks（50 episodes） 69.90（GPT-as-Policy Hybrid 62.60；one-shot RoboICL 60.60） | 未公开 / open | 32 | medium
[EO-1](https://arxiv.org/abs/2508.21112) | VLA | 2025-08 | 上海人工智能实验室（Shanghai AI Laboratory）/ 智元机器人 AgiBot | 3B | 未公开 | LIBERO（四个子集平均） 98.2% | open / open | 21 | high
[Evo-1](https://arxiv.org/abs/2511.04555) | VLA | 2025-11 | 上海交通大学（School of AI, SJTU）/ EvoMind Tech / IAAR-Shanghai | 0.77B | 16.4 Hz | Meta-World（50 任务） 80.6% | open / open | 24 | high
[EvoTac-VLA](https://arxiv.org/abs/2612.09116) | VLA | 2026-12 | 北京理工大学 / 汕头大学 / USTC / Dexmal | 未公开 | 未公开 | UniVTAC（6 任务平均，仿真 GelSight Mini） 83.50% | 未公开 / 未公开 | 16 | medium
[EvoVLA](https://arxiv.org/abs/2511.16166) | VLA | 2025-11 | 北京大学（Peking University） | 7B（Llama-2-7B 语言主干；视觉编码器冻结，trainable 约 7B） | 未公开 | Discoverse-L（Bridge / Jujube-Cup / Stack / Avg，3 seeds × 50 episodes） 65.3 / 72.6 / 69.7 / 69.2 | open / open | 13 | medium
[FAR-1](https://arxiv.org/abs/2612.06623) | WorldModel | 2026-12 | Amazon FAR (Frontier AI & Robotics) | 62B 总计 = 60B MoE + 1.1B ViT-g 编码器 + 约 1B 视觉解码器 | 未公开 | SA-Co/Gold 开放词汇分割 cgF1（零样本） 58.1 (thinking) / 49.4 (fast) / 62.5 (harness) | closed / closed | 34 | medium
[FAST](https://arxiv.org/abs/2602.11929) | VLA | 2026-02 | BeingBeyond / 北京大学 / 武汉大学 | 未公开 | 50 Hz | AMASS（训练集动作跟踪） 87.14（GMT 77.55 / TWIST2 72.61） | 未公开 / 未公开 | 9 | high
[Fast-RUA](https://arxiv.org/abs/2612.06021) | EmbodiedAgent | 2026-12 | RobotEra / 清华大学 / 香港科技大学（广州）/ 北京大学 / 上海交通大学 | 27B（Qwen3.8-27B）；消融 9B/4B（Qwen3.5） | 未公开 | LIBERO 四套件（30 次 RL 更新） 88.76%（GPT-6 Astra 参考 80.6%；PEAR 74.4%） | open / open | 30 | high
[Helix](https://www.figure.ai/news/helix) | VLA | 2025-02 | Figure AI | S2 7B + S1 80M | 200 Hz | 零样本拾取家用小物件（官方系统性测试） 数千件（页面未给成功率） | closed / closed | 18 | high
[FlashRUA](https://arxiv.org/abs/2612.13580) | EmbodiedAgent | 2026-12 | 上海交通大学 / 中关村学院（Shanghai Jiao Tong University / Zhongguancun Academy） | 未公开 | 未公开 | libero_spatial（全部 10 任务，单动作二元停止，本地 RoboBrain2.0-7B Spotter） 60.0%（6/10；3.0× Step-Wise RUA） | 未公开 / 未公开 | 28 | high
[FlowStride](https://arxiv.org/abs/2611.41600) | VLA | 2026-11 | University of Twente（特温特大学） | 1.94 M（评测配置 H=1, N=4） | 50 Hz | Unitree G1 多步态离线蒸馏（MuJoCo，50 episodes/条件） 100% / 100% / 100% | 未公开 / 未公开 | 10 | high
[Forget-Me-Not](https://arxiv.org/abs/2612.12774) | MotionControl | 2026-12 | Technical University of Darmstadt / Amazon FAR（达姆施塔特工业大学 / Amazon FAR） | 6.72 M（正文 Table IV：6 层 Transformer-XL、dim 256、8 heads，总策略参数 6.72 M） | 50 Hz | 真机 Unitree G1 踏脚石往返（无箱，10/30/60 s 等待） 5/5、5/5、5/5 | 未公开 / open | 20 | high
[FreeStrike](https://arxiv.org/abs/2612.26546) | MotionControl | 2026-12 | 北京大学 / 北京加速进化科技有限公司（Booster Robotics） | 未公开 | 50 Hz | 仿真 Booster T1 court-return（5 个策略；task-only clear 122,880 attempts） task-only clear 接球且无跌倒/过度倾斜 99.84%；目标区成功率 clear 79.88%（AMP 82.48%）、drop 82.23%、lift 64.65%（AMP 56.24%） | 未公开 / open | 29 | medium
[Frontier-as-Token (FaT)](https://arxiv.org/abs/2611.40343) | VLN | 2026-11 | University of North Carolina at Chapel Hill | 未公开 | 未公开 | HM3Dv2 ObjectNav（零样本） SR 79.1% / SPL 0.401 | 未公开 / partial | 9 | high
[G0.7](https://arxiv.org/abs/2611.31822) | WAM | 2026-11 | Galaxea AI（Galaxea Team） | 未公开 | 未公开 | 五个仿真套件平均（LIBERO w.OOD / RoboTwin 2.0 / VLABench / RMBench / RoboDojo） 70.8 | 未公开 / 未公开 | 18 | medium
[GaLaDrive](https://arxiv.org/abs/2612.22137) | WAM | 2026-12 | The University of Tokyo（东京大学）/ Xi'an Jiaotong University / Yinwang Intelligent Technologies / Peking University | 421M 在线参数（正文未拆分 Gaussian Perception / GaussianAE / WorldDiT / ActionDiT 各占多少；总参数量未另报） | 未公开 | NAVSIM v2 Navtest 90.0（单阶段；human reference 90.3；Metis 6.1B 89.5；421M 在线参数） | 未公开 / open | 30 | high
[Galaxea G0.5](https://arxiv.org/abs/2608.11739) | VLA | 2026-08 | Galaxea | 2B | 未公开 | LIBERO 98.9% | partial / 未公开 | 10 | medium
[GazeWAM](https://arxiv.org/abs/2612.06653) | WAM | 2026-12 | Meta · Georgia Institute of Technology | 未公开 | 未公开 | Nymeria 未见地点 look-then-touch（≥3 个更近干扰物） 61.9%（BaseWAM 53.9%） | 未公开 / open | 20 | medium
[Gemini Robotics 1.5](https://arxiv.org/abs/2510.03342) | VLA | 2025-10 | Gemini Robotics Team, Google DeepMind | 未公开 | 未公开 | 长程 agent 评测（ALOHA / 双臂 Franka，GR 1.5 Agent 进度分） 约 80% | closed / closed | 11 | medium
[Genie 3](https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/) | WorldModel | 2025-08 | Google DeepMind | 未公开 | 未公开 | 未公开 | closed / closed | 12 | high
[Genie Envisioner](https://arxiv.org/abs/2508.05635) | WAM | 2025-08 | AgiBot Genie Team（智元机器人；另有 LV-NUS Lab、北航合作） | GE-Act 动作解码器 160M；GE-Base 基于 2B 级视频 DiT（LTX-Video 2B 或 COSMOS2 2B） | 30 Hz | AgiBot G1 红柱抓取入纸杯（305 条示教，40k 步，含通用视频预训练） SR 76% / E2E 89% | partial / partial | 10 | high
[Genius-Holo](https://arxiv.org/abs/2612.15208) | WAM | 2026-12 | Jingshuo.ai（通讯作者邮箱 qian.ye@weride.ai） | 未公开 | 未公开 | LIBERO（四套件平均） 99.2% | 未公开 / 未公开 | 26 | medium
[GeoAlign-WAM](https://arxiv.org/abs/2612.16256) | WAM | 2026-12 | Nanyang Technological University（南洋理工大学） | 6.3B | 20 Hz | LIBERO（4 suites 平均） 97.4%（Fast WAM 97.6%） | 未公开 / closed | 16 | high
[GeoVLA](https://arxiv.org/abs/2508.09071) | VLA | 2025-08 | Tianjin University / Dexmal / Tsinghua University | 未公开 | 未公开 | LIBERO（5 套件平均成功率） 97.7% | 未公开 / open | 12 | medium
[GET-VLA](https://arxiv.org/abs/2612.21757) | VLA | 2026-12 | Tsinghua University | 部署 244.85M（244,853,416）；训练总计 331.97M，可训练 217.15M | 未公开 | LIBERO 40-task joint（两 seed 均值，800 rollouts） 92.75%（seed 1000 93.50% / seed 1002 92.00%；XS-VLA 报告两 seed 均值 90.25%） | 未公开 / 未公开 | 42 | medium
[GigaBrain-0](https://arxiv.org/abs/2510.19430) | VLA | 2025-10 | GigaAI | GigaBrain-0-Small 402M（动作专家约 100M）；GigaBrain-0 本体论文未给参数量，官方 HF 模型卡为 3.5B（GigaBrain-0-3.5B-Base） | 未公开 | 桌面清理 table bussing（Orin 端侧，1K episodes 微调） 80% | open / open | 18 | high
[GigaEvo-Robotics](https://arxiv.org/abs/2612.02290) | EmbodiedAgent | 2026-12 | Cognitive AI Systems Lab（MIRAI / NUST MISIS） | 未公开 | 未公开 | BEHAVIOR-1K（14 个报告任务，任务级 Q-score） 0.689 | 未公开 / 未公开 | 10 | high
[GigaWorld-0](https://arxiv.org/abs/2511.19861) | WorldModel | 2025-11 | GigaAI | 未公开 | 未公开 | PBench Robot Set 82.07（Cosmos-Predict2-14B 79.88，Cosmos-Predict2.5-2B 79.95） | open / open | 12 | high
[GigaWorld-Policy-0.6](https://arxiv.org/abs/2611.40739) | WAM | 2026-11 | GigaAI | 5B（Wan2.2-TI2V-5B 主干 + 动作专家，总参数未单列） | 30 Hz | Bench2Dex（26 个任务-本体设置 × 4 评估通道，5,200 episodes） 51.37%（SR 均值） | 未公开 / 未公开 | 13 | high
[GR-2](https://arxiv.org/abs/2410.06158) | WAM | 2024-10 | ByteDance Research | 230M（默认，其中 95M 可训练）；缩放实验 GR-2-S/B/L/XL 可训练参数分别为 30M/95M/312M/719M | 未公开 | 真机 105 任务多任务学习（Simple 设置） 97.7% | 未公开 / 未公开 | 13 | medium
[GR-3](https://arxiv.org/abs/2507.15493) | VLA | 2025-07 | ByteDance Seed | 4B | 未公开 | 长程桌面清理（table bussing，IF 设定） 97.5% | 未公开 / 未公开 | 9 | medium
[Gradient-Fidelity WM-BPTT](https://arxiv.org/abs/2612.05318) | MotionControl | 2026-12 | Humanoid Robotics (Shanghai) Co., Ltd. / 北京理工大学 | 未公开 | 未公开 | Unitree G1 440 动作库·全身跟踪（GenCoord，收敛，3 seed） 29.00 mm（Ours）；SuperMimic 38.76 mm | 未公开 / 未公开 | 12 | medium
[GraspGen](https://arxiv.org/abs/2507.13097) | Perception | 2025-07 | NVIDIA | 未公开 | 未公开 | 真机抓取（隔离物体 / 桌面杂乱 / 篮内 / 货架） 总体 81.3%（M2T2 52.6% / AnyGrasp 63.7%） | open / open | 10 | high
[GraspGen-X](https://arxiv.org/abs/2606.00998) | Perception | 2026-06 | NVIDIA / 普林斯顿大学 | 未公开 | 未公开 | 零样本新夹爪/新物体（10 种测试夹爪） 全部 0.506（GraspGen-RTG 0.398 / GraspGen-DTR 0.126） | open / open | 9 | high
[GraspVLA](https://arxiv.org/abs/2505.03233) | VLA | 2025-05 | Galbot / 北京大学 / 香港大学 / 北京智源研究院 | 未公开 | 未公开 | 真机零样本抓取（合成类 SPL / 网络类 SPL） 87.2 / 84.7 | open / open | 16 | medium
[Gravis](https://arxiv.org/abs/2611.40617) | WAM | 2026-11 | 清华大学 / GensPI Technology / 北京航空航天大学 | 8.33B 可训练（不含冻结编码器） | 未公开 | RoboTwin 2.0（Clean-only 训练，C2C / C2R 平均，50 任务） 75.24%（87.08% / 63.40%） | 未公开 / 未公开 | 9 | medium
[GreenWAM](https://arxiv.org/abs/2610.18774) | WAM | 2026-10 | Brain Team, Sber Robotics Center | 4B | 28.3 Hz | RoboTwin 2.0（leaderboard 协议） 86.98% | partial / partial | 16 | high
[GRIPWorld](https://arxiv.org/abs/2612.04926) | WorldModel | 2026-12 | 哈尔滨工业大学（深圳） | 未公开 | 未公开 | RoboTwin 2.0 视觉预测（50 任务，100 验证轨迹，Table 1a） 24.53 dB / 0.7483 / 0.1589（Cosmos-Predict2.5：21.90 / 0.6773 / 0.2227） | 未公开 / 未公开 | 14 | high
[GR00T N1](https://arxiv.org/abs/2503.14734) | VLA | 2025-03 | NVIDIA | 2.2B（其中 VLM 1.34B） | 120 Hz | RoboCasa（每任务 100 条演示） 32.1% | open / open | 18 | high
[GR00T N1.5](https://nvidianews.nvidia.com/news/nvidia-powers-humanoid-robot-industry-with-cloud-to-robot-computing-platforms-for-physical-ai) | VLA | 2025-05 | NVIDIA | 3B（GR00T-N1.5-3B 为中等规模版，safetensors 标注 3B params）；其中 VLM 为 2.1B | 未公开 | Sim 语言条件基准 Language Table（从零训练，GR00T N1.5） 93.2%（N1 52.8%） | open / open | 34 | high
[GR00T N1.7](https://huggingface.co/nvidia/GR00T-N1.7-3B) | VLA | 2026-02 | NVIDIA | 3B（3,000,000,000） | 35.9 Hz | LIBERO（微调 checkpoint nvidia/GR00T-N1.7-LIBERO） Spatial 97.65%、Goal 97.5%、Object 98.45%、Long 94.35% | open / open | 17 | high
[GSWAM](https://arxiv.org/abs/2612.01342) | WAM | 2026-12 | 哈尔滨工业大学（深圳） | 未公开 | 未公开 | LIBERO（四 suite 平均） 85.4% | 未公开 / 未公开 | 7 | medium
[Guava](https://arxiv.org/abs/2606.18363) | VLA | 2026-06 | University of Maryland College Park | 4B | 未公开 | 自建 agentic 仿真 benchmark（15 任务×30 试次，overall） 87.1% | open / open | 9 | medium
[HACo](https://arxiv.org/abs/2609.36596) | VLA | 2026-09 | The University of Hong Kong / BAAI / Johns Hopkins University | 未公开 | 未公开 | 真机五任务平均成功率（20 次/任务） 83%（最强基线 T-Rex 35%、GR00T+Tactile 22%、GR00T 15%、ViTacFormer 4%） | partial / open | 6 | high
[HAF-VLA](https://arxiv.org/abs/2610.26584) | VLA | 2026-10 | Peking University | 未公开 | 未公开 | 真实人形六任务主要基准（Tian Gong 3.0/2.0，归一化任务分平均，10 次 rollout） 68.3% | 未公开 / 未公开 | 12 | medium
[HoloMotion-2](https://arxiv.org/abs/2611.41643) | MotionControl | 2026-11 | Horizon Robotics（地平线机器人） | 未公开 | 50 Hz | HumanTracker（2500 个未见动作，零样本/OOD） 76.78% / 90.04% / 0.0580 rad | partial / partial | 15 | medium
[HWM-0](https://arxiv.org/abs/2612.24933) | WAM | 2026-12 | Horizon Robotics（地平线）World Model Team | 7.248B（理解 2.213B + 视频 DiT 4.083B + 动作 DiT 0.952B；视频 VAE 0.705B 单独计，不含本体专属投影/头） | 30 Hz | RoboDojo（42 任务，3 seeds，HWM-E2E） 40.89%（PS 48.20；次优 Era0 38.58%） | open / open | 63 | high
[Hy-Embodied-0.5-VLA](https://arxiv.org/abs/2606.14409) | VLA | 2026-06 | 腾讯 Robotics X 福田实验室 / 腾讯混元团队（Tencent Hy） | 主干 4B + 动作专家有效 370M | 50 Hz | RoboTwin 2.0（50 任务，每任务 100 次随机 rollout） 90.9% / 90.1%（pi_0 65.9/58.4，pi_0.5 82.7/76.8） | open / open | 13 | high
[HY-Embodied-0.5](https://arxiv.org/abs/2604.07430) | VLA | 2026-04 | Tencent Robotics X × HY Vision Team | 2B 激活 / 4B 总参；32B 激活 / 407B 总参 | 未公开 | 真机 Precision Plug-in Packing（20 trials） 85% | open / open | 14 | medium
[Hy-Embodied-Apexio-1.0](https://arxiv.org/abs/2612.13810) | EmbodiedAgent | 2026-12 | Tencent Robotics X · Futian Laboratory · Tencent Hy Team | PerAction 三档 nano 0.47B / s 1.46B / m 3.26B（控制环参数，含冻结 DINOv3）；Cognition-Sys1 为 HY-Embodied-0.5 | 15 Hz | RoboTwin 2.0（50 双人手任务 clean-only，旗舰 m 3.26B + 生成式 Cognition-Sys2，Table 6） 79.4%（C2R 71.3%） | open / open | 27 | high
[HY-World 2.0](https://arxiv.org/abs/2604.14268) | WorldModel | 2026-04 | Tencent Hunyuan | 未公开 | 未公开 | 世界展开重建（Table 5，点云） WorldStereo 2.0 取得最高点云 F1 与 AUC，超过全部视频式与 3D 式对比方法 | open / open | 9 | medium
[HY-WorldPlay](https://arxiv.org/abs/2512.14614) | WorldModel | 2025-12 | Tencent Hunyuan | WorldPlay-8B（HY Video 主干）/ WorldPlay-5B（WAN 主干）（来源：官方仓库，非论文正文） | 未公开 | 长程几何一致性（Table 2，long-term ≥250 帧） 18.94 / 0.585 / 0.371 / 0.332 / 0.797 | open / open | 10 | high
[I-WAM](https://arxiv.org/abs/2612.21000) | WAM | 2026-12 | 澳门大学 / 香港大学 / 港科大（广州）等 | 未公开 | 未公开 | RoboTwin 2.0 7 个未见任务平均成功率（人类视频 prompt） 51.7%（HOST 43.1%、Zero-WAM 39.6%、pi_0.5 14.1%） | partial / partial | 41 | medium
[Inner Monologue](https://arxiv.org/abs/2207.05608) | EmbodiedAgent | 2022-07 | Robotics at Google | 1.3B（InstructGPT）；厨房实验用 540B（PaLM） | 未公开 | Ravens 仿真桌面重排（每任务 50 episodes，测试时扰动） “Pick and place”任务 Object + Success 变体 90.0%（CLIPort 基线 24.0%） | 未公开 / 未公开 | 8 | high
[Instruct2Act](https://arxiv.org/abs/2305.11176) | EmbodiedAgent | 2023-05 | 上海 AI Lab（OpenGVLab） | 未公开 | 未公开 | VIMABench 六个元任务（零样本） 84.1（仅掩码后处理 83.0；无处理 51.0） | 未公开 / open | 6 | high
[InternVLA-A1](https://arxiv.org/abs/2601.02456) | VLA | 2026-01 | 上海人工智能实验室（Shanghai AI Laboratory） | 1.8B（2B 版）/ 3.2B（3B 版） | 13 Hz | 真机 10 项静态操作任务（AgiBot Genie-1 / ARX Lift-2 / ARX AC One，每任务 30 rollouts） 3B 版 75.1%；2B 版 64.7% | open / open | 12 | high
[IronMind](https://arxiv.org/abs/2609.39403) | VLA | 2026-09 | XPENG Robotics | 未公开 | 10 Hz | IRON-R01 真机 6 个 OOD 任务（未见物体/可供性/推理提示） 55.0% | 未公开 / 未公开 | 10 | medium
[JALA](https://arxiv.org/abs/2602.21736) | VLA | 2026-02 | 北京大学 / 中国人民大学 / BeingBeyond | 约 2B（InternVL3-2B 主干，论文归入 ≤3B 组） | 未公开 | LIBERO（双视角） 96.9%（JALA-dino） | 未公开 / 未公开 | 14 | high
[JAM](https://arxiv.org/abs/2612.10944) | WAM | 2026-12 | Shanghai Jiao Tong University, School of Artificial Intelligence | 0.09B（LIBERO Small）/ 0.37B（RoboTwin Base），均不含冻结 SigLIP 文本编码器 | 未公开 | LIBERO（40 任务，50 初始状态/任务，共 2000 trials） 98.4% | open / open | 19 | medium
[JoyAI-RA 0.1](https://arxiv.org/abs/2604.20100) | VLA | 2026-04 | Joy Future Academy, JD | 未公开 | 未公开 | RoboTwin 2.0（Easy） 90.48% | 未公开 / 未公开 | 12 | medium
[KA-VLA](https://arxiv.org/abs/2612.22208) | VLA | 2026-12 | BYD Company Limited（比亚迪）Automotive New Technology Research Institute | 未公开 | 未公开 | X-RoboTwin（Aloha-AgileX 留出，4 源本体，140 trials） 64.3%（90/140；pi_0.5 基线 54.3%） | 未公开 / 未公开 | 45 | medium
[Kairos](https://arxiv.org/abs/2606.16533) | WAM | 2026-06 | 未公开 | 4B（Kairos-4B） | 未公开 | RoboTwin 2.0 平均 96.1%（Clean 96.9 / Randomized 95.2） | open / open | 11 | medium
[KARD（KnowinAgent-for-RoboDojo）](https://arxiv.org/abs/2612.01893) | EmbodiedAgent | 2026-12 | 未公开 | 未公开 | 未公开 | RoboDojo（54 任务变体 / 270 episode，GPT-6 Astra 综合分） 87.60/100 | 未公开 / 未公开 | 8 | high
[Kin-Π](https://arxiv.org/abs/2612.18220) | MotionControl | 2026-12 | NaturalPad（Mohamed Adjel） | 3.25M 参数（约 325 万） | 960 Hz | Unseen-8 / 24-clip suite（MuJoCo，8 台未见厂商机器人） 89.6% | open / open | 20 | medium
[La-JEPA](https://arxiv.org/abs/2611.08156) | WAM | 2026-11 | Huawei Technologies | 0.10B / 0.34B / 1.14B（S/B/L 可训练），XL 2.14B | 未公开 | LIBERO 98.1% | 未公开 / open | 8 | medium
[LaDi-WM](https://arxiv.org/abs/2505.11528) | WorldModel | 2025-05 | 国防科技大学 / 北京大学 / 深圳大学 | 未公开 | 未公开 | LIBERO-LONG（每任务 10 条示范，10 个任务平均） 68.7% | open / open | 12 | medium
[LaDrive](https://arxiv.org/abs/2612.25437) | WAM | 2026-12 | Archimedes, Athena Research Center / valeo.ai / National Technical University of Athens / University of Crete / IACM-Forth / Sorbonne Université, CNRS, ISIR（希腊/法国） | 约 0.4B 可训练参数（不含冻结视觉编码器）；LaDrive+ 采用 V-JEPA 2.1-L 并在 PhysicalAI-AV 上训练 | 2 Hz | NAVSIM v1 navtest 91.1 ± 0.1（LaDrive，DINOv2-B 与 V-JEPA 2.1-L 均为 91.1）；LaDrive+ 91.3；WA-JEPA 91.8（4 相机） | 未公开 / 未公开 | 57 | high
[LARO](https://arxiv.org/abs/2612.26008) | WAM | 2026-12 | 浙江大学（Zhejiang University） | 104M（Fig. 1 标注；正文未报总参数量） | 10 Hz | Open-loop planning（RECON / SCAND / SACSoN-HuRoN / TartanDrive，NWM 协议） macro 1.125 / 0.328（摘要 1.13 / 0.33）；四数据集均最低 | 未公开 / 未公开 | 23 | medium
[LaST 0.5](https://arxiv.org/abs/2611.14048) | WAM | 2026-11 | 北京大学 多媒体信息处理国家重点实验室（State Key Laboratory of Multimedia Information Processing） | 未公开 | 未公开 | LIBERO 99.5% | 未公开 / 未公开 | 16 | medium
[LAW](https://arxiv.org/abs/2610.23334) | WAM | 2026-10 | 北京大学（Peking University） | 2B（VLM 部分） | 未公开 | RoboTwin 50 任务 94.21%（换 OpenWAM-α 骨干后 95.56%） | 未公开 / open | 12 | medium
[LAXE](https://arxiv.org/abs/2612.17745) | WAM | 2026-12 | University of California, Irvine / Meta | 编码器 8B VLM（消融对照 63M DINOv3 编码器）+ 解码器 16B WAM（消融对照 52M MLP）；latent policy 5B（Table 1 记为 5B + 16B 解码器，解码器不参与策略训练） | 未公开 | RoboLab-120（120 个仿真桌面任务，DROID 式 Franka；策略未用 RoboLab 数据训练） 49.7%（FLUX 3 Action 42.9% / Xiaomi-Robotics-1 40.3% / OASIS WAM 39.0% / Cosmos3-Nano-Policy 36.8%） | 未公开 / 未公开 | 20 | medium
[LeanWAM](https://arxiv.org/abs/2611.31740) | WAM | 2026-11 | University of Michigan | 1.4B（部署策略） | 未公开 | LIBERO 98.4% | 未公开 / 未公开 | 7 | medium
[Lento 1.0](https://arxiv.org/abs/2612.18627) | EmbodiedAgent | 2026-12 | 清华大学 / Striding AI / Infinigence / 中关村学院（Zhongguancun Academy） | 27B（Qwen3.8-27B，64 层；LoRA r=64 合并）；辅助模型 Molmo2-8B、FastSAM-x、SigLIP2/SAM 3 | 未公开 | LIBERO（已见，SR） 84.87%（GPT-6 Astra 80.00%；Base Qwen 5.38%；先前开源最佳 74.4% PEAR） | open / open | 31 | high
[LinearEWM](https://arxiv.org/abs/2612.10559) | WorldModel | 2026-12 | Peking University / Shanghai Jiao Tong University / Xiaomi Corporation | 动作控制模块约 0.85B（Sana）/ 1.16B（Wan）/ 2.97B（H3）；URAE 适配器约主干 0.2x；主干 Sana 5B / Wan 5B / H3 33B | 未公开 | TriWorldBench 官方 test set（500 集）视频质量 TWB-Score 67.63 | 未公开 / 未公开 | 14 | medium
[LingBot-Depth](https://arxiv.org/abs/2601.17895) | Perception | 2026-01 | Robbyant | 未公开 | 未公开 | iBims 深度补全（Protocol 1 块状掩码，极端档） 0.345 m（REL 0.083） | open / open | 10 | high
[LingBot-Map](https://arxiv.org/abs/2604.14141) | Perception | 2026-04 | Robbyant | 未公开 | 未公开 | Oxford Spires（稀疏设置 320 帧，位姿精度） 63.22 | open / open | 12 | high
[LingBot-Map 2.0](https://arxiv.org/abs/2611.36099) | Perception | 2026-11 | Robbyant | 未公开 | 未公开 | VBR（长轨迹，在线流式） 17.01 m | open / open | 13 | high
[LingBot-Navi](https://arxiv.org/abs/2611.35914) | VLN | 2026-11 | Robbyant | 4B（Qwen3.5-4B 骨干） | 未公开 | GOAT-Bench Val-Unseen（匹配子集，模拟器几何，目标预测组） 68.60% | open / open | 10 | high
[LingBot-Touch](https://arxiv.org/abs/2611.12806) | Perception | 2026-11 | Robbyant | 21.76M（Small）/ 5.46M（Tiny），含 tokenizer 与共享 HaT 主干，不含预训练 predictor 与下游任务头 | 未公开 | 真机 26 任务（Sharpa Wave 20 + XHand1 6，每任务 20 trials；LingBot-VLA 为底模） 48.3% → 73.1% | open / open | 14 | high
[LingBot-VA](https://arxiv.org/abs/2601.21998) | WAM | 2026-01 | Robbyant | 5.3B（视频流 Wan2.2-5B + 动作流约 350M） | 未公开 | RoboTwin 2.0（50 任务，Easy 固定初始位姿） 92.93% | open / open | 13 | high
[LingBot-Video](https://arxiv.org/abs/2607.07675) | WorldModel | 2026-07 | Robbyant | MoE 30B-A3B（默认发布，总参 30.08B / 激活 3B）；缩放族 13B-A1.4B / 30B-A3B / 60B-A6B / 120B-A11B；另有 Dense 1.3B | 未公开 | RBench（650 条 text-image prompt，平均分） 0.620（开源第一，Cosmos3 Super 0.581） | open / open | 10 | high
[LingBot-Vision](https://arxiv.org/abs/2607.05247) | Perception | 2026-07 | Robbyant | 1.1B（ViT-g/16 教师）；蒸馏学生 ViT-L / ViT-B / ViT-S，其中 0.3B 学生对齐 7B DINOv3 的 NYUv2 精度 | 未公开 | NYUv2 单目深度（线性探针，RMSE 越低越好） 0.296 | open / open | 8 | high
[LingBot-VLA](https://arxiv.org/abs/2601.18692) | VLA | 2026-01 | Robbyant | 4B（官方发布权重 lingbot-vla-4b；论文正文未给总参数量） | 未公开 | GM-100 真机（4 平台 × 100 任务，130 条/任务后训练；w/ depth） 平均 SR 16.87% / PS 35.16%（w/o depth 16.20% / 34.32%） | open / open | 14 | high
[LingBot-VLA-2](https://arxiv.org/abs/2607.06403) | VLA | 2026-07 | Robbyant | 6B（官方发布权重 lingbot-vla-v2-6b；论文正文未给总参数量） | 未公开 | GM-100 双臂通用策略（9 任务混合训练，Agilex Cobot Magic） 66.2 / 34.4 | open / open | 12 | medium
[LingBot-World](https://arxiv.org/abs/2601.20540) | WorldModel | 2026-01 | Robbyant | 28B（两个约 14B 专家，每个去噪步只激活 1 个，推理算力与显存等同稠密 14B） | 未公开 | VBench（100 段 >30 s 生成视频，对比 Yume-1.5 / HY-World 1.5） 0.6683 / 0.5660 / 0.8857 | open / open | 11 | high
[LingBot-World-2](https://arxiv.org/abs/2607.07534) | WorldModel | 2026-07 | Robbyant | 14B 主模型 + 1.3B 轻量版 | 未公开 | 交互式世界模型对比（Table 1，对比 M-G 3.0 / D-W / LingBot-World / HappyOyster / Genie 3） Hours (Infinite)；五个基线均为 Minutes | open / open | 12 | medium
[LLaDA-VLA](https://arxiv.org/abs/2509.06932) | VLA | 2025-09 | 中国科学技术大学 / 南京大学 / Dexmal（原力灵机） | 未公开 | 未公开 | SimplerEnv（WidowX Visual Matching，4 任务） 55.5% | 未公开 / 未公开 | 17 | medium
[LoNG](https://arxiv.org/abs/2612.15247) | MotionControl | 2026-12 | ETH Zurich Robotic Systems Lab / Flexion Robotics AG | 未公开 | 50 Hz | 地形套件（含障碍/迷宫，simulation，goal success rate） 80.9% | 未公开 / 未公开 | 16 | medium
[Long-VLA](https://arxiv.org/abs/2508.19958) | VLA | 2025-08 | Westlake University / Zhejiang University / Xi'an Jiaotong University / UESTC | 未公开 | 未公开 | L-CALVIN D→D（10 任务连续完成率，Table 2） 0.20（基线 0.11） | 未公开 / 未公开 | 11 | medium
[LongContextVLA](https://arxiv.org/abs/2612.03534) | VLA | 2026-12 | Stanford University | Qwen3.5-4B 骨干（总参数未单列） | 未公开 | 真机 shell-game + drawer put-away（平均） 74.4%（最强基线 44.4%） | 未公开 / 未公开 | 5 | medium
[M-WAM](https://arxiv.org/abs/2611.37674) | WAM | 2026-11 | 上海交通大学 / 新加坡国立大学 / A*STAR / 上海创智学院 | 未公开 | 未公开 | RoboTwin 2.0（Clean + Randomized 平均，50 任务） 93.10% | 未公开 / open | 10 | medium
[MaD-WAM](https://arxiv.org/abs/2612.07090) | WAM | 2026-12 | Stanford University | 未公开 | 20 Hz | LIBERO Spatial / Object / Goal / Long 成功率(%) 97.8±0.9 / 99.2±0.6 / 98.2±1.2 / 97.0±1.0；平均 98.1±0.5 | 未公开 / 未公开 | 16 | medium
[ManualVLA](https://arxiv.org/abs/2512.02013) | VLA | 2025-12 | 北京大学 · 香港中文大学 · 至简动力 | 未公开 | 未公开 | 真机双 Franka（2D LEGO / 3D LEGO / 物体重排，20 个未见目标态，整任务） 0.85 / 0.65 / 0.65（CoT-VLA 0.30 / 0.25 / 0.30，VLM+π0.5 0.60 / 0.35 / 0.50） | 未公开 / 未公开 | 11 | medium
[MCL-VLA](https://arxiv.org/abs/2612.17896) | VLA | 2026-12 | Université Grenoble Alpes（APTIKAL, LIG）/ Valeo.ai / Sorbonne Université | 总参数 644M；可训练 150M（含 LoRA）；scorer 后训练仅更新 703,107 参数（0.11%） | 未公开 | Bench2Drive（闭环） DS 92.59、SR 80.76（K=3 + scorer 后训练；image-only VLA 最高；LinkVLA DS 91.01、AnchorVLA SR 77.28） | 未公开 / 未公开 | 40 | high
[MemE-WAM](https://arxiv.org/abs/2612.03426) | WAM | 2026-12 | 清华大学 / Spirit AI | 未公开 | 未公开 | RMBench（9 任务平均） 87.0% | 未公开 / 未公开 | 6 | medium
[MIND-V](https://arxiv.org/abs/2512.06628) | WorldModel | 2025-12 | 清华大学 · 中国地质大学 · 中山大学 · X Square Robot · 港科大 · 中南大学 | MVG 约 5.9B（CogVideoX-5B 微调）；SRH 用闭源 Gemini-2.5-Pro | 未公开 | 长程操作视频生成（自建评测，PFC Score / Task Success Rate / User Pref.） 0.462 / 0.613 / 49%（WoW-1-Wan-14B 0.420 / 0.347 / 14%） | open / open | 12 | high
[MiVLA](https://arxiv.org/abs/2512.15411) | VLA | 2025-12 | 同济大学 · 电子科技大学 | 未公开 | 未公开 | RoboTwin-2.0（20 任务多任务，easy / hard） 69% / 66%（ACT 9% / 8%，π0 23% / 25%，π0.5 35% / 53%，H-RDT 36% / 43%） | open / 未公开 | 10 | medium
[MobileCopilot](https://arxiv.org/abs/2611.38523) | EmbodiedAgent | 2026-11 | Massachusetts Institute of Technology (MIT) | 未公开 | 未公开 | 移动机器人设计基准（50 任务，仿真中完成既定行为的系统比例，Codex gpt-6-astra） 82%（直接写 ROS/Gazebo 为 40%） | 未公开 / 未公开 | 7 | high
[MobileRUA](https://arxiv.org/abs/2612.14377) | EmbodiedAgent | 2026-12 | 北京大学 / 清华大学 / 香港大学 / 香港科技大学（广州）/ 中国科学院 / 浙江大学 / 中山大学 | 未公开 | 未公开 | BEHAVIOR-1K（全部 100 任务 T00–T99） 0.5485（RoboHarness V2 0.4572） | 未公开 / open | 23 | high
[MoBridge](https://arxiv.org/abs/2612.13011) | WorldModel | 2026-12 | 中国科学院计算技术研究所 / 中国科学院大学 / Cardiff University / KlingAI Research | 4.639B 总参数（2.214B 可训练，含共享冻结视觉编码器与视频编解码器）；AdaLN 变体 4.350B（1.925B 可训练） | 未公开 | LARYBench probes（潜在动作表征，Table 1） MoBridge-13：MSE Avg 0.20（CALVIN 0.23、VLAB 0.06、RoboCOIN 0.26、AgiBot 0.26）；accuracy Avg 77.86%（Atomic 80.73%、Human 80.54%、Robot 72.31%） | open / open | 28 | high
[MonoDream](https://arxiv.org/abs/2508.02549) | VLN | 2025-08 | 中国人民大学 / 地平线机器人 / 新加坡国立大学 | 2B（论文 Table 7；HF safetensors 总参数 2,000,137,328） | 未公开 | R2R-CE Val-Unseen（单目 RGB） 55.8 / 49.1 / 61.5 / 5.45 | open / open | 13 | medium
[MotionWAM](https://arxiv.org/abs/2606.09215) | WAM | 2026-06 | Mondo Robotics（+ 香港科技大学广州校区） | 2.5B（可训练参数） | 4.9 Hz | 真机 9 项 Unitree G1 全身 loco-manipulation 任务 76.1% | 未公开 / 未公开 | 8 | high
[Motubrain](https://arxiv.org/abs/2604.27792) | WAM | 2026-04 | 未公开 | 未公开 | 11 Hz | RoboTwin 2.0（50 任务平均，clean 场景） 95.8% | 未公开 / open | 10 | medium
[Motus](https://arxiv.org/abs/2512.13030) | WAM | 2025-12 | 清华大学 · 北京大学 · 地平线 | 总 8B（VGM 5.00B + VLM 2.13B + 动作专家 641.5M + 理解专家 253.5M） | 未公开 | RoboTwin 2.0（50 任务多任务，clean / randomized） 88.66% / 87.02%（π0.5 42.98% / 43.84%，X-VLA 72.80% / 72.84%） | open / open | 15 | high
[Motus2](https://arxiv.org/abs/2608.30237) | WAM | 2026-08 | GensPI / Tsinghua University | 未公开 | 30 Hz | 真机灵巧操作（5 任务×20 rollouts，Motus2 Midtrain-SFT 平均） 84% | 未公开 / 未公开 | 9 | medium
[Movens-Zero](https://arxiv.org/abs/2610.41877) | VLA | 2026-10 | Zhejiang University | 0.06B–0.91B（动作专家）+ 3B 主干 | 50 Hz | Movens-Intent 文本条件 62.57% | 未公开 / 未公开 | 10 | high
[MoWM](https://arxiv.org/abs/2509.21797) | WAM | 2025-09 | 清华大学（Tsinghua University）/ 上海交通大学 / Manifold AI | 潜空间世界模型约 400M（24 层 transformer）；像素世界模型沿用 SVD；分析用可视化解码器约 8.04M | 未公开 | CALVIN ABC→D（5 连子任务） 0.675 | 未公开 / open | 16 | high
[MPI](https://arxiv.org/abs/2406.00439) | VLA | 2024-06 | 上海 AI Lab（OpenDriveLab） | 22M（ViT-Small）/ 86M（ViT-Base） | 未公开 | Franka Kitchen 单任务控制（50 条轨迹/任务） ViT-Small 76.5% / ViT-Base 78.9%（R3M 69.5% / Voltron 70.5%） | open / open | 13 | high
[Muscle-SuperMimic](https://arxiv.org/abs/2611.33460) | MotionControl | 2026-11 | Clone Robotics / 清华大学 / 北京大学 | 未公开 | 50 Hz | MS-Human-700 / KIT 108 held-out clips（20 min 训练，50 Hz） 0.936 / 3.0 / 18.2 mm | open / open | 14 | medium
[MuscleMan](https://arxiv.org/abs/2612.10181) | VLA | 2026-12 | FieldAI / Carnegie Mellon University / Simon Fraser University | 未公开 | 未公开 | 仿真 4 项重物任务（Isaac Lab，3 seeds，Table I） 杠铃 20.4kg 93.2|99、6.8kg 87|100、0.5kg 65.6|100；梯子 14.2/6.8/0.5kg 均 98.6|100；手推车 19.5kg 91.1|99、10.5kg 59.9|100、25.0kg 17.7|100；托盘车 130.2kg 83.3|100、62.1kg 18.3|100、243.6kg 0|100 | 未公开 / 未公开 | 22 | medium
[Myodyssey](https://arxiv.org/abs/2611.40448) | MotionControl | 2026-11 | New Jersey Institute of Technology | 未公开 | 100 Hz | BONES-SEED 测试集（8 名未见受试者，1,574 clips），0.5 m tracking rule 97.8 ± 0.5% | closed / closed | 9 | medium
[∇PO (NablaPO)](https://arxiv.org/abs/2611.39503) | MotionControl | 2026-11 | UC Davis（加州大学戴维斯分校） | 未公开 | 50 Hz | LAFAN1 40 clips（Unitree G1） 0.929 ± 0.002（78 min，1×RTX PRO 6000；零跌倒） | 未公开 / open | 11 | medium
[NativeMEM](https://arxiv.org/abs/2607.06678) | EmbodiedAgent | 2026-07 | 香港大学 / Horizon Robotics（OpenDriveLab） | 未公开 | 30 Hz | 仿真记忆型任务（3 个 RMBench 任务 + 2 个按键任务，各 100 trials） 平均 84.0（π0.5 8.8 / Mem-0 32.4） | open / open | 9 | high
[Nav-RUA](https://arxiv.org/abs/2612.20497) | EmbodiedAgent | 2026-12 | 未公开（独立作者 Lei Zhang；邮箱 leizhangbuaa@163.com） | 未公开 | 未公开 | R2R-CE OpenNav-100（100 集，cleared map，零样本） 63.0% SR / 40.2 SPL / 3.84 m NE（OSR 69.0%） | 未公开 / open | 22 | high
[Nav2Manip](https://arxiv.org/abs/2612.20732) | VLA | 2026-12 | 北京大学 / 清华大学 / Galbot | 未公开 | 20 Hz | Nav2Manip-Bench 平均 SR（Fine / Coarse 各四 split 均值） 42.1%（Fine 45.6% / Coarse 38.5%；Seen-Short 59.8/49.2%、Seen-Long 46.5/37.0%、Unseen-Short 49.8/43.0%、Unseen-Long 26.5/24.8%） | 未公开 / 未公开 | 34 | high
[NaVid](https://arxiv.org/abs/2402.15852) | VLN | 2024-02 | Peking University | 7B（Vicuna-7B + EVA-CLIP） | 未公开 | VLN-CE R2R Val-Unseen（仅 RGB） 37.4%（SPL 35.9%） | 未公开 / open | 10 | high
[Neso](https://arxiv.org/abs/2612.02557) | EmbodiedAgent | 2026-12 | MolinX Team | Neso-27B 27B；Neso-4B 4B | 未公开 | LIBERO-Spatial（ID，Original） Neso-27B 70.6%、Neso-4B 71.6%（基座 Qwen3.8-27B 0.2%、Qwen3.5-4B 0.0%） | open / open | 36 | high
[NestedVLA](https://arxiv.org/abs/2610.23271) | VLA | 2026-10 | The Hong Kong Polytechnic University | 3.61B（π0.5 基线；超网络可训 430M，三技能总存储 1.5×） | 未公开 | MetaWorld（success_once） 37.9% | 未公开 / open | 14 | medium
[NetVLA](https://arxiv.org/abs/2612.17748) | VLA | 2026-12 | University of Nebraska-Lincoln（内布拉斯加大学林肯分校） | 双机器人服务器共享骨干约 168M 可训练参数；各机器人本地 denoiser 208M（全局共享） | 20 Hz | RoboFactory 8 任务（2–4 机器人，200 episodes/任务，mean SR） 80.9% | 未公开 / 未公开 | 21 | high
[Next-WAM](https://arxiv.org/abs/2612.05971) | WAM | 2026-12 | 香港中文大学 MMLab / CPII (InnoHK) / 复旦大学 / NovaXBot / 香港科技大学（广州）/ 中新国际联合研究院 | 主干 Lance-3B + 约 382M 动作专家参数（默认 0.4B；另有 0.2B / 1.0B 变体） | 未公开 | LIBERO（Spatial/Object/Goal/Long/Average，成功率） 98.6 / 99.8 / 98.2 / 97.0 / 98.4 | 未公开 / 未公开 | 8 | medium
[NORA](https://arxiv.org/abs/2504.19854) | VLA | 2025-04 | Singapore University of Technology and Design & Lambda Labs | 3B | 未公开 | 真机 WidowX-250 九项操作任务（平均） 56.7% | open / open | 13 | high
[NVIDIA Cosmos](https://arxiv.org/abs/2501.03575) | WorldModel | 2025-01 | NVIDIA | 扩散 WFM 7B / 14B；自回归 WFM 4B / 5B / 12B / 13B | 未公开 | RealEstate10K（相机控制后训练，位姿重估成功率） 82.0% | open / open | 15 | medium
[ObjMimic](https://arxiv.org/abs/2611.39343) | MotionControl | 2026-11 | 未公开（正文未列机构） | CP-WM 约 2.7M；actor 1.4M | 未公开 | ManiSkill3 物体轨迹跟踪（程序化 + 视频轨迹，5 个 split） 78.2%（±0.4） | 未公开 / 未公开 | 10 | medium
[Octo](https://arxiv.org/abs/2405.12213) | VLA | 2024-05 | UC Berkeley | 27M（Octo-small）/ 93M（Octo-base） | 15 Hz | 6 个真机域微调平均（Table I，每域约 100 条演示） 72% | open / open | 14 | high
[OK-Robot](https://arxiv.org/abs/2401.12202) | EmbodiedAgent | 2024-01 | New York University | 未公开 | 未公开 | 10 个未见真实家庭（杂乱） 58.5%（约为此前工作的 1.8 倍） | 未公开 / open | 8 | high
[OnQue](https://arxiv.org/abs/2612.01380) | EmbodiedAgent | 2026-12 | Chung-Ang University, Seoul, Korea（韩国中央大学） | 未公开 | 未公开 | ScanRefer val（3D 开放词表 grounding） 62.17%（3D mIoU 29.41） | 未公开 / 未公开 | 8 | high
[Open X-Embodiment (RT-X)](https://arxiv.org/abs/2310.08864) | VLA | 2023-10 | Open X-Embodiment Collaboration（21 家机构联合） | RT-1-X 35M；RT-2-X 55B | 10 Hz | Bridge@IRIS（WidowX）RT-2-X（Table I） 50% | open / open | 11 | high
[OpenVLA](https://arxiv.org/abs/2406.09246) | VLA | 2024-06 | Stanford University | 7B | 6 Hz | BridgeData V2 WidowX 17 任务全套（170 rollouts，Table 4） 70.6% ± 3.2% | open / open | 11 | high
[OpenVLA-OFT](https://arxiv.org/abs/2502.19645) | VLA | 2025-02 | Stanford University | OpenVLA 7.5B | 25 Hz | LIBERO 四个任务套件（平均，Table II） 97.1% | open / open | 13 | high
[OTTER](https://arxiv.org/abs/2503.03734) | VLA | 2025-03 | UC Berkeley & Meta | 策略 transformer 11,790,522（真机加大版 25,516,986） | 未公开 | LIBERO（LIBERO-Spatial / Object / Goal / 训练任务平均 / 未见任务） 84% / 89% / 79% / 84% / 61% | 未公开 / open | 13 | high
[P2P-T](https://arxiv.org/abs/2609.35375) | VLA | 2026-09 | 香港大学 / 上海创智学院 / 小米汽车（OpenDriveLab） | 1.19B / 1.92B / 2.83B 三档（Small/Base/Large），主结果用 Base 1.92B | 30 Hz | 真机 6 项工具操作（UR10e + Robotiq 2F-140，每任务 50 trials） 0.57（π0.5 0.33 / DP2-DINOv2 0.07） | partial / open | 10 | high
[PAIWorld](https://arxiv.org/abs/2606.18375) | WorldModel | 2026-06 | 中国科学院工业人工智能研究院 | 约 14B | 未公开 | WorldArena（多视角世界模型） 72.31%（第 1） | 未公开 / 未公开 | 8 | medium
[PaLM-E](https://arxiv.org/abs/2303.03378) | EmbodiedAgent | 2023-03 | Robotics at Google | 562B（540B PaLM + 22B ViT）；另有 12B（8B LLM + 4B ViT）、84B（62B LLM + 22B ViT）变体 | 1 Hz | TAMP 仿真规划（3-5 物体，state 输入，LLM 未预训练） p1 97.2%、p2 95.5%（SayCan + oracle affordance 仅 38.7% / 33.3%） | 未公开 / 未公开 | 9 | high
[ParticleFormer](https://arxiv.org/abs/2506.23126) | WorldModel | 2025-06 | Stanford University / RAI Institute | 未公开 | 未公开 | 多材料仿真动力学预测 · MSE（Cloth Gathering / Rope Maneuver / Rope Sweeping，越低越好） 0.0023 / 0.0013 / 0.0008 | 未公开 / 未公开 | 12 | medium
[Parvulus](https://arxiv.org/abs/2611.37870) | WAM | 2026-11 | Huawei Technologies Canada | 9.9M（推理）；辅助头 29.02M 仅训练时存在 | 128.4 Hz | LIBERO（40 任务，3 seeds × 2,000 trials，均值） 90.88% ± 0.37% | open / open | 11 | high
[PAT](https://arxiv.org/abs/2612.04896) | EmbodiedAgent | 2026-12 | 东北大学（美国）/ 佐治亚大学 / 罗格斯大学 / 香港中文大学 | 编排器 LoRA 更新 499M 参数（占 1.8%）；执行器 π0.5 全量微调 | 未公开 | RoboVoLo（成功率） 33.9% | 未公开 / 未公开 | 11 | medium
[PAWN](https://arxiv.org/abs/2611.38696) | VLN | 2026-11 | 中山大学（Sun Yat-Sen University） | 未公开 | 未公开 | AirNav Test Unseen 56.08% | 未公开 / 未公开 | 8 | medium
[Perceptive Whole-Body Loco-Manipulation Policy](https://arxiv.org/abs/2612.00607) | VLA | 2026-12 | ETH Zurich / ANYbotics AG | 未公开 | 50 Hz | 真机草书书写（爬户外楼梯，12 段文本） 4.9 cm | 未公开 / 未公开 | 11 | medium
[Phycoder](https://arxiv.org/abs/2612.15470) | EmbodiedAgent | 2026-12 | Tsinghua University / Manifold AI / Zhongguancun Academy / Xi’an Jiaotong University | 27B（Qwen3.8-27B） | 未公开 | LIBERO（40 任务，等权宏平均） 75.0%（Spatial 87.5%、Object 95.0%、Goal 70.0%、Long 47.5%；PEAR 74.4%） | 未公开 / 未公开 | 27 | medium
[PhysiAgent](https://arxiv.org/abs/2509.24524) | EmbodiedAgent | 2025-09 | 清华大学 AIR / 北京大学 / UC Berkeley | 未公开 | 未公开 | 未公开 | 未公开 / 未公开 | 12 | medium
[π0](https://arxiv.org/abs/2410.24164) | VLA | 2024-10 | Physical Intelligence | 3.3B（PaliGemma 3B + 300M action expert；另有 470M 的 π0-small 对照） | 50 Hz | 预训练后 5 项灵巧任务（shirt folding / bussing easy / bussing hard / grocery bagging / toast out of toaster，每任务 10 trials 平均分） >50%（满分 1.0） | open / open | 11 | high
[π0-FAST](https://arxiv.org/abs/2501.09747) | VLA | 2025-01 | Physical Intelligence | π0-FAST = PaliGemma-3B 骨干（自回归解码用其中 2B 语言模型），无独立 300M action expert | 50 Hz | 真机评测（T-Shirt Folding 50 Hz / Table Bussing 20 Hz / DROID 15 Hz，每策略 44 trials，按任务进度 rubric 打分） 未公开 | open / open | 12 | medium
[π0.5](https://arxiv.org/abs/2504.16054) | VLA | 2025-04 | Physical Intelligence | 2B VLM + 300M action expert（正文未给总参数量） | 50 Hz | 真机家庭评测（3 个厨房 + 3 个卧室，均为训练未见场景）多阶段清洁/整理任务 未公开 | open / open | 10 | medium
[PIN-WM](https://arxiv.org/abs/2504.16693) | WorldModel | 2025-04 | 国防科技大学 / 武汉大学 / 深圳大学 | 未公开 | 未公开 | 仿真目标域策略表现（Push / Flip，各 100 episode） Push 97%、Flip 83% | 未公开 / partial | 13 | medium
[PointWorld](https://arxiv.org/abs/2601.03782) | WorldModel | 2026-01 | Stanford University | 1B（PointWorld-1B；另有 411M 小模型） | 20 Hz | 真机 Franka 八项任务（刚体推 / 变形物 / 铰接物 / 工具使用，Figure 8） 未公开（仅图内标注，正文无数值） | partial / partial | 11 | medium
[PokéVLA](https://arxiv.org/abs/2604.20834) | VLA | 2026-04 | CASIA（中科院自动化所） | 1.22B | 未公开 | LIBERO（四 suite 合计） 98.2% | partial / partial | 9 | medium
[PPGeo](https://arxiv.org/abs/2301.01006) | Perception | 2023-01 | Shanghai Jiao Tong University / Shanghai AI Laboratory | 未公开 | 未公开 | CARLA Navigation 闭环成功率（仅 10% 标注数据，4K） 42.0%（ImageNet 预训练 24.7%） | open / open | 5 | high
[Praxis-1](https://arxiv.org/abs/2612.04352) | WAM | 2026-12 | Runway | 27B 总参数（2.8B 激活/token） | 3 Hz | RoboLab-120（DROID 微调，官方协议，1200 episodes） 555/1200（46.25%） | open / open | 9 | high
[Ψ0](https://arxiv.org/abs/2603.12263) | VLA | 2026-03 | USC Physical Superintelligence (PSI) Lab | >2.5B（Qwen3-VL-2B 主干 + ~500M 动作专家） | 30 Hz | 真机人形 Task 7（Hold/Turn/Squat/Put，10 试，Table III） Overall 9/10 | partial / partial | 8 | high
[PTR](https://arxiv.org/abs/2603.16542) | VLA | 2026-03 | Peking University / Tsinghua University / BeingBeyond | 未公开 | 未公开 | LIBERO 平均成功率（PTR vs SFT） 97.8% vs 98.3%（干净数据下接近天花板） | 未公开 / partial | 8 | high
[PyRUA-Coder 1.0](https://arxiv.org/abs/2612.17172) | EmbodiedAgent | 2026-12 | DAGroup, Peking University（合作：NVIDIA / Magenta Labs, Impossible Inc.） | 27B（Qwen3.8-27B） | 未公开 | LIBERO（40 任务 / 200 集） 88.5%（GPT-6 Astra 77.5%，PEAR 协议） | closed / open | 30 | high
[Qwen-VLA](https://arxiv.org/abs/2605.30280) | VLA | 2026-05 | Qwen Team（阿里巴巴） | 约 5.15B（Qwen3.5-4B 主干 + 1.15B 动作专家） | 未公开 | LIBERO 97.9% | 未公开 / open | 7 | medium
[RA-RT](https://arxiv.org/abs/2611.40946) | EmbodiedAgent | 2026-11 | Peking University（北京大学，第一单位）；BeingBeyond、Zhejiang University | 9B（Qwen3.5-9B 学生规划器） | 未公开 | LIBERO（40 任务，800 s 预算） 97.5% | 未公开 / 未公开 | 8 | high
[RDT-1B](https://arxiv.org/abs/2410.07864) | VLA | 2024-10 | Tsinghua University | 1.2B（消融版 RDT-small 仅 166M） | 未公开 | 真机 Wash Cup（unseen cup 2，总成功率） 50% | open / open | 16 | high
[RDT2](https://arxiv.org/abs/2602.03310) | VLA | 2026-02 | Tsinghua University | 7B VLM + 400M 动作专家 | 未公开 | 真机 Cloth Folding（衣物折叠，成功率） 77% | 未公开 / 未公开 | 18 | medium
[ReconVLA](https://arxiv.org/abs/2508.10333) | VLA | 2025-08 | HKUST(GZ) / Westlake University / Zhejiang University / Monash University | 7B（LLaVA-7b / Qwen2-7b） | 未公开 | CALVIN ABC→D（5/5 连续任务成功率） 64.1% | open / open | 13 | medium
[RefWAM](https://arxiv.org/abs/2612.03827) | WAM | 2026-12 | Joule Leap · 北京大学 · 西安电子科技大学 · 中国矿业大学 · 天津大学 | 未公开 | 未公开 | LIBERO-Plus（Overall） 75.0% | 未公开 / 未公开 | 9 | medium
[Rho](https://arxiv.org/abs/2609.38164) | VLA | 2026-09 | Microsoft Research | 5B（VLM 4.68B + 动作专家 542M） | 18 Hz | LIBERO（适配后 Rho-base，四 suite 平均） 97.9% | open / open | 14 | high
[RISE](https://arxiv.org/abs/2602.11075) | VLA | 2026-02 | 香港中文大学 / Kinetix AI / 香港大学 / 上海创智学院 / 地平线 / 清华大学（OpenDriveLab） | 未公开 | 30 Hz | 真机 Dynamic Brick Sorting 85.00% / 9.78（π0.5 35.00% / 8.28） | partial / open | 10 | medium
[RLPF](https://arxiv.org/abs/2506.12769) | VLA | 2025-06 | 北京大学 / BeingBeyond | 7B（LLaMA2-7B 主干） | 50 Hz | CMU 测试集动作跟踪（IsaacGym / MuJoCo） 0.95 / 0.75（Base Model 0.43 / 0.43） | 未公开 / 未公开 | 11 | high
[RoboNaldo](https://arxiv.org/abs/2606.11092) | VLA | 2026-06 | 香港大学 / 上海创智学院 / 小米汽车（OpenDriveLab） | 未公开 | 50 Hz | 仿真自由球射门（16,384 held-out episodes） 误差降低 48.6%，出球速度 2.96× | 未公开 / open | 9 | high
[RoboDual](https://arxiv.org/abs/2410.08001) | VLA | 2024-10 | 上海 AI Lab / 香港大学 / 上海交通大学 / AgiBot | 通用 OpenVLA 7B；专用 DiT 仅 20M 可训练参数 | 15 Hz | CALVIN ABC→D（5 连任务） Avg.Len 3.47；连续完成 1-5 任务 91.8 / 81.8 / 68.5 / 57.8 / 48.8% | open / open | 16 | high
[RoboNoid](https://arxiv.org/abs/2611.41507) | EmbodiedAgent | 2026-11 | Beijing Academy of Artificial Intelligence (BAAI) | 4B / 8B（System 1 规划器） | 未公开 | 未公开 | 未公开 / 未公开 | 7 | medium
[Robota-RSI（Robota-Harness）](https://arxiv.org/abs/2612.13193) | EmbodiedAgent | 2026-12 | NVIDIA | 未公开 | 未公开 | RoboDojo 34 配置（6 类，340 episodes/系统；Opus 5.5） 49.4%（无 harness 9.1%；预训练 harness 38.5%）；任务分 0.549 | 未公开 / partial | 30 | high
[RobotZero](https://arxiv.org/abs/2612.03019) | WorldModel | 2026-12 | University of Maryland, College Park | 未公开 | 未公开 | 五本体视频保真/动作跟随（20 个 dataset–metric 对） 18/20 | partial / 未公开 | 9 | medium
[RoboVerify](https://arxiv.org/abs/2611.40769) | EmbodiedAgent | 2026-11 | 未公开（致谢列 Stanford 各实验室与 Stanford HAI，正文未标单位） | 未公开 | 25 Hz | TakeOver-520（RoboDojo+RoboCasa+PolaRiS，520 集，恢复成功率） 46.0%（单样本 19.8%；前沿 GPT-6 Astra 51.4%） | 未公开 / 未公开 | 11 | high
[RoboWorld4D](https://arxiv.org/abs/2612.23210) | WorldModel | 2026-12 | Technical University of Munich / MCML / University of Cambridge / University of Oxford | 世界模型 240M（124M 可训练；冻结图像/文本编码器 116M）；推理端到端含策略 0.39B（DP）/ 0.40B（DiT） | 10 Hz | LIBERO（Spatial/Object/Goal/Long 平均，DP） 96.1% | 未公开 / 未公开 | 26 | high
[RoMA](https://arxiv.org/abs/2611.41797) | VLA | 2026-11 | S-Lab, Nanyang Technological University | 27B | 未公开 | LIBERO-Pro 56.07% | open / open | 8 | medium
[RT-2](https://arxiv.org/abs/2307.15818) | VLA | 2023-07 | Google DeepMind | 55B（RT-2-PaLI-X-55B 最大；另有 5B 与 PaLM-E-12B 版本） | 3 Hz | RT-1 机器人评测：seen tasks（Table 6，RT-2-PaLI-X-55B） 91% | 未公开 / 未公开 | 10 | high
[RxBrain-1.0](https://arxiv.org/abs/2607.14187) | VLA | 2026-07 | Tencent Hunyuan | 6.2B 总参（文本分支与视觉理解分支各约 1.5B） | 未公开 | 真实机器人三任务（Set the Table / Fold and Store Glasses / Pick Trash） 平均 87%（97% / 95% / 68%），对比 π0 68%、π0.5 82% | open / open | 11 | high
[RynnBrain](https://arxiv.org/abs/2602.14979) | VLA | 2026-02 | DAMO Academy, Alibaba Group | 2B / 8B / 30B-A3B（MoE） | 未公开 | 真机多物体抓取（RynnBrain-VLA，Table 8，3 任务×10 试次，Overall SR） 77% | open / open | 11 | medium
[RynnBrain 1.1](https://arxiv.org/abs/2607.17977) | VLA | 2026-07 | DAMO Academy, Alibaba Group | 2B / 9B / 122B-A10B | 30 Hz | 真机长程任务（Table 6，3 任务×20 试次，跨 Astribot/Tianji-Wuji/G1 平均） 86.67% | open / open | 13 | high
[RynnVLA-Latent](https://arxiv.org/abs/2610.34356) | VLA | 2026-10 | CUHK（Hong Kong Embodied AI Lab）+ Alibaba DAMO Academy | 2.51B / 5.04B（VLM 2.13B / 4.44B + 动作专家 0.38B / 0.60B） | 未公开 | LIBERO 98.8% | open / open | 16 | medium
[Sage-DexMan](https://arxiv.org/abs/2612.24998) | WAM | 2026-12 | 上海人工智能实验室 / 复旦大学 / 华东师范大学 / 电子科技大学 | 未公开 | 15 Hz | Bench2Dex 22 个五指灵巧手任务（4 扰动条件 × 50 rollouts/task） SR 53.2% / LSCR 73.5%（最强基线 Cosmos 3 47.6% / 68.9%，+5.6 pp SR） | 未公开 / 未公开 | 32 | high
[SageVLA-A2](https://arxiv.org/abs/2612.06090) | VLA | 2026-12 | Physical Intelligence Team · Shanghai AI Laboratory | Qwen3.5-4B 主干 + 825M 动作专家 | 未公开 | X2Real 桌面推理/桌面操作/移动（SR/Score） 68.82 / 77.66；52.33 / 59.16；76.67 / 87.67 | open / open | 24 | medium
[SageVLA-D0](https://arxiv.org/abs/2612.02556) | VLA | 2026-12 | Physical Intelligence Team · Shanghai AI Laboratory | 未公开 | 40 Hz | 真机 6 任务 7 设置（平均） 85.71%（D0-S1 45.71%，π0.5 53.33%） | partial / open | 12 | medium
[SAM-WM](https://arxiv.org/abs/2612.01651) | WorldModel | 2026-12 | CNR-ISTI / University of Pisa | SAM3 骨干 840.4M；transition Transformer 约 10M（6 层、16 头）；动作注入 AdaLN | 未公开 | Two-Room（长程 100/150 步） 74% ± 2 | 未公开 / open | 13 | high
[SANA-Robot](https://arxiv.org/abs/2611.28943) | WAM | 2026-11 | NVIDIA | 4.5B（SANA-Robot-AR） | 30 Hz | LIBERO-Plus 94.0% | open / open | 12 | high
[SayCan（PaLM-SayCan）](https://arxiv.org/abs/2204.01691) | EmbodiedAgent | 2022-04 | Robotics at Google | 540B（PaLM）；消融 8B/62B/540B 与 137B FLAN | 未公开 | 真机厨房 101 条指令（7 个指令族，PaLM-SayCan） 规划成功率 84%、执行成功率 74%（训练厨房）；真实厨房 81% / 60% | 未公开 / partial | 6 | high
[ScaleMore](https://arxiv.org/abs/2612.22658) | WAM | 2026-12 | The Hong Kong Polytechnic University (vLAR Group) / Astribot | 未公开 | 未公开 | RoboTwin 2.0 in-domain（Table 1） 86.68% | 未公开 / 未公开 | 41 | medium
[ScaleVLA](https://arxiv.org/abs/2611.21607) | VLA | 2026-11 | Tsinghua University | 552B | 未公开 | LIBERO（四 suite 平均） 96.1% | 未公开 / 未公开 | 15 | medium
[SeeBFM](https://arxiv.org/abs/2612.20633) | MotionControl | 2026-12 | TU Darmstadt (IAS) / VinUni (CAIR) / UC San Diego 等 | 未公开 | 50 Hz | 仿真楼梯攀爬（6 个奖励 prompt，原 prompt，训练扰动开启） 48.1%（326/678）；BFM-Zero 0.0%（0/226） | 未公开 / 未公开 | 36 | medium
[SID-VLN](https://arxiv.org/abs/2509.24910) | VLN | 2025-09 | OpenGVLab（上海 AI Lab）等 | 未公开 | 未公开 | SOON val-unseen 50.9% / 38.4（OSR 60.3，TL 33.3） | open / open | 9 | medium
[Σ-0](https://arxiv.org/abs/2612.18396) | VLA | 2026-12 | 上海交通大学 / 北京航空航天大学 / 北京中关村学院 / 密歇根大学 | 未公开 | 30 Hz | 真机 Unitree G1 本地三任务（D_2 数据池化，20 trials/任务） ID 83.3%（Pick up a bottle 90%、Place a basket 100%、Pick up a bag 60%）；OOD 61.7%（70%、65%、50%） | 未公开 / 未公开 | 50 | high
[Σ_0](https://arxiv.org/abs/2612.23701) | VLA | 2026-12 | 哈尔滨工业大学（深圳） | 未公开 | 未公开 | SIMPLE（6 tasks × L0/L1/L2，360 trials） 92.8% overall（L0 97.5 / L1 93.3 / L2 87.5；最强基线 OpenWAM-α 84.7%，+8.1 pp；Cosmos 3 83.9） | 未公开 / 未公开 | 32 | high
[SkilledVLA](https://arxiv.org/abs/2611.41634) | VLA | 2026-11 | Carnegie Mellon University / FieldAI / MIT | 未公开 | 20 Hz | 真机 Unitree G1 双臂抛球（pong toss，20 trials） 60%（vanilla GR00T 5%） | 未公开 / 未公开 | 11 | medium
[SmolVLA](https://arxiv.org/abs/2506.01844) | VLA | 2025-06 | Hugging Face / Sorbonne University | 450M（动作专家约 100M）；另有 0.24B / 2.25B 变体 | 未公开 | LIBERO（四类任务平均） 87.3% | open / open | 14 | medium
[SmolVLA-MoE](https://arxiv.org/abs/2610.30732) | VLA | 2026-10 | Huazhong Agricultural University | 500M 激活（含冻结 VLM 骨干） | 未公开 | LIBERO（四 suite 平均） 84.25% | 未公开 / partial | 14 | medium
[SoLO](https://arxiv.org/abs/2612.14127) | MotionControl | 2026-12 | University of Waterloo / Independent Researcher | 中层控制器 ~3.4M；冻结解码器 ~9.7M；critic ~3.37M（仅训练） | 30 Hz | 50-course path-following benchmark（2–5 m/s） 0.20 m / 90.6% | 未公开 / 未公开 | 17 | high
[SomaWAM](https://arxiv.org/abs/2612.04358) | WAM | 2026-12 | 北京大学（Peking University） | 未公开 | 50 Hz | SIMPLE（6 任务 ×3 域随机化，平均） 96.7% | 未公开 / 未公开 | 7 | medium
[SONIC](https://arxiv.org/abs/2511.07820) | VLA | 2025-11 | NVIDIA | 最大 42M（缩放族 1.2M / 16M / 42M） | 50 Hz | PHUMA 运动跟踪（外部基准） 97.2% | open / open | 12 | high
[SoundMimic](https://arxiv.org/abs/2612.09444) | MotionControl | 2026-12 | RoMeLa, University of California, Los Angeles (UCLA) | 未公开 | 30 Hz | 留一演示点击与轻叩（25 段/583 次敲击，物理仿真） 83% | 未公开 / 未公开 | 13 | medium
[Spark-0](https://arxiv.org/abs/2610.22342) | VLA | 2026-10 | Xspark AI | 未公开 | 未公开 | SparkArena-Sim（7 个视觉-only 灵巧任务） 36.86% | open / open | 13 | medium
[SparseVideoNav](https://arxiv.org/abs/2602.05827) | VLN | 2026-02 | The University of Hong Kong (OpenDriveLab) | 四阶段可训练参数分别 1.3B / 1.8B / 1.7B / 23.4M（Table A-I） | 未公开 | 真实世界零样本 IFN（6 场景平均成功率） 50.0%（StreamVLN 35.0 / InternVLA-N1 17.5 / Uni-NaVid 10.0） | open / open | 7 | high
[SpatialVLA](https://arxiv.org/abs/2501.15830) | VLA | 2025-01 | Fudan University | 3.5B（对比 55B 的基线，参数少一个量级） | 20 Hz | LIBERO（四套件平均） 78.1% | 未公开 / partial | 11 | high
[SpaVLA](https://arxiv.org/abs/2612.11628) | VLA | 2026-12 | 上海人工智能实验室 / 复旦大学 / 上海交通大学 / 浙江大学 / 东南大学 / 香港科技大学 | 未公开 | 未公开 | MMSI-Bench 48.6% | 未公开 / 未公开 | 18 | medium
[SpikeWAM](https://arxiv.org/abs/2612.09558) | WAM | 2026-12 | University of Electronic Science and Technology of China (UESTC) | 0.32B 总参数（其中 0.2B 可训练） | 50 Hz | LIBERO 四套件 Spatial / Object / Goal / Long 成功率 97.5% / 96.4% / 96.8% / 85.7%；平均 94.1%（每任务 50 rollouts） | 未公开 / 未公开 | 26 | high
[Spotlight-WAM](https://arxiv.org/abs/2612.22905) | WAM | 2026-12 | Goertek Alpha Labs | 未公开 | 未公开 | LIBERO one-shot（四 suite 平均，Fig 4；最强基线 79.0%） 87.1% | 未公开 / 未公开 | 30 | medium
[StateWAM](https://arxiv.org/abs/2612.11841) | WAM | 2026-12 | Institute of Automation, Chinese Academy of Sciences / University of Chinese Academy of Sciences | 未公开 | 24.52 Hz | RoboTwin 2.0（50 任务）Clean / Random 平均成功率 93.62% / 93.12%（每任务 100 rollouts） | 未公开 / 未公开 | 21 | medium
[Steer-S1](https://arxiv.org/abs/2612.15277) | WAM | 2026-12 | 香港科技大学 / 腾讯 Robotics X / 吉林大学 | 未公开 | 10 Hz | RoboTwin 2.0（50 任务，S2+S1，Overall） 80.1% | open / open | 25 | high
[StemVLA](https://arxiv.org/abs/2602.23721) | VLA | 2026-02 | 未公开 | 未公开 | 未公开 | LIBERO（各 suite 平均） 92.0% | 未公开 / partial | 5 | unverified
[STRING](https://arxiv.org/abs/2611.39251) | EmbodiedAgent | 2026-11 | 未公开 | 未公开 | 未公开 | 双臂灵巧机器人十任务平均成功率（一段演示，每任务 20 试次） 50.0% | 未公开 / 未公开 | 8 | high
[Super Visual Mimic](https://arxiv.org/abs/2612.23596) | MotionControl | 2026-12 | Yale University / Massachusetts Institute of Technology / University of California San Diego | 未公开 | 50 Hz | 主基准：16 类障碍跑酷（185 条留出 clips，3 seeds 均值） 166.7 / 185 | 未公开 / open | 40 | medium
[SuperMimic](https://arxiv.org/abs/2610.28480) | MotionControl | 2026-10 | UC Berkeley（加州大学伯克利分校） | 未公开 | 50 Hz | BONES-SEED 129,514 动作 benchmark 25/129,514（1×H100 3h）；0/129,514（2×H100 9.8h）；SONIC 179/129,514 | 未公开 / open | 11 | medium
[SuperNav-1.5](https://arxiv.org/abs/2611.29912) | EmbodiedAgent | 2026-11 | 浙江大学 / 比亚迪新技术研究院 / 深圳大学 | 未公开 | 未公开 | HM3D-OVON val-unseen（1 m 阈值，500 步预算） 78.33% / 0.4354（AstraNav-Memory 62.50 / 0.3490） | 未公开 / open | 13 | high
[SwiftVLA](https://arxiv.org/abs/2512.00903) | VLA | 2025-11 | GigaAI · 北京大学 · 清华大学 · 墨芯 | 部署模型约 450M（主干约 350M + 动作专家约 100M）；带 4D 输入配置 1.65B | 未公开 | LIBERO（Spatial / Object / Goal / Long，四项均值） 94.7（SwiftVLA 带 4D 输入 95.1；SpatialVLA 78.1） | 未公开 / 未公开 | 12 | high
[TeamEgoWAM](https://arxiv.org/abs/2612.08637) | WAM | 2026-12 | Peking University / University of Cambridge / Carnegie Mellon University / Joy Future Academy, JD.com / Zhejiang University / University College London | 未公开 | 未公开 | EgoHumans + Harmony4D 原生 2–4 人组 3D 动作预测（5 帧观测→15 帧） 135.4 | 未公开 / 未公开 | 18 | medium
[Terrain-Grounded Imagination (TGI)](https://arxiv.org/abs/2611.41771) | MotionControl | 2026-11 | ETH Zürich, Robotic Systems Lab | 未公开 | 50 Hz | G1 locomotion test（Newton，13 种地形，TGI 40k iterations） 91.8 ± 1.2% | 未公开 / open | 10 | medium
[TesserAct](https://arxiv.org/abs/2504.20995) | WorldModel | 2025-04 | UMass Amherst / HKUST / Harvard University | 未公开 | 未公开 | 4D 场景生成（真实域：FVD / SSIM / PSNR / 深度 AbsRel / 法线 Mean / 点云 Chamfer L1） 21.59 / 75.86 / 20.27 / 22.07 / 15.74 / 0.2030 | open / open | 14 | medium
[Thinker-RSI](https://arxiv.org/abs/2612.18668) | EmbodiedAgent | 2026-12 | UBTECH（优必选）Thinker Team | 未公开 | 未公开 | RoboDojo（10 任务，10 trials/任务，100 trials） 45%（45/100，+WAM RGB-D；S2+S1+S0 VLA 29%、S1+S0 VLA 25%、S2+S0 直接 Astra 13%） | 未公开 / 未公开 | 58 | high
[TinyVLA](https://arxiv.org/abs/2409.12514) | VLA | 2024-09 | East China Normal University（与 Midea Group AI Lab、Shanghai University 合作） | TinyVLA-S 422M / -B 740M / -H 1.3B（可训练参数 101M / 138M / 143M） | 未公开 | Meta-World 50 任务（平均） 31.6% | partial / open | 14 | medium
[TouchMem](https://arxiv.org/abs/2612.01109) | EmbodiedAgent | 2026-12 | 复旦大学 Institute of Trustworthy Embodied AI（上海市多模态具身智能重点实验室 / NeoteAI） | 未公开 | 未公开 | TouchMem-Bench 表示评测（8 任务，Avg. SR） 86.3% | 未公开 / open | 8 | high
[TraceGen](https://arxiv.org/abs/2511.21690) | WorldModel | 2025-11 | 马里兰大学 · CMU 等 | 0.67B（正文 Fig.7 口径） | 未公开 | Franka Research 3 真机 4 任务（5 段目标机器人视频 warm-up） 80%（15 段为 82.5%；From Scratch 25% / 30%） | open / open | 12 | high
[TSV](https://arxiv.org/abs/2612.24688) | EmbodiedAgent | 2026-12 | 香港科技大学 / 香港大学 / 北京大学 / 腾讯 Robotics X / 福田实验室 | 未公开 | 30 Hz | LIBERO（40 tasks，2,000 trials，50/task） 98.70%（4-suite mean；π0.5 96.55、Fast-WAM 96.40） | 未公开 / 未公开 | 34 | medium
[TurboVLA](https://arxiv.org/abs/2607.27205) | VLA | 2026-07 | Huazhong University of Science and Technology | 0.2B（DINOv3 ViT-B 版）/ 0.4B（ViT-L 版） | 32 Hz | LIBERO（四 suite 平均，0.2B） 97.6% | open / open | 14 | high
[TurboWAM](https://arxiv.org/abs/2610.33941) | WAM | 2026-11 | Huawei Noah's Ark Lab | 未公开 | 未公开 | LIBERO 99.0% | 未公开 / 未公开 | 6 | medium
[UA-WAM](https://arxiv.org/abs/2612.03374) | WAM | 2026-12 | 复旦大学 | 未公开 | 未公开 | 真机跨手型操作（Wuji Hand / LinkerHand L6 / O6 汇总） 61.25%（OpenWAM-α 53.33%） | 未公开 / 未公开 | 4 | medium
[uni-robot-agent](https://arxiv.org/abs/2611.01560) | EmbodiedAgent | 2026-11 | Tsinghua University / UC Berkeley | 未公开 | 未公开 | RoboDojo 42 任务（3 seeds × 2 layouts，252 episodes，无特权输入） Qwen3.8-Flash-Next：SR 25.00%、Score 31.39（GPT-6 Astra + RoboProbe 22.48% / 28.97） | 未公开 / open | 26 | high
[UniDex-VLA](https://arxiv.org/abs/2603.22264) | VLA | 2026-03 | 上海期智研究院（Shanghai Qizhi Institute） | 未公开 | 未公开 | 真机 5 项工具使用任务（7-DoF Franka + 两类灵巧手，每任务 20 trials） 最终成功率 76.0% | open / open | 12 | medium
[Unified-RUA（Unified-RUA-4B）](https://arxiv.org/abs/2612.16356) | EmbodiedAgent | 2026-12 | South China University of Technology / The Chinese University of Hong Kong / Wuhan University | 4B（RoboBrain2.5-4B） | 20 Hz | LIBERO（2,000 集，Spatial/Object/Goal/LIBERO-10） 95.4%（Spatial 97.8%、Object 97.4%、Goal 94.8%、LIBERO-10 91.6%；GPT-6 Astra 80.6%、PEAR-27B 74.4%） | 未公开 / 未公开 | 25 | high
[UniTacHand](https://arxiv.org/abs/2512.21233) | Perception | 2025-12 | 北京大学 / BeingBeyond | 未公开 | 未公开 | 真机 SoftHardPickPlace（零样本，20 次试验） 85.0%（PatchMatch 25.0%） | 未公开 / 未公开 | 11 | medium
[UniVLA](https://arxiv.org/abs/2505.06111) | VLA | 2025-05 | The University of Hong Kong（OpenDriveLab / AgiBot） | 约 123M 可训练参数（含 12.6M 动作头）；VLM 主干为 Prismatic-7B | 10 Hz | LIBERO（四套件平均，全量数据预训练） 95.2% | partial / open | 13 | high
[UniWALM](https://arxiv.org/abs/2610.28626) | WAM | 2026-10 | Amazon | 未公开 | 未公开 | MolmoB0t v2（Pick / Pick&Place / Pick&Place-NextTo，每任务 1000 episodes） 49.2% / 68.0% / 38.8% | 未公开 / 未公开 | 11 | medium
[UniWAVE](https://arxiv.org/abs/2612.11656) | WAM | 2026-12 | 香港科技大学（HKUST）/ KlingAI Research | 未公开 | 未公开 | RoboDojo（无具身预训练，+Point Map） 21.11% | open / open | 20 | medium
[UNMAKE](https://arxiv.org/abs/2611.41012) | EmbodiedAgent | 2026-11 | Heriot-Watt University | 未公开 | 未公开 | HDD / mini PC / laptop 三机平均自主目标步骤完成率（45 试次，含扰动初始条件） 89.7% | 未公开 / 未公开 | 9 | high
[UpMimic](https://arxiv.org/abs/2612.17239) | VLA | 2026-12 | Max Planck Institute for Informatics / University of Illinois Urbana-Champaign / Impossible Inc. / University of Tübingen | 未公开 | 30 Hz | held-out captured interactions（5 个未见体形，Succ@8） 90.1% | 未公开 / 未公开 | 26 | high
[Unified World Models (UWM)](https://arxiv.org/abs/2504.02792) | WAM | 2025-04 | University of Washington（Paul G. Allen School） | 未公开 | 10 Hz | LIBERO-10 五个任务（OOD 初始化，3 seeds×50 init） 79%（平均，±0.11） | 未公开 / partial | 10 | medium
[V-JEPA 2](https://arxiv.org/abs/2506.09985) | WAM | 2025-06 | FAIR at Meta | 编码器最大 1B（ViT-g）；V-JEPA 2-AC 300M | 未公开 | Franka 真机零样本 抓取（Table 2 平均） 100% | open / open | 11 | medium
[VAMOS](https://arxiv.org/abs/2510.20818) | VLN | 2025-10 | University of Washington / DEVCOM ARL | 未公开 | 未公开 | 真机室内外导航（Table I 各课程平均） 90% | open / open | 21 | medium
[VeBrain](https://arxiv.org/abs/2506.00123) | EmbodiedAgent | 2025-05 | 中国科学技术大学 / 上海交通大学 / 商汤科技 / 浙江大学 / 南京大学 / 清华大学 / 厦门大学 / 上海 AI Lab | 7B（基于 Qwen2.5-VL-7B） | 未公开 | 四足机器人（Unitree Go2）7 任务 Overall 86.4%（Qwen2.5-VL-7B 42.1%，VLA 32.1%） | open / open | 15 | high
[VeloLoop](https://arxiv.org/abs/2611.39287) | VLA | 2026-11 | 未公开（单作者 A Adith，正文未标注机构） | 198.8M 参数（155.6M 可训练） | 30 Hz | Tabletop-1.1k held-out open-loop（56 episodes，2,000 samples，48-step chunks） 3.24°（ACT 3.22°、Diffusion Policy 3.21°、SmolVLA 3.03°） | 未公开 / 未公开 | 8 | high
[Vfly](https://arxiv.org/abs/2612.16377) | WorldModel | 2026-12 | Tianjin University（天津大学） | 未公开 | 未公开 | 自采仿真验证集（300 条 trajectory–forecast-time 记录，4.0 s 预测） 0.04672（Vfly+记录指令）；persistence 0.13030；错配指令 0.11829 | 未公开 / 未公开 | 15 | medium
[VGMP](https://arxiv.org/abs/2612.21781) | EmbodiedAgent | 2026-12 | Shenzhen University | 未公开 | 未公开 | MetricComp-Bench（218 条件 / 146 初始组） 83.9%（183/218）；最强 pi_0.5 基线 Mixed+State 50.9%（111/218） | 未公开 / 未公开 | 36 | medium
[Video Generators are Robot Policies](https://arxiv.org/abs/2508.00795) | WAM | 2025-08 | Columbia University（与 Toyota Research Institute 合作） | 未公开 | 未公开 | RoboCasa 验证集（多任务平均） 66% | partial / partial | 12 | medium
[Video2Act](https://arxiv.org/abs/2512.03044) | VLA | 2025-12 | 北京大学 · AI2Robotics | System 1 动作 DiT 1B；System 2 为 Hunyuan VDM（正文未给其参数量） | 5.96 Hz | RoboTwin 1.0（6 任务平均） 54.6% | 未公开 / open | 12 | high
[VimRobo](https://arxiv.org/abs/2611.37268) | EmbodiedAgent | 2026-12 | 未公开 | 4B / 9B | 未公开 | NaVQA（Qwen3.5-9B，描述准确率 Overall） 72.0% | 未公开 / 未公开 | 7 | high
[VIPA-VLA](https://arxiv.org/abs/2512.13080) | VLA | 2025-12 | 北京大学 / 中国人民大学 / BeingBeyond | 约 2B（主干 InternVL3.5-2B） | 未公开 | LIBERO（双视角，4 个 suite 各 500 trials） 96.8%（Spatial 96.6 / Object 98.6 / Goal 97.0 / Long 95.0） | 未公开 / 未公开 | 15 | high
[VLA-4D](https://arxiv.org/abs/2511.17199) | VLA | 2025-11 | 新加坡国立大学（NUS）/ 华中科技大学（HUST） | 未公开 | 未公开 | LIBERO（Spatial / Object / Goal / Long / Average，成功率与平均完成时间 s） 97.9±0.2 / 98.6±0.3 / 97.8±0.3 / 94.8±0.8 / 97.4±0.3；时间 4.1 / 5.6 / 4.6 / 6.9 / 5.8 s | 未公开 / 未公开 | 7 | medium
[VLAS](https://arxiv.org/abs/2502.13508) | VLA | 2025-02 | 西湖大学（Westlake University） | 未公开 | 未公开 | CALVIN ABCD/D（语音指令，LH-1…LH-5 与平均完成长度） LH-1 94.2%、LH-2 84.0%、LH-3 73.2%、LH-4 64.3%、LH-5 54.6%，Len 3.70 | 未公开 / open | 13 | medium
[Vlaser](https://arxiv.org/abs/2510.11027) | VLA | 2025-10 | 上海 AI Lab OpenGVLab / 上海交大 / 浙大 / 南大 / 复旦 / 中科大 / NUS / 深圳大学 | 2B / 8B 两档（正文明确两个尺寸） | 未公开 | SimplerEnv WidowX（BridgeData V2，4 任务） Vlaser-All (2B) 65.1%（pi_0 54.9%，SpatialVLA 42.7%） | open / open | 9 | high
[VoxPoser](https://arxiv.org/abs/2307.05973) | EmbodiedAgent | 2023-07 | Stanford University | 未公开 | 5 Hz | 真机日常操作 5 任务（每任务 10 trials，静态 / 扰动两设置） 88.0%（静态）、70.0%（扰动）；动作原语基线 24.0% / 0.0% | 未公开 / open | 8 | high
[Voyager](https://arxiv.org/abs/2305.16291) | EmbodiedAgent | 2023-05 | UT Austin | 未公开 | 未公开 | Minecraft 技术树（每关 3 次试验，上限 160 次提示迭代） 木/石/铁 3/3，钻石 1/3（唯一解锁钻石的方法；基线 0/3） | 未公开 / open | 8 | high
[VPP](https://arxiv.org/abs/2412.14803) | VLA | 2024-12 | 清华大学 IIIS / 上海期智研究院 / 上海 AI Lab / UC Berkeley / 星动纪元（RobotEra） | 未公开 | 10 Hz | CALVIN ABC→D 零样本长程（5 连任务） 4.33（前 SOTA 3.35；仅用 10% ABC 标注数据为 3.25） | open / open | 18 | high
[VPP 2](https://arxiv.org/abs/2610.10270) | WAM | 2026-10 | 星动纪元 Robotera / 清华大学 / 香港科技大学（广州）/ UC Berkeley / 上海交通大学 | 14B 视频底座 + 0.9B 动作专家（合计未在正文给出） | 未公开 | LIBERO-ID（四套件平均，仅用标准 LIBERO 训练） 98.8%（最强基线 DiT4DiT 98.6%） | open / open | 17 | high
[VTA](https://arxiv.org/abs/2612.19032) | WAM | 2026-12 | 字节跳动 Seed / 清华大学 / 北京大学 / 香港中文大学 | MiniMax H3 FL2VA 视频骨干 ~33B（冻结）+ 可训练 LoRA 0.525B；IDM 0.682B；VLA 专家 ~2B（机器人侧专家合计约 2.7B）；正文未汇总单一总参数量 | 15 Hz | RoboDojo-Open（8 任务，100 episodes/任务） 31.50%（VTA 含 RL；VTA w/o RL 7.00%、VLA-only 0.88%、WAM open-loop 3.88%、InternW0-Δ 10.17%） | 未公开 / 未公开 | 52 | high
[VTLA](https://arxiv.org/abs/2505.09577) | VLA | 2025-05 | 中科院自动化所 / 三星北京研究院 / 北京智源研究院 | 未公开 | 未公开 | 仿真方销插入（间隙 2.0 / 1.6 / 1.0 / 0.6 mm） 100 / 98 / 96 / 90 | 未公开 / 未公开 | 11 | medium
[WAIM](https://arxiv.org/abs/2612.26898) | WAM | 2026-12 | 国防科技大学 / 武汉大学 / 北京人形机器人创新中心 / 北京大学 / 深圳大学 / 中国科学院工业人工智能研究所 | 未公开 | 未公开 | LIBERO（4 suites 平均） 99.2%（Spatial 99.6 / Object 100.0 / Goal 99.8 / Long 97.4） | 未公开 / 未公开 | 22 | medium
[WALL-OSS](https://arxiv.org/abs/2509.11766) | VLA | 2025-09 | X Square Robot（自变量机器人） | 未公开 | 未公开 | Block-spell（自建真机任务，指令跟随准确率） 数字块 95%、字母块 87%（多模态共训） | open / open | 11 | medium
[WAX](https://arxiv.org/abs/2612.06185) | WAM | 2026-12 | 复旦大学可信具身智能研究院 / 上海交通大学 / 华中科技大学 / 地平线机器人 | 未公开 | 未公开 | DexJoCo rand-obj（11 任务平均 SR） 71.7% | 未公开 / 未公开 | 11 | medium
[WE-Dream](https://arxiv.org/abs/2612.10741) | WAM | 2026-12 | WorldEngine AI / University of Southern California | 16B | 30 Hz | 自建房间级真机基准 ID（Unitree G1，9 长时程家务任务）平均成功率 90.0%（WE-Dream-10k，Avg. Progress 96.0%；2k/5k/10k 预训练分别 81.1%/86.7%/90.0%） | open / open | 31 | high
[WEVO](https://arxiv.org/abs/2611.25251) | WAM | 2026-11 | Amazon | 2B（沿用 DreamDojo 2B_G1_post-train 权重） | 20 Hz | 真实 Unitree G1 三任务（Bottle 抓放 / 转放 / 双臂搬篮） 75.0% | 未公开 / 未公开 | 8 | high
[Wh0](https://arxiv.org/abs/2606.22136) | VLA | 2026-06 | 上海创智学院（Shanghai Innovation Institute） | 未公开 | 未公开 | 真机 18 项灵巧操作任务（4 个场景，均为未见过任务，零样本，每任务 20 trials） 38.9% | 未公开 / open | 10 | medium
[WholeBodyVLA](https://arxiv.org/abs/2512.11047) | VLA | 2025-12 | 复旦大学 / 上海 AI Lab OpenDriveLab & 港大 MMLab / 智元 AgiBot / 上海创智学院 SII | 未公开 | 10 Hz | AgiBot X2 真机三套任务（Bag Packing / Box Loading / Cart Pushing，每任务两个子目标，每子目标 25 次） 78.0%（模块化方案 64.0%，OpenVLA-OFT+LMO 56.7%，GR00T+LMO 42.0%） | closed / closed | 11 | medium
[WindowWorld0](https://arxiv.org/abs/2612.22650) | WAM | 2026-12 | QYRO Team | 未公开 | 30 Hz | 真机双臂 7 任务（per-task post-training，snapshot 2026-11-03） 均值 65.1%（pi_0.5 + 2,100 h 域内预训练 56.6%；pi_0.5 base 40.6%）；7 任务：erase 68.5%、upright 87.6%、sort 16.7%、purple 80.0%、green 86.5%、1 mang 73.3%、2 mang 42.9% | 未公开 / 未公开 | 45 | medium
[WorldBagel](https://arxiv.org/abs/2607.03461) | WAM | 2026-07 | Georgia Institute of Technology | 未公开 | 未公开 | LIBERO（四 suite 平均） 98.0% | partial / partial | 5 | medium
[WorldBind](https://arxiv.org/abs/2612.10297) | VLA | 2026-12 | 南京农业大学 · Johns Hopkins University · MBZUAI | 0.5B 规划器 + 111M BindFlow 动作头 + 80M 冻结世界编码器；动作/后果时域各 10 步 | 未公开 | LIBERO Spatial / Object / Goal / Long 97.4% / 98.8% / 96.6% / 92.4%；平均 96.3% | 未公开 / 未公开 | 16 | medium
[WorldEdit](https://arxiv.org/abs/2612.21440) | EmbodiedAgent | 2026-12 | University of California, Berkeley / ShanghaiTech University | 未公开 | 未公开 | 8 个改动四足目标（Unitree Go2 源策略；30k 仿真步，3 seeds） 10k 步 70%（其余方法 ≤50%）；30k 步 85%（从头训练 90%） | 未公开 / 未公开 | 35 | medium
[WorldMemory](https://arxiv.org/abs/2612.18403) | WAM | 2026-12 | 未公开（正文标注 Anonymous Authors；arXiv 页列 Jiahao Liu 等） | 未公开 | 未公开 | RMBench（9 任务，每任务 100 episodes） 86.67%（MemoryWAM 83.00%） | open / open | 18 | medium
[WorldVLA](https://arxiv.org/abs/2506.21539) | WAM | 2025-06 | DAMO Academy, Alibaba Group | 未公开 | 未公开 | LIBERO（四套件平均，512×512） 81.8% | open / open | 9 | medium
[WrenchVLA](https://arxiv.org/abs/2612.12116) | VLA | 2026-12 | University of Technology Nuremberg | 未公开 | 未公开 | LIBERO（position-dominant，pi_0.5 骨干）平均成功率 WrenchVLA-N 90.5%、WrenchVLA-A 90.8%（pi_0.5 原版 97.0%；每套件 500 rollouts） | 未公开 / 未公开 | 20 | medium
[WristWorld](https://arxiv.org/abs/2510.07313) | WorldModel | 2025-10 | 北京大学 / 香港科技大学 / 新加坡国立大学 / 北京人形机器人创新中心 | 未公开 | 未公开 | Droid 腕部视角视频生成 421.10 / 0.39 / 0.64 / 14.78 | open / partial | 17 | high
[X-VLA](https://arxiv.org/abs/2510.10274) | VLA | 2025-10 | Tsinghua University, Institute for AI Industry Research (AIR) | 0.9B（X-VLA-0.9B 实例） | 未公开 | LIBERO（仅调 9M 参数适配后） 93% | open / open | 11 | medium
[XEmbodied](https://arxiv.org/abs/2604.18484) | VLA | 2026-04 | 清华大学（Tsinghua University） | 30B（MoE 激活 3B） | 未公开 | Ego3D-Bench 59.53 | partial / partial | 17 | medium
[Xiaomi-Robotics-0](https://arxiv.org/abs/2602.12684) | VLA | 2026-02 | Xiaomi Robotics | 4.7B | 30 Hz | LIBERO 98.7% | partial / partial | 11 | high
[Xiaomi-Robotics-1](https://arxiv.org/abs/2607.15330) | VLA | 2026-07 | 小米机器人（Xiaomi Robotics） | 三档总参数 2.6B / 5.1B / 10.5B（2B 档 = VLM 2.1B + DiT 470M；10B 档 = VLM 8.8B + DiT 1.5B） | 未公开 | RoboCasa365（50 任务，官方数据集 100 demo/任务） 57.4%（前最好 46.6%） | open / open | 15 | high
[Xiaomi-Robotics-U0](https://arxiv.org/abs/2607.11643) | WorldModel | 2026-07 | 小米机器人（Xiaomi Robotics） | 38B（正文明确 “38-billion-parameter”） | 未公开 | 真机 OOD 操作任务（U0 作数据引擎增强 pi_0.5 的示范） pi_0.5 从 36.9% 提升到 63.2% | open / open | 12 | high
[XMimic and XSoma](https://arxiv.org/abs/2611.20452) | MotionControl | 2026-11 | Technical University of Darmstadt（达姆施塔特工业大学） | 未公开 | 50 Hz | LAFAN1 40 clips（Unitree G1 全身跟踪，4×H100） 0.86 分钟 | partial / open | 14 | medium
[ζ0](https://arxiv.org/abs/2611.29277) | WAM | 2026-11 | Tongji University | 2.59B（2.13B 冻结骨干 + 461M 部署任务模块） | 50 Hz | HumanoidArena（7 任务联合，GR00T N1.7 基座） 79.5% | 未公开 / 未公开 | 14 | high

## 逐条明细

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

### Act2Goal（`act2goal`）

- 论文：https://arxiv.org/abs/2512.23541
- 机构 / 发布：智元机器人 AgiBot Research · 2025-12
- 框架：Genie Envisioner 1.6B 视频世界模型（去掉语言条件，改为把目标图像与当前观测沿隐状态序列拼接） + 与世界模型同构的动作专家（同数量 DiT block、宽度更小），经 layer-wise cross-attention 读世界模型多尺度特征，flow matching 出 54 个近端动作（执行 50）+ 9 个远端引导动作
- 参数量：1.6B（Genie Envisioner 基座微调；动作专家宽度更小，正文未给其参数量）　速度：未公开　训练数据：AgiBot World 数据集 + 少量自采数据；Stage 1 微调世界模型，Stage 2 端到端行为克隆
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文）
- 来源：<https://arxiv.org/abs/2512.23541>

正文核对：
- **params** — “Stage 1 fine-tunes a pre-trained 1.6B-parameter Genie Envisioner (7×24 hours, 16×A800).”
- **framework.backbone** — “our goal-conditioned world model builds upon the Genie Envisioner architecture with key modifications tailored for goal-conditioned policy learning”
- **framework.actionHead** — “our action expert employs a network architecture that is isomorphic to the world model, featuring the same number of DiT blocks but with reduced network width”
- **framework.actionHead** — “The action expert outputs 54 proximal actions (execute 50) and 9 distal actions (for guidance only; not executed).”
- **framework.architecture** — “decomposes the imagined trajectory into dense proximal frames for fine-grained closed-loop control and sparse distal frames that anchor global task consistency”
- **hz** — “Inference latency is 200ms for 50 executable actions.”
- **benchmark** — “Easy DP-GC 0.18 0.04 0.03 0.04 pi_0.5 -GC 0.54 0.13 0.16 0.30 HyperGoalNet 0.11 0.08 0.08 0.01 Act2Goal 0.62 0.80 0.64 0.52”
- **benchmark** — “Hard DP-GC 0.00 0.00 0.00 0.00 pi_0.5 -GC 0.42 0.06 0.04 0.06 HyperGoalNet 0.00 0.00 0.00 0.00 Act2Goal 0.13 0.43 0.13 0.15”
- **benchmark** — “On the OOD Plug-In task, the model also demonstrates a consistent increase in success rate throughout online training (from 0.30 to 0.90).”
- **benchmark** — “OOD w/o MSTH 0.60 0.20 0.00 w/ MSTH 0.93 0.90 0.88”
- **training.data** — “We train the model on the AgiBot World dataset and a small proprietary dataset”
- **code** — “「注」项目页 act2goal.github.io 与论文均未给出代码仓库或权重链接，检索未找到官方仓库，判为未见公开”
- **weights** — “「注」官方入口只有项目页，未见 checkpoint 或 HF 模型卡，判为未见公开”

### ADLIB（`adlib`）

- 论文：https://arxiv.org/abs/2612.05833
- 机构 / 发布：佐治亚理工学院 / Neuromeka · 2026-12
- 框架：LA：Claude Opus 5.5（high effort，Claude Code）；DM：GPT-6 Luna 非生成式 VLM（OpenAI Decisions API，返回各选项概率） + 74 个手工可编辑动作库；DM 选选项并编辑 SE(3) 控制点，IK 转 50 Hz 上半身/夹爪关节目标；行走/跪/爬用机器人自带策略
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 论文 arXiv.org perpetual non-exclusive license；项目页写 GitHub coming soon
- 来源：<https://arxiv.org/abs/2612.05833>

正文核对：
- **framework.backbone** — “The LA is Claude Opus 5.5 [ 47 ] ( claude-opus-5-5 ) at high effort, running in Claude Code [ 48 ] .”
- **framework.backbone** — “The DM’s model is GPT-6 Luna [ 49 ] ( gpt-6-luna ) , queried through the OpenAI Decisions API [ 16 ] , which returns a probability for each option and generates no text.”
- **framework.actionHead** — “ADLIB sends joint targets for the upper body and the grippers at 50 Hz and velocity commands to the robot’s walking policy.”
- **framework.architecture** — “A language agent (LA) decides what by choosing a motion from a library. A fast decision model (DM), a non-generative vision-language model, decides how and when”
- **framework.params** — “「注」ADLIB 为免训练系统，复用现成 LA/DM 与机器人控制器，正文未给自身参数量，写未公开。”
- **perf.benchmark** — “Success rate. ADLIB succeeds in 80.7% of the 150 episodes, and neither baseline exceeds 36.7% (Q1, Fig. 6 ).”
- **perf.controlHz** — “A look is a request to the DM’s model with the newest image and geometric context and takes about 250 ms.”
- **openness.code** — “GitHub coming soon（来源：官方仓库，非论文正文）”
- **released** — “「注」arXiv:2612.05833 首次提交 2026-12-03，取 2026-12。”

### AeroChrono（`aerochrono`）

- 论文：https://arxiv.org/abs/2612.03337
- 机构 / 发布：中科院空天信息创新研究院 / 中国科学院大学 / 百度 / 复旦大学 · 2026-12
- 框架：从 OpenVLA 初始化；以航向对齐局部坐标系表示缓存历史相机位姿，在固定视觉 token 预算下按当前观测检索决策相关的历史特征（4 帧历史） + 自回归生成 4 个动作 token（Δx, Δy, Δz, Δψ）；训练期附加未来运动头预测多 horizon 相对位移与偏航，推理时移除该头
- 参数量：未公开　速度：未公开　训练数据：UAV-Flow-Sim 仿真示范 + 真机 UAV-Flow 示范（DJI Mavic 3E），真机在自建测试场景评估且不做场景特定微调
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2612.03337>

正文核对：
- **backbone** — “AeroChrono is initialized from OpenVLA ( Kim et al. 2024 ) and trained jointly with the policy”
- **architecture** — “AeroChrono combines geometry-conditioned visual history with short-horizon future-motion supervision to capture temporal information during continuous flight.”
- **actionHead** — “The policy outputs the action”
- **actionHead** — “The policy parameterized by Theta generates the four action tokens autoregressively according to”
- **architecture** — “The future-motion head is used only during training, while cached historical visual features enable efficient online control at deployment without additional manual annotations.”
- **trainingData** — “For real-world deployment, AeroChrono is trained on the real-world UAV-Flow demonstrations and evaluated in our own test scenes without scene-specific fine-tuning.”
- **compute** — “We use a DJI Mavic 3E, with model inference running on an NVIDIA RTX 6000 Ada server.”
- **benchmark** — “It reaches 70.33% SR and 41.18% nDTW on open-vocabulary instructions, and 68.13% SR and 39.28% nDTW on fixed-template instructions”
- **benchmark** — “giving 20 real-world flights in total, of which 13 are successful (65%).”
- **latency** — “Table 3: End-to-end deployment latency per control step. AeroChrono disables its future-motion head online, while geometry-conditioned history fusion remains active.”
- **latency** — “OpenVLA-UAV – 120.75+- 13.27 AeroChrono x 161.76+- 12.45 AeroChrono checkmark 143.75+- 21.93”
- **hz** — “「注」正文只给单控制步延迟，未给闭环控制频率，故 controlHz 留空；143.75 ms 为带视觉缓存的端到端延迟，不是频率。”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **weights** — “「注」正文与 arXiv 页面均未给出官方仓库 / Hugging Face 权重或代码链接；检索亦未找到对应官方发布，故 weights / code / data 均记 unknown（未见公开）。”

### AeroWAM（`aerowam`）

- 论文：https://arxiv.org/abs/2612.12981
- 机构 / 发布：National University of Singapore（新加坡国立大学） · 2026-12
- 框架：Cosmos-Predict2 2B DiT 骨干，适配单目 RGB 与语言指令的 3D UAV 导航；观测历史以冻结 DINOv2 编码，文本/视觉编码器冻结；视觉编码器为 Wan2.1（学生压至 13.5M） + 共享 DiT 联合去噪 K=4 的 body-frame 动作块（含终止信号 b_t）、未来观测与位姿；语言与 256 视觉记忆 token 经两条独立 cross-attention 分支注入；终止分数 ≥0.8 切换子指令
- 参数量：教师 DiT 约 2.19B → 蒸馏学生 0.66B；视觉编码器 Wan2.1 约 53.6M → 13.5M　速度：1.3 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.12981>

正文核对：
- **released** — “arXiv:2612.12981v1 [cs.RO] 08 Dec 2026”
- **framework.architecture** — “We propose AeroWAM, a world action model for aerial navigation that incorporates progress awareness to achieve long-horizon instruction following.”
- **framework.backbone** — “AeroWAM is built on the Cosmos-Predict2 2B DiT backbone [ 7 , 10 ] , which we adapt to 3D UAV navigation from monocular RGB observations and language instructions.”
- **framework.backbone** — “we encode each sampled frame with a frozen DINOv2 encoder phi [ 11 ] , discard its classification token, and adaptively pool the spatial patch features into P tokens.”
- **framework.actionHead** — “Together with the current instruction, these tokens condition a diffusion transformer through cross-attention to generate history-aware actions.”
- **framework.architecture** — “and jointly denoise flight actions, a sub-instruction termination signal, and future observations and poses”
- **framework.actionHead** — “When the predicted termination score for the current action reaches the threshold ( b_tgeq 0.8 ) , we end the current sub-instruction and advance to the next.”
- **framework.architecture** — “we run policy inference asynchronously and concurrently with the execution of planned actions. The UAV continues its current motion during inference”
- **framework.params** — “The student inherits the retained teacher weights, reducing the DiT from approximately 2.19B to 0.66B parameters before latent-guided distillation.”
- **framework.params** — “This preserves the latent interface to the DiT while reducing encoder parameters from approximately 53.6M to 13.5M.”
- **perf.controlHz** — “We enable fully onboard inference at 1.3 Hz on a Jetson Orin NX in a 3.5-inch UAV, in contrast to the offboard inference of prior world action models”
- **hzNote** — “TensorRT further reduces student latency to 755 ms and memory to 4.5 GB .”
- **hzNote** — “An Insight9 camera provides UAV pose estimates at 100 Hz and RGB images at 30 Hz .”
- **benchmark** — “AeroWAM achieves an overall success rate of 64.15% , outperforming WorldVLN by 22.39 percentage points.”
- **benchmark** — “AeroWAM achieves success rates of 36.03% on Test Seen and 31.33% on Test Unseen, exceeding IndoorUAV-Agent by 28.74 and 26.27 percentage points, respectively.”
- **weights** — “「注」论文正文与 arXiv 页面均未给出官方仓库/HF 权重链接，外部检索亦未见官方发布入口，weights 判 unknown”
- **code** — “「注」论文正文与 arXiv 页面均未给出官方代码仓库链接，外部检索亦未见官方发布入口，code 判 unknown”
- **data** — “「注」正文称使用 IndoorUAV 数据集训练评测，但未给出本项目数据发布入口，外部检索亦未见官方发布，data 判 unknown”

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

### AMS（`ams`）

- 论文：https://arxiv.org/abs/2511.17373
- 机构 / 发布：香港大学 / 上海创智学院（OpenDriveLab） · 2025-11
- 框架：无 VLM；teacher-student 强化学习（PPO + 特权信息教师，蒸馏出仅用可部署观测的学生策略） + 输出 23 维目标关节位置，经 PD 控制器执行（Unitree G1，23 DoF）
- 参数量：未公开　速度：未公开　训练数据：AMASS + LAFAN1 过滤子集（8000+ 条动作）+ 10000 条合成平衡动作；IsaacGym 训练
- 开源：权重 未公开 / 代码 partial / 数据 open / 许可 Apache-2.0（仓库）；合成平衡动作数据集在 HF ruoyiqiao/AMS
- 来源：<https://arxiv.org/abs/2511.17373> · <https://github.com/OpenDriveLab/AMS>

正文核对：
- **backbone** — “We train a teacher policy with privileged information i_t using Proximal Policy Optimization (PPO) [ 40 ] , and distill it into a student policy that depends only on deployabl”
- **actionHead** — “The action a_tinmathbbR^23 specifies desired joint positions, applied through a PD controller. We train a teacher policy with privileged inf”
- **benchmark** — “AMS (Ours) 48.60 24.48 99.69% 0.12 0.030 64.03 37.30 99.95% 54.06 29.02 99.78% (b) Ablation on Synthetic Balance Data AMS w/o Synthetic Bala”
- **benchmark** — “AMS (Ours) 63.48 32.06 99.7 IV Experiment Our experiments aim to answer the following questions: • Q1: How well does AMS perform o”
- **trainingData** — “containing over 8,000 motion sequences and 10,000 synthetic balance motion sequences generated by our methods. For real-world experiments, we deploy our policy on Unitree G1 [”
- **code** — “官方仓库 OpenDriveLab/AMS 已放出 MotionGen 合成平衡动作管线与 HF 数据集 ruoyiqiao/AMS，但 “Release training and evaluation code” 仍未勾选，故代码判 partial（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/OpenDriveLab/AMS（可访问；论文正文只给项目页 opendrivelab.com/AMS；来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/OpenDriveLab/AMS（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### AnchorDP3（`anchordp3`）

- 论文：https://arxiv.org/abs/2506.19269
- 机构 / 发布：京东科技（JD-TFS Team）/ 清华大学 / 复旦大学 / 东南大学 / 中国科学技术大学 · 2025-06
- 框架：BERT-base 任务分类器（10,000 条改写指令微调，输出 8 类 logits 路由）+ 8 个并行轻量 MLP 点云编码器（每任务私有权重）；另用轻量 PointNet++ 做模拟器监督语义分割 + Conditional U-Net 1D 扩散动作专家（全任务共享，FiLM 条件化），输出 H=8 个 32 维 action anchor（关节角 + 末端位姿），推理只执行第一个 anchor
- 参数量：未公开　速度：未公开　训练数据：RoboTwin 程序化生成的双臂仿真数据（8 类任务）；稀疏轨迹采集：每两个相邻 action anchor 间只随机渲染 2 帧，相同预算下轨迹数增 14.5 倍；10,000 条改写语言指令训练 BERT 分类器；DAgger 以 10% 概率注入纠错观测
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2506.19269>

正文核对：
- **framework.backbone** — “The policy employs eight parallel point cloud encoders E_1,E_2,dots,E_8 . Every encoder follows an identical lightweight architecture consisting of:”
- **framework.backbone** — “A pre-trained BERT-base model was then fine-tuned on this dataset.”
- **framework.actionHead** — “We use the Conditional U-Net 1D network as the action expert [ 25 , 26 ] . One action expert network is adopted for all the tasks.”
- **framework.actionHead** — “We use H=8 in AnchorDP3. However, only the first predicted action anchor is executed during inference.”
- **framework.architecture** — “we propose AnchorDP3, a diffusion-policy-based framework for dual-arm robotic manipulation under high scene variability.”
- **framework.architecture** — “we train a lightweight PointNet++ model to predict the critical object labels with the 11-dimensional downsampled point cloud mathcalS as inputs”
- **framework.params** — “「注」正文未给出 AnchorDP3 总参数量；只提到 32 维状态/动作、H=8、8 个任务编码器、PointNet++ 与 BERT-base，无可引用的参数数字，故写未公开。”
- **training.data** — “To train the classifier, we generated a dataset of 10,000 diverse language instructions through systematic paraphrasing and combinatorial augmentation of task descriptions.”
- **training.data** — “The number of trajectories with diverse environments can be increased by 14.5 times within the same computational budget and dataset size.”
- **training.compute** — “「注」正文只在架构说明里提到 24GB GPU memory constraint，未报训练卡数、步数与时长，compute 写未公开。”
- **perf.benchmark** — “AnchorDP3 achieves a 98.7% average success rate in the RoboTwin benchmark across diverse tasks under extreme randomization”
- **perf.benchmark** — “Our approach attained the highest success rate (98.7%) in the RoboTwin Challenge simulation tracks”
- **perf.controlHz** — “Conventional diffusion policies trained on dense action sequences (typically sampled at 20-25Hz) exhibit inherent limitations in robotic manipulation.”
- **openness.weights** — “「注」论文正文只给出 RoboTwin 挑战赛主页 https://robotwin-platform.github.io/ ，未见 AnchorDP3 自身代码仓库或 HF 模型页；联网检索 github.com / Hugging Face 亦未找到官方发布，三项判 unknown。”
- **released** — “「注」arXiv:2506.19269 首次提交 2025-06-24（v2 为 2025-06-25），按首次提交取 2025-06。”

### Anneal（`anneal`）

- 论文：https://arxiv.org/abs/2612.24835
- 机构 / 发布：DexGEM Lab / 上海交通大学 / 同济大学 · 2026-12
- 框架：冻结 15.2B Cosmos 3 Mixture-of-Transformers（MoT）：UND 理解塔（Qwen3-VL 初始化）+ GEN 双向生成塔（Wan 2.2 VAE 视频潜变量 + 动作 token）；PEFT 低秩适配器分别挂在 UND（共享 LoRA）、视觉编码器与 LM head（语言分支）、GEN/动作连接器/内参与立体编码器（姿态分支） + 姿态分支：把 GEN 逆动力学接口改造成确定性零查询单前向 clean-action 回归器，每个 16 s 窗口输出 240 个动作向量（每帧间转移一个），直接回归双手相机系腕平移、6D 腕旋转与 20 个腕局部 3D 关节偏移（每手 21 关节），并联合预测相机相对位姿与首帧锚点；语言分支：UND 以自回归方式输出双槽位（L:/R:/B:/=）带时间戳动作语言
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 closed / 代码 partial / 数据 未公开 / 许可 CC BY 4.0（论文）；官方客户端 SDK 为 Apache-2.0；AnnealBench 与评测 API 宣称将以 MIT 开源（截至核对未见发布）
- 来源：<https://arxiv.org/abs/2612.24835> · <https://github.com/DexGEM-Lab/anneal-sdk>

正文核对：
- **released** — “arXiv:2612.24835v1 [cs.CV] 15 Dec 2026”
- **org** — “DexGEM Lab”
- **org** — “Shanghai Jiao Tong University”
- **org** — “Tongji University”
- **family** — “「注」Anneal 输出双手 3D 骨架、度量相机轨迹与动作语言标注，不输出机器人动作；按站内口径归 Perception（3D 重建/视觉表征），不是 VLA/WAM。”
- **backbone** — “We present Anneal , a unified egocentric video annotator built by parameter-efficient adaptation of a single frozen Cosmos 3 Mixture-of-Transformers (MoT) world model”
- **backbone** — “Cosmos 3 implements a Mixture-of-Transformers (MoT) architecture with two parallel parameter paths at every layer: a causal understanding tower (UND, initialized from Qwen3-VL)”
- **backbone** — “a bidirectional generation tower (GEN) that processes Wan 2.2 VAE video latents and action tokens”
- **backbone** — “We keep the entire 15.2B backbone frozen and allocate lightweight low-rank adapters across the understanding tower (shared UND LoRA)”
- **backbone** — “the vision encoder and LM head (language branch), and the generation tower, action connectors, and intrinsics/stereo encoder (pose branch).”
- **actionHead** — “Anneal repurposes GEN’s inverse-dynamics interface into a deterministic, zero-query single-forward clean-action regressor conditioned on camera intrinsics”
- **actionHead** — “each action vector directly represents both hands via camera-space wrist translations, continuous 6D wrist rotations”
- **actionHead** — “the action pose pass encodes RGB frames through the frozen video VAE and outputs 240 action vectors covering every inter-frame transition”
- **actionHead** — “the understanding tower emits untimed macro activities interleaved with explicit dual-slot per-hand timelines”
- **architecture** — “Anneal processes egocentric video—handling monocular RGB and synchronized stereo RGB streams in a unified manner—and predicts three synchronized outputs on one shared timeline”
- **architecture** — “implemented as 241 frames at 15 fps, i.e., 16 s, and stitched across longer videos via overlapping windows”
- **architecture** — “Anneal therefore feeds a deterministic zero action query at a fixed maximal noise level and trains the velocity head directly under an equivalent clean-action regression objective”
- **architecture** — “Anneal instead samples each clip densely ( 6 fps , 97 frames per 16-second window at exact decoded presentation timestamps)”
- **architecture** — “generates a compact, human-readable grammar that interleaves untimed macro activity headings with strictly monotonic timed rows”
- **architecture** — “the anchor-minus-integrated translation residual is smoothed with a temporal Gaussian filter (30-frame window at 15 Hz), zero-anchored at frame 0, and added back to hatt^int_k”
- **architecture** — “Anneal supports an optional lightweight KLT visual bundle adjustment (BA) initialized directly from its metric camera trajectory using zero ground truth”
- **architecture** — “Both branches are trained jointly in a single checkpoint”
- **params** — “We keep the entire 15.2B backbone frozen and allocate lightweight low-rank adapters across the understanding tower (shared UND LoRA)”
- **params** — “training ~81M pose-branch parameters (~0.53% of the 15.2B backbone)”
- **params** — “「注」除姿态分支约 81M 外，语言分支 LoRA、视觉编码器/LM head adapter 等可训练参数量正文未报，总可训练参数量未公开。”
- **trainingData** — “Expanding egocentric training data to 20,000 hours cuts held-out wrist error by 61% and finger pose error by 48% along clean log-linear trajectories with no sign of saturation.”
- **trainingData** — “Consistent with our commercial-confidentiality policy, exact per-role scalar weights and proprietary training-mix proportions are omitted”
- **trainingCompute** — “achieving 6.7 s per 16-second clip on a single GPU”
- **trainingCompute** — “Table 6: Visual token budget sweep at 6 fps x 16 s (97 frames, 1 x 72 GiB GPU).”
- **trainingCompute** — “「注」正文未报训练 GPU 数量、训练步数或总卡时；只给单卡推理吞吐与 72 GiB 显存口径，训练算力写未公开。”
- **controlHz** — “「注」Anneal 是离线视频标注器，不是控制器；全文无闭环控制频率或控制周期，controlHz 留空（null），吞吐与窗口帧率写入 hzNote。”
- **hzNote** — “a median of 6.7 s per 16-second clip on a single GPU (0.81 s neural forward pass, ~20 video hours per GPU-hour)”
- **benchmark** — “leading penalized 3D pose accuracy (15.33 / 15.22 / 9.19 mm MP-p)”
- **benchmark** — “near-complete hand coverage (1.000 / 0.992 / 1.000 frame accuracy)”
- **benchmark** — “reach 14.4 and 13.3 mm translation RPE with lightweight KLT bundle adjustment”
- **benchmark** — “world-space hand error to 58.0 / 24.8 mm (7.54% RTE)”
- **benchmark** — “attains the lowest WA-MPJPE ( 24.0 mm ) and RTE ( 6.12% )”
- **benchmark** — “On EgoStandard, Anneal cuts penalized 3D error to 9.19 mm”
- **benchmark** — “Anneal tracks both hands continuously without a frame-level detection gate, achieving 1.000 Acc on ARCTIC and EgoStandard and 0.992 Acc (0.997 F1) on HOT3D.”
- **benchmark** — “Anneal scores 69.33 overall across 49 egocentric manipulation clips—exceeding the unadapted Cosmos 3 backbone by +7.47 points (61.86)”
- **benchmark** — “Anneal reaches 69.33 overall , outperforming the unadapted Cosmos 3 Base backbone (61.86) by +7.47 points”
- **benchmark** — “absolute wrist position error falls by 61% (57.9 mm to 22.5 mm) and root-relative finger articulation error falls by 48% (12.7 mm to 6.6 mm).”
- **weights** — “「注」官方项目页 anneal.dex-gem.com 提供 hosted API 与公开 Python 客户端 SDK（DexGEM-Lab/anneal-sdk，Apache-2.0），但未找到权重/checkpoint 下载；模型仅经在线 API 使用，weights 判 closed。”
- **code** — “Anneal public Python client SDK (read-only release mirror synced from anneal-production-serve/packages/client; releases & wheels published here)（来源：官方仓库，非论文正文）”
- **code** — “AnnealBench and its evaluation API will be released open source under the MIT license.”
- **code** — “「注」官方 GitHub 仅公开客户端 SDK/CLI 与离线可视化（Apache-2.0），模型与训练/推理代码未公开；AnnealBench 与评测 API 论文称将以 MIT 开源，截至核对未见仓库，code 判 partial。”
- **data** — “「注」20,000 小时第一视角训练语料与训练配比属商业机密（论文明确省略 proprietary training-mix proportions）；公开评测集 ARCTIC / HOT3D / EgoStandard 为公开数据，AnnealBench 宣称将开源但未见发布，data 判 unknown（未见公开）。”
- **links.site** — “https://anneal.dex-gem.com”
- **links.github** — “https://github.com/DexGEM-Lab/anneal-sdk（来源：官方仓库，非论文正文）”

### AnyH（`anyh`）

- 论文：https://arxiv.org/abs/2612.04360
- 机构 / 发布：Show Lab, National University of Singapore · 2026-12
- 框架：三种骨干实例化：A2A（ResNet-18 + 历史编码器 + 动作自编码器）、Consistency Policy（一步一致性蒸馏）、π0.5（VLA 动作流匹配头） + 时域条件化单次流图 z_h = z + (h/H_max)·u(z,o,h)，1-NFE 生成动作块；外部控制器按时延与场景速度选 h
- 参数量：未公开　速度：15 Hz　训练数据：robomimic（Lift/Can/Square/Transport）、Push-T、RoboTwin 2.0 与 ManiSkill 传送带；真机 Franka 8 任务
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 Apache-2.0（官方仓库）
- 来源：<https://arxiv.org/abs/2612.04360> · <https://github.com/Enderfga/AnyH>

正文核对：
- **framework.backbone** — “Evaluated across three policy backbones (A2A, Consistency Policy, and pi_0.5 ) in simulation and on a physical Franka arm”
- **framework.actionHead** — “We combine horizon-conditioned prefix learning across a sparse training menu with single-pass flow-map generation that preserves one-step inference at every requested length”
- **framework.architecture** — “AnyH turns the execution horizon of an action-chunking policy from a training-time hyperparameter into an explicit runtime command over [2,H_max]”
- **framework.params** — “「注」正文未给参数量，framework.params 写未公开”
- **perf.controlHz** — “Physical experiments run at 15 Hz on a Franka arm with front and wrist cameras across eight manipulation tasks spanning four skill families.”
- **hzNote** — “Across 1,147 logged hardware replans on the RTX 5090, the 1 -NFE forward pass takes 4.3 ms median”
- **benchmark** — “our single policy outperforms the specialist bank at every menu horizon , exceeding the corresponding specialist in all 15 seed-matched cells”
- **benchmark** — “On pi_0.5 , our single-pass VLA head matches or exceeds the best fixed checkpoint on all three RoboTwin 2.0 tasks, reaching .987 off-menu on Grab Roller and .883 on Stack Bowls.”
- **benchmark** — “Reading L online without outcome labels, our latency dial commands h=8,17,32 across the three settings and completes 59 of 60 trials”
- **code** — “官方仓库 Enderfga/AnyH 公开 A2A 实现的训练、评估与部署控制器代码，Apache-2.0（来源：官方仓库，非论文正文）”
- **weights** — “「注」官方仓库只提供训练脚本与数据准备流程，未见预训练权重下载（来源：官方仓库，非论文正文）”
- **data** — “「注」使用公开 robomimic 演示数据，未发布新数据集，判 unknown”

### AnyWM（`anywm`）

- 论文：https://arxiv.org/abs/2612.11135
- 机构 / 发布：清华大学 THUAI · 2026-12
- 框架：共享 V-JEPA 2.1 视频编码器编码多视角历史 + flow-matching DiT 生成器；指令用词/短语哈希签名注入，不经过语言模型 + flow-matching DiT 从高斯噪声生成重规划动作轨迹，条件为 TID 意图 token、视觉 token、机器人状态与指令签名
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.11135>

正文核对：
- **released** — “arXiv:2612.11135v1 [cs.RO] 07 Dec 2026”
- **framework.architecture** — “We present AnyWM, a standalone world model that enables any VLA to manipulate such objects without modifying the VLA.”
- **framework.backbone** — “For each camera view we encode the most recent frames with a shared V-JEPA 2.1 encoder”
- **framework.actionHead** — “A flow-matching diffusion transformer (DiT) [ 20 , 13 ] generates hatA_t from Gaussian noise, conditioned on intent tokens from the VLA trajectory”
- **framework.architecture** — “We call AnyWM an implicit world model. It does not output future frames or states, and its anticipation is expressed through the actions it generates”
- **framework.architecture** — “TID therefore reads a trajectory as a sequence of short motion segments, the words, rather than as a whole.”
- **framework.params** — “「注」正文未给参数量，只说明共享 V-JEPA 2.1 编码器与 flow-matching DiT 生成器，params 写未公开”
- **perf.controlHz** — “「注」正文未给闭环控制频率，只有单次查询约 70 ms 延迟（RTX PRO 6000），controlHz 写未公开，延迟写入 hzNote”
- **hzNote** — “AnyWM adds about 70 ms per query on one RTX PRO 6000 GPU.”
- **benchmark** — “Average success rises from 52.9% to 78.2% for fully fine-tuned VLAs, and from 11.8% to 72.0% for VLAs that have barely been fine-tuned.”
- **benchmark** — “AnyWM also generalizes zero-shot to GR00T N1.7, a VLA absent from its training, raising its success rate from 69.8% to 78.0%.”
- **benchmark** — “With AnyWM, a real robot sorts parcels on a conveyor with an average success rate of 76.7%.”
- **weights** — “「注」论文正文与 arXiv 页面均无官方仓库/HF 权重链接，外部检索亦未找到官方发布，weights 写 unknown”
- **code** — “「注」论文正文与 arXiv 页面均无官方代码仓库链接，外部检索亦未找到官方发布，code 写 unknown”
- **data** — “「注」正文称 Peekaboo 数据 We will release them，但未给出仓库/HF 入口，检索亦未找到实际发布，data 写 unknown”

### APG-Planner（`apg-planner`）

- 论文：https://arxiv.org/abs/2611.15296
- 机构 / 发布：未公开 · 2026-11
- 框架：CNN 编码深度图，与 8 维机体状态特征、3 维目标向量拼接后经 MLP 输出 9 维终端条件；用微分平坦性把轨迹解析映射为机体状态，构造可微轨迹级状态转移 + 输出轨迹段终端条件（Δp_T、v_T、α_T ∈ R⁹），由五次多项式确定性生成轨迹；部署时机载几何控制器（四旋翼）/ PD 控制器（地面车）在单独回路跟踪，规划器以 ΔT=0.1 s 重规划
- 参数量：未公开　速度：10 Hz　训练数据：域随机化：障碍物构型、环境尺度、起终点、全局偏航随机；圆柱 / Perlin 噪声 / 树林障碍；深度图加高斯噪声并转逆深度
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2611.15296>

正文核对：
- **framework.backbone** — “Its flattened feature is concatenated with s_k and d_k^mathcalV and processed by a multilayer perceptron (MLP) to output an action a_k”
- **framework.actionHead** — “The current state x_k and policy action a_k therefore determine the complete trajectory segment analytically, which is used for loss evaluation and state transition.”
- **framework.actionHead** — “For the quadrotor, a geometric controller [13] tracks the generated trajectory in a separate control loop, while the planner replans at intervals of Delta T .”
- **framework.architecture** — “We therefore optimize the policy using APG with BPTT through the state transitions defined in Eq. (3).”
- **framework.architecture** — “To improve gradient stability, temporal gradients between successive planning decisions are propagated only through position, velocity, and acceleration.”
- **framework.architecture** — “Replanning interval Delta T=0.1 s”
- **framework.params** — “「注」正文未给 CNN / MLP 的层数、隐藏维度或参数量，写未公开。”
- **training.compute** — “Training took approximately 30 minutes on an NVIDIA RTX 4080 SUPER GPU.”
- **perf.controlHz** — “The proposed planner performs planning at 10 Hz, with neural network inference and trajectory generation taking approximately 13 ms.”
- **perf.controlHz** — “Trajectory planning runs onboard at 10 Hz, with a simple PD controller for trajectory tracking.”
- **perf.benchmark** — “Sparse APG 94% 8.16”
- **perf.benchmark** — “Dense APG 92% 7.47”
- **perf.benchmark** — “The peak flight speed achieved in the experiments is approximately 11 m/s.”
- **openness.license** — “License: arXiv.org perpetual non-exclusive license”
- **openness** — “「注」论文正文提到 baselines 用了作者放出的代码与 released network weights，但全文未给 APG-Planner 自身权重/代码链接；GitHub 与 Hugging Face 均未找到官方入口，按未公开处理。”
- **released** — “arXiv:2611.15296v1 [cs.RO] 11 Nov 2026”

### APXInf-RACE（RACE）（`apxinf-race`）

- 论文：https://arxiv.org/abs/2612.20788
- 机构 / 发布：上海交通大学 / 浙江大学 / Infinigence-AI / 清华大学 / 上海创智学院（Shanghai Innovation Institute） · 2026-12
- 框架：双规划器：本地 Qwen3.8-27B（NVFP4；快模式 Qwen3.6-35B-A3B-NVFP4）+ 云端 GPT-6 Astra（low/high effort，API）；底层 VLA 策略冻结：π0.5（Libero-Pro）/ RLDX-1（RoboCasa365）/ LingBot-VLA（RoboTwin） + 规划器以工具调用决策（感知模块、解析运动原语、VLA 策略）；冻结 VLA 执行动作，不训练新策略；路由规则 (P,K,N) 决定每轮用本地还是云端模型
- 参数量：未公开　速度：未公开　训练数据：不训练新模型，VLA 策略全程冻结；离线按任务搜索路由配置，平均 1.50–3.18 个 episode（最多 6 个配置），搜索 seed 与评测 seed 分离；评测 240/200/200 episodes（Libero-Pro / RoboCasa365 / RoboTwin）
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 Apache-2.0（官方仓库 APXinf-robo）；论文 CC BY 4.0
- 来源：<https://arxiv.org/abs/2612.20788> · <https://github.com/RLinf/APXinf-robo>

正文核对：
- **org** — “「注」作者单位（arXiv 首页）：1 上海交通大学、2 浙江大学、3 Infinigence-AI、4 清华大学、5 上海创智学院（Shanghai Innovation Institute）”
- **released** — “arXiv:2612.20788v1 [cs.RO] 13 Dec 2026”
- **framework.backbone** — “We use Qwen3.8-27B as the local small model and GPT-6 Astra as the cloud large model. The underlying VLA policies remain frozen throughout policy search and evaluation.”
- **framework.backbone** — “VLA policy pi_0.5 [ 27 ] RLDX-1 [ 24 ] LingBot-VLA [ 28 ]”
- **framework.actionHead** — “At each step, the model takes the task instruction, current observation, and interaction history as input and selects a tool with the required arguments.”
- **framework.actionHead** — “Tools include perception modules, analytic motion primitives, and vision-language-action (VLA) policies.”
- **framework.architecture** — “we introduced RACE, a low‑overhead edge‑cloud collaborative inference framework for robot‑use agents (RUA)”
- **framework.architecture** — “We organize planning, periodic invocation, and tool-error recovery into an importance-pruned configuration tree.”
- **framework.architecture** — “Concurrent search workers share a resident VLA instance through a request queue, overlapping inference with API and tool waits.”
- **framework.architecture** — “The service extends the session-aware RPC server of the underlying harness [ 2 ] , which keeps each worker’s episode state, such as action history, under its own session.”
- **framework.architecture** — “We remove redundant tool arguments and response fields through runtime binding and filtering, reducing output tokens by 27.1% and input tokens by 10.8%.”
- **perf.hzNote** — “the onboard APXInf planner takes 3.0 s per decision and the cloud planner 16.7 s”
- **perf.hzNote** — “On Jetson Thor, Qwen3.8-27B deployed with TensorRT-Edge-LLM [ 15 ] still takes over 15 seconds per decision.”
- **perf.benchmarks** — “RACE (Ours) 86.8 3.73 1.76 416 47.0 1.26 0.27 241 57.0 0.68 0.25 382”
- **perf.benchmarks** — “RACE completes the task in 357 s with 34 decisions, of which only 5 are made by the cloud model.”
- **perf.benchmarks** — “RACE completes the task in 275 s with 21 decisions, 3 of them by the cloud model, whereas Cloud only needs 540 s with 21 cloud decisions.”
- **perf.benchmarks** — “collaborative edge-cloud execution raises mean visual fidelity by +36.5 points to 71.75/100”
- **perf.benchmarks** — “RACE achieves 3/3 pass ( 100.0/100 ), matching Cloud-Only’s full protocol fidelity”
- **training.data** — “Offline search requires an average of 1.50-3.18 episodes per task, while deployment uses rule lookup with near-zero routing overhead.”
- **openness.code** — “The source codes are available at https://github.com/RLinf/APXinf-robo .”
- **openness.code** — “ApxInf is a reimagined edge inference engine born of the agentic coding era（来源：官方仓库，非论文正文）”
- **openness.code** — “「注」官方仓库 https://github.com/RLinf/APXinf-robo 可访问（Apache-2.0）；截至 2026-12-15 核对，README 与文件树为 APXInf 边缘推理引擎及 APXinf-robo 集成，未见 RACE 路由搜索/并发搜索/工具接口压缩代码，故 code 记 partial。”
- **openness.weights** — “「注」未发布模型权重：使用现成 Qwen3.8-27B/Qwen3.6-35B-A3B 与 GPT-6 Astra API，底层 VLA 策略（π0.5/RLDX-1/LingBot-VLA）冻结，weights 记 unknown”
- **openness.data** — “「注」论文与官方仓库未提供训练/评测数据集下载；评测使用 Libero-Pro、RoboCasa365、RoboTwin 与自建 MuJoCo 任务，data 记 unknown”
- **openness.license** — “License: CC BY 4.0”
- **family** — “「注」判定：具名 RUA 系统发布（APXInf-RACE：云边协同路由搜索 + 共享 VLA 并发搜索 + 运行时工具接口压缩），有三基准与真机成绩，按 agent 系统收录，归入 EmbodiedAgent”

### ArcheOne-3D（`archeone-3d`）

- 论文：https://arxiv.org/abs/2612.19038
- 机构 / 发布：华中科技大学 / ArcheOne AI · 2026-12
- 框架：Qwen3.5-4B（视觉编码器冻结）；可选 Lingbot-Depth 深度分支 + SAM2.1 Hiera-L 2D 提示编码器，经可学习 aligner 投到 LLM 嵌入空间 + 无动作头：自回归文本生成 JSON 3D 框（中心、尺寸、朝向、类别），无任务专用头或几何损失；可丢弃深度/2D 提示编码器迁移到 VLA
- 参数量：4B（从 Qwen3.5-4B 初始化）　速度：未公开　训练数据：未公开
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache 2.0
- 来源：<https://arxiv.org/abs/2612.19038> · <https://github.com/ArcheOne-AI/ArcheOne-3D>

正文核对：
- **name** — “We present ArcheOne-3D, a 3D-native MLLM that extends the MLLM paradigm from 2D image-language understanding to instruction-guided 3D object grounding.”
- **framework.backbone** — “We initialize ArcheOne-3D from Qwen3.5-4B [ 32 ] and train all parameters of the LLM and the newly adopted aligners”
- **framework.backbone.vision** — “We follow the standard Qwen3.5 [ 32 ] vision pipeline to extract visual features from the RGB image and project them into the LLM embedding space.”
- **framework.architecture** — “we employ a dedicated 2D prompt encoder from SAM2 [ 33 ] to transform point and box coordinates into spatially sensitive features”
- **framework.actionHead** — “All tasks share a unified structured 3D output format and are optimized using the standard autoregressive language modeling objective”
- **framework.params** — “despite having only 4B parameters, our model achieves 1.55 x AP D and 1.75 x AP I compared with the 9B RynnBrain1.1 [ 19 ]”
- **perf.controlHz** — “「注」Perception 定位模型，不输出机器人动作，无闭环控制频率；论文只报 grounding AP 与下游 VLA 成功率。”
- **perf.benchmarks[0]** — “Without depth input, ArcheOne-3D achieves overall AP I and AP D scores of 11.2% and 27.3%, respectively”
- **perf.benchmarks[1]** — “ArcheOne-3D achieves 59.9% AP_D with depth input, surpassing WildDet3D [ 16 ] by 2.3%”
- **perf.benchmarks[2]** — “ArcheOne-3D 97.5 56.3”
- **perf.benchmarks[2].baseline** — “Qwen3.5-4B [ 32 ] 97.3 52.1”
- **openness.weights** — “Our trained ArcheOne-3D checkpoint: hf download ArcheOne-AI/ArcheOne-3D --local-dir models/ArcheOne-3D（来源：官方仓库，非论文正文）”
- **openness.code** — “The code is released under the Apache License 2.0.（来源：官方仓库，非论文正文）”
- **openness.data** — “Evaluation Data: hf download ArcheOne-AI/ArcheOne-3D-Bench --repo-type dataset；TODO Release ArcheOne-3D-Data（来源：官方仓库，非论文正文）”
- **released** — “arXiv:2612.19038v1 [cs.CV] 11 Dec 2026”

### AsPa（`aspa`）

- 论文：https://arxiv.org/abs/2612.01879
- 机构 / 发布：西安交通大学 / 深圳Loop研究院 / 中山大学 / 香港理工大学 · 2026-12
- 框架：Wan2.2 TI2V 5B 视频 DiT 主干 + 随机初始化 1B action expert，mixture-of-transformers（MoT）架构 + 按控制通道组织 action chunk：每个通道整段预测时域的波形编码为单个 action token；32 步 chunk，LIBERO 执行前 10 步、RoboTwin/RoboCasa/真机执行前 24 步后重规划
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文正文）
- 来源：<https://arxiv.org/abs/2612.01879>

正文核对：
- **framework.backbone** — “AsPa combines the Wan2.2 TI2V 5B video backbone [ 32 , 33 ] with a randomly initialized 1B action expert in a mixture-of-transformers (MoT) architecture [ 19 ] .”
- **framework.actionHead** — “AsPa structures the action chunk by control channel, encoding each channel’s waveform over the full prediction horizon as a single action token.”
- **framework.architecture** — “We attach auxiliary IDMs at layers 8, 16, and 24 of the video stream and at its output layer with coefficient budgets of 8, 12, 16, and 24, respectively.”
- **framework.architecture** — “By retaining progressively more coefficients at deeper layers, the auxiliary targets extend from low-frequency motion structure to finer temporal details.”
- **framework.architecture** — “These auxiliary modules are used only during training and are removed at inference.”
- **framework.params** — “Each IDM uses two Transformer blocks with a hidden dimension of 1,024 and contains approximately 40M parameters.”
- **perf.controlHz** — “「注」正文只给数据集动作采样率与单次规划延迟，未见任何闭环控制频率数字，controlHz 写未公开，未用底层控制器频率冒充。”
- **perf.benchmark** — “AsPa achieves the highest average success rates among the compared methods on both benchmarks, reaching 98.8% on LIBERO and 94.17% on RoboTwin.”
- **perf.benchmark** — “On RoboCasa, AsPa achieves 63.6% with only 1,200 training demonstrations, ranking second to Cosmos Policy [ 14 ] .”
- **openness.weights** — “「注」论文正文只出现骨干 Wan2.2 的仓库 https://github.com/Wan-Video/Wan2.2 ，未见 AsPa 自身官方代码仓库或 HF 权重页；检索亦未找到官方发布，三项判 unknown（界面显示未见公开）。”
- **released** — “「注」arXiv:2612.01879v1 [cs.RO] 首次提交 2026-12-01，取 2026-12。”

### ASPIRE（`aspire`）

- 论文：https://arxiv.org/abs/2607.00272
- 机构 / 发布：NVIDIA (NVlabs) · 2026-07
- 框架：编码智能体为规划内核：Claude Opus 5.5 / GPT-6.1 Sol / Kimi K3 / Qwen 3.8 Max，分别跑在 Claude Code 与 Codex CLI 里，1M token 上下文 + 代码即策略（code-as-policy）：生成调用感知/几何/运动规划 API 的 Python 机器人程序，由执行引擎闭环跑；没有学习型动作头
- 参数量：未公开　速度：未公开　训练数据：仿真基准 LIBERO-Pro（80 任务）、Robosuite（含双手交接）、BEHAVIOR-1K（长程移动操作）；技能库快照由 LIBERO-90 的 N∈{0,25,50,90} 源任务构建
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 Apache-2.0（代码，来源：官方仓库）
- 来源：<https://arxiv.org/abs/2607.00272> · <https://github.com/NVlabs/ASPIRE>

正文核对：
- **backbone** — “we use Claude Code ( Anthropic, 2025 ) with Claude Opus 4.6 ( Anthropic, 2026c ) and a 1M-token context window as the coding agent on all simulation benchmarks”
- **benchmark** — “with Claude Opus 5.5, it reaches 99% average success across all 80 LIBERO-Pro”
- **benchmark** — “ASPIRE surpasses prior methods by up to 77% on manipulation tasks under perturbation, 72% on Robosuite”
- **benchmark** — “soda-can lifting improves from 65% to 95% while reducing total tokens by nearly an order of magnitude”
- **trainingData** — “We evaluate whether repair skills accumulated on LIBERO-90 transfer zero-shot to held-out LIBERO-Pro Long tasks”
- **weights** — “仓库 Apache-2.0；README 明确「Trained model is a repo of sensorimotor skills instead of floating weights」，即不发布浮点权重、技能库即模型（来源：官方仓库/模型卡，非论文正文）”

### Astra（`astra`）

- 论文：https://arxiv.org/abs/2512.08931
- 机构 / 发布：清华大学 · 快手科技 · 2025-12
- 框架：Wan2.1-1.3B 预训练视频扩散骨干（冻结，仅调 self-attention 与 ACT-Adapter），3D VAE 潜空间 + 无动作输出：相机位姿 / 机器人位姿 / 离散指令经 MoAE 路由成统一动作嵌入，逐 block 元素相加注入去噪模型
- 参数量：基座 Wan2.1-1.3B；可训练参数 366.8M（只调 adapter 与 self-attention）　速度：未公开　训练数据：约 397K 样本 / 360 小时：nuScenes、Sekai、SpatialVID、Multi-Cam Video、RT-1
- 开源：权重 open / 代码 open / 数据 partial / 许可 MIT（官方仓库 LICENSE / HF 模型卡）
- 来源：<https://arxiv.org/abs/2512.08931> · <https://github.com/EternalEvan/Astra>

正文核对：
- **params** — “Astra (ours) Wan2.1-1.3B 366.8M Tuning adapters & self-attn.”
- **framework.backbone** — “Astra (ours) Wan2.1-1.3B 366.8M Tuning adapters & self-attn.”
- **framework.actionHead** — “The resulting action features are injected into the denoising model through element-wise addition at every block”
- **framework.architecture** — “we design a Mixture of Action Experts (MoAE), where modality-specific experts specialize in different action types under a learnable routing mechanism”
- **framework.architecture** — “We adopt an autoregressive denoising framework, which integrates the long-horizon modeling of autoregression with the high-fidelity synthesis of diffusion.”
- **benchmark** — “Astra (Ours) 0.669 0.939 0.945 0.989 0.531 0.747”
- **hzNote** — “All test videos are generated at 480×832 resolution, 20 FPS, and 96 frames, using 50 inference steps for each model.”
- **training.data** — “we use nuScenes ( caesar2020nuscenes ) for vehicle pose prediction, Sekai ( li2025sekai ) and SpatialVID ( wang2025spatialvid ) for large-scale in-the-wild videos”
- **code** — “Code: https://github.com/EternalEvan/Astra”
- **weights** — “「注」官方仓库 2025-12-09 放出推理代码与模型 checkpoint，HF 仓库 EvanEternal/Astra 有 diffusion_pytorch_model.ckpt（约 3.15 GB）”
- **data** — “「注」训练数据是公开数据集（nuScenes / Sekai / SpatialVID / RT-1 / Multi-Cam Video），仓库已放预处理脚本但未打包数据，判为 partial”

### AsyncVLA（`asyncvla`）

- 论文：https://arxiv.org/abs/2511.14148
- 机构 / 发布：上海人工智能实验室 / 浙江大学 / Lumos Robotics · 2025-11
- 框架：Qwen2.5-VL-3B-Instruct（VLM 主干）+ 流匹配（FM）动作头 + confidence rater + 同步/异步流匹配（SFM→AFM）动作头，10 步去噪；置信度低的动作 token 才被重新生成
- 参数量：整体 4.08B；confidence rater 为 4 层 transformer + linear rate head，308M（占 7.56%）　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2511.14148> · <https://github.com/YuhuaJiang2002/AsyncVLA>

正文核对：
- **params** — “which sums up to 308M parameters and takes up 7.56% of the total 4.08B parameters of the overall VLA model.”
- **backbone** — “We adopt Qwen2.5-VL-3B-Instruct ( Bai et al., 2025 ) as the VLM backbone and augment it with an FM action head along with a confidence rater.”
- **actionHead** — “AsyncVLA breaks from the vanilla SFM in VLA models by generating the action tokens in a non-uniform time schedule with action context awareness.”
- **architecture** — “AFM does not recompute these caches in subsequent steps. Instead, it only updates the subset of action tokens whose confidence is below the threshold.”
- **benchmark** — “AsyncVLA (Ours) 98.4 99.2 98.6 93.4 97.4”
- **benchmark** — “AsyncVLA achieves the best overall performance, obtaining the highest average success rate (70.8%).”
- **controlHz** — “「注」全文未给闭环控制频率；Appendix B Table 6 只给 RTX 4090、两路相机、10 步 FM 下的单次推理耗时（整体 95.9±1.6 ms，SFM 83.2 + rater 2.6 + AFM 10.1 ms），属每 chunk 延迟。”
- **github** — “Code is available at https://github.com/YuhuaJiang2002/AsyncVLA .”
- **openness.code** — “Train the complete AsyncVLA model with unified training procedure supporting both asynchronous and synchronous flow matching modes:（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方仓库给出模型架构与训练/评测脚本，但 README 未见 checkpoint 下载链接；HF 上 NHirose/AsyncVLA_* 非作者组织发布，判 unknown。”
- **openness.data** — “「注」训练用 LIBERO / Bridge-V2 / Fractal / Open X-Embodiment 均为公开数据集，官方未发布自建数据集，判 unknown。”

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

### Atom-0.5（`atom-05`）

- 论文：https://arxiv.org/abs/2612.15177
- 机构 / 发布：The University of Hong Kong / INFIFORCE / Huazhong University of Science and Technology · 2026-12
- 框架：Wan2.2-TI2V-5B 作为视频生成模型（VGM）骨干；冻结 VAE 编码视频、冻结文本编码器出指令 embedding + 专用 action diffusion transformer；与视频专家在 MoT 中通过 masked joint attention 交换信息，flow matching 预测连续动作速度场；动作统一为 80 维共享表示
- 参数量：未公开　速度：未公开　训练数据：两阶段约 6,100 小时、14 个数据集（人类 ego 视频 / 真机 / 仿真），历史数据每阶段占 15%；Atom-Cur 筛视觉质量、跨模态运动一致性与视频-指令对齐
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.15177>

正文核对：
- **name** — “We present Atom-0.5 , a world action model developed through two stages of continual pretraining on human and robot data.”
- **framework.backbone** — “We adopt Wan2.2-TI2V-5B [ 35 ] as Video Generation Model (VGM) backbone and couple it with a dedicated action diffusion transformer.”
- **framework.architecture** — “The video and action branches maintain separate parameters and exchange information through joint self-attention within a Mixture-of-Transformers (MoT) architecture.”
- **framework.actionHead** — “We train both experts using flow matching, with their prediction heads estimating velocity fields for future video latents and continuous actions”
- **framework.actionHead** — “We map native joint-space or end-effector actions and proprioceptive states into a shared 80-dimensional representation”
- **framework.architecture** — “A planner P_psi based on Qwen3-VL-8B-Instruct [ 2 ] takes the global task instruction g”
- **training.data** — “The two stages use approximately 6,100 hours of data in total from 14 datasets spanning human egocentric videos, real robot data, and simulation data”
- **perf.benchmarks** — “On LIBERO-PLUS, Atom-0.5 achieves 82.6% SR , compared with 69.2% for OpenWAM- alpha [ 38 ] and 73.6% for pi_0.5 [ 4 ] .”
- **perf.benchmarks** — “On real-world tasks under the OOD setting, Atom-0.5 achieves 53.1% SR , compared with 47.5%”
- **perf.benchmarks** — “Across four RoboDojo tasks, gpt6.2-Astra-Max achieved its highest average success rate (76.25%) when paired with Atom-0.5”
- **released** — “arXiv:2612.15177v1 [cs.RO] 09 Dec 2026”
- **org** — “1 The University of Hong Kong”
- **framework.params** — “「注」正文只给出 Wan2.2-TI2V-5B（5B）视频骨干，未报动作专家参数量”
- **hzNote** — “「注」正文未报闭环控制频率或单步推理延迟”
- **training.compute** — “「注」正文未报训练 GPU 型号、卡数或卡时”
- **openness** — “「注」论文未给代码/权重链接，arxiv 注释与检索均未找到官方仓库或 HF 模型页；训练数据仅引用开源数据集，Atom-Cur 清洗结果未公开”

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

### Being-0（`being-0`）

- 论文：https://arxiv.org/abs/2503.12533
- 机构 / 发布：北京大学 / 北京智源 BAAI / BeingBeyond · 2025-03
- 框架：GPT-4o 作为云端 Foundation Model（负责 reasoning / detection / planning 三件事）；Connector 侧是 VideoLLaMA2 架构的轻量 VLM（SigLIP-so400m 视觉编码器 + MLP 投影） + 动作由下层技能执行：Connector 把语言计划接地成技能调用（导航目标、操作技能、头部云台调整），技能库再交给 RL 移动策略与 ACT 操作策略
- 参数量：未公开　速度：未公开　训练数据：Connector：自采 3,177 张第一视角图像（2,483 张视觉理解 + 694 张动作规划）+ 过滤出的 30 万条通用视觉 grounding 数据；技能库：每个操作技能 25-200 条 VisionPro 遥操作轨迹
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 MIT（官方仓库 README badge）
- 来源：<https://arxiv.org/abs/2503.12533> · <https://github.com/BeingBeyond/Being-0>

正文核对：
- **backbone** — “the FM (GPT-4o) performs three key functionalities for decision-making”
- **backbone** — “We adopt VideoLLaMA2 ( Cheng et al., 2024c ) as the backbone architecture, using image observations and text instructions as inputs.”
- **actionHead** — “The Connector enhances the FM’s embodied capabilities by translating language-based plans into actionable skill commands”
- **architecture** — “Being-0 , a hierarchical agent framework that integrates an FM with a modular skill library”
- **trainingData** — “We collected a total of 3,177 images, with 2,483 images dedicated to visual understanding tasks and 694 images for action planning tasks.”
- **latency** — “The trained VLM achieves an average inference time of approximately 1 second on onboard devices across all tasks”
- **hz** — “followed by sim-to-real deployment at a control frequency of 50 Hz”
- **benchmark** — “Fetch-bottle 0.00 0.90 Deliver-basket 0.00 0.80 Prepare-coffee 0.00 0.75 Make-coffee 0.90 0.90 Deliver-coffee 0.33 0.87”
- **benchmark** — “In-room 1.00 In-room with obstacles 0.80 Cross-room 0.83”
- **benchmark** — “Being-0 9.6 5 / 5”
- **openness** — “We will release our code within this year.（来源：官方仓库 README，非论文正文）”
- **license** — “GitHub license MIT（来源：官方仓库 README badge，非论文正文）”
- **released** — “Submitted on 16 Mar 2025（来源：arXiv 摘要页，非论文正文）”
- **links.github** — “https://github.com/BeingBeyond/Being-0（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “https://beingbeyond.github.io/Being-0（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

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

### BitVLA（`bitvla`）

- 论文：https://arxiv.org/abs/2506.07530
- 机构 / 发布：中国科学院计算技术研究所 / 中国科学院大学 · 2025-06
- 框架：BitNet b1.58 2B4T（1.58-bit 三值 LLM）+ SigLIP-L 视觉编码器（224×224、256 visual token），两层和 MLP connector 投影到语言嵌入空间 + 统一 transformer 解码：连续动作每维离散为 256 bin，自回归 next-action 预训练 + OpenVLA-OFT 式并行解码 / action chunking（保留 causal attention）
- 参数量：3.0B（表 I；主干 BitNet b1.58 2B4T 为 2B，视觉编码器与 connector 另计）　速度：未公开　训练数据：VLM 阶段 LLaVA-1.5-558k + MammoTH-VL 10M 单图子集 + 5M/10B token 蒸馏子集；VLA 预训练基于 Open X-Embodiment 约 1M 样本；LIBERO 四套各 500 条示范
- 开源：权重 open / 代码 open / 数据 partial / 许可 MIT（官方仓库 LICENSE）
- 来源：<https://arxiv.org/abs/2506.07530> · <https://github.com/ustcwhy/BitVLA>

正文核对：
- **framework.backbone** — “BitVLA adopts BitNet b1.58 2B4T [ 29 ] as the 1-bit LLM backbone and uses SigLIP-L [ 49 ] as the vision encoder.”
- **framework.actionHead** — “We decode continuous robot actions through an action head conditioned on the corresponding hidden states.”
- **framework.actionHead** — “each action dimension is discretized independently into 256 bins”
- **framework.architecture** — “we introduce Quantize-then-Distill, a lightweight quantization-aware training strategy that compresses the full-precision vision encoder to 1.58-bit weights”
- **framework.params** — “BitVLA 3.0B 1.4GB ( 1.00x ) 96.6 99.0 95.4 92.8 96.0”
- **training.data** — “We curate a large-scale robotics pre-training corpus based on Open X-Embodiment [ 17 , 34 ] , resulting in ~ 1M training samples.”
- **training.compute** — “The full pre-training takes 14 days on 16 NVIDIA H800 GPUs (80GB each).”
- **perf.benchmark** — “BitVLA 3.0B 1.4GB ( 1.00x ) 96.6 99.0 95.4 92.8 96.0”
- **perf.controlHz** — “BitVLA achieves 73 ms latency and 341.1 Hz throughput, substantially outperforming OpenVLA-OFT+ (321 ms, 77.9 Hz) and RDT-1B (297 ms, 84.1 Hz)”
- **openness.code** — “We release the code in https://github.com/ustcwhy/BitVLA , model weights in https://huggingface.co/lxsy/bitvla-bf16 .”
- **openness.weights** — “✅ Paper, Pre-trained VLM and evaluation code. ✅ Fine-tuned VLA code and models ✅ Pre-trained VLA. BitVLA - VL &VLA pre-trained lxsy/bitvla-bf16（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」官方仓库给出 LIBERO 微调数据下载地址（openvla/modified_libero_rlds），预训练语料写明是 Open X-Embodiment 子集但未放出策展后数据本体，判 partial。”
- **released** — “「注」arXiv:2506.07530 首次提交 2025-06；v2 为 2026-03，按首次提交取 2025-06。”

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

### BumbleBee（`bumblebee`）

- 论文：https://arxiv.org/abs/2506.12779
- 机构 / 发布：BeingBeyond · 2025-06
- 框架：通用策略主干用 Transformer（Gated Transformer-XL 架构，PPO 训练）；专家策略另用 MLP / Transformer + 输出关节动作，无视觉/语言输入；真机阶段用 delta action 微调补偿 sim-to-real
- 参数量：未公开　速度：50 Hz　训练数据：AMASS 重定向人形动作（按 AE 聚类分簇）；文本描述来自 HumanML3D
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 MIT
- 来源：<https://arxiv.org/abs/2506.12779> · <https://github.com/BeingBeyond/BumbleBee>

正文核对：
- **controlHz** — “The policy runs at an inference frequency of 50 Hz. The low-level interface operates at 200 Hz, ensuring smooth real-time control.”
- **backbone** — “we adopt a more expressive architecture, the Transformer, to serve as the backbone for the final general policy model.”
- **architecture** — “introducing structure into the training data, such as clustering motions by type or difficulty”
- **trainingData** — “the text information for training is from the open-source HumanML3D”
- **benchmark** — “BB achieves a success rate of 66.84% , significantly outperforming Exbody2 ( 50.19% )”
- **benchmark** — “BumbleBee (BB) 89.58% 83.30 0.1907 66.84% 294.27 0.2356”
- **code** — “仓库 BeingBeyond/BumbleBee 以 MIT 许可开源，README 末尾写 We will release our code soon，当前只放出框架图与说明（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/BeingBeyond/BumbleBee（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### Bundled Contact Gradients (BCG)（`bundled-contact-gradients`）

- 论文：https://arxiv.org/abs/2609.30951
- 机构 / 发布：University of Southern California / ETH Zurich / NVIDIA / Zurich University of Applied Sciences · 2026-09
- 框架：NVIDIA Warp 可微分刚体仿真器（解析平滑接触模型 κ=300）+ SHAC 短视界 actor-critic；用 ADD 对抗微分判别器奖励做运动模仿，一阶策略优化 + 未公开
- 参数量：未公开　速度：未公开　训练数据：LAFAN1 的 Run / Jump / Fight / Dance 四个 15 s 动态接触参考动作；ADD 判别器提供可微模仿奖励
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文正文）；官方项目页代码按钮为 Code (soon) / Available after review
- 来源：<https://arxiv.org/abs/2609.30951> · <https://github.com/bundledcontactgradients/bundledcontactgradients.github.io>

正文核对：
- **framework.backbone** — “We integrate BCG into Warp [11] and use it within a SHAC-style actor-critic framework for first-order policy optimization.”
- **framework.backbone** — “A differentiable simulator replaces the black-box transition of Section III-A with a smooth, differentiable map”
- **framework.backbone** — “Rolling out a deterministic policy a_t=pi_theta(x_t) over a horizon N produces a differentiable return”
- **framework.actionHead** — “「注」正文只给出策略 a_t=πθ(x_t) 与 state/action 敏感度公式，未写动作空间、执行器接口或网络层数，写未公开。”
- **framework.architecture** — “At a stiff contact event, BCG creates nearby contact configurations, advances them in parallel, and aggregates their states.”
- **framework.params** — “All SHAC+BCG experiments use a differentiable rollout horizon of N=32 control steps, bundle size B=10 , bundle duration H=2”
- **framework.params** — “「注」以上为超参数而非网络参数量；正文没有 weight/parameter count，写未公开。”
- **training.data** — “four dynamic, contact-rich motions from the LAFAN1 dataset [44] : Run, Jump, Fight, and Dance, each lasting 15 s.”
- **training.compute** — “All experiments are run on an NVIDIA RTX 2080 Ti GPU.”
- **perf.controlHz** — “「注」正文无 Hz / 控制周期数值；Fig.4 只写 4 physics substeps per control step，不能据此推算闭环频率，controlHz 留空。”
- **perf.benchmark** — “After transfer to MuJoCo, we compare SHAC+BCG and PPO using global mean per-body position error (Table 2 ).”
- **perf.benchmark** — “Run 34.1 +- 0.4 42.8 +- 0.7 Jump 18.6 +- 0.4 18.0 +- 0.2 Fight 13.5 +- 0.3 34.3 +- 1.4 Dance 18.5 +- 0.8 19.0 +- 0.1”
- **openness.license** — “License: CC BY 4.0”
- **openness.code** — “Code (soon) / Available after review（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」Hugging Face 与官方仓库均未找到权重或 checkpoint 链接，写未公开。”
- **links.site** — “Videos and supplementary information can be found at bundledcontactgradients.github.io”
- **links.github** — “https://github.com/bundledcontactgradients/bundledcontactgradients.github.io（来源：官方仓库，非论文正文）”
- **released** — “arXiv:2609.30951v1 [cs.RO] 25 Sep 2026”

### Chain-of-Action（`chain-of-action`）

- 论文：https://arxiv.org/abs/2506.09990
- 机构 / 发布：字节跳动 Seed（ByteDance Seed） · 2025-06
- 框架：ResNet-18 图像编码器 + 4 层 Transformer encoder / 7 层 decoder（与 ACT 同构）；纯视-动策略，没有语言主干 + 自回归解码器从关键帧动作（任务目标）反向逐步生成整条轨迹；四个设计：连续动作 token、动态停止、反向时序集成、多 token 预测
- 参数量：未公开　速度：10 Hz　训练数据：RLBench 60 任务（每任务 100 条示范）+ 真机 Fetch 上 8 个厨房任务（每任务 35-81 条专家示范，每任务 10 次试验）
- 开源：权重 open / 代码 open / 数据 open / 许可 Apache-2.0（HF 模型页标注）
- 来源：<https://arxiv.org/abs/2506.09990> · <https://github.com/ByteDance-Seed/Chain-of-Action>

正文核对：
- **backbone** — “Our network follows a similar architecture to ACT [ 47 ] , consisting of a 4-layer Transformer encoder and a 7-layer Transformer decoder.”
- **backbone** — “each image view is processed by a ResNet-18 vision encoder to extract visual tokens”
- **actionHead** — “the first token corresponds to a stable keyframe action that encodes the task-specific goals”
- **architecture** — “CoA generates an entire trajectory by explicit backward reasoning with task-specific goals through an action-level Chain-of-Thought (CoT) process”
- **family** — “「注」CoA 是纯视-动策略（RGB + 本体状态输入，无语言条件，正文自称 visuo-motor policy）；family 白名单里没有对应类别，沿用派单表的 VLA，但按正文它不是语言条件下的 VLA”
- **hz** — “The neural policy operates at 10Hz on a laptop with a 4070 GPU, while the PD controller runs locally on the robot at 1000Hz”
- **benchmark** — “ACT 0.389 DP 0.326 CoA 0.552”
- **benchmark** — “CoA achieves an average success rate of 0.613, outperforming ACT, which achieves 0.463, by a margin of 15%”
- **benchmark** — “CoA outperforms ACT by 16% and Diffusion Policy by 23% across 60 RLBench tasks”
- **openness** — “The script will automatically download the required pretrained snapshot and the necessary evaluation dataset for the specified task.（来源：官方仓库 README，非论文正文）”
- **license** — “license:apache-2.0（来源：Hugging Face 模型页，非论文正文）”
- **released** — “Submitted on 11 Jun 2025（来源：arXiv 摘要页，非论文正文）”
- **links.github** — “https://github.com/ByteDance-Seed/Chain-of-Action（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### CHIMERA（`chimera`）

- 论文：https://arxiv.org/abs/2612.24612
- 机构 / 发布：Mitsubishi Electric Research Laboratories（MERL）/ Mitsubishi Electric Corporation（MELCO） · 2026-12
- 框架：Qwen3-VL-8B-Instruct 作高层规划器（判定子任务完成）；技能池含 stereo depth + SAM3 分割 + IK/RRTConnect 的模型控制、diffusion policy 与 pi_0.5 VLA；AutoEinSort 压缩 Qwen3-VL 与 pi_0.5 + 无单一动作头：模型控制/扩散策略/pi_0.5 输出 nominal action b_t；每个残差策略为 MLP，沿 6 个运动轴（3 平移 + 3 旋转）输出 Δa_k,t，由高层规划器给出的激活权重 g_k,t 动态组合：a_t = b_t + Σ g_k,t Δa_k,t
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0
- 来源：<https://arxiv.org/abs/2612.24612>

正文核对：
- **released** — “arXiv:2612.24612v1 [cs.RO] 15 Dec 2026”
- **name** — “We present CHIMERA (Compact Hybrid Intelligence for Multi-skill Efficient Robotic Autonomy), a framework for long-horizon robotic assembly.”
- **decision** — “「注」收录判定：具名具身系统 CHIMERA，有独立混合架构（Qwen3-VL-8B 规划器 + 异质技能池 + 六轴残差策略 + AutoEinSort 压缩）与真机长程装配 80.0% / 子任务 93.3–100% 成绩，按 agent 系统归入 EmbodiedAgent；非纯方法论文”
- **family** — “「注」判 EmbodiedAgent：VLM 规划器判定子任务完成并调度模型控制/扩散策略/VLA 技能与残差策略，属规划/工具调用型具身智能体；非可微世界模型解析梯度控制，不归 MotionControl”
- **framework.architecture** — “CHIMERA integrates three complementary components: (i) a hybrid architecture that orchestrates both learned policies and model-based control through high-level reasoning”
- **framework.architecture** — “CHIMERA combines model-based and learned manipulation skills for long-horizon furniture assembly.”
- **framework.architecture** — “At runtime, CHIMERA uses Qwen3-VL-8B-Instruct, a vision-language model (VLM), to determine when to advance to the next subtask.”
- **framework.architecture** — “We decompose complex corrective behaviors into multiple simpler residual policies.”
- **framework.architecture** — “The activation weights g_k,t are determined by the high-level planner, allowing residual policies to be selectively activated, deactivated, or simultaneously applied.”
- **framework.backbone** — “For picking and coarse alignment, we estimate the part’s centerline from stereo depth and a SAM3 segmentation mask [ 17 ] , then use inverse kinematics and RRTConnect [ 18 ]”
- **framework.backbone** — “For contact-rich tasks, we use either a diffusion policy [ 19 ] or a pi_0.5 vision-language-action policy [ 20 ] , trained on data from [ 21 ] .”
- **framework.actionHead** — “Each residual policy is implemented as a multilayer perceptron.”
- **framework.actionHead** — “we assign each residual policy to one of six motion axes (three translational and three rotational) for each robot arm.”
- **framework.actionHead** — “we train residual policies to adjust the actions of base policy.”
- **framework.params** — “「注」正文仅给出规划器 Qwen3-VL-8B-Instruct（8B）与残差策略为 MLP，pi_0.5/diffusion policy 参数量与总参数量均未公开，params 如实写组件规模”
- **perf.hzNote** — “「注」正文只报任务完成时间（长程装配平均 230.2 s）与各子任务耗时，未给闭环控制/推理频率；controlHz 记未公开”
- **perf.hzNote** — “with an average completion time of 230.2 seconds, while the baseline fails to complete the task.”
- **benchmark** — “CHIMERA completed the full assembly task in 80% of trials, compared with 0% for the pi_0.5 baseline.”
- **benchmark** — “Furthermore, it achieves an overall success rate of 80.0% on the long-horizon assembly task, with an average completion time of 230.2 seconds”
- **benchmark** — “Notably, it achieves success rates of 93.3% and 93.3% in alignment and insertion, and thread engagement, respectively, whereas the baseline fails to accomplish either task.”
- **benchmark** — “CHIMERA consistently outperforms the pi_0.5 baseline in terms of success rate across all subtasks.”
- **benchmark** — “for each task, we conduct 30 real-world trials per method and report both the success rate and the average task completion time”
- **benchmark** — “We evaluate CHIMERA on a long-horizon humanoid furniture assembly task using a Unitree G1 robot.”
- **benchmark** — “Grasp & Align 83.3 100 9.80 10.3 Insertion 0 93.3 – 15.1 Thread Engagement 0 93.3 – 7.23”
- **benchmark** — “Thread Fastening 53.3 96.7 93.1 84.7 Table Flipping 36.7 90.0 36.3 28.5 Long-Horizon Assembly 0 80.0 – 230.2”
- **benchmark** — “As shown in Table I , Fisher-aware global allocation substantially improves pi_0.5 LIBERO success [ 24 ] from 0.00% to 81.50%, while reaching 97.75% success for VLA-JEPA [ 25 ] .”
- **benchmark** — “As shown in Table IV , model compression reduces the GPU memory consumption of Qwen and pi_0.5 by 50.0% and 9.5%, respectively, without degrading their observed success rates.”
- **benchmark** — “Compared with standard CUDA implementations, the optimized kernels achieve up to 4.5 -fold acceleration for single-token inference”
- **license** — “License: CC BY 4.0”
- **openness.weights** — “「注」论文正文与 arXiv 页面均未给出官方仓库/HF 权重链接；检索 GitHub（MERL/MELCO、CHIMERA）与 Hugging Face 未见官方发布，weights 记 unknown”
- **openness.code** — “「注」论文正文与 arXiv 页面均未给出官方代码仓库；GitHub 检索未见 CHIMERA 装配系统官方仓库，code 记 unknown”
- **openness.data** — “「注」正文称训练数据来自公开的 2026 Humanoid IKEA Assembly Challenge 数据集（Hugging Face，第三方 BitRobot 发布），CHIMERA 自身采集的纠正/执行数据未发布，data 记 unknown”

### ChronoDreamer（`chronodreamer`）

- 论文：https://arxiv.org/abs/2512.18619
- 机构 / 发布：威斯康星大学麦迪逊分校 · 2025-12
- 框架：NVIDIA Cosmos Tokenizer（DI8×8）+ 有限标量量化（FSQ）：256×256 输入 → 每帧 32×32 离散 token + 无动作输出：动作指令与关节角作为条件输入，联合预测未来 RGB、接触图（depth-weighted Gaussian splat）与关节角
- 参数量：约 30–50M（随配置变化）　速度：未公开　训练数据：DreamerBench（Project Chrono 生成的仿真数据集：RGB、接触 splat、本体感知、动作与物理标注）
- 开源：权重 未公开 / 代码 open / 数据 open / 许可 Apache-2.0（代码）/ MIT（DreamerBench 数据集）
- 来源：<https://arxiv.org/abs/2512.18619> · <https://github.com/uwsbel/ChronoDreamer>

正文核对：
- **params** — “yielding roughly 30-50M parameters depending on configuration”
- **framework.backbone** — “tokenized by the Cosmos DI8 x 8 encoder via finite-scalar quantization, yielding 32x 32 discrete token grids per frame”
- **framework.architecture** — “ChronoDreamer predicts future video frames, contact distributions, and joint angles via a spatial-temporal transformer trained with MaskGIT-style masked prediction”
- **framework.architecture** — “Gemma-3-27b-it from Google Gemini family is used for the example rasoning”
- **noBenchmarkNote** — “Due to very limited compute resources, we have not been able to run these experiments yet.”
- **code** — “「注」官方仓库 uwsbel/ChronoDreamer 公开仿真数据生成、世界模型训练/采样与 VLM-AUC 评测脚本，Apache-2.0”
- **data** — “「注」DreamerBench 数据集在 HF 公开（zzhou292/DreamerBench，MIT），含预计算的 Cosmos token”
- **weights** — “「注」官方仓库只给训练与采样脚本，未提供训练好的 checkpoint，判为未见公开”

### Cléo（`cleo`）

- 论文：https://arxiv.org/abs/2612.07934
- 机构 / 发布：UC Berkeley / Carnegie Mellon University / Magenta Labs, Impossible Inc. · 2026-12
- 框架：前沿编程智能体（GPT-6 Astra 或 Claude Opus 5.5）负责全栈开发；部署时由后训练 pi_0.5 与 Qwen3.6-35B-A3B 作策略，微调 Qwen3.8-27B 作异步决策模型 + 学生策略从相机图像与机器人状态输出关节动作（后训练 pi_0.5），或输出 NAT 风格动作 token（Qwen3.6-35B-A3B，约 83 ms/action chunk）；决策模型用语言选技能并下发文本指令
- 参数量：Qwen3.6-35B-A3B（NAT 动作 token 策略）；Qwen3.8-27B（决策模型）；pi_0.5 后训练策略（参数量正文未报）　速度：未公开　训练数据：零任务特定人类示范：在仿真中用教师生成 BC 数据，学生只看机器人观测；DAgger 回路补失败状态，真机 rollout 用于精化仿真
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2612.07934>

正文核对：
- **org** — “1 UC Berkeley 2 Carnegie Mellon University 3 Magenta Labs, Impossible Inc.”
- **backbone** — “A frontier coding agent, such as GPT-6 Astra [ 5 ] or Claude Opus 5.5 [ 6 ] , carries out this process.”
- **backbone** — “Clé o also supports decision-making: a fine-tuned Qwen3.8-27B [ 10 ] chooses the next skill.”
- **actionHead** — “The student learns from robot observations alone. We post-train pi_0.5 [ 7 ] to map camera images and robot state to joint actions.”
- **actionHead** — “We also train Qwen3.6-35B-A3B [ 8 ] as a policy that outputs NAT-style [ 9 ] action tokens, at about 83 ms per action chunk on an RTX 5090.”
- **architecture** — “A robot-dev agent builds the dev stack, from the simulation environment to the policy that operates the robot. The agent stays out of the control loop when that policy runs.”
- **architecture** — “Given a real-world task, Clé o builds a simulation, develops a teacher in it, trains a student policy on the teacher’s demonstrations, and deploys the student on the real robot”
- **architecture** — “Clé o finds where the policy fails, makes a fix, and retrains.”
- **params** — “「注」pi_0.5 后训练策略的参数量正文未报；Qwen3.6-35B-A3B 与 Qwen3.8-27B 按正文模型名记录”
- **trainingData** — “Clé o uses these advantages to generate training data with zero task-specific human demos”
- **benchmark** — “By V4 it succeeds 84.3% of the time, above Astra controlling the robot directly (65.7%).”
- **benchmark** — “Astra, controlling the robot directly in simulation, succeeds 65.7% of the time, and 100% when given privileged simulator state.”
- **benchmark** — “Success of each policy version in simulation (70 trials) and on the real robot (60 trials, with different objects).”
- **benchmark** — “Across V1 to V6, performance improves from 14.3% to 94.3% in simulation and from 18.3% to 88.3% on the real robot.（来源：官方页面，非论文正文）”
- **hzNote** — “It takes about 45 ms per inference on our RTX 5090. The decision model runs asynchronously on a separate RTX 5090, at about 140 ms per decision.”
- **hzNote** — “We also train Qwen3.6-35B-A3B [ 8 ] as a policy that outputs NAT-style [ 9 ] action tokens, at about 83 ms per action chunk on an RTX 5090.”
- **hzNote** — “The VLA needs about 0.3 s (25 ms per call); Astra needs 74 s on average.”
- **openness.weights** — “「注」官方项目页 cleo.blog 与 arXiv 正文均未提供权重/checkpoint 下载入口；仅引用 Qwen 模型卡与 pi_0.5 论文，故记 unknown”
- **openness.code** — “「注」官方项目页 cleo.blog 与 arXiv 正文均未提供代码仓库链接；故记 unknown”
- **openness.data** — “「注」官方项目页 cleo.blog 与 arXiv 正文均未提供数据集发布入口；故记 unknown”
- **links.site** — “「注」https://cleo.blog（官方项目页，可访问；论文正文写明 every video is at cleo.blog）”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **family** — “「注」按任务性质归类：robot-dev agent（自主搭仿真/造数据/训策略的具身智能体系统），归入 EmbodiedAgent”
- **name** — “「注」arXiv HTML 将 Cléo 渲染为「Clé o」，正文引文按原样保留空格”

### CLOVER（`clover`）

- 论文：https://arxiv.org/abs/2409.09016
- 机构 / 发布：The University of Hong Kong (OpenDriveLab) / Shanghai AI Laboratory · 2024-09
- 框架：文本条件视频扩散模型做视觉规划器（源自 Imagen 类图像扩散 + 交叉注意力语言条件）+ RGB/深度双 ViT 编码器 + RAFT 光流正则 + 反馈驱动策略：在可度量嵌入空间量化当前观测与视觉计划的差距，再由策略网络出动作
- 参数量：未公开　速度：未公开　训练数据：CALVIN ABC→D 长程语言条件任务；真机 50 条示范微调 5 万步（真机未采深度）
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0（代码，来源：官方仓库）
- 来源：<https://arxiv.org/abs/2409.09016> · <https://github.com/OpenDriveLab/CLOVER>

正文核对：
- **architecture** — “CLOVER consists of a text-conditioned video diffusion model for generating visual plans as reference inputs, a measurable embedding space for accurate error quantification”
- **benchmark** — “CLOVER (Ours) Lang 96.0 83.5 70.8 57.5 45.4 3.53”
- **benchmark** — “CLOVER (Ours) 93.3 86.7 26.7 2.1 80.0 86.7”
- **compute** — “Models are trained on a system equipped with 8 A100 GPUs with the batch size set as 32”
- **weights** — “README 记录 Visual Planner 与 Feedback-driven Policy 权重发布在 HF qwbu/CLOVER，仓库 Apache-2.0（来源：官方仓库/模型卡，非论文正文）”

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

### CoLa-WAM（`cola-wam`）

- 论文：https://arxiv.org/abs/2612.26488
- 机构 / 发布：国防科技大学 / 北京大学 / 军事科学院国防科技创新研究院 / 武汉大学 / 深圳大学 / 中国科学院工业人工智能研究所 · 2026-12
- 框架：冻结 DINOv3 ViT-B/16（物体中心特征）+ Depth Anything 3 DA3-BASE（几何特征）；冻结 Cosmos-Reason1-7B 指令编码器（全层隐状态拼接，跨重规划缓存复用） + MoT 三专家（object-centric / geometric / action）；action expert 以扩散去噪 16 步动作 chunk（state token + 16 noisy actions），推理 S=1 步；未来潜残差预测仅训练用
- 参数量：0.5B（CoLa-WAM-B：0.3B 可训练 + 0.2B 冻结；冻结视觉骨干 172.3M，其中 DINOv3 85.7M、DA3 86.6M；不含 Cosmos-Reason1-7B）　速度：未公开　训练数据：LIBERO 40 任务演示（每任务 48 训练 / 2 验证轨迹）；真机双臂 G2 三任务各 50 条演示
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可
- 来源：<https://arxiv.org/abs/2612.26488>

正文核对：
- **released** — “arXiv:2612.26488v1 [cs.RO] 16 Dec 2026”
- **family** — “「注」具名 WAM，MoT 联合预测未来潜与动作块，归 WAM”
- **framework.architecture** — “A Mixture-of-Transformers jointly predicts future latents and action chunks from these compact latents.”
- **framework.architecture** — “TASC compresses 2,712 patch tokens across three frames into 128 visual context tokens, with 64 per stream”
- **framework.backbone** — “We extract object-centric features with DINOv3 ViT-B/16 [ 34 ] and geometric features with the DA3-BASE checkpoint of Depth Anything 3 [ 21 ] . Both encoders are frozen.”
- **framework.backbone** — “We tokenize each task instruction with the Cosmos-Reason1-7B tokenizer [ 1 ] , padding or truncating the sequence to 64 tokens.”
- **framework.actionHead** — “The Mixture-of-Transformers contains object-centric, geometric, and action experts, each with its own attention projections and feed-forward network.”
- **framework.actionHead** — “The action expert takes a state token followed by the 16 noisy actions.”
- **framework.params** — “With only 0.5B parameters (0.3B trainable + 0.2B frozen), CoLa-WAM achieves state-of-the-art results on both benchmarks”
- **framework.params** — “The two frozen visual backbones contribute 172.3M parameters to each total, with 85.7M from DINOv3 and 86.6M from DA3.”
- **framework.params** — “We exclude the frozen Cosmos-Reason1-7B instruction encoder from all three totals and cache its embeddings across replanning steps.”
- **perf.latencyMs** — “With one denoising step, compiled CoLa-WAM-S, CoLa-WAM-B and CoLa-WAM-L take 15.5, 16.5 and 22.7 ms per action chunk, respectively.”
- **perf.hzNote** — “On a single RTX 4090D GPU, it achieves an inference rate of about 60 Hz without additional post-training distillation or quantization.”
- **perf.hzNote** — “On LIBERO we execute the first R=8 of the H=16 commands before replanning.”
- **perf.hzNote** — “「注」controlHz 记 null：60 Hz 是单卡 chunk 生成率（16.5 ms/chunk，S=1 去噪），正文未给机器人闭环控制频率；每 16 步 chunk 执行前 8 步后重规划”
- **perf.benchmarks[0]** — “CoLa-WAM achieves the highest average success rate of 98.8% with only 0.5B parameters”
- **perf.benchmarks[0]** — “CoLa-WAM-B (ours) 0.5 16.5 † 99.4 100.0 98.8 97.0 98.8”
- **perf.benchmarks[1]** — “CoLa-WAM achieves the highest average success rate of 87.4%, outperforming strong baselines such as ACoT-VLA and pi_0.5 + JEPA objective.”
- **perf.benchmarks[1]** — “CoLa-WAM-B (ours) 0.5 16.5 † 97.9 61.9 96.5 96.3 82.2 98.5 78.6 87.4”
- **perf.benchmarks[2]** — “CoLa-WAM 80 % (16 / 20) 60 % (12 / 20) 90 % (18 / 20)”
- **training.data** — “All demonstrations used to train the simulation policy come from LIBERO [ 23 ] .”
- **training.data** — “We collect 50 demonstrations for each task and train a single model on all three tasks.”
- **training.compute** — “Global batch size 512 (64 per GPU x 8 H200)”
- **openness.code** — “Code (Coming Soon)（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方项目页仓库 colawam/colawam.github.io 的 index.html 仅列 Paper (Coming Soon) 与 Code (Coming Soon)，只托管网页素材；未见 checkpoint 或 HF 模型页，weights 判 unknown（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」训练数据为公开 LIBERO 与自采真机演示，项目未另发数据包，data 判 unknown”

### COMPASS（`compass`）

- 论文：https://arxiv.org/abs/2502.16372
- 机构 / 发布：NVIDIA · 2025-02
- 框架：以 X-Mobility 为底座：自回归世界模型 + 速度预测策略模型构成潜状态表征；单本体模仿学习预训练 → 残差 RL 适配各本体 specialist → 策略蒸馏成带本体嵌入的通用策略 + 潜空间策略头 + 残差 RL 残差策略；输出移动速度/航点指令，Isaac Lab 训练、NVIDIA Jetson Orin 板载 TensorRT 部署
- 参数量：未公开　速度：未公开　训练数据：仅单一本体的专家示范做 IL 预训练；各本体 specialist 在 Isaac Lab 训练 1000 episodes × 64 并行环境（Carter 仅 300 episodes）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2502.16372>

正文核对：
- **backbone** — “Following the X-Mobility approach [ 6 ] , this pre-trained model is decomposed into two components: (i) a world model that encodes environmental dynamics”
- **benchmark** — “achieving a generalist policy with a success rate approximately 5X higher than the pre-trained IL policy on unseen embodiments”
- **benchmark** — “Generalist 90.6 2241 91.9 2361 73.4 2504 85.3 2527”
- **benchmark** — “Generalist 95.7 4717 94.5 5360 76.7 4031 90.6 3991”
- **hzNote** — “onboard inference with TensorRT requires only ~ 30 ms per step”
- **benchmark** — “the policy attained a success rate of approximately 80% across 20 trials with randomly placed obstacles”
- **compute** — “We train each embodiment specialist for 1,000 episodes with 64 environments in parallel using 2 Nvidia L40 GPUs”

### Compass 1（`compass-1`）

- 论文：https://arxiv.org/abs/2611.12087
- 机构 / 发布：The University of Hong Kong (OpenDriveLab) · 2026-11
- 框架：首个把语言理解与视频生成统一的具身导航基础模型；不改底层架构，另加 History Representation（稀疏视觉关键帧 + 显式 History Representation Map） + 未公开
- 参数量：未公开　速度：未公开　训练数据：500+ 小时真实世界交互 + 2000+ 小时标注网络视频（单目 RGB）；主要在 1m 相机高度分布上训练
- 开源：权重 未公开 / 代码 未公开 / 数据 partial / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.12087>

正文核对：
- **backbone** — “the first embodied navigation foundation model to unify language understanding and video generation”
- **benchmark** — “achieves a dominant overall success rate of 79.4% across open-world evaluations, compared to 17.8% for the strongest baseline”
- **benchmark** — “It demonstrates exceptional zero-shot execution exceeding 90% on foundational tasks, a 250% boost in exploration, and an unparalleled leap from 0% to 58% in challenging persistent history backtracking”
- **trainingData** — “we establish a complete annotation pipeline for monocular RGB videos and open-source a massive dataset featuring over 500 hours of high-quality real-world interactions and over 2,000 hours of annotated web videos”
- **data** — “摘要声称开源数据集，但 arXiv 无 HTML 全文、也未给出仓库/模型卡入口，故数据记 partial、代码与权重记未见公开（来源：官方页面，非论文正文）”
- **links.site** — “https://www.archon.tech/research/compass1（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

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

### Contact-Aware NRD（`contact-aware-nrd`）

- 论文：https://arxiv.org/abs/2612.21354
- 机构 / 发布：University of Wisconsin–Madison · 2026-12
- 框架：三个独立 Transformer 编码器（core / collision / contact）：各 4 个 pre-norm block、宽 128、4 头、FFN 512，各约 0.8M 参数；输入 H=4 步状态历史（当前状态 + 3 个步差）与动作，无几何碰撞查询 + 无动作输出：只预测下一个 20 ms 步的缩减状态（各刚体位姿/速度）；策略在冻结 NRD 内另行训练——state policy 用 PPO，camera policy 用 DAgger
- 参数量：每个 Transformer 网络约 0.8M；3T 总参数 2.40–2.53M（跨六系统；消融对比按 ±3% 匹配）　速度：未公开　训练数据：六个系统的源仿真器轨迹：Project Chrono / Chrono CRM 颗粒土 / MuJoCo / MuJoCo Warp；弹跳球、台球 pool、SO101 push-T、Unitree G1 行走、SO101 抓取放置、Unitree Go2 沙地；每系统单独采集，含逐对接触标签
- 开源：权重 open / 代码 open / 数据 open / 许可 BSD-3-Clause（HF 数据集标注）；论文 CC BY 4.0；代码仓库未见 LICENSE
- 来源：<https://arxiv.org/abs/2612.21354> · <https://github.com/uwsbel/NeDM>

正文核对：
- **backbone** — “Each is a Transformer encoder [ 14 ] with four pre-norm blocks, width 128, four attention heads, and a feed-forward width of 512, and has about 0.8 M parameters.”
- **backbone.history** — “The model reads a history of H=4 states, written as the current state and three step differences,”
- **architecture** — “the core network learns the free motion, the collision network learns the active set, and the contact network learns the correction.”
- **actionHead** — “State policies, which observe the state of the system rather than images, are trained with proximal policy optimization (PPO) [ 15 ] in up to 16,384 batched copies of the NRD.”
- **actionHead.note** — “After selection, the network parameters theta are frozen, and the NRD becomes the environment in which policies are trained.”
- **params** — “Within each system, the four architectures were matched to within 3% of the trainable parameter count of the 3T (2.40–2.53 M).”
- **trainingData** — “We fit the design to six systems: a bouncing ball and pool (impacts), an arm that pushes a T-shaped block (push-T; sliding)”
- **trainingData** — “a walking Unitree G1 humanoid (legged contact), and a Unitree Go2 quadruped on sand (granular terrain).”
- **trainingData** — “The data come from Project Chrono, the Chrono continuum representation model (CRM) of granular soil, and MuJoCo [ 18 ]”
- **trainingCompute** — “Bouncing ball 4.5 h (MI350X) – Pool 5.0 h (MI350X) – SO101 push-T 5.9 h (MI350X)”
- **trainingCompute** — “SO101 pick-and-place Base NRD 8.5 h; policy NRD 1.6 h (MI350X)”
- **hz** — “Each rate is the average rate over the last model step, of length Delta t=20 ms”
- **hzNote** — “「注」NRD 为 20 ms 步长动力学模型（50 Hz 模型步进），非闭环控制器；下游 push-T 每 0.1 s 决策、G1 每 20 ms 设 HOMIE 速度命令、Go2 侧向指令 0.5 m/s。”
- **benchmark.pool** — “In pool, the three-network models hold the median position error of the resting ball at 0.0004 mm, against 0.05 mm for the single Transformer and 0.39 mm for the single MLP.”
- **benchmark.pickplace.sim** — “State policies trained in the three-Transformer NRD solve 251–253 of 256 pick-and-place development tasks in MuJoCo (range over three PPO seeds).”
- **benchmark.pickplace.sim.baseline** — “against about 30 at most for single networks and at most 5 for the three-network multilayer-perceptron model”
- **benchmark.pickplace.real** — “On a real SO101 arm, the student placed the cube in 36 of 50 stress-test episodes over six sessions (72%, Wilson interval 58–83%; Table 6 ).”
- **benchmark.go2** — “four policies fine-tuned in NRDs fitted to two simulators crossed 1.2 m of sand in 2.4–5.3 s, against 5.8–7.2 s before fine-tuning.”
- **benchmark.g1** — “In MuJoCo, it completed 98.1% of 320 final-test courses (here and below, the mean of two PPO seeds), against 7.5% for H-FS (hand-written footsteps)”
- **benchmark.pusht** — “A push-T policy reached 694 of 784 goals of the five trained goal types in the sealed Chrono test.”
- **benchmark.angle** — “the 95th-percentile error of the cube angle at the end of the window is 3.2 ∘ with three Transformers and 16.1 ∘ with one.”
- **openness.weights** — “Data sets, NRD checkpoints, policy checkpoints, evaluation records, robot records | Hugging Face dataset uwsbel/NeDM（来源：官方仓库，非论文正文）”
- **openness.code** — “Training and evaluation code | GitHub uwsbel/NeDM, tag nrd-access-2026（来源：官方仓库，非论文正文）”
- **openness.data** — “Data sets, NRD checkpoints, policy checkpoints, evaluation records, robot records | Hugging Face dataset uwsbel/NeDM, tag nrd-access-2026（来源：官方仓库，非论文正文）”
- **openness.license** — “license: bsd-3-clause（来源：官方仓库，非论文正文）”
- **released** — “arXiv:2612.21354v1 [cs.RO] 14 Dec 2026”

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

### Cosmos-Latent-Policy（`cosmos-latent-policy`）

- 论文：https://arxiv.org/abs/2612.23913
- 机构 / 发布：NVIDIA / 南洋理工大学 / 北京大学 · 2026-12
- 框架：Cosmos3-Nano 视频世界模型（16B）：reasoner 基于 Qwen3-VL-8B 架构（视觉编码器 0.58B + Transformer 6.95B + token embedding 0.62B），生成器为视频 VAE + transformer streams；Stage 1 冻结 reasoner 与 generator，Stage 2 微调 reasoner；另有 4B Cosmos3-Edge 变体 + 轻量动作专家（hidden 1024，1.33B），从 query 状态读任务语义、从视觉状态读空间细节（不 attend 文本）；flow matching 10 步 Euler（midtrained 30 步），输出 16 步动作块（统一末端动作空间：Δxyz 3 + rot6d 6 + 夹爪 1）；LIBERO/SimplerEnv 执行前 12 步再重规划；Stage 2 跨本体仅用动作监督 midtrain
- 参数量：部署策略 9.48B（约 9B）：reasoner 8.15B（视觉 0.58B + Transformer 6.95B + embedding 0.62B）+ query 1.05M + 动作专家 1.33B；Cosmos3-Edge 变体 4B；base WAM Cosmos3-Nano 16B　速度：15 Hz　训练数据：Stage 1：2.84M 视频 clips（94M 帧，约 3,000 小时）来自 10 个数据集/50 源（VidGen-1M、OpenVid-1M、EgoVerse、RekaDaily、RoVid-X、Open X-Embodiment、RoboCOIN、LIBERO-90、BridgeData V2、DROID）；Stage 2：约 200k episodes（16.9M 帧）来自 22 数据集 9 本体（含 LIBERO-90、OXE、Bridge、RT-1、DROID、BC-Z 等）；各 benchmark 单独后训练（LIBERO 7.5k 步、SimplerEnv 24k、LIBERO-Plus 15k、RoboTwin 30k、RoboDojo 30k、UR7e 6k）；真机 5 任务每任务 50 条示范
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 © 2026 NVIDIA. All rights reserved.（论文）；官方项目页源码 Apache-2.0（NOTICE 明确不含论文/图片/视频）
- 来源：<https://arxiv.org/abs/2612.23913>

正文核对：
- **released** — “arXiv:2612.23913v1 [cs.RO] 15 Dec 2026”
- **org** — “1NVIDIA, 2Nanyang Technological University, 3Peking University”
- **family** — “「注」Cosmos-Latent-Policy 在 Table 1 被归入 Latent-based WAMs（与 Being-H0.7 / World Guidance / LaWAM 同组）；虽推理不生成视频，但以视频世界模型的潜状态为条件学习动作、与 WAM 对比，归 WAM 而非纯 VLA。”
- **framework.architecture** — “We therefore present Cosmos-Latent-Policy, an efficient two-stage framework that trains a lightweight latent gateway through the generator of the world model”
- **framework.architecture** — “First, learnable queries with only about 1M parameters form the sole conditioning interface between the frozen vision-language reasoner and video generator of Cosmos3-Nano.”
- **framework.architecture** — “a lightweight action expert reads task semantics from the query states and spatial details from the visual states without attending to the text”
- **framework.backbone** — “The reasoner follows the Qwen3-VL-8B architecture”
- **framework.backbone** — “queries with 1.05M parameters in total”
- **framework.backbone** — “At inference, the expert takes 10 Euler steps, and the policy has 9B parameters”
- **framework.actionHead** — “The action expert (hidden size 1024, 1.3B parameters) predicts chunks of”
- **framework.actionHead** — “the client executes the first 12 of the 16 predicted actions before replanning, without action ensembling.”
- **framework.params** — “The deployed policy has 9.48B parameters in total, which we round to 9B.”
- **framework.params** — “while the queries add 1.05M parameters and the expert adds 1.33B.”
- **training.data** — “2.84M video clips (94M frames, about 3,000 hours) from 10 datasets and 50 sources”
- **training.data** — “Stage 1 trains the queries for 62.5k steps of 384 clips”
- **training.data** — “from 22 datasets and 9 embodiments”
- **training.data** — “are trained on 50 demonstrations and evaluated on 40 trials per task.”
- **training.compute** — “All training runs use 16 GPUs, and we measure inference latency on one A800 GPU.”
- **training.compute** — “Encoding the 2.84M clips into latents once took an estimated 880 GPU-hours”
- **training.compute** — “Training takes about 2,150 A800-equivalent GPU-hours”
- **perf.controlHz** — “Every policy runs through the same controller at 15 Hz.”
- **perf.controlHz** — “Cosmos-Latent-Policy also executes the most actions per second: 48, against 40 for Fast-WAM and 17 for Cosmos3-Nano.”
- **perf.hzNote** — “Table S33 reports the latency per action chunk on one A800 GPU at batch size 1”
- **perf.hzNote** — “the client executes the first 12 of the 16 predicted actions before replanning, without action ensembling.”
- **perf.benchmarks** — “On LIBERO, it reaches 99.1% average success within 0.1 points of Being-H0.7”
- **perf.benchmarks** — “On LIBERO-Plus, it averages 91.5% over the seven perturbation dimensions”
- **perf.benchmarks** — “On the bimanual RoboTwin 2.0 (Chen et al., 2026d), its average success of 90.8% is within 0.1 points of the best method.”
- **perf.benchmarks** — “Cosmos-Latent-Policy 99.2 100.0 99.6 97.4 99.1 91.5 91.4 90.2 79.9 83.7 77.9”
- **perf.benchmarks** — “On SimplerEnv, it ties for first in Google Robot variant aggregation (77.9% vs. 77.4%) and second on WidowX (79.9%)”
- **perf.benchmarks** — “Cosmos-Latent-Policy is best on all five tasks and reaches 81.0% on average”
- **perf.benchmarks** — “Average 23.5 34.0 54.5 48.5 81.0”
- **perf.benchmarks** — “Cosmos-Latent-Policy reaches an average score of 6.49 ± 0.17 and an SR of 3.72 ± 0.07% and ranks above 24 of them.”
- **perf.benchmarks** — “X-WAM is the only WAM that ranks above it, with a score of 7.69 and an SR of 3.83%.”
- **openness.weights** — “Code Coming soon ‡ Hugging Face Coming soon ‡ ‡ The code and the Hugging Face release are under NVIDIA's internal review.（来源：官方项目页，非论文正文）”
- **openness.weights** — “「注」2026-12-18 检索论文正文、arXiv 页与官方项目页：Code 与 Hugging Face 均标 Coming soon（脚注称 under NVIDIA's internal review）；未见 GitHub/HF 模型或权重；weights 判 unknown（未见公开）。”
- **openness.code** — “「注」官方项目页 Code 按钮标 Coming soon（脚注：under NVIDIA's internal review）；GitHub 检索 Cosmos-Latent-Policy 未见官方仓库；code 判 unknown（未见公开）。”
- **openness.data** — “「注」正文称 Code, captions, and checkpoints will be made publicly available soon；当前项目页仅展示数据来源与 captions/UR7e demos 示意，未给数据下载入口；data 判 unknown（未见公开）。”
- **openness.license** — “Copyright (c) 2026 NVIDIA CORPORATION & AFFILIATES. All rights reserved.（来源：官方项目页仓库 LICENSE，非论文正文）”
- **openness.license** — “Its source code (HTML, JavaScript and CSS) is licensed under the Apache License, Version 2.0（来源：官方项目页仓库 NOTICE，非论文正文）”
- **links.site** — “https://zyshan0929.github.io/Cosmos-Latent-Policy/（来源：官方项目页，非论文正文）”
- **evidence** — “「注」arXiv HTML/ar5iv 仅返回摘要页，extract.mjs 只取到摘要；正文引文取自 arXiv PDF 逐字原文并回灌 data/cache/2612.23913.full.txt，架构/参数/成绩均在 PDF 正文可复核。”
- **decision** — “「注」收录：具名策略 Cosmos-Latent-Policy，有 9.48B 两阶段架构（latent gateway + action expert）与 LIBERO 99.1% / LIBERO-Plus 91.5% / RoboTwin 90.8% / SimplerEnv 79.9–83.7% / 真机 81.0% 成绩；非纯方法改进。”

### Cross-Terrain VLA（`cross-terrain-vla`）

- 论文：https://arxiv.org/abs/2612.21441
- 机构 / 发布：Central South University（中南大学）/ ACE Robotics · 2026-12
- 框架：从预训练 Molmo2-ER 权重初始化；E_VLM 编码 RGB 与指令为语义上下文 C_t，E_TC 以深度 D_t、高度图 H_t、本体感知 p_t 提取地形线索 G_t + 运动与操作双专家经掩码联合注意力耦合，在共享流时间上同步预测配对的 4D 运动块与 7D 臂/夹爪动作块（chunk=32，flow matching）；RL 运动控制器输出 12 个腿关节目标
- 参数量：未公开　速度：50 Hz　训练数据：QuadArmBench 80 个仿真任务 + 6 个真机任务；每任务 50 条成功演示（仿真用 cuRobo/agent 规划，真机遥操作）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license（论文）
- 来源：<https://arxiv.org/abs/2612.21441>

正文核对：
- **released** — “arXiv:2612.21441v1 [cs.RO] 14 Dec 2026”
- **org** — “1 Central South University 2 ACE Robotics”
- **family** — “「注」判 VLA：具名语言条件四足移动操作策略，地形线索编码+运动/操作双专家+同步流匹配动作块，有仿真/真机成绩”
- **framework.architecture** — “We present Cross-Terrain VLA for language-conditioned retrieval, transport, and object interaction, using terrain geometry as shared context for locomotion and manipulation.”
- **framework.architecture** — “Terrain-curriculum reinforcement learning supports execution under terrain and mounted-arm variation.”
- **framework.architecture** — “QuadArmBench covers 86 simulated and physical tasks across eight quadruped–arm embodiments.”
- **framework.backbone** — “Starting from pretrained Molmo2-ER weights [ 12 ] , supervised fine-tuning runs for 50k updates with a global batch size of 64 on eight NVIDIA A800 GPUs.”
- **framework.backbone** — “Adaptive terrain-clue extraction uses depth and proprioception to select height-map regions and aggregate their features.”
- **framework.actionHead** — “We develop locomotion and manipulation experts that jointly predict synchronized action chunks through structured attention and flow matching.”
- **framework.actionHead** — “Commands (4D locomotion, 7D arm/gripper) are executed at 50 Hz; the motor outputs twelve leg-joint targets.”
- **framework.actionHead** — “The action chunk size is 32.”
- **framework.params** — “「注」正文未报告参数量（仅给 SFT 50k updates、8×A800、4×RTX 4090 等训练配置），params 记未公开”
- **training.data** — “QuadArmBench has 80 simulated tasks in four level-ground and four uneven-terrain categories (ten tasks each), plus six physical tasks.”
- **training.data** — “We collect 50 successful demonstrations per task. Simulated trajectories are planned using cuRobo and an agent policy”
- **training.data** — “physical demonstrations are collected through gamepad teleoperation.”
- **training.compute** — “supervised fine-tuning runs for 50k updates with a global batch size of 64 on eight NVIDIA A800 GPUs”
- **training.compute** — “RL training and inference evaluation use four NVIDIA RTX 4090 GPUs.”
- **perf.controlHz** — “Commands (4D locomotion, 7D arm/gripper) are executed at 50 Hz; the motor outputs twelve leg-joint targets.”
- **hzNote** — “「注」50 Hz 是命令执行频率；正文未报单步推理延迟或独立闭环频率，chunk=32、按 chunk 重观测，实时 chunking 在执行中预测”
- **benchmark** — “LMTC averages 78.2% PS and 68.4% SR (Table 1 ), exceeding MolmoAct2 by 16.5 and 17.6 percentage points, respectively.”
- **benchmark** — “LMTC reaches 53.2% SR versus MolmoAct2’s 18.3% (Table 2 ).”
- **benchmark** — “Our policy succeeds in 16/20, 15/20, and 17/20 trials, totaling 48/60 (80.0%) versus 33/60 (55.0%) for MolmoAct2 (Table 9 ).”
- **benchmark** — “Ours reaches 95, 70, and 55% SR versus 65, 35, and 15% for the best baseline.”
- **weights** — “「注」正文称 Code and QuadArmBench will be released，但未给仓库或 HF 链接；外部检索未见官方权重发布，weights 判 unknown”
- **code** — “「注」正文仅称 Code and QuadArmBench will be released，未给代码仓库链接；GitHub 检索无官方仓库，code 判 unknown”
- **data** — “「注」QuadArmBench 称将发布但未给入口；训练用每任务 50 条演示与仿真数据未见公开，data 判 unknown”
- **license** — “License: arXiv.org perpetual non-exclusive license”

### CueBridge-WAM（`cuebridge-wam`）

- 论文：https://arxiv.org/abs/2612.01901
- 机构 / 发布：西安交通大学 / 南方科技大学 / 深圳大学先进技术研究院 / Primotion / 深圳大学 · 2026-12
- 框架：Wan2.2 视频 DiT + 动作 DiT（构建于 OpenWAM-Alpha）；共享 task-context memory（512 prompt slots + 1 proprioception slot），RACT 只调视频块 27–28 / 动作块 28–29 的 cross-attention K,V 投影 LoRA + 动作分支读取 task memory 的 3072-to-1024 投影；视频 DiT 与动作 DiT 联合去噪，32 步 action chunk，真机执行前 28 步后重新请求
- 参数量：未公开　速度：30 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-SA 4.0（论文正文）
- 来源：<https://arxiv.org/abs/2612.01901>

正文核对：
- **framework.backbone** — “we introduce CueBridge-WAM , a context-conditioned world–action model built on OpenWAM-Alpha [ 30 ] .”
- **framework.backbone** — “A shared task-context memory allows diverse contexts to condition both video prediction and action generation.”
- **framework.backbone** — “The conditioning sequence contains 512 prompt slots and one proprioception slot before the task tokens; the action branch reads a 3072 -to- 1024 projection of task memory.”
- **framework.actionHead** — “the base-trainable modules are the video DiT, action DiT, proprioception encoder, and task-context conditioner, including its action-side projection.”
- **framework.architecture** — “We further propose Response-Anchored Context Transfer (RACT) to coordinate learning by evaluating source-guided virtual updates under another context type”
- **framework.params** — “「注」正文未给出 CueBridge-WAM 总参数量；只报 512 prompt slots、3072-to-1024 动作投影、视频/动作 DiT 等模块结构，无可引用的总参数数字，故写未公开。”
- **perf.controlHz** — “the first 28 actions of each predicted chunk are executed at 30 Hz before requesting a new prediction.”
- **perf.benchmark** — “On RoboTwin, human-video conditioning achieves 56.0% success on tasks held out from post-training and 90.0% on seen tasks, without inference-time parameter updates.”
- **perf.benchmark** — “Aggregated across evaluated context types, unseen-task success reaches 58.3% , compared with 42.3% for language-conditioned OpenWAM-Alpha.”
- **openness.weights** — “「注」论文正文与官方入口（GitHub / Hugging Face）均未找到 CueBridge-WAM 自身代码仓库或权重页；检索亦未见官方发布，三项判 unknown（界面显示未见公开），非「未公开」。正文只声明 CC BY-NC-SA 4.0。”
- **released** — “「注」arXiv:2612.01901v1 [cs.RO] 首次提交 2026-12-01，按首次提交取 2026-12。”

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

### Depth-Anything-3（`depth-anything-3`）

- 论文：https://arxiv.org/abs/2511.10647
- 机构 / 发布：ByteDance Seed · 2025-11
- 框架：纯 Transformer：正文论证标准 DINO 编码器即可，无需架构特化；配 DPT 头（DualDPT + CameraHead），单一 depth-ray 预测目标，不需要 camera token + 无动作。输出深度图、射线图（可反解相机参数）、点图、表面法线、3D 高斯属性
- 参数量：DA3-Giant 1.10B（表内 1.130B 主干）/ Large 0.36B / Base 0.11B / Small 更小；Nested 版 1.40B　速度：未公开　训练数据：公开数据 + 自建 VisGeo 基准（HiRoom / ETH3D / DTU / 7Scenes / ScanNet++）
- 开源：权重 open / 代码 open / 数据 partial / 许可 混合：DA3-BASE / DA3-SMALL / DA3METRIC 为 Apache-2.0；DA3-GIANT / DA3-LARGE / Nested 为 CC BY-NC 4.0
- 来源：<https://arxiv.org/abs/2511.10647> · <https://github.com/ByteDance-Seed/Depth-Anything-3>

正文核对：
- **params** — “our much smaller DA3-Large (0.30B parameters) demonstrates remarkable efficiency”
- **params** — “it surpasses the prior SOTA VGGT (1.19B parameters) in five out of the ten settings”
- **backbone** — “a single plain transformer ( e.g. , vanilla DINO encoder) is sufficient as a backbone without architectural specialization”
- **compute** — “Training our DA3-Giant model requires 128 x H100 GPUs for approximately 10 days.”
- **benchmark** — “DA3-Giant 1.10B 80.3 95.9 48.4 91.2 94.1 99.4 28.5 86.8 85.0 98.1”
- **benchmark** — “DA3-Giant 1.10B 85.1 95.6 79.0 87.1 1.85 1.85 53.5 56.5 77.0 79.3”
- **benchmark** — “surpassing prior SOTA VGGT by an average of 35.7% in camera pose accuracy and 23.6% in geometric accuracy”
- **hzNote** — “DA3-Giant 900-1000 1.130B 0.050B 0.018B 37.6 FPS”
- **weights** — “官方仓库 ByteDance-Seed/Depth-Anything-3 的 model zoo 列出 HF depth-anything/DA3-GIANT-1.1（1.15B）、DA3-LARGE-1.1（0.35B）等权重，BASE/SMALL 为 Apache 2.0、GIANT/LARGE 为 CC BY-NC 4.0（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/ByteDance-Seed/Depth-Anything-3（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### DexIC（`dexic`）

- 论文：https://arxiv.org/abs/2612.01123
- 机构 / 发布：Meituan（美团）/ 清华大学 / 北京大学 / 北京工业大学 · 2026-12
- 框架：分组可微世界模型：归一化 MLP 预测根/身体/手指/物体状态增量，SO(3) 积分+四元数归一化 + 参考条件策略 πθ 输出身体与主动手指关节目标位置；可微前向运动学把表面几何梯度送到手指动作
- 参数量：未公开　速度：50 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.01123>

正文核对：
- **family** — “「注」论文写明 imagined rollouts backpropagate gradients through dynamics and FK to policy，以可微世界模型解析梯度训练控制器，符合运控定义；上层 GPT 技能编排不改变底层的可微控制训练。”
- **framework.backbone** — “A normalized multilayer perceptron (MLP) predicts state increments covering root motion, body and finger joint positions and velocities, and object pose and velocities.”
- **framework.actionHead** — “The policy outputs target positions for body and active finger joints, while object motion arises from simulated physical contact.”
- **framework.architecture** — “imagined rollouts backpropagate gradients through dynamics and FK to policy”
- **framework.architecture.rollout** — “Differentiating through F_phi and forward kinematics over imagined horizon L yields the short-horizon objective”
- **framework.params** — “「注」论文给出根/身体/手指/物体的状态维度与 G1 29+12、H2 29+32 动作维度，未报告世界模型与策略的参数量。”
- **perf.controlHz** — “The reference-conditioned policy a_t=pi_theta(o_t-H+1:t,g_t,c_o) runs at 50 Hz”
- **perf.benchmarks[0]** — “DexIC achieves 34/40 (85.0%) fixed-start and 93/120 (77.5%) RSI training completions, compared to 0/40 and 13/120 for PPO.”
- **perf.benchmarks[0].heldout** — “On held-out clips, DexIC generalizes to 6/10 (60.0%) fixed-start and 23/30 (76.7%) RSI completions”
- **perf.benchmarks[1]** — “boosts held-out lift completion nearly fourfold from 7/32 (21.9%) to 28/32 (87.5%)”
- **perf.benchmarks[2]** — “the policy achieves a 10/10 success rate, smoothly coordinating whole-body posture and bimanual arm closure”
- **openness.weights** — “「注」官方项目页只列视频与论文，未见权重下载（来源：官方仓库，非论文正文）”
- **openness.code** — “「注」官方项目页只列视频与论文，未见代码仓库（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」论文描述 4,881 条策划交互轨迹的整理流程，官方页面未放出该训练集。”
- **released** — “arXiv:2612.01123v1 [cs.RO] 01 Dec 2026”

### Dexify（`dexify`）

- 论文：https://arxiv.org/abs/2611.41056
- 机构 / 发布：Shanghai Jiao Tong University / Shanghai AI Laboratory / USTC / Zhejiang University · 2026-11
- 框架：策略 goal encoder/decoder MLP 2048-1024-512-256（goal latent 32）+ PointNet 物体点云编码（每点 MLP 64-128-128）；世界模型 MLP 3×2048（SiLU+LayerNorm）；critic MLP 256-128 + 在参考 PD 目标上加残差 Delta^h_t；双手镜像共享一个模块（单手 clip 也训练同一权重），参考重采样到 60 Hz 控制率下发
- 参数量：未公开　速度：60 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 open / 数据 open / 许可 MIT（代码）
- 来源：<https://arxiv.org/abs/2611.41056> · <https://github.com/sanbens/dexify>

正文核对：
- **framework.backbone** — “MLP 2048-1024-512-256; goal latent 32”
- **framework.actionHead** — “The policy outputs a residual on the reference PD target”
- **framework.architecture** — “One mirrored module serves both hands, letting single-hand clips train the same weights that bimanual clips use”
- **framework.params** — “「注」正文 Table 9 给出各网络隐层尺寸，但未报总参数量”
- **perf.controlHz** — “resampling it to the 60 Hz control rate”
- **benchmark** — “it converts 69.4% of its training clips and 51.0% of zero-shot clips with unseen objects into robot trajectories.”
- **family** — “「注」正文称 policy is trained by backpropagating through a differentiable world model、BPTT over H imagined steps，60 Hz 出 PD 目标，符合运控定义”
- **openness.code** — “Dexify's original code is licensed under the [MIT License](https://opensource.org/license/mit).（来源：官方仓库，非论文正文）”
- **openness.data** — “https://huggingface.co/datasets/sanbens/Dexify（来源：官方仓库，非论文正文）”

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

### DexVLG（`dexvlg`）

- 论文：https://arxiv.org/abs/2507.02747
- 机构 / 发布：北京智源研究院 / Galbot / 清华大学 / 北京大学 · 2025-07
- 框架：Uni3D 预训练点云编码器（ViT，23M–307M）+ MLP projector + Florence-2 LLM（Base 232M–Large 771M） + 与 LLM 共享 cross-attention 的 flow-matching 位姿去噪头；MLP pose decoder 输出手基座位姿与各指关节角
- 参数量：255M–1B 多规模消融，论文称 320M 为部件精度与效率的折中；正文亦称 billions of parameters　速度：未公开　训练数据：DexGraspNet 3.0：1.7 亿灵巧抓取位姿、17.4 万物体、部件级语义描述
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2507.02747> · <https://github.com/jiaweihe1996/DexVLG>

正文核对：
- **framework.backbone** — “We adopt the pretrained Uni3D [ 71 ] backbone, which has a ViT [ 14 ] -based architecture scaled from small (23M) to large (307M).”
- **framework.actionHead** — “the LLM will share the cross-attention with the flow-matching-based pose prediction head”
- **framework.architecture** — “DexVLG tasks a single-view point cloud observation and a language instruction as input, and outputs a grasp pose that satisfies the language instruction.”
- **framework.params** — “Our model size study (Table 6 ) shows that increasing parameters from 255M to 1B provides only marginal improvements”
- **trainingData** — “DexGraspNet 3.0 comprises 170 million dexterous grasps across 174k objects, making it the largest dexterous grasp dataset to date in terms o”
- **controlHz** — “The generated poses are filtered against safety constraints and executed with motion planning.”
- **benchmark** — “Suc uparrow 70.8 67.8 87.7”
- **benchmark** — “DexVLG achieves 80% success rate and 75% part accuracy with these simple objects.”
- **github** — “https://github.com/jiaweihe1996/DexVLG（来源：官方仓库，非论文正文）”
- **site** — “https://jiaweihe.com/dexvlg（来源：官方仓库，非论文正文）”
- **openness.code** — “- [ ] Release the training/inference code of DexVLG - [ ] Release model weights（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方仓库 TODO 里训练/推理代码与模型权重两项均未勾选，未见 HF 权重页，判 unknown。”
- **openness.data** — “「注」DexGraspNet 3.0 在 HF 未找到数据集页（仅搜到第三方 DexGraspNet2.0），判 unknown。”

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

### DiffGR00T（`diffgroot`）

- 论文：https://arxiv.org/abs/2611.32665
- 机构 / 发布：上海交通大学自动化系 · 2026-11
- 框架：GR00T N1.7 VLA（VLM backbone 冻结，1.64B）+ 冻结 SONIC 全身行为基础模型（29 维关节指令） + LoRA（rank 16, alpha=32）加在 attention/FFN 与 output projection；4 步 Euler 流匹配采样出 40 步 token chunk，前 20 步闭环执行
- 参数量：未公开　速度：50 Hz　训练数据：未公开
- 开源：权重 partial / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.32665> · <https://github.com/NVIDIA/Isaac-GR00T>

正文核对：
- **family** — “「注」论文用 learned action-conditioned world model 做 10 步 BPTT，执行损失经世界模型/SONIC/流采样器反传更新策略；世界模型只在训练期替代仿真器，推理期不用，但策略优化确靠其解析梯度，故归运控。”
- **framework.backbone** — “The VLA is initialized from GR00T N1.7 and fine-tuned on task demonstrations that carry recorded motion tokens”
- **framework.backbone.decoder** — “the frozen SONIC decoder maps the current token and proprioceptive history to 29 joint targets”
- **framework.actionHead** — “and the four-step flow-matching sampler to update only the VLA action head (via LoRA adapters and the output projection)”
- **framework.architecture** — “allowing execution gradients to propagate through the world model, the frozen SONIC decoder, and the flow-matching sampler directly into the VLA action head”
- **framework.params** — “LoRA is applied to the attention and feed-forward blocks and the output projection (rank 16, alpha=32 , 16.9M trainable parameters, 1.0% of the 1.64B-parameter model).”
- **perf.controlHz** — “At each 50 Hz control step, the frozen SONIC decoder maps the current token and proprioceptive history to 29 joint targets”
- **perf.benchmarks[0]** — “DiffGR00T improves average task success by 12.5 percentage points over the supervised base VLA (59.2% rightarrow 71.7%)”
- **openness.weights** — “Pre-trained GR00T N1.7 model weights and reference code（来源：官方仓库，非论文正文）”
- **openness.weights.scope** — “「注」上游 GR00T N1.7 权重开放，但论文中的 LoRA 动作头、世界模型与 critic 未见发布，故只判 partial。”
- **openness.code** — “「注」GitHub 检索无 DiffGR00T 官方仓库；论文仅引用上游 NVIDIA/Isaac-GR00T，未见本方法训练代码发布。”
- **openness.data** — “「注」训练用 HumanoidArena 演示与控制器激励回放，论文未给出数据集下载入口。”
- **released** — “arXiv:2611.32665v2 [cs.RO] 25 Nov 2026”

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

### DIRECT（`direct`）

- 论文：https://arxiv.org/abs/2612.22772
- 机构 / 发布：Northeastern University（美国东北大学） · 2026-12
- 框架：去噪 Transformer D_θ：双向 Transformer encoder（12 层、6 头、隐宽 768，窗口至多 500 帧），把带噪运动 x_τ、噪声级 τ 与文本条件 c 映射为逐帧特征；文本用冻结 LLM2Vec 编码；无 VLM 视觉主干 + 闭环本体感受动作头 A_ψ：4 层 MLP（隐宽 2048-1024-512-256），把逐帧特征 h_k 与归一化 10 帧本体感受历史拼接，输出可执行关节 PD 目标 a_k∈R^{n_q}，每个 50 Hz 控制步一次；一步部署时只跑一次去噪 Transformer + 动作头
- 参数量：未公开　速度：50 Hz　训练数据：BONES-SEED（142,220 段、约 288 小时；按 KIMODO split 并做 SONIC 关键词过滤后，Unitree G1 116,931 训练 / 6,587 测试序列；另有 SOMA 66 DoF 版本）；文本用 LLM2Vec 编码，训练时用冻结 TMR 做表征空间监督
- 开源：权重 open / 代码 open / 数据 partial / 许可 MIT（代码）；HF 权重 license: other；论文 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2612.22772> · <https://github.com/neu-3dvi/DIRECT>

正文核对：
- **released** — “arXiv:2612.22772v1 [cs.CV] 14 Dec 2026”
- **org** — “Northeastern University”
- **family** — “「注」判 MotionControl：DIRECT 以 SuperMimic 式可微世界模型 + 解析梯度（BPTT）训练文本驱动人形闭环控制器，部署时移除世界模型只留 50 Hz 动作头；按站内「可微世界模型驱动的运动控制」口径归 MotionControl，非自回归出动作的 WAM，也非纯策略 VLA。”
- **name** — “we introduce DIRECT , which eliminates the separate tracking policy altogether by training a direct text-driven humanoid controller in motion space as a motion diffusion model.”
- **framework.architecture** — “a denoising Transformer [ 13 ] that maps x_tau and c to per-frame features; a closed-loop proprioceptive action head that maps those features and humanoid observations to actions”
- **framework.architecture** — “and a differentiable world model [ 38 ] that executes those actions into a physically realized motion hatx_0”
- **framework.architecture** — “an MLP-based differentiable world model W_phi that maps actions to realized motion while allowing gradients to propagate back to the controller.”
- **framework.architecture** — “allowing closed-loop actions to be learned implicitly without a tracking policy or action demonstrations.”
- **framework.architecture** — “DIRECT trains a single composite denoiser instead of a kinematic generator and a separate RL-trained tracker”
- **framework.architecture** — “its complete run takes only 50k base and 1k post-training iterations on a single GPU”
- **framework.backbone** — “The denoising backbone D_theta is a bidirectional Transformer encoder [ 13 ] that maps noisy motion x_tau , noise level tau , and text conditioning c”
- **framework.backbone** — “text prompts are encoded with frozen LLM2Vec [ 1 ] .”
- **framework.actionHead** — “we concatenate h_k with a normalized, flattened history of proprioceptive observations o_leq k and pass them through an MLP action head A_psi”
- **framework.actionHead** — “to output executable joint PD targets a_kinmathbbR^n_q at each 50 Hz control step”
- **framework.params** — “The denoising Transformer D_theta has 12 layers, 6 heads, and hidden width 768 over windows up to 500 frames”
- **framework.params** — “the action head A_psi is a 4-layer MLP with hidden widths 2048, 1024, 512, and 256 conditioned on 10 past proprioceptive frames.”
- **framework.params** — “「注」正文给出网络结构超参但未报告总参数量；世界模型为 MLP 型可微世界模型，params 如实写未公开。”
- **perf.controlHz** — “the denoising Transformer runs once per motion window, while the lightweight proprioceptive action head executes closed-loop control at 50 Hz.”
- **perf.controlHz** — “Running at 50 Hz onboard, DIRECT generalizes cleanly across different motion types, executing diverse text-conditioned behaviors smoothly and stably.”
- **perf.hzNote** — “Joint PD targets are executed at 50 Hz with four physics substeps per step.”
- **perf.hzNote** — “At inference, we evaluate both 10-step base sampling and one-step Motion RDM generation.”
- **perf.hzNote** — “「注」50 Hz 为动作头闭环控制率（仿真每步 4 个物理子步，真机零样本 onboard 50 Hz）；一步生成时每运动窗口只跑一次去噪 Transformer，世界模型部署时移除。正文未报单次推理延迟、重规划间隔或推理硬件。”
- **benchmark** — “one-step DIRECT substantially outperforms the action-space baseline UniPhys and surpasses KIMODO + SONIC across train-only”
- **benchmark** — “(156.6 vs. 205.4 FID; 72.7% vs. 58.5% whole-set R@3)”
- **benchmark** — “held-out evaluators (92.0% vs. 88.3% full-data and 87.3% vs. 86.2% test-only R@3)”
- **benchmark** — “one-step DIRECT + Motion RDM outperforms both UniPhys ∗ variants by over 24 percentage points in R@3 (92.0% vs. 67.8% and 59.3%)”
- **benchmark** — “In Table 4 , DIRECT achieves a success rate of 99.3% and tracking reward of 0.900 at the reported precision.”
- **benchmark** — “Local pose tracking is more accurate than SONIC: MPJPE decreases from 28.7 to 21.0 mm and joint-angle error decreases from 0.100 to 0.049 rad.”
- **benchmark** — “DIRECT intentionally excludes global root coordinates and reference-tracking error terms from its proprioceptive observations”
- **benchmark** — “it exhibits larger open-loop global root drift (g-MPJPE and root position) than SONIC while achieving substantially lower local pose and joint errors.”
- **benchmark** — “receiving 51% of votes for text–motion alignment and 50% for motion quality”
- **benchmark** — “compared with 43% and 41% for KIMODO + SONIC and 6% and 9% for UniPhys ∗ (state–action).”
- **benchmark** — “lifting R@3 from 76.8% to 93.7% and cutting FID unit by more than half (0.466 to 0.197 and 0.201 ).”
- **benchmark** — “one-step DIRECT + Motion RDM also surpasses two-stage KIMODO + SOMA tracker on R@1/2/3 ( 93.7% vs. 92.9% R@3) and MM-Dist while closely matching it on FID unit (0.201 vs. 0.196)”
- **benchmark** — “Notably, Motion RDM further improves motion smoothness, achieving the lowest floating ( 0.03 mm) and lowering jerk from 90.2 to 71.5 m/s 3”
- **perf.deployment** — “Trained on a single GPU, one-step DIRECT outperforms two-stage KIMODO + SONIC and action-space UniPhys on BONES-SEED across held-out evaluators”
- **perf.deployment** — “deploys zero-shot to a real Unitree G1 humanoid, and extends naturally to the physics-based SOMA character.”
- **training.data** — “It contains 142,220 motion clips, including mirrored sequences, spanning approximately 288 hours, and provides both SOMA and G1 formats.”
- **training.data** — “After filtering and preprocessing, our G1 dataset contains 116,931 training sequences and 6,587 test sequences, and we evaluate the entire retained test set.”
- **training.compute** — “We train on a single NVIDIA RTX PRO 6000 Blackwell GPU using the Adam optimizer [ 34 ] with batch size 64 for the controller”
- **training.compute** — “2,048 eight-step windows for the world model W_phi , and 32-frame truncated BPTT”
- **training.compute** — “The full 50k base and 1k post-training run uses approximately 1.7 EFLOPs on one GPU, compared with roughly 2,000 EFLOPs for KIMODO + SONIC based on their published training setups.”
- **training.compute** — “We collect training rollouts in 4,096 parallel environments.”
- **openness.weights** — “This repository contains the trained DIRECT checkpoints and the frozen assets used for training and evaluation.（来源：官方模型卡，非论文正文）”
- **openness.weights** — “checkpoints/direct_motion_rdm.pt: DIRECT + Motion RDM, 1-step generation (denoiser only; no world model at inference).（来源：官方模型卡，非论文正文）”
- **openness.code** — “The code is released under the MIT License (`LICENSE`); the licenses of the reused code are in `LICENSES/`.（来源：官方仓库，非论文正文）”
- **openness.code** — “bash tools/download_weights.sh # models, evaluators, prompt vectors, Motion RDM reference -> checkpoints/, data/（来源：官方仓库，非论文正文）”
- **openness.data** — “The models are trained on BONES-SEED (Bones Studio); the motion data is not redistributed here.（来源：官方模型卡，非论文正文）”
- **openness.data** — “「注」BONES-SEED 为公开数据集（Hugging Face gated，需接受条款），作者不重分发 motion 数据；官方 HF 另发 prompt 向量、TMR evaluator 与 Motion RDM reference，data 判 partial。”
- **license** — “MIT License Copyright (c) 2026 Zichong Meng, Zeyu Han and Huaizu Jiang（来源：官方仓库，非论文正文）”
- **license** — “arXiv.org perpetual non-exclusive license”
- **links.paper** — “https://arxiv.org/abs/2612.22772”
- **links.github** — “https://github.com/neu-3dvi/DIRECT”
- **links.site** — “https://neu-3dvi.github.io/DIRECT/”
- **links.hf** — “https://huggingface.co/cr8br0ze/DIRECT”
- **decision** — “「注」收录判定：DIRECT 是具名文本驱动人形控制器（去噪 Transformer + 闭环本体感受动作头 + 可微世界模型），有自身架构与 BONES-SEED/真机成绩，属模型发布，归 MotionControl；非纯方法改进或分析论文。”
- **evidence** — “「注」arXiv HTML 正文完整抓取（86,656 字符），所有数字均可在 data/cache/2612.22772.full.txt 逐字复核；真机 Unitree G1 仅 4 段定性 rollout，未报成功率；参数总量与推理延迟正文未报，confidence 记 medium。”

### DiscoFlow（`discoflow`）

- 论文：https://arxiv.org/abs/2612.10500
- 机构 / 发布：KAIST（韩国科学技术院） · 2026-12
- 框架：ResNet-18 视觉编码器构建源潜变量 z0；流网络为 Transformer（dim 512、4 层、4 头），对 C 个组件 token 加 1 个全局 token 做联合注意力；流匹配器用 OT-CFM，conditioning-free，无 VLM 主干与语言条件 + 动作编码器-解码器（dim 512、2 层、4 头）：action encoder E 把各组件低维动作块编码成目标潜变量 z1，共享解码器 D 把预测的 ẑ1 解码为动作块；训练期另有私有解码器 Dc 保证单组件动作可恢复，推理时不用；无 AdaLN/FiLM/cross-attention
- 参数量：27.14 M（论文 Table II，AV-ALOHA）　速度：20 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.10500>

正文核对：
- **released** — “[Submitted on 7 Dec 2026]”
- **released** — “arXiv:2612.10500v1 [cs.RO] for this version”
- **org** — “KAIST”
- **framework.architecture** — “we introduce DiscoFlow, a disentangled component flow matching framework with relational flow alignment for bimanual manipulation.”
- **framework.architecture** — “which penalizes disagreement between the component flows during transport, with no additional coordination module or extra training stage.”
- **framework.backbone** — “For visual encoding, we extract features with ResNet-18 [45] to construct the source latent z0.”
- **framework.backbone** — “Flow network (512, 4, 4)”
- **framework.actionHead** — “Action encoder-decoder (512, 2, 4)”
- **framework.actionHead** — “decoded into action predictions via a shared decoder”
- **framework.architecture** — “DiscoFlow therefore produces one prediction per observation”
- **framework.params** — “DiscoFlow attains both the fewest parameters (27.14 M)”
- **perf.controlHz** — “each predicted chunk is executed at 20 Hz.”
- **hzNote** — “The recorded streams are downsampled to 20 Hz for training to match the control rate.”
- **hzNote** — “DiscoFlow runs at 0.3190 ms per action chunk”
- **benchmark** — “reaching 92.8% on AV-ALOHA, 73.6% on Tabletop-Sim, 73.3% on BiGym”
- **benchmark** — “73.3% on BiGym, and 85.0% on”
- **benchmark** — “It outperforms the strongest VLA baseline (TwinVLA, 59.4% success rate) by 14.2 pp.”
- **links.site** — “https://cosdeneb.github.io/discoflow/”
- **code** — “Code coming soon（来源：官方仓库，非论文正文）”
- **weights** — “「注」论文正文与官方项目页均未见 HF 模型页或 checkpoint 下载入口，外部检索亦未见官方权重发布，weights 判 unknown”
- **data** — “「注」仿真用公开 AV-ALOHA / Tabletop-Sim / BiGym 基准，真机每任务 50 条遥操作示教未见发布入口，data 判 unknown”
- **family** — “「注」DiscoFlow 是无 VLM 主干、无语言条件的纯视-动流匹配策略；按站内先例（chain-of-action）归入 VLA 动作策略箱，而非 WAM（不预测未来视觉状态）”
- **evidence** — “「注」arXiv HTML/ar5iv 均只返回摘要页，extract.mjs 仅得摘要；正文引文取自 arXiv PDF 逐字原文并回灌 data/cache/2612.10500.full.txt，参数/延迟/成绩均在 PDF 正文 Table I-II 可复核”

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

### DreamDojo（`dreamdojo`）

- 论文：https://arxiv.org/abs/2602.06949
- 机构 / 发布：NVIDIA · 2026-02
- 框架：以 Cosmos-Predict2.5 初始化；学生模型为自回归视频扩散，另配连续 latent action 模型做统一动作代理（信息瓶颈设计解耦动作） + 无动作输出。给定动作（latent action）预测未来视频帧，分辨率 640x480、horizon 任意；下游用外部 value model 对动作提案打分
- 参数量：2B 与 14B 两个变体　速度：未公开　训练数据：DreamDojo-HV：44k 小时第一视角人类视频；与 In-lab、EgoDex、DROID 等混合
- 开源：权重 open / 代码 open / 数据 partial / 许可 NVIDIA Open Model License（权重）/ Apache-2.0（代码）
- 来源：<https://arxiv.org/abs/2602.06949> · <https://github.com/NVIDIA/DreamDojo>

正文核对：
- **params** — “We present two variants of DreamDojo : a 2B model and a 14B model.”
- **compute** — “Both models are pretrained for 140k steps with an effective batch size of 1024 using 256 NVIDIA H100 GPUs.”
- **trainingData** — “DreamDojo-HV (Human Videos), which comprises 44k hours of video sequences, surpassing the datasets used in prior works by several orders of magnitude.”
- **backbone** — “The world model is initialized from Cosmos-Predict2.5 ( Ali et al., 2025 )”
- **actionHead** — “we introduce continuous latent actions as unified proxy actions, enhancing interaction knowledge transfer from unlabeled videos.”
- **benchmark** — “has a strong linear correlation with real-world success rate (Pearson r =0.995) and maintains a highly consistent ranking (MMRV=0.003)”
- **benchmark** — “our approach improves the success rate by 17% over the best model checkpoint”
- **hzNote** — “pipeline that accelerates DreamDojo to a real-time speed of 10.81 FPS and further improves context consistency.”
- **weights** — “DreamDojo 权重发布在 HF nvidia/DreamDojo（license: nvidia-open-model-license），代码仓库 NVIDIA/DreamDojo 为 Apache-2.0，README 记录 2026/02/18 发布预训练与蒸馏 checkpoint（来源：官方仓库/模型卡，非论文正文）”
- **links.github** — “https://github.com/NVIDIA/DreamDojo（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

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

### DreamPulse（`dreampulse`）

- 论文：https://arxiv.org/abs/2612.01440
- 机构 / 发布：清华大学 / 山东大学 · 2026-12
- 框架：共享因果 diffusion transformer（DiT）联合建模事件残差、动作块与终帧 RGB；训练用 RGB 关键帧 + 事件监督，推理仅 RGB 输入（沿用预训练骨干权重并新初始化 DreamPulse 模态层） + PulseRollout 与动作 latent 联合去噪事件 latent，不渲染未来图像；每个 24 动作块用 192 个 event token 表示中间运动，10 步去噪
- 参数量：未公开　速度：15 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文正文）
- 来源：<https://arxiv.org/abs/2612.01440>

正文核对：
- **framework.backbone** — “a slow–fast event-residual world action model that learns multi-rate dynamics from RGB keyframes and event supervision while retaining RGB-only visual input at inference”
- **framework.backbone** — “In the Event Residual Dynamics module, a shared causal diffusion transformer jointly models event residuals, actions, and a terminal RGB state.”
- **framework.actionHead** — “At deployment, PulseRollout jointly denoises event and action latents without rendering future images.”
- **framework.actionHead** — “For each 24-action chunk, 192 event tokens represent the intervening motion during training and inference.”
- **framework.architecture** — “A 1.77M-parameter event encoder–decoder compresses polarity-separated temporal windows into intermediate dynamics targets”
- **framework.architecture** — “During training, EventBridge aligns a summary of each chunk’s predicted residuals with the difference between its final and initial RGB features.”
- **framework.params** — “「注」正文只给事件编解码器 1.77M 参数；共享 DiT 与动作主干沿用预训练权重、未报总参数，故主干参数写未公开。”
- **perf.controlHz** — “The client executes 24 commands at 15 Hz, covering 1.6 s of commanded motion before the next chunk.”
- **perf.benchmark** — “On LIBERO-Plus, DreamPulse achieves 84.6% success under lighting changes and 79.6% overall.”
- **perf.benchmark** — “Under normal lighting, DreamPulse completes the physical pick-and-place task in all 20 trials.”
- **openness.weights** — “「注」论文正文与官方入口（GitHub / Hugging Face）均未见 DreamPulse 代码仓库或权重页；检索亦未找到官方发布，三项判 unknown（界面显示未见公开）。”
- **released** — “「注」arXiv:2612.01440v2 [cs.AI] 首次提交 v1 为 2026-12-01，取 2026-12。”

### DreamVLA（`dreamvla`）

- 论文：https://arxiv.org/abs/2507.04447
- 机构 / 发布：Galbot / 清华大学 / 北京大学 / UIUC 等 · 2025-07
- 框架：MAE 预训练 ViT-B 视觉编码器 + Perceiver Resampler + GPT-2 Medium 语言基座（24 层/16 头/hidden 1024，约 345M） + DiT-B 扩散 Transformer 动作解码器（action token 1024；2 步 / 10 步动作 chunk）
- 参数量：未公开　速度：11 Hz　训练数据：CALVIN（4 个环境，每环境 >6 小时遥操作数据）+ 真机多任务数据；LIBERO 微调
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0（代码）
- 来源：<https://arxiv.org/abs/2507.04447> · <https://github.com/Zhangwenyao1/DreamVLA>

正文核对：
- **framework.backbone** — “GPT-2 Medium is a 24-layer, 16-head Transformer decoder with a hidden size of 1,024 and a total of approximately 345 million parameters.”
- **framework.backbone** — “The visual backbone is initialized with a ViT-B model pre-trained using MAE [ 104 ]”
- **framework.actionHead** — “we adopt a diffusion-based Transformer architecture, DiT-B [ 115 ] , as our action decoder”
- **framework.architecture** — “we adopt a block-wise structured attention mechanism that masks their mutual attention, preventing information leakage and keeping each representation clean and disentangled”
- **framework.params** — “「注」正文只给语言基座 345M 与 ViT-B/DiT-B 配置，未给 DreamVLA 总参数量，判未公开。”
- **controlHz** — “At inference time, no explicit image decoding is required, and the system runs at 11 Hz.”
- **benchmark** — “DreamVLA 98.2 94.6 89.5 83.4 78.1 4.44”
- **benchmark** — “DreamVLA achieves 76.7% success rate on real robot tasks and 4.44 average length on the CALVIN ABC-D benchmarks.”
- **github** — “git clone https://github.com/Zhangwenyao1/DreamVLA（来源：官方仓库，非论文正文）”
- **hf** — “https://huggingface.co/WenyaoZhang/DreamVLA（来源：官方仓库，非论文正文）”
- **openness.weights** — “dreamvla_dynamic_depth_semantic.pth（来源：官方仓库，非论文正文）”
- **openness.code** — “This repository's code is based on the [Seer](https://github.com/OpenRobotLab/Seer/tree/main).（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」训练用 CALVIN/LIBERO 为公开 benchmark，官方仓库只见 Data License 徽章与代码发布，未见官方数据集下载页；HF 上 dreamvla_il_data 非官方，判 unknown。”

### DreamZero（`dreamzero`）

- 论文：https://arxiv.org/abs/2602.15922
- 机构 / 发布：NVIDIA（GEAR Lab） · 2026-02
- 框架：预训练 image-to-video 扩散主干 Wan2.1-I2V-14B（官方仓库口径），外加 VAE、文本编码器、状态编码器 + 与视频共享同一 DiT、用 flow matching 联合去噪，动作经独立的 action encoder/decoder 出 chunk；DreamZero-Flash 把视频与动作的去噪时间表解耦
- 参数量：14B　速度：7 Hz　训练数据：AgiBot G1 约 500 小时遥操作数据（22 个环境，重多样性而非重复演示）+ DROID（Franka）；跨本体/少样本适配只用 10-20 分钟视频或 30 分钟 play data
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache-2.0（官方仓库）
- 来源：<https://arxiv.org/abs/2602.15922> · <https://github.com/dreamzero0/dreamzero>

正文核对：
- **params** — “we enable a 14B autoregressive video diffusion model to perform real-time closed-loop control at 7Hz”
- **backbone** — “we present DreamZero , a 14B robot foundation model built upon a pretrained image-to-video diffusion backbone ( Team Wan, 2025 )”
- **actionHead** — “These are processed by an autoregressive DiT backbone using flow matching, which jointly predicts future video frames and actions through separate decoders.”
- **architecture** — “we train a single end-to-end model that jointly denoises video and action with a shared objective, ensuring deep integration between modalities.”
- **hz** — “achieve a 38× inference speedup without degrading performance, enabling DreamZero to generate action chunks at approximately 7Hz”
- **latency** — “A naive implementation of DreamZero on a single GPU requires approximately 5.7 seconds per action chunk”
- **trainingData** — “Using AgiBot G1, we collect approximately 500 hours of teleoperation data across 22 unique environments”
- **benchmark** — “achieving 62.2% average task progress—over 2 x higher than the best pretrained VLA baseline (27.4%)”
- **benchmark** — “DreamZero reaches 39.5% on average—with strong performance on tasks like “Remove Hat from Mannequin” (85.7%) and “Shake Hands” (59.2%)”
- **benchmark** — “(31% task progress, 12.5% success rate for GR00T N1.6 and 33% task progress, 7.5% success rate for pi_0.5 )”
- **benchmark** — “DreamZero significantly outperforms (49% task progress, 22.5% success rate)”
- **benchmark** — “Robot-to-robot transfer yields the largest gain (38.3% rightarrow 55.4%), likely due to the narrower embodiment gap”
- **openness** — “We open-source our model weights, inference code, and code to run publicly available real-world (RoboArena) and simulation benchmarks (PolaRiS and Genie Sim 3.0)”
- **openness** — “Released DreamZero-AgiBot checkpoint and post-training code for efficient few-shot adaptation.（来源：官方仓库，非论文正文）”
- **license** — “This project is licensed under the Apache License 2.0.（来源：官方仓库，非论文正文）”
- **released** — “Submitted on 17 Feb 2026（来源：arXiv 摘要页，非论文正文）”
- **benchmark** — “DreamZero also significantly outperforms pretrained VLA baselines (39.5% vs. 16.3%)”
- **benchmark** — “On AgiBot G1, from-scratch VLAs achieve near-zero task progress ( <1% )”
- **benchmark** — “Human-to-robot transfer also improves performance (38.3% rightarrow 54.3%)”

### DriveRSI（`driversi`）

- 论文：https://arxiv.org/abs/2612.22613
- 机构 / 发布：The University of Hong Kong / University of Science and Technology of China / Fudan University · 2026-12
- 框架：MoT 单 WAM：30 个 block，policy/simulator/evaluator 各持独立 Transformer 权重，共享 24 头×128 维联合注意力空间与 Wan2.2 VAE 编码器；simulator 7.18B 由 Wan2.2-TI2V-5B（NAVSIM 微调）初始化，policy 1.76B、evaluator 0.82B 由其 block 初始化；导航指令 UMT5 编码、自车状态 MLP + policy 以 flow matching 10 步 Euler 生成 4 s 轨迹（8 个 2 Hz 航点 (Δx,Δy,Δψ)）；simulator 以 5 步 flow matching 想象前视相机 VAE latent；evaluator 6 个打分头预测 NAVSIM 六项子分（NC/DAC/TTC/EP/DDC/C）；推理只生成动作、不解码视频
- 参数量：9.9B 总参数（simulator 7.18B + policy 1.76B + evaluator 0.82B + 共享条件编码器 0.14B）；policy LoRA rank 16（31.5M 参数）　速度：4 Hz　训练数据：NAVSIM navtrain 103,288 场景（navtest 12,146 评测）；另用 SimScale 合成场景（由 navtrain 日志生成、与 navtest/navhard 无重叠）；HUGSIM prechallenge345 零样本闭环评测
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache-2.0（代码，官方仓库）；checkpoint 为非商业研究许可（HF 模型卡）
- 来源：<https://arxiv.org/abs/2612.22613> · <https://github.com/DriveRSI/DriveRSI>

正文核对：
- **released** — “arXiv:2612.22613v1 [cs.CV] 14 Dec 2026”
- **org** — “Affiliation: The University of Hong Kong”
- **org** — “Affiliation: University of Science and Technology of China”
- **org** — “Affiliation: Fudan University”
- **family** — “「注」DriveRSI 为驾驶世界动作模型（单 WAM 同时输出自车轨迹与未来相机 latent），归 WAM。”
- **framework.backbone** — “DriveRSI adopts a mixture-of-transformers (MoT) architecture [ 36 ] , where the three roles have their own Transformer weights and share a VAE encoder [ 57 ] .”
- **framework.backbone** — “The simulator’s weights (7.18B parameters) start from a Wan2.2-TI2V-5B [ 57 ] model fine-tuned on NAVSIM [ 54 ]”
- **framework.backbone** — “Each of the 30 blocks applies AdaLN conditioned on the noise level, a masked joint self-attention, cross-attention layers that attend to the ego state and the navigation command”
- **framework.backbone** — “the joint self-attention, each role projects its tokens with its own query, key and value weights into one shared attention space of 24 heads of 128 dimensions.”
- **framework.backbone** — “The navigation command is encoded by UMT5 [ 7 ] and the ego state (speed, acceleration and the past four poses) by an MLP.”
- **framework.actionHead** — “Actions and future video are generated via flow matching [ 39 ]”
- **framework.actionHead** — “The model takes the front-view camera image as its observation and outputs a 4 s trajectory of eight waypoints at 2 Hz”
- **framework.actionHead** — “using 10 steps for actions and 5 for video.”
- **framework.architecture** — “DriveRSI improves itself iteratively through a failure-set-driven two-step process: Failure Mining and Joint Post-Training .”
- **framework.architecture** — “it first probes the model on the training scenes and collects those on which it still fails, and then post-trains the policy on these scenes with Group Relative Policy Optimization”
- **framework.architecture** — “(i) Actions do not attend to the future : the policy requires no imagined future, and single-trajectory inference generates no video.”
- **framework.architecture** — “(ii) The future attends to the action : the simulator is action-conditioned and predicts the future that each trajectory leads to.”
- **framework.architecture** — “(iii) Value tokens attend to all tokens : in every layer, the evaluator attends to the action and video tokens and evaluates a trajectory together with the future it leads to.”
- **framework.params** — “The simulator, the policy and the evaluator have 7.18B, 1.76B and 0.82B parameters.”
- **framework.params** — “with the shared condition encoders (0.14B), the model has 9.9B parameters in total.”
- **framework.params** — “The policy’s LoRA has rank 16 and alpha=32 on all attention projections of the policy’s weights (31.5M parameters)”
- **training.data** — “On NAVSIM [ 9 , 4 ] , we train on navtrain (103,288 scenes) and test on navtest (12,146 scenes), reporting PDMS (v1) and EPDMS (v2)”
- **training.data** — “the final model is also trained on the planner-based synthetic scenes of SimScale [ 58 ] , which are generated from navtrain logs and share no log with navtest or navhard”
- **training.compute** — “All training runs on 8 GPUs with 80 GB of memory each; pre-training takes about 32 hours and each post-training round about half a day to a day.”
- **training.compute** — “In the first stage (16k steps), the WAM, AC-WM and VM modes are mixed”
- **training.compute** — “In the second stage (2k steps)”
- **perf.controlHz** — “Every 0.25 s, HUGSIM renders the camera images, which we resize to the NAVSIM resolution”
- **perf.controlHz** — “the model receives them together with the ego state and the navigation command, and outputs a 4 s trajectory, which HUGSIM’s controller tracks until the next step.”
- **perf.hzNote** — “Every 0.25 s, HUGSIM renders the camera images, which we resize to the NAVSIM resolution”
- **perf.latencyMs** — “On one A100 GPU with batch size 1 and bfloat16 precision, the model takes 0.65 s per plan with the single trajectory, which generates only the action, and 1.9 s with best-of-8”
- **perf.benchmark** — “DriveRSI 98.6 99.2 96.1 100.0 86.1 92.0”
- **perf.benchmark** — “DriveRSI-Scale 98.6 99.3 96.1 100.0 86.4 92.1”
- **perf.benchmark** — “DriveRSI-Scale (best-of-8) 98.6 99.4 96.1 100.0 86.6 92.2”
- **perf.benchmark** — “DriveRSI Ours 91.7 36.4”
- **perf.benchmark** — “DriveRSI-Scale Ours 91.8 40.1”
- **perf.benchmark** — “DriveRSI 38.8 82.0 54.6 19.1 10.1 50.2”
- **perf.benchmark** — “DriveRSI-Scale 45.1 87.3 66.4 24.8 9.4 55.1”
- **openness.weights** — “Checkpoints of DriveRSI: Recursive Self-Improvement of World Action Models for End-to-end Autonomous Driving.（来源：官方模型卡，非论文正文）”
- **openness.weights** — “「注」2026-12-18 检索：HF 模型页 DriveRSI/DriveRSI 提供 6 个 .pt checkpoint 与 video_init/（非商业研究许可），weights 记 open。”
- **openness.code** — “The code is released under the Apache License 2.0.（来源：官方模型卡，非论文正文）”
- **openness.code** — “「注」官方仓库 DriveRSI/DriveRSI 含训练/评测代码与 Apache-2.0 LICENSE，code 记 open。”
- **openness.data** — “「注」训练用 NAVSIM navtrain/navtest 与 SimScale 合成场景（公开/第三方数据，作者仅提供处理脚本与 SIMSCALE_DATA 接口，未随仓库发布数据包）；data 记 partial。”
- **openness.license** — “「注」代码为 Apache-2.0（官方仓库）；checkpoint 为非商业研究许可（HF 模型卡 license_name: non-commercial-research）。”
- **links.github** — “https://github.com/DriveRSI/DriveRSI（来源：官方仓库，非论文正文）”
- **links.hf** — “https://huggingface.co/DriveRSI/DriveRSI（来源：官方模型卡，非论文正文）”
- **links.site** — “https://driversi.github.io/（来源：官方项目页，非论文正文）”
- **decision** — “「注」收录：具名系统 DriveRSI，有自建 MoT WAM 架构（policy/simulator/evaluator 三角色，9.9B）与 NAVSIM/HUGSIM 成绩及开放权重；非在现成 checkpoint 上做自改进的纯方法论文。”

### DuplexWAM（`duplexwam`）

- 论文：https://arxiv.org/abs/2612.20826
- 机构 / 发布：香港科技大学 / 清华深圳国际研究生院 / 上海交大 / 浙江大学 / KlingAI Research · 2026-12
- 框架：Fast-WAM-J 联合视频-动作 MoT：VideoDiT 为 Wan2.2-5B DiT（30 层，width 3072，FFN 14336）；ActionDiT 为 1B Transformer（30 层，width 1024，FFN 4096）；MemoryDiT 复制 VideoDiT 架构与权重但独立参数（无输出头，τ=0）；三视角拼成 384×320 mosaic 经 Wan2.2 VAE（48 通道，4× 时间、16× 空间）编码；冻结 T5 文本编码器 + Qwen3.8-27B 生成 head-view 描述 + ActionDiT 以流匹配与 VideoDiT 联合去噪：32 步动作块（14-D 关节位置），10 步去噪后执行前 24 步；三专家每层做掩码联合注意力，MemoryDiT 的 K/V 每重规划步算一次并在 10 次去噪间复用
- 参数量：未公开　速度：15 Hz　训练数据：RMBench 9 任务 × 50 条示教（5 个 M(1) + 4 个 M(n)，RoboTwin 2.0 的 ALOHA-AgileX 14-D 双臂）；真机 AgileX Piper 每任务 21 条 30 Hz 遥操作示教微调；关键帧描述由 Qwen3.8-27B 生成（训练离线、测试在线异步）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license（论文）
- 来源：<https://arxiv.org/abs/2612.20826>

正文核对：
- **released** — “arXiv:2612.20826v1 [cs.RO] 13 Dec 2026”
- **org** — “Affiliation: The Hong Kong University of Science and Technology”
- **org** — “KlingAI Research”
- **family** — “「注」具名 WAM：VideoDiT+MemoryDiT+ActionDiT 联合预测未来视频与动作并闭环控制，归 WAM”
- **decision** — “「注」收录：具名模型 DuplexWAM，有自身架构（独立记忆专家+有界多模态记忆+缓存 K/V）与 RMBench/真机成绩；非纯方法改进/综述/benchmark”
- **framework.architecture** — “We present DuplexWAM , a temporal-duplex WAM that decouples the dynamic present stream and static historical stream across two video experts”
- **framework.architecture** — “MemoryDiT provides a separate set of parameters for encoding historical inputs while retaining the representation learned by the video backbone.”
- **framework.architecture** — “Using slot-indexed 3D RoPE on a bounded timeline, MemoryDiT encodes full-resolution first and recent reference frames alongside up to K intermediate keyframes”
- **framework.architecture** — “MemoryDiT runs only once per replanning step and reuses its cached keys and values across all 10 joint denoising passes”
- **framework.backbone** — “VideoDiT is the Wan2.2-5B diffusion transformer [ 36 ] , and ActionDiT is a 1B transformer with matching depth and attention geometry.”
- **framework.backbone** — “MemoryDiT copies VideoDiT’s architecture and weights, including its patch and text embeddings, but omits the output head.”
- **framework.backbone** — “VideoDiT Wan2.2-5B DiT: 30 layers, width 3072, FFN 14336”
- **framework.backbone** — “ActionDiT 30 layers, width 1024, FFN 4096”
- **framework.backbone** — “The three camera views are arranged in a fixed mosaic and encoded by the Wan2.2 VAE; VideoDiT processes the clean current latent frame and eight noisy future latent frames”
- **framework.backbone** — “Descriptor T5, 16 tokens; Qwen3.8-27B head-view captions at training and test time”
- **framework.actionHead** — “We jointly train video and action prediction with flow matching [ 20 , 24 ] .”
- **framework.actionHead** — “computes MemoryDiT’s keys and values once, and jointly denoises the future video and 32-action chunk in 10 steps before executing the first 24 actions.”
- **framework.actionHead** — “Action / state 14-D joint positions”
- **framework.params** — “「注」正文未给总参数量：VideoDiT 为 Wan2.2-5B、ActionDiT 为 1B、MemoryDiT 复制 VideoDiT（约 5B）；params 记组件规模，不估算总参”
- **training.data** — “We train a single multi-task policy across all nine tasks and evaluate over 100 trials per task (900 total) in the clean setting with seen instructions”
- **training.data** — “For each task, we collect 21 teleoperated demonstrations at 30 Hz and fine-tune our nine-task RMBench checkpoint”
- **training.compute** — “DuplexWAM uses K=16 compressed keyframes and updates all three experts with AdamW on eight GPUs (5% linear warm-up, cosine decay, 20 epochs).”
- **training.compute** — “8 GPUs, bf16, DeepSpeed ZeRO-1”
- **perf.controlHz** — “We use a head camera and two wrist cameras, with H=32 and H_e=24 at 15 Hz, giving a replanning interval of 1.6 s.”
- **perf.hzNote** — “「注」15 Hz 为动作块执行/闭环重规划频率（H_e=24，间隔 1.6 s；每 chunk 32 步执行前 24 步）；单 GPU 重规划中位延迟 1.18 s；真机遥操作采集 30 Hz 非控制频率”
- **perf.hzNote** — “DuplexWAM (ours, K=16 ) 1,264 1 M + 10 V+A 1.18 s”
- **perf.hzNote** — “median wall-clock replanning latency on a single GPU”
- **perf.benchmarks[0]** — “On RMBench, a single co-trained DuplexWAM policy reaches 72.6% Avg-9 and ranks first on eight of nine tasks”
- **perf.benchmarks[0]** — “A single nine-task DuplexWAM policy reaches 72.6% Avg-9, outperforming the strongest official baseline Mem-0 (42.0%) by 30.6 percentage points”
- **perf.benchmarks[0]** — “On single-item tasks M(1) , its 87.0% average exceeds Mem-0 (52.8%)”
- **perf.benchmarks[1]** — “DuplexWAM succeeds in 18/20 and 16/20 trials, reaching 85.0% overall.”
- **perf.benchmarks[1]** — “all policies are fine-tuned on the same 21 demonstrations per task.”
- **openness.weights** — “「注」项目页 Code 按钮 href=# 占位；GitHub 仅项目页仓库 Duplex-WAM/duplex-wam.github.io，HF 搜索为空；论文与官方入口均未见权重，记 unknown（未见公开）”
- **openness.code** — “「注」项目页 Code 按钮为占位 #，未指向代码仓库；GitHub 仅见项目页仓库，未见训练/推理代码；code 记 unknown（未见公开）”
- **openness.data** — “「注」使用 RMBench 仿真示教与自采真机 21 条/任务示教，均未发布数据包；data 记 unknown（未见公开）”
- **openness.code** — “Code 按钮 href=# 占位，未指向仓库；项目页无 GitHub/HF 链接（来源：官方项目页，非论文正文）”
- **openness.license** — “License: arXiv.org perpetual non-exclusive license”
- **links.site** — “Project Page: https://duplex-wam.github.io/”

### DynaFlow+（`dynaflow-plus`）

- 论文：https://arxiv.org/abs/2612.22298
- 机构 / 发布：KAIST / Georgia Institute of Technology · 2026-12
- 框架：未公开 + action-chunking 策略 π_θ 每 H=5 控制步输出 H 个动作（PD 关节目标），经 H 步可微动力学 F 滚动为运动状态并反传；流匹配速度场由 u_θ=(X̂_1−X_t)/(1−t) 还原
- 参数量：未公开　速度：50 Hz　训练数据：BONES-SEED（264 h；评估取 25% 子集 32,446 clips / 65.9 h）；LAFAN1（40 clips / 2.5 h）留出未见；稀疏条件评估取 BONES-SEED 10% 子集；无条件生成 1,000 rollouts × 20 s
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文）
- 来源：<https://arxiv.org/abs/2612.22298>

正文核对：
- **released** — “arXiv:2612.22298v1 [cs.RO] 14 Dec 2026”
- **architecture** — “embedding differentiable dynamics into flow matching allows motion tracking and generation to be learned jointly from the outset”
- **architecture** — “we learn a unified generative control policy directly from state-only motion demonstrations”
- **architecture** — “By selecting the flow time and keypoint mask, a single policy natively supports full-body tracking, arbitrary sparse keypoint conditioning, and unconditional generation.”
- **architecture** — “We extend this formulation to large-scale humanoid control with value bootstrapping and window continuation.”
- **actionHead** — “An action-chunking policy pi_theta outputs H actions”
- **params** — “「注」正文与官方项目页均未给出参数量或网络层宽/主干规格；仅给出 action-chunking 流匹配策略 π_θ + 值函数 V_ψ 的框架与训练配置。params 记未公开，不估算。”
- **training.data** — “despite being trained on a smaller corpus (264 h) than SONIC (611 h) and ScaleBFM (567 h)”
- **training.compute** — “Our policy is trained on BONES-SEED, with LAFAN1 held out, for 2 days on a single NVIDIA RTX PRO 6000 GPU”
- **hz** — “All controllers are evaluated on the same 29-DoF Unitree G1 model and 200 Hz physics in MuJoCo MJX, commanding joint targets at 50 Hz with their own PD gains.”
- **hz** — “Running at 50 Hz without real-world fine-tuning, the policy successfully follows diverse motions”
- **benchmark** — “Ours ✓ 99.85 14.0 30.1 67.5 30.5 85.2”
- **benchmark** — “our policy achieves the best performance across all three metrics on BONES-SEED”
- **benchmark** — “Ours 99.85 33.2 38.2 99.85 29.0 35.8 99.78 25.2”
- **benchmark** — “our policy maintains an SR above 99.7% and widens its margin in G-MPKPE”
- **benchmark** — “our policy survives 99.8% of the perturbed rollouts and achieves the highest coverage and density”
- **benchmark** — “Trained in a single stage, our policy outperforms existing baselines in both motion tracking and sparse control”
- **architecture** — “The resulting policy traverses complex terrain without a motion reference”
- **family** — “「注」DynaFlow+ 是具名单阶段人形全身控制策略（arXiv 标题与官方项目页均用 DynaFlow+），输出关节 PD 目标，属运动控制；不是只预测未来的世界模型，也不是 WAM/VLA。”
- **openness** — “「注」2026-12-18 检索 arXiv 正文、arXiv 源页与官方项目页 https://kdyun0118.github.io/dynaflow-plus/ ：Code/Video 按钮为 disabled（tooltip Coming soon），未见 GitHub/HF 模型或权重入口；权重/代码/数据三项记 unknown（未见公开）。”
- **decision** — “「注」收录：具名策略 DynaFlow+，有自身架构（动力学内嵌流匹配 + 关键点掩码 + value bootstrapping/window continuation）与成绩（BONES-SEED 99.85% SR、LAFAN1 67.5% SR、稀疏 5-point 99.85%、扰动存活 99.8%），真机 G1 50 Hz 遥操作；非纯方法改进。”

### DynaMimic（`dynamimic`）

- 论文：https://arxiv.org/abs/2611.32944
- 机构 / 发布：Australian National University / AgiBot（澳大利亚国立大学 / 智元机器人） · 2026-11
- 框架：物理信息可微世界模型：力预测器 F_φ 预测 4×15×6 接触力旋量与 35 维残差广义力，接可微拉格朗日刚体积分器 I_phys + 确定性策略 π_θ：10 帧本体感受历史 + 10 帧参考窗口 → 29 维关节目标设定点；部署时丢弃世界模型，仅运行策略
- 参数量：未公开　速度：50 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.32944>

正文核对：
- **framework.backbone** — “DynaMimic then uses these predictions to compute the next state through closed-form Lagrangian forward dynamics.”
- **framework.backbone.force** — “its network predicts a contact wrench at each candidate support link and a residual generalized force.”
- **framework.actionHead** — “at control step t , the policy pi_theta , with parameters theta , selects an action a_tinmathbbR^29 specifying targets for the actuated joints.”
- **framework.architecture** — “backpropagation-through-time passes gradients through the rigid-body updates and predicted wrenches back to every action along the trajectory.”
- **framework.params** — “「注」正文给出动作 29 维、力旋量 4×15×6、残差 35 维等结构，未报告网络总参数量。”
- **perf.controlHz** — “Each control step lasts 20 ms and uses two integration timesteps”
- **perf.benchmarks[0].full** — “DynaMimic 0.8301 1,045.39 39.62 5.022 1.881 0.006790”
- **perf.benchmarks[0].intervals** — “DynaMimic 0.8123 513.07 49.41 6.242 2.293 0.009016”
- **perf.benchmarks[1]** — “Relative to terrain-conditioned SuperMimic, DynaMimic reduces MPJPE by 14.9% on A3 Parkour (66.15 to 56.28 mm) and by 10.8% on GRAIL terrain clips (141.88 to 126.57 mm).”
- **openness** — “「注」论文正文与项目页均未给出官方 GitHub / Hugging Face 入口；GitHub、HF 搜索 DynaMimic 无对应官方仓库或权重。”
- **released** — “arXiv:2611.32944v1 [cs.RO] 24 Nov 2026”

### DyWA（`dywa`）

- 论文：https://arxiv.org/abs/2503.16806
- 机构 / 发布：北京大学 CFCS & Galbot · 2025-03
- 框架：简化 PointNet++ 点云编码器（观测与目标点云共享）+ 浅层 MLP 编码关节位置/速度与末端位姿；RL teacher policy 提供特权信息蒸馏 + MLP 同时输出动作 A_t 与下一任务状态 S_t+1（动作与未来状态联合预测），底层用变阻抗控制执行
- 参数量：未公开　速度：未公开　训练数据：仿真中用特权信息训练 RL teacher，再蒸馏到单视角点云策略；真机 10 个未见物体、多种桌面摩擦与质量分布
- 开源：权重 open / 代码 open / 数据 open / 许可 未公开
- 来源：<https://arxiv.org/abs/2503.16806> · <https://github.com/jiangranlv/DyWA>

正文核对：
- **params** — “「注」正文与补充材料只给网络结构（PointNet++、MLP、FiLM），全文未出现参数量，判未公开。”
- **backbone** — “For the partial point cloud observation, we process it using a simplified PointNet++[41]to obtain f_t^P”
- **actionHead** — “the observation and goal embeddings are processed through MLPs to produce both the action A_t and the next task state S_t+1”
- **architecture** — “an adaptation module encodes historical observations and actions, decoding them into the dynamics embedding that conditions the model via FiLM”
- **benchmark** — “Ours Closed-loop 87.9 85.0 85.8 82.3 82.2 75.0”
- **benchmark** — “Ours 3/5 4/5 4/5 4/5 3/5 2/5 4/5 3/5 4/5 3/5 34/50(68%)”
- **controlHz** — “「注」全文 0 次出现 Hz 或控制频率；Table 4 只给各摩擦条件下的平均完成时间（Ours 45–51 s）。”
- **github** — “https://github.com/jiangranlv/DyWA/”
- **site** — “https://pku-epic.github.io/DyWA/”
- **hf** — “https://huggingface.co/Steve3zz/Dywa_abs_1view”
- **openness.weights** — “To run our pretrained policy in a simulation, download the pretrained weights from here（来源：官方仓库，非论文正文）”
- **openness.code** — “DyWA: Dynamics-adaptive World Action Model for Generalizable Non-prehensile Manipulation（来源：官方仓库，非论文正文）”
- **openness.data** — “https://huggingface.co/datasets/Fanqi-Lin/Processed-Task-Dataset（来源：官方仓库，非论文正文）”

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

### Ego-MINT（`ego-mint`）

- 论文：https://arxiv.org/abs/2612.19892
- 机构 / 发布：上海交通大学 / 上海创智学院 · 2026-12
- 框架：PaliGemma-2.6B + SigLIP 视觉编码器，从 pi_0.5 初始化 + 下一尺度自回归行为 token 预测器（300M）+ 流匹配动作专家（300M），与骨干逐层自注意力交互
- 参数量：PaliGemma-2.6B 骨干 + 300M token 预测器 + 300M 动作专家（总参数量正文未给出）　速度：未公开　训练数据：11,128 h 异质数据：真实机器人 3,218.05 h + 仿真 4,077.32 h + 人类 1,933.27 h + 野外视频 1,899.51 h（RH20T、AgiBotWorld-Beta、DROID、InternData-A1、GenieSim、RoboCasa365、EgoDex、VITRA、EgoVerse、Ego4D、RekaDaily、EgoLife）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license（论文；GitHub 仓库未附 LICENSE）
- 来源：<https://arxiv.org/abs/2612.19892> · <https://github.com/RenMing-Huang/EgoMINT>

正文核对：
- **released** — “arXiv:2612.19892v1 [cs.RO] 12 Dec 2026”
- **org** — “Shanghai Jiao Tong University Shanghai Innovation Institute”
- **backbone** — “A PaliGemma-2.6B [ 1 ] backbone with a SigLIP visual encoder, initialized from pi_0.5 [ 17 ] , produces the vision–language context c_t .”
- **actionHead** — “The autoregressive token predictor and the flow-matching action expert are both 300M-parameter Gemma-style Transformers.”
- **architecture** — “A unified tokenizer maps videos and actions into shared behavior tokens, from coarse intent to fine execution details.”
- **architecture** — “The policy performs next-scale autoregressive behavior-token prediction, trained with adaptive prefixes for videos and full sequences for actions”
- **architecture** — “Ego-MINT maps human hands to virtual parallel-jaw grippers, anchors actions in the initial head-camera frame”
- **architecture** — “The backbone and experts interact through layerwise self-attention.”
- **params** — “The autoregressive token predictor and the flow-matching action expert are both 300M-parameter Gemma-style Transformers.”
- **params** — “A PaliGemma-2.6B [ 1 ] backbone with a SigLIP visual encoder, initialized from pi_0.5 [ 17 ]”
- **params** — “「注」正文只报骨干 2.6B 与两个 300M 专家，未给总参数量，不估算合计。”
- **trainingData** — “we introduce Ego-MINT, trained on 11,128 h of heterogeneous robot and human data.”
- **trainingData** — “Real RH20T, AgiBotWorld-Beta, DROID EEF + Joint 3,218.05 h Simulation InternData-A1, GenieSim, RoboCasa365 EEF + Joint 4,077.32 h”
- **trainingData** — “Human EgoDex, VITRA, EgoVerse Estimated EEF 1,933.27 h In-the-Wild Ego4D, RekaDaily, EgoLife None 1,899.51 h”
- **compute** — “「注」正文未报训练 GPU 型号、卡时或训练步数，training.compute 记未公开。”
- **hz** — “「注」全文未出现 Hz、推理时延或闭环控制频率；perf.controlHz 记未公开，不估算。”
- **benchmark** — “Ego-MINT reaches 98.95% success on LIBERO, 91.90% on RoboTwin Clean, 91.20% on RoboTwin Random, and 61.10% on RoboCasa365.”
- **benchmark** — “Ego-MINT 98.95 61.10 91.90 91.20”
- **benchmark** — “Ego-MINT trained on LIBERO achieves 85.78% success directly on LIBERO-Plus.”
- **benchmark** — “Under cross-layout generalization, Ego-MINT achieves 35.10% on average on RoboCasa365 and 52.60% on RoboTwin Clean-to-Random.”
- **benchmark** — “CALVIN Method Average Atomic Comp.-S Comp.-U Avg. C to R ABC to D”
- **benchmark** — “Ego-MINT 85.78 63.80 27.20 10.60 35.10 52.60 4.602”
- **benchmark** — “On a real robot, Ego-MINT averages 91.25% success across unseen layouts using 30 demonstrations per task.”
- **benchmark** — “Average 42.5 27.5 91.25 65 86.25 68.75”
- **benchmark** — “With only 5 robot demonstrations, 5R+25H achieves 68.75%, exceeding robot-only 15R (65%).”
- **weights** — “「注」官方项目页只链接 GitHub 仓库，README 未提供 checkpoint 或 HF 模型页；weights 判 unknown。”
- **code** — “The implementation has not yet been released（来源：官方仓库，非论文正文）”
- **data** — “「注」正文与官方仓库均未给出训练数据发布入口或数据集链接；data 判 unknown。”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **license** — “「注」官方 GitHub 仓库未附 LICENSE 文件；license 以论文许可为准。”
- **github** — “https://github.com/RenMing-Huang/EgoMINT（来源：官方仓库，非论文正文）”
- **links.site** — “Project Page: renming-huang.github.io/EgoMINT”

### EgoHumanoid（`egohumanoid`）

- 论文：https://arxiv.org/abs/2602.10106
- 机构 / 发布：香港大学 / 上海创智学院 / 北京航空航天大学（OpenDriveLab） · 2026-02
- 框架：π0.5 VLA（微调） + 输出 18 维动作：12 维双臂 delta 末端位姿 + 3 维离散移动指令 + 2 维夹爪 + 1 维身高增量；动作 chunk 50 步
- 参数量：未公开　速度：20 Hz　训练数据：每任务 100 条机器人遥操作 + 追加 300 条人类第一视角演示（Unitree G1，四项室内外 loco-manipulation 任务）
- 开源：权重 未公开 / 代码 open / 数据 partial / 许可 Apache-2.0（代码）；样例数据在 HF（OpenDriveLab/EgoHumanoid dataset）
- 来源：<https://arxiv.org/abs/2602.10106> · <https://github.com/OpenDriveLab/EgoHumanoid>

正文核对：
- **backbone** — “we adapt pi_0.5 [ 26 ] , a state-of-the-art VLA model, for humanoid loco-manipulation via finetuning. The policy receives egocentric RGB observations”
- **actionHead** — “The output action space is 18-dimensional, consisting of 12-DoF delta end-effector pose (6-DoF x 2 arms), 3-dimensional discrete locomotion commands (navigation in x, y, and yaw),”
- **controlHz** — “the transformed data is downsampled from 100 Hz to 20 Hz to match robot control and output the delta pose between consecutive frames as the action. Lower body. To collect”
- **hzNote** — “with each forward pass taking approximately 130 ms. We employ a temporal smoothing mechanism based on linear blending of action chunks. When a new chu”
- **benchmark** — “co-training achieves 78% average score versus 59% for robot-only. The gap widens remarkably in generalization settings: co-trainin”
- **benchmark** — “co-training reaches 82% compared to 31% for robot-only. Notably, generalization performance exceeds in-domain results, indicating”
- **trainingData** — “robot-only models use 100 episodes per task, while co-training absorbs 300 episodes of human demonstrations additionally. As shown in Fig. 5 , co-training consistently im”
- **compute** — “Training is conducted on 8 x NVIDIA A100 GPUs with a per-GPU batch size of 32, yielding an effective batch size of 256. We use the AdamW optimizer wit”
- **code** — “官方仓库 OpenDriveLab/EgoHumanoid 以 Apache-2.0 放出数据采集/训练/部署代码，并在 HF 数据集 OpenDriveLab/EgoHumanoid 给出 example/robot 与 example/human 样例数据（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/OpenDriveLab/EgoHumanoid（可访问；论文正文只给项目页 opendrivelab.com/EgoHumanoid；来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/OpenDriveLab/EgoHumanoid（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### EgoHumanoid-V2（`egohumanoid-v2`）

- 论文：https://arxiv.org/abs/2609.37181
- 机构 / 发布：香港大学 OpenDriveLab / 阿里巴巴 / 上海创智学院 / 复旦大学 / 北京航空航天大学 / 四川大学 / Archon Robotics · 2026-09
- 框架：π0.5（pi05_base）VLA 策略，每任务单独后训练 30k 步 + 策略输出动作序列：43 维 Unitree G1 状态、64 维 SONIC 运动 token 与左右手各 6 维 Revo2 手部指令，由 SONIC 全身控制器与 Revo2 驱动执行
- 参数量：未公开　速度：未公开　训练数据：每任务 200 条人类演示（含 25/50/100/200 条预算对比），不依赖目标任务的机器人演示
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 Apache 2.0（官方仓库 LICENSE）
- 来源：<https://arxiv.org/abs/2609.37181> · <https://github.com/OpenDriveLab/EgoHumanoid-V2>

正文核对：
- **backbone** — “we post-train one pi_0.5 policy ( Intelligence et al., 2025 ) per task without target-task robot demonstrations.”
- **actionHead** — “is a SONIC motion token, and h_t^L/RinmathbbR^6 are Revo2 hand commands.”
- **architecture** — “Offline action alignment converts human motion into SONIC tokens ( Luo et al., 2026 ) .”
- **hz** — “These streams are synchronized at 50 Hz.”
- **benchmark** — “H+K+D_s 53.33 38.33 53.33 61.67 51.67”
- **benchmark** — “Increasing the budget from 25 to 200 raises the mean from 38.33% to 51.67%”
- **trainingData** — “policies trained on 200 human demonstrations per task achieve a mean score of 51.67% without target-task robot demonstrations”
- **compute** — “post-train pi_0.5 from pi05_base in bfloat16 for 30,000 steps with global batch size 256”
- **openness** — “EgoHumanoid-V2 transfers these coordinated skills to a humanoid through coarse-to-fine action alignment（来源：官方仓库 README，非论文正文）”
- **license** — “License Apache%202.0（来源：官方仓库 README，非论文正文）”
- **released** — “Submitted on 29 Sep 2026”
- **links.github** — “https://github.com/OpenDriveLab/EgoHumanoid-V2（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### EgoTrack（`egotrack`）

- 论文：https://arxiv.org/abs/2612.25410
- 机构 / 发布：浙江大学 / 上海人工智能实验室 / 上海交通大学 / 复旦大学 / 清华大学 / 中国科学技术大学 · 2026-12
- 框架：5B 视频专家初始化自 Wan2.2-TI2V-5B DiT + 1B 动作专家（30 层，由同权重通道插值）；双专家 Mixture-of-Transformers 每层共享注意力；冻结 Wan VAE 编码 224×224 头相机帧，冻结 umT5 编码语言；36 维四点状态线性投影为 1 token + flow matching 联合去噪未来视频潜变量与 40 步运动块（0.8 s@50 Hz，8 帧）；动作 token 可注意视频 token 而视频不反看动作，推理时先去噪并缓存视频再预测动作；另加 masked reconstruction 空间重建头（λ_sp=0.1）
- 参数量：6B（5B 视频专家 + 1B 动作专家）；BFM 为冻结 ScaleBFM 加轻量 gated adapters（RL 微调）　速度：49.5 Hz　训练数据：EgoTrack-Public：308K 渲染片段、1,083 h（EgoDex/Nymeria 转换）；EgoTrack-Capture：274 集、约 2.0 h、3 任务；每任务 80 条遥操作示范；Stage 1 80K 步（3.2 s 窗）+ Stage 2 12K 步（0.8 s 窗）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-SA 4.0（论文）
- 来源：<https://arxiv.org/abs/2612.25410>

正文核对：
- **released** — “arXiv:2612.25410v1 [cs.RO] 15 Dec 2026”
- **org** — “Affiliation: 1 Zhejiang University 2 Shanghai Artificial Intelligence Laboratory 3 Shanghai Jiao Tong University”
- **org** — “Affiliation: 4 Fudan University 5 Tsinghua University 6 University of Science and Technology of China”
- **family** — “「注」判 WAM：6B 模型联合预测未来视频与 40 步运动块（8 帧@50 Hz），动作由预测的未来视频条件生成并输出全身运动指令给 BFM，属出动作的世界模型；非纯 VLA”
- **decision** — “「注」收录判定：EgoTrack 为具名两阶段人形 loco-manipulation 系统，含 6B world action model（5B 视频专家+1B 动作专家）、共享 BFM 原生全身动作空间与 EgoInfra 闭环执行，真机 63.2% 流程成功率、SIMPLE 82.8%，符合 WAM 模型发布口径”
- **framework.architecture** — “We present EgoTrack, a two-stage framework for learning humanoid loco-manipulation from egocentric human demonstrations with limited teleoperation.”
- **framework.architecture** — “We introduce EgoTrack, a two-stage framework linking public videos, task captures, and teleoperation through a shared whole-body action space (Fig. 2 ).”
- **framework.architecture** — “EgoInfra connects capture, alignment, training, and closed-loop deployment through a common episode format.”
- **framework.architecture** — “EgoTrack adopts the shared-attention dual-expert architecture of Fast-WAM [ 15 ] and retains one video denoising step at inference to condition motion prediction.”
- **framework.architecture** — “The policy couples a 5B video expert and a 1B action expert that share attention in every layer (6B in total), a dual-expert Mixture-of-Transformers design”
- **framework.architecture** — “Motion tokens attend to themselves and to a conditioning copy of the video tokens, whereas video tokens never attend to motion, so the motion is inferred from the predicted future”
- **framework.backbone** — “The 5B video expert is initialized from the Wan2.2-TI2V-5B diffusion transformer [ 16 ]”
- **framework.backbone** — “the narrower 30-layer action expert from a channel-wise interpolation of the same weights.”
- **framework.backbone** — “the model denoises future robot-view video latents together with the motion chunk”
- **framework.backbone** — “We use a 29-DoF Unitree G1 controlled by ScaleBFM [ 14 , 13 ] , a pretrained Behavior Foundation Model (BFM)”
- **framework.backbone** — “a pretrained Behavior Foundation Model (BFM): a transformer trained with reinforcement learning in simulation to track sparse body targets while keeping the robot balanced.”
- **framework.backbone** — “Its released weights stay frozen; we fine-tune only lightweight gated adapters inside its transformer blocks with reinforcement learning in simulation”
- **framework.actionHead** — “During task adaptation and deployment, the policy predicts chunks”
- **framework.actionHead** — “of H=40 steps (0.8 s at the BFM’s 50 Hz), on the same clock as the camera frames that condition them.”
- **framework.actionHead** — “During training the copy is the clean target video, noised with probability 0.5; at inference the video is denoised and cached first, then the motion is denoised on it.”
- **framework.actionHead** — “Both streams use flow matching”
- **framework.actionHead** — “one to three frames per window are masked in pixel space before the VAE”
- **framework.actionHead** — “a light head on the video expert regresses their clean latents with weight lambda_sp=0.1”
- **framework.params** — “We use the resulting 308K rendered episodes to pretrain a 6B-parameter world action model that jointly predicts future video and motion.”
- **framework.params** — “「注」正文报 6B（5B 视频专家 + 1B 动作专家）；BFM 为冻结 ScaleBFM 加轻量 gated adapters，参数量未单列”
- **training.data** — “EgoTrack-Public contains 308K rendered episodes and 1,083 h of video.”
- **training.data** — “Stage 1 pretrains on EgoTrack-Public for 80K steps with 3.2 s windows.”
- **training.data** — “Stage 2 adapts this pretrained model for 12K steps on the 0.8 s windows of EgoTrack-Capture mixed with teleoperation”
- **training.data** — “The result, EgoTrack-Capture, contains 274 episodes (2.0 h) over three tasks with one instruction per task”
- **training.compute** — “The policy and BFM run on one RTX 4090 workstation.”
- **training.compute** — “At deployment, one RTX 4090 workstation runs the compiled policy server and the control stack”
- **training.compute** — “「注」正文未给训练阶段 GPU 数/训练时长（仅报 Stage 1 80K 步、Stage 2 12K 步）；RTX 4090 为部署推理工作站，非训练算力”
- **perf.controlHz** — “The process-isolated TensorRT BFM publishes at 49.5 Hz (p99 interval: 20.23 ms), compared with 45.3 Hz and gaps up to 48 ms in the threaded loop”
- **perf.controlHz** — “of H=40 steps (0.8 s at the BFM’s 50 Hz), on the same clock as the camera frames that condition them.”
- **perf.controlHz** — “outputs PD joint targets A_tinmdmathbbR^29 at 50 Hz”
- **perf.hzNote** — “「注」controlHz 取闭环实测 BFM 发布频率 49.5 Hz（名义 50 Hz / 20.158 ms 网格；动作率 49.6 Hz）；策略异步输出 40 步（0.8 s@50 Hz）动作块，按 BFM 50 Hz 时钟积分；200 Hz 为底层关节桥接频率、不计入；策略推理约 96 ms/块（RTX 4090），非控制频率”
- **perf.hzNote** — “The policy returns chunks asynchronously, while the BFM needs absolute world-frame references at 50 Hz”
- **perf.hzNote** — “an execution layer integrates each chunk M_t into a reference trajectory read at the BFM’s rate.”
- **perf.hzNote** — “The joint bridge sends joint commands at 200 Hz and stops permanently if the robot state is older than 200 ms.”
- **perf.hzNote** — “On the robot, the median time from exposure to chunk receipt is 146 ms.”
- **benchmark** — “We evaluate each policy over 12 trials per task.”
- **benchmark** — “With five teleoperated demonstrations per task, EgoTrack achieves 63.2% mean process success versus 32.9% for teleoperation alone (Table 1 ).”
- **benchmark** — “EgoTrack completes 14 of 36 trials (38.9%) and the baseline completes 3 (8.3%).”
- **benchmark** — “With five teleoperated demonstrations per task, EgoTrack achieves higher process scores on all three tasks (63.2% versus 44.1% on average, Fig. 3 ).”
- **benchmark** — “It completes twice as many trials (14 versus 7)”
- **benchmark** — “Policies trained on 80 teleoperated demonstrations per task attain 44.1% process success (Table 1 ).”
- **benchmark** — “Pretraining increases average process success from 46.7% to 63.2%, a gain of 16.5 percentage points (Tab. 2 ).”
- **benchmark** — “Average overall success also increases from 13.9% to 38.9%, a gain of 25.0 percentage points.”
- **benchmark** — “EgoTrack reaches 92.5% process success and completes 12 of the 15 trials.”
- **benchmark** — “Teleoperation only reaches 59.3% process success with 35 demonstrations and 0.0% with five, and completes no trial in either setting.”
- **benchmark** — “The two teleoperation-only policies, trained with five and 35 demonstrations respectively, each complete zero of 15 trials.”
- **benchmark** — “Models initialized from Stage 1 succeed in 149 of 180 episodes (82.8%), versus 130 (72.2%) without EgoTrack-Public pretraining (Tab. 13 ).”
- **openness.weights** — “Our code and demo are coming soon.”
- **openness.weights** — “「注」论文正文仅写 Our code and demo are coming soon.，未给出官方仓库或 HF 权重入口；检索 GitHub/Hugging Face 未见 EgoTrack 官方发布，weights 判 unknown”
- **openness.code** — “「注」论文正文仅写 Our code and demo are coming soon.，未给出官方代码仓库链接；检索 GitHub 未见 EgoTrack 官方仓库，code 判 unknown”
- **openness.data** — “「注」论文用 EgoDex/Nymeria 构建 EgoTrack-Public（308K 片段/1,083 h）与 EgoTrack-Capture（274 集/2.0 h），但未给出数据发布入口，外部检索未见发布，data 判 unknown”
- **openness.license** — “License: CC BY-NC-SA 4.0”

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

### EmbodiedGPT（`embodiedgpt`）

- 论文：https://arxiv.org/abs/2305.15021
- 机构 / 发布：香港大学 / 上海 AI Lab · 2023-05
- 框架：冻结 ViT 视觉编码器 + embodied-former（Q-Former 式桥接）+ 冻结 LLaMA 7B（prefix tuning） + 不直接出低层动作：生成子目标规划并抽出任务相关特征，供下游行为克隆策略闭环执行
- 参数量：7B（LLaMA 语言主干）　速度：未公开　训练数据：EgoCOT：从 Ego4D 挑选第一视角视频，机器生成再人工筛的子目标规划指令；另建 EgoVQA
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 Apache-2.0（代码，来源：官方仓库）
- 来源：<https://arxiv.org/abs/2305.15021> · <https://github.com/OpenGVLab/EmbodiedGPT>

正文核对：
- **backbone** — “pre-trained vision transformer as the visual encoder and a pre-trained LLaMA [ 43 ] model as the language model. As shown in Figure 2 , the embodied-former acts as a bridge be”
- **params** — “by adapting a 7B large language model (LLM) to the EgoCOT dataset via prefix tuning. (iii) We introduce a paradigm for extracting task-related features from LLM”
- **actionHead** — “extracting task-related features from LLM-generated planning queries to form a closed loop between high-level planning and low-level control. Extensive experiments show the ef”
- **benchmark** — “EmbodiedGPT 50.8 % +- 2.8 58.5 % +- 2.7 76.4 % +- 2.2 81.2 % +- 2.0 - Close-loop 38.6% +- 2.9 47.3% +- 2.5 62.7% +- 2.2 64.9% +- 2.0 - COT 26.2% +- 3.2 36.4% +-”
- **benchmark** — “Model Franka(10 demos) Franka(25 demos) Meta-World(10 demos) Meta-World(25 demos) EmbodiedGPT 50.8 % +- 2.8 58.5 % +- 2.7 76.4 % +- 2.2 81.2 % +- 2.0 - Close-loop 38.6% +”
- **trainingData** — “It contains carefully selected egocentric videos from the Ego4D dataset [ 16 ] and corresponding high-quality step-by-step language instructions”
- **weights** — “官方仓库 OpenGVLab/EmbodiedGPT（Apache-2.0）以代码为主，README 里 “Release code and models” 一项仍未勾选，未提供 7B 权重（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/OpenGVLab/EmbodiedGPT（可访问；论文正文未印仓库地址；来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/OpenGVLab/EmbodiedGPT（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### Emerge-ICL (RUA-ICL)（`emerge-icl`）

- 论文：https://arxiv.org/abs/2612.22199
- 机构 / 发布：Tsinghua University / SUSTech / CUHK-Shenzhen / NTU · 2026-12
- 框架：GPT-6 Astra（多模态 agent，冻结）+ pi_0.5（pi05_libero / pi05_robodojo 检查点，冻结） + 不直接输出关节动作：agent 通过 execute_robot_action 选择 VLA 执行前缀（1–15 步）、有界局部修正（1–5 步，平移 ≤0.05 m、旋转 ≤0.35 rad）或几何工具 move_linear / move_to_pose / set_gripper；VLA 分支 vla_execute 输出平移/旋转增量与夹爪命令
- 参数量：未公开　速度：未公开　训练数据：无训练：agent 与 VLA 均冻结，适配通过参考示例与在线交互上下文完成
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 MIT（官方仓库）；论文 CC BY 4.0
- 来源：<https://arxiv.org/abs/2612.22199> · <https://github.com/EMERGE-Policy/EMERGE-ICL>

正文核对：
- **released** — “arXiv:2612.22199v1 [cs.RO] 14 Dec 2026”
- **org** — “Affiliation: 1 Tsinghua University”
- **framework.architecture** — “We introduce RUA-ICL , a framework that uses reference examples and the robot’s execution history to guide these decisions.”
- **framework.architecture** — “Within a propose–preview–review–execute loop, the agent uses this evidence to select an execution prefix, apply a bounded local correction, or temporarily invoke geometric control”
- **framework.architecture** — “The system combines a frozen multimodal agent, a frozen VLA policy, and geometric control tools.”
- **framework.backbone** — “We use GPT6 Astra as the multimodal agent and pi_0.5 as the VLA harness, with the corresponding pretrained pi05_libero and pi05_robodojo checkpoints. Both models remain frozen.”
- **framework.actionHead** — “The agent receives the original instruction, RGB observations, proprioception, and execution feedback, and selects actions through execute_robot_action .”
- **framework.actionHead** — “The VLA branch, vla_execute , produces sequences of translation increments, rotation increments, and gripper commands from current observations and the original instruction.”
- **framework.actionHead** — “In our experiments, corrections use 1–5 control steps, with translation and rotation bounded by 0.05 m and 0.35 rad.”
- **framework.actionHead** — “Standard VLA execution uses a 1–15-step prefix; geometric actions and VLA corrections use 1–5 steps.”
- **framework.actionHead** — “Geometric tools provide direct end-effector or gripper control through move_linear , move_to_pose , and set_gripper .”
- **framework.params** — “「注」正文未披露 GPT-6 Astra 与 pi_0.5 参数量，仅说明两者均冻结（Both models remain frozen），判未公开。”
- **training.data** — “Both the agent and VLA policy remain frozen; adaptation occurs through context.”
- **perf.controlHz** — “Decision rounds index agent decisions, rather than individual low-level control steps.”
- **perf.hzNote** — “G2 uses 2.066M tokens and 123.7 calls per episode, versus 3.869M and 209.3 for G1, reducing token use by 46.6% and calls by 40.9%.”
- **perf.hzNote** — “G2 takes 60.6 minutes of LLM time and 70.2 minutes per episode, versus 39.54 and 48.3 for G1, increases of 53.3% and 45.3%, respectively.”
- **perf.hzNote** — “On LIBERO, the agent reviews the initial candidate of each execution window; VLA replanning every ten steps proceeds without high-level review.”
- **perf.benchmarks[0]** — “RUA-ICL obtains the highest mean progress score among the listed methods, reaching 69.90 versus 62.60 for GPT-as-Policy Hybrid and 60.60 for one-shot RoboICL.”
- **perf.benchmarks[0]** — “G1 achieves 60% success (30/50) and a mean score of 69.9, versus 46% (23/50) and 52.0 for G2.”
- **perf.benchmarks[1]** — “Table 2 reports 98.3% mean success for RUA-ICL , compared with the listed pi_0.5 baseline’s 96.8%.”
- **perf.benchmarks[1]** — “RUA-ICL 98.8 (+0.8) 99.4 (+0.6) 99.4 (+1.2) 95.6 (+3.2) 98.3 (+1.5)”
- **perf.benchmarks[1]** — “Gains are positive on all four suites and largest on Long (+3.2 percentage points), consistent with the value of execution review during extended tasks.”
- **perf.benchmarks[2]** — “RUA-ICL achieves success rates of 91% on the towel-folding task and 92% on the test-tube transfer task”
- **perf.benchmarks[2]** — “outperforming the direct pi_0.5 baseline, which achieves 82% and 78%, respectively.”
- **perf.benchmarks[2]** — “We evaluate each task over 100 real-world trials.”
- **openness.code** — “EMERGE-ICL extends EMERGE-Policy with a supervised control-context workflow for bimanual robotic manipulation on RoboDojo.（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方仓库未发布 RUA-ICL 权重/检查点：agent 用 GPT-6 Astra API，VLA 用冻结 pi_0.5 检查点（README 指向 RoboDojo/OpenPI 环境），判 unknown（未见公开）。”
- **openness.data** — “「注」评测用公开 RoboDojo 与 LIBERO，官方未发布自建数据集，判 unknown（未见公开）。”
- **license** — “This project is released under the MIT License.（来源：官方仓库，非论文正文）”
- **links.site** — “https://emerge-policy.github.io/EMERGE-ICL/（来源：官方页面，非论文正文）”
- **links.github** — “https://github.com/EMERGE-Policy/EMERGE-ICL（来源：官方仓库，非论文正文）”
- **判定** — “「注」判定：具名 RUA-ICL/Emerge-ICL agent 系统（冻结多模态 agent + 冻结 VLA + 几何工具，统一交互上下文），有架构与 RoboDojo/LIBERO/真机成绩；按 EmbodiedAgent 收录。”

### EO-1（`eo-1`）

- 论文：https://arxiv.org/abs/2508.21112
- 机构 / 发布：上海人工智能实验室（Shanghai AI Laboratory）/ 智元机器人 AgiBot · 2025-08
- 框架：Qwen2.5-VL 初始化（3B）；文本 tokenizer 与视觉编码器沿用预训练 VLM，机器人状态用线性投影进同一嵌入空间 + flow matching 连续动作头，与语言头并列挂在共享主干上、不加动作专用参数；16 步动作 chunk、10 次去噪
- 参数量：3B　速度：未公开　训练数据：1.2M 真机演示（AgiBotWorld / Open X-Embodiment / RoboMIND / SO100-Community）+ 5.7M 网页多模态样本 + 1.5M 交错具身数据对，共 135B token
- 开源：权重 open / 代码 open / 数据 open / 许可 MIT（EO-1-3B 权重）/ Apache-2.0（EO-Data1.5M 数据集）
- 来源：<https://arxiv.org/abs/2508.21112> · <https://github.com/EO-Robotics/EO1>

正文核对：
- **params** — “EO -1 , a unified embodied foundation model comprising 3B parameters, is trained on the carefully curated interleaved embodied dataset”
- **backbone** — “The unified transformer backbone, initialized from Qwen 2.5 VL ( Bai et al., 2025 ) , processes this interleaved multimodal input sequence with shared parameters”
- **actionHead** — “It predicts a 16-step action chunk through 10 denoising iterations for robot execution.”
- **architecture** — “we adopt a single unified decoder-only transformer that integrates discrete auto-regressive decoding with continuous flow matching denoising”
- **trainingData** — “integrates 1.2M real-robot demonstrations from AgiBotWorld ( Bu et al., 2025 ) , Open X-Embodiment ( OpenX-Embodiment et al., 2024 ) , RoboMIND ( Wu et al., 2024 )”
- **hzNote** — “while requiring only 6 GB of GPU memory on a single NVIDIA RTX 4090, thus enabling real-time evaluation in both simulation and real-world environments”
- **benchmark** — “On the LIBERO benchmark, it attains an average success rate of 98.2%, outperforming recent state-of-the-art models, including OpenVLA-OFT”
- **benchmark** — “in the WidowX, Google-VM, and Google-VA variants, respectively, achieving the highest success rates of 72.7%, 76.5%, and 63.0%”
- **benchmark** — “-1 achieves the accuracy of 45.5, surpassing InternVL2.5 8B (45.2) and outperforming other public and private VLMs”
- **benchmark** — “-1 achieves the BLEU-4 score of 58.5, significantly outperforming leading closed-source models, such as GPT-4o (47.2)”
- **benchmark** — “-1 outperforms other open-source models of comparable size, securing a score of 36.4”
- **benchmark** — “-1 achieves 38.9, underscoring its strong aptitude for scene-level abstraction and temporal prediction”
- **benchmark** — “Make Breakfast Sandwich ( 84.0% vs. 70.0%/ pi_0 and 66.0%/GR00T-N1.5)”
- **openness** — “EO-Robotics is released with full openness, including model weights, training code, and all components of the interleaved embodied dataset”
- **weights** — “https://huggingface.co/IPEC-COMMUNITY/EO-1-3B（来源：官方仓库，非论文正文）”
- **code** — “https://github.com/EO-Robotics/EO1（来源：官方仓库，非论文正文）”
- **data** — “https://huggingface.co/datasets/IPEC-COMMUNITY/EO-Data1.5M（来源：官方仓库，非论文正文）”
- **license** — “license: mit（来源：官方模型卡，非论文正文）”
- **links.github** — “https://github.com/EO-Robotics/EO1（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “https://eo-robotics.ai/eo-1（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **released** — “「注」arXiv 2508.21112 首次提交于 2025-08，released 取 2025-08”

### Evo-1（`evo-1`）

- 论文：https://arxiv.org/abs/2511.04555
- 机构 / 发布：上海交通大学（School of AI, SJTU）/ EvoMind Tech / IAAR-Shanghai · 2025-11
- 框架：InternVL3-1B 原生多模态 VLM；视觉编码器 InternViT-300M（从 InternViT-6B 蒸馏），语言分支 Qwen2.5-0.5B + 条件去噪动作专家（action expert），按 flow matching 学习时间相关向量场，把噪声动作逐步变成目标连续动作；交叉注意力 integration module 把第 14 层融合表征与机器人本体状态对齐
- 参数量：0.77B　速度：16.4 Hz　训练数据：Meta-World 每任务 50 条演示；真机四任务每任务 100 条遥操作演示；不使用机器人数据预训练
- 开源：权重 open / 代码 open / 数据 partial / 许可 MIT（官方仓库 LICENSE，2025-11-29 加入）
- 来源：<https://arxiv.org/abs/2511.04555> · <https://github.com/MINT-SJTU/Evo-1>

正文核对：
- **architecture** — “incorporating a novel cross-modulated diffusion transformer along with an optimized integration module, together forming an effective architecture”
- **architecture** — “we design a cross-modulated diffusion transformer that models continuous action trajectories, allowing efficient temporal reasoning for consistent motion generation”
- **backbone** — “Evo-1 employs the InternVL3-1B model [ 33 ] as its vision-language backbone, which was pretrained under a native multimodal paradigm.”
- **backbone** — “The visual encoder adopts InternViT-300M [ 10 ] , a lightweight transformer distilled from InternViT-6B through layer-wise negative cosine similarity loss.”
- **backbone** — “The language branch leverages Qwen2.5-0.5B [ 3 ] , a transformer-based decoder with 0.5B parameters.”
- **actionHead** — “Evo-1 adopts a conditional denoising module as action expert to predict continuous control actions from the fused multimodal embedding produced by the vision-language backbone.”
- **params** — “a lightweight VLA architecture with only 0.77B parameters that reduces training cost and improves inference speed for real-time deployment on consumer-grade GPUs”
- **trainingData** — “For each of the 50 Meta-World manipulation tasks, we collect 50 high-quality demonstration trajectories.”
- **trainingData** — “For each task, we collect 100 teleoperation demonstrations to build the training dataset.”
- **compute** — “In our Meta-World experiments, Stage 1 is trained for 10k steps with the VLM frozen, and Stage 2 proceeds for 65k steps with full-model finetuning enabled.”
- **compute** — “「注」正文未给 GPU 数量与训练总时长，compute 记未公开；只把已披露的两阶段步数留在 hzNote 之外的 compute 说明中”
- **hzNote** — “It maintains a low memory consumption of 2.3 GB, achieves the highest inference frequency of 16.4 Hz, and attains the top real-world success rate of 78%.”
- **controlHz** — “「注」Table 2 的 16.4 Hz 是真机任务平均推理频率（RTX 4090d），论文未单列低层闭环控制频率；按推理即控制的部署口径记 controlHz=16.4”
- **benchmark** — “Evo-1 attains an average success rate of 80.6%, significantly surpassing much larger models such as SmolVLA (2.25B, 68.2%) and pi_0 (3.5B, 47.9%).”
- **benchmark** — “Evo-1 attains an average success rate of 94.8%, exceeding strong baselines such as pi_0 (94.2%) and SmolVLA (88.8%).”
- **benchmark** — “Evo-1 achieves the highest overall performance on the RoboTwin suite, attaining an average success rate of 37.8%, surpassing the previous SOTA model pi_0 (30.9%).”
- **benchmark** — “In real-world evaluations, Evo-1 attains a 78% success rate with high inference frequency and low memory overhead, outperforming all baseline methods.”
- **openness** — “We release code, data, and model weights to facilitate future research on lightweight and efficient VLA models.”
- **weights** — “2025-11-06 — Uploaded model weights to HuggingFace; hf download MINT-SJTU/Evo1_LIBERO --local-dir /path/to/save/checkpoint/（来源：官方仓库，非论文正文）”
- **code** — “2025-11-06 — Released official code - https://github.com/MINT-SJTU/Evo-1（来源：官方仓库，非论文正文）”
- **data** — “「注」论文声明 release data，但官方仓库只给出 IPEC-COMMUNITY/libero_* 等公开基准数据及处理脚本，未见自采真机演示（每任务 100 条）的下载入口 → 判 partial”
- **license** — “LICENSE - Add MIT License to the project (Nov 29, 2025)（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/MINT-SJTU/Evo-1（来源：官方仓库，非论文正文）”
- **released** — “「注」arXiv 2511.04555 首次提交于 2025-11（v2 为 2025-12-05），released 取 2025-11”

### EvoTac-VLA（`evotac-vla`）

- 论文：https://arxiv.org/abs/2612.09116
- 机构 / 发布：北京理工大学 / 汕头大学 / USTC / Dexmal · 2026-12
- 框架：从预训练 FTP-1 视触觉策略初始化；Vision-Language Expert + Tactile Expert + TDUE + PAE 四专家；V-JEPA2 / AnyTouch2 冻结编码器提供训练监督目标 + Predictive Action Expert（PAE）在 Action Expert 内嵌可学习视觉/触觉 foresight token，非对称注意力掩码让去噪动作 token 单向读取，flow matching 出动作
- 参数量：未公开　速度：未公开　训练数据：UniVTAC / OpenViTac 官方训练集（仿真 GelSight Mini），单任务训练协议；真机 5 任务，6-DoF RealMan RM65-B + Xense G1-WS，每任务 50 条演示
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可（论文）
- 来源：<https://arxiv.org/abs/2612.09116>

正文核对：
- **released** — “arXiv:2612.09116v1 [cs.RO] 05 Dec 2026”
- **backbone** — “EvoTac-VLA is initialized from the pretrained FTP-1 model.”
- **architecture** — “We propose EvoTac-VLA , a visuotactile VLA framework that models action generation within a unified Interaction Evolution Space.”
- **actionHead** — “Specifically, we propose the Predictive Action Expert (PAE) , shown in Fig. 1 (b), to explicitly model future visual and tactile evolution within the IES inside the Action Expert.”
- **actionHead** — “PAE employs an asymmetric attention mask that allows denoising action tokens to directly and unidirectionally read these tactile and visual foresight representations”
- **architecture** — “we propose a dedicated Tac-Dynamics Understanding Expert (TDUE) , which leverages auxiliary supervision from 3D contact forces and their variations (F,Delta F)”
- **benchmark** — “achieves average success rates of 83.50% on UniVTAC, 70.16% on OpenViTac, and 77.3% across five real-world manipulation tasks”
- **benchmark** — “As shown in Table 1 , EvoTac-VLA achieves an average success rate of 83.50% across all six tasks and 83.00% on the non-lifting subset”
- **benchmark** — “As shown in Table 3 , EvoTac-VLA achieves an average success rate of 77.3% across all five real-world tasks, outperforming the base policy FTP-1 by 25.3 percentage points”
- **trainingData** — “For simulation evaluation, we follow the setup of FTP-1 on the UniVTAC [ 3 ] and OpenViTac [ 33 ] benchmarks using simulated GelSight Mini sensors.”
- **trainingData** — “For real-world evaluation, we conduct five manipulation tasks on a 6-DoF RealMan RM65-B manipulator equipped with Xense G1-WS sensors”
- **trainingData** — “using 50 demonstration episodes per task for training”
- **openness** — “Code Coming soon（来源：官方仓库，非论文正文）”
- **params** — “「注」论文正文只写从 FTP-1 初始化，未报参数量；params 记未公开，不估算。”
- **hz** — “「注」论文正文未报闭环控制频率或单次推理延迟，controlHz / latencyMs 记 null。”
- **openness** — “「注」2026-12-09 实测官方项目页 diopwang.github.io/EvoTac-VLA/ 的 Code 标为 Coming soon，Hugging Face 搜索 EvoTac 返回空；论文与官方入口均未见权重/代码/数据下载，三项记 unknown（未见公开）。”

### EvoVLA（`evovla`）

- 论文：https://arxiv.org/abs/2511.16166
- 机构 / 发布：北京大学（Peking University） · 2025-11
- 框架：OpenVLA-OFT 主干：冻结的 SigLIP-SO400M/14（第三人称）+ DINOv2-Large（腕部）双视觉塔 + Llama-2-7B 语言模型（FiLM 调制） + 并行动作解码 + action chunking + L1 回归损失（沿用 OpenVLA-OFT），PPO 在线微调
- 参数量：7B（Llama-2-7B 语言主干；视觉编码器冻结，trainable 约 7B）　速度：未公开　训练数据：未公开
- 开源：权重 open / 代码 open / 数据 open / 许可 MIT（官方仓库 README badge）
- 来源：<https://arxiv.org/abs/2511.16166> · <https://github.com/AIGeeksGroup/EvoVLA>

正文核对：
- **params** — “Policies are initialized from an OpenVLA-OFT backbone (7B parameters: frozen SigLIP+DINOv2 towers, trainable Llama-2-7B language head, and action decoder)”
- **backbone** — “The full EvoVLA model inherits the 7B-parameter Llama-2-7B backbone plus pretrained vision encoders (SigLIP-SO400M and DINOv2-Large).”
- **actionHead** — “optimized fine-tuning techniques including parallel action decoding, action chunking, and L1 regression loss”
- **architecture** — “EvoVLA integrates three modules: Stage-Aligned Reward (SAR) with hard negatives and temporal smoothing, Pose-Based Object Exploration (POE) via world models”
- **benchmark** — “EvoVLA (OURS) 65.3 72.6 69.7 69.2”
- **benchmark** — “EvoVLA attains 54.6% average success across the three Sim2Real tasks plus the on-robot insertion task”
- **benchmark** — “Simulation rollouts report a 14.8% Hallucination Rate versus 38.5% for OpenVLA-OFT”
- **controlHz** — “「注」全文 0 次出现 Hz 或闭环控制频率；只给仿真 episode 上限 400 步、8 个并行环境、2M PPO steps/seed 与 4×H20 上约 24 小时/seed 的训练耗时。”
- **github** — “Code: https://github.com/AIGeeksGroup/EvoVLA . Website: https://aigeeksgroup.github.io/EvoVLA .”
- **openness.code** — “[2025-12-05] Code released! We have released the training code, evaluation scripts, and pre-trained models.（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方仓库 News 写预训练模型已发布并链接 HF AIGeeksGroup/EvoVLA；该页现需登录访问（HTTP 401），按官方声明判 open。”
- **openness.data** — “[![Data](https://img.shields.io/badge/HuggingFace-Data-blue)](https://huggingface.co/datasets/AIGeeksGroup/Discoverse-L)（来源：官方仓库，非论文正文）”
- **license** — “[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)（来源：官方仓库，非论文正文）”

### FAR-1（`far-1`）

- 论文：https://arxiv.org/abs/2612.06623
- 机构 / 发布：Amazon FAR (Frontier AI & Robotics) · 2026-12
- 框架：60B decoder-only MoE 全离散 any-to-any Transformer：文本/RGB/深度/分割掩码/机器人动作同词表自回归；配 1.1B ViT-g 视觉编码器（逐帧+多帧交替注意力） + 无独立动作头：机器人动作作为离散 token 纳入统一 any-to-any 词表，与文本/图像/深度/掩码同序列自回归生成
- 参数量：62B 总计 = 60B MoE + 1.1B ViT-g 编码器 + 约 1B 视觉解码器　速度：未公开　训练数据：约 10T 离散 token 预训练（文本/图像/分割/深度/机器人动作），约 100B token 中训教推理开关与工具调用，最后多任务 GRPO RL（规则可验证奖励）
- 开源：权重 closed / 代码 closed / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.06623> · <https://github.com/amazon-far/far-1-cleaned-benchmarks>

正文核对：
- **released** — “Date: December 4, 2026”
- **family** — “「注」归 WorldModel 而非 VLA/WAM：本文只评测感知、视觉理解与未来帧生成，无闭环动作成绩；导航/操作原文写明留待后续工作（subsequent work）”
- **family** — “We use this for world modeling in robotics applications; this ability will be further explored in a future release.”
- **framework.backbone** — “FAR-1 is an autoregressive any-to-any model with 62B parameters. Besides the core 60B mixture-of-experts (MoE) Transformer, it also includes a 1B-parameter vision encoder”
- **framework.backbone** — “The core of FAR-1 is a 60B MoE multimodal any-to-any Transformer. It autoregressively predicts discrete tokens representing multiple modalities”
- **framework.actionHead** — “FAR-1 explicitly supports several modalities, including text, RGB, depth maps, segmentation masks, and robot actions. Its discrete vocabulary is split among these modalities”
- **framework.actionHead** — “「注」论文未给出独立动作头或动作 tokenizer 细节，机器人动作只是统一离散词表中的一类 token；无闭环动作评测，故不填写动作维度/horizon”
- **framework.architecture** — “FAR-1 can be served in three modes: the vision encoder and decoders alone (fast mode), non-thinking generation (nothink mode), and thinking generation”
- **framework.architecture** — “The model contains four decoders: the image decoder (Section 2.3.1), which renders images and videos from their discrete tokens; the segmentation decoder (Section 2.3.2)”
- **framework.architecture** — “We use Group Relative Policy Optimization (GRPO; [98]) and train in both thinking and nothink modes, so that the final model can run in either.”
- **framework.params** — “FAR-1 is an autoregressive any-to-any model with 62B parameters. Besides the core 60B mixture-of-experts (MoE) Transformer, it also includes a 1B-parameter vision encoder”
- **framework.params** — “The encoder is a Vision Transformer (ViT) [33] based on the ViT-g architecture (1.1B parameters total).”
- **training.data** — “we pre-train the MoE Transformer on about 10T discrete tokens of all modalities, spanning text, images, segmentation masks, depth maps, and robot actions.”
- **training.data** — “After pre-training, a mid-training stage of around 100B tokens teaches the model to follow instructions and prepares it for reinforcement learning (Stage 5).”
- **training.compute** — “The MoE Transformer of FAR-1 was pre-trained on a cluster of NVIDIA B200 GPUs using an in-house framework for large-scale training.”
- **training.compute** — “FAR-1 (thinking) used 14.2 H200-hours and FAR-1 (harness) used about 85 H200-hours.”
- **perf.controlHz** — “「注」论文全文未给闭环控制频率；正文只有 0.8s/frame（LV-VIS 推理耗时）与各类感知推理口径，controlHz 写未公开”
- **hzNote** — “SAM 3.1 takes an average of 240s/frame, but FAR-1 only requires 0.8s/frame.”
- **hzNote** — “官方页：Under a real-time inference budget (~5 Hz is suitable for many robotics applications), FAR-1 is the only model we evaluated that achieves competitive performance（来源：官方仓库，非论文正文）”
- **hzNote** — “官方页：with our inference optimizations, it closes the loop from a fresh camera image to a 34-token answer in under 200 ms, including image tokenization（来源：官方仓库，非论文正文）”
- **benchmark** — “FAR-1 (fast) 49.4 0.73 67.7 14.2 41.9 FAR-1 (thinking) 58.1 0.88 66.4 78.6 74.9”
- **benchmark** — “FAR-1 (nothink) (forthcoming) 92.0 92.8 55.1 56.3 69.5 78.2 FAR-1 (thinking) (forthcoming) 94.5 95.1 69.9 65.5 83.5 84.0”
- **benchmark** — “FAR-1 0.099 0.77 0.020 0.105 81.5”
- **benchmark** — “FAR-1 0.062 0.029 52.5 93.5”
- **benchmark** — “FAR-1 80.5 83.2 86.4 73.4 51.3”
- **benchmark** — “FAR-1 36.8 48.5”
- **benchmark** — “FAR-1 15.9 12.5 15.3 5.8 15.3 8.6 12.8 6.4 27.6 20.6”
- **weights** — “官方页：In the future, we hope to make our models generally available to power the next generation of robotics developers.（来源：官方仓库，非论文正文）”
- **weights** — “「注」官方页只说未来希望普遍开放，论文与官方仓库均无 FAR-1 权重下载/HF 模型页；FAR-Amazon HF 组织下是 BAR 系列而非 FAR-1，判 closed”
- **code** — “官方仓库：This repository contains no data from the benchmarks themselves: no images, questions, answers or masks.（来源：官方仓库，非论文正文）”
- **code** — “「注」官方仅放 amazon-far/far-1-cleaned-benchmarks（复核标签），无模型/训练/推理代码，判 closed”
- **data** — “「注」约 10T 预训练语料与 100B 中训语料均未发布；官方仅发布基准复核标签，训练数据判 unknown”
- **license** — “官方仓库：All content in this repository (labels, id lists and documentation) is licensed under CC BY-NC 4.0（来源：官方仓库，非论文正文）”
- **confidence** — “「注」参数、架构、成绩均有正文逐字引文；闭环控制频率不适用（非控制器），未公开，故降 medium”

### FAST（`fast-humanoid-wbc`）

- 论文：https://arxiv.org/abs/2602.11929
- 机构 / 发布：BeingBeyond / 北京大学 / 武汉大学 · 2026-02
- 框架：无 VLM；MoE 策略：多个三层 MLP 专家网络 + 门控网络按状态加权求和（RL/PPO 训练） + 直接输出全身目标关节位置，交给关节级 PD 控制器执行
- 参数量：未公开　速度：50 Hz　训练数据：AMASS、OMOMO 公开动捕数据 + 自采 MoCap；适配阶段用 LaFan1 与 MotionX 子集
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2602.11929> · <https://github.com/beingbeyond/FAST>

正文核对：
- **backbone** — “we adopt a mixture-of-experts (MoE) policy architecture to handle diverse motion dynamics. The policy consists of multiple expert networks, each implemented as a three-layer M”
- **actionHead** — “outputs actions as whole-body target joint positions for joint-level proportional-derivative (PD) controllers. More details about the observation design of our framework”
- **controlHz** — “The control policy is executed at an inference frequency of 50 Hz, while the low-level control interface operates at 500 Hz to ensure smooth and responsive actu”
- **benchmark** — “FAST (ours) 87.14 0.132 +- 0.040 0.123 +- 0.079 0.206 +- 0.157 51.46 0.143 +- 0.035 0.212 +- 0.136 0.359 +- 0.198 Across both datasets, FAST”
- **benchmark** — “FAST (Ours) 0.156 +- 0.079 0.909 +- 0.483 97.56 0.110 +- 0.040 0.995 +- 0.787 86.63 As shown in Table 2 , incorporating explicit CoM awarene”
- **trainingData** — “including AMASS [ 7 ] and OMOMO [ 8 ] , represented in the SMPL format. Additionally, we also collect a small in-house dataset using our own MoCap system.”
- **weights** — “官方仓库 beingbeyond/FAST 的 README 仅贴论文摘要，无代码、checkpoint 或 HF 链接，故权重与代码均判 unknown（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/beingbeyond/FAST（可访问；不在论文正文中，论文只给项目页 research.beingbeyond.com/fast；来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/beingbeyond/FAST（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### Fast-RUA（`fast-rua`）

- 论文：https://arxiv.org/abs/2612.06021
- 机构 / 发布：RobotEra / 清华大学 / 香港科技大学（广州）/ 北京大学 / 上海交通大学 · 2026-12
- 框架：Qwen3.8-27B（SFT+RL 主模型）；另训 Qwen3.5-4B/9B 规模消融（仅 SFT） + 不另训动作头：VLM 在持久化 Python 会话中输出可执行 Python 工具调用（goto/look/find/measure 等 3D 感知 + 运动/夹爪命令），由 harness 顺序执行并回传观测/报错
- 参数量：27B（Qwen3.8-27B）；消融 9B/4B（Qwen3.5）　速度：未公开　训练数据：四个仿真器（RoboDojo、LIBERO-PRO、RoboTwin 2.0、RoboCasa）采集 2,793 条 GPT-6 Astra 专家轨迹、306 个任务设置、33,932 个监督决策步；VQA 来自 FineVision 与 LLaVA-OneVision-1.5；LIBERO 四套件做在线 GRPO
- 开源：权重 open / 代码 open / 数据 open / 许可 Apache-2.0（GitHub 仓库与 HF 模型卡）；论文 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2612.06021> · <https://github.com/roboterax/Fast-RUA>

正文核对：
- **family** — “「注」按任务性质归类：robot-use agent（工具调用型具身智能体），归入 EmbodiedAgent”
- **family** — “「注」收录判定：发布具名 agent 系统 Fast-RUA（3D 感知工具 harness + 非思考简洁推理 SFT + 仿真 RL），有架构、benchmark 与真机成绩，且开源代码/权重/数据”
- **released** — “「注」arXiv 首次提交 2026-12-03（v3 2026-12-09），released 记 2026-12”
- **org** — “Tsinghua University The Hong Kong University of Science and Technology (Guangzhou) Peking University Shanghai Jiao Tong University RobotEra”
- **backbone** — “we introduce Fast-RUA, an agent based on an open-source model.”
- **backbone** — “We use the collected expert trajectories to fine-tune Qwen3.8-27B (Qwen Team, 2026).”
- **params** — “we fine-tune Qwen3.5-4B, Qwen3.5-9B, and Qwen3.8-27B on the same SFT data”
- **actionHead** — “At each decision step, the agent generates a code snippet that can combine multiple tool calls. The code is executed sequentially, and execution feedback is returned to the model.”
- **architecture** — “we introduce a harness with dedicated 3D perception tools to support scene understanding.”
- **architecture** — “We train base model to reason concisely through supervised fine-tuning (SFT) on expert traces with concise reasoning”
- **architecture** — “The policy combines perception and robot control in a persistent Python session.”
- **trainingData** — “The resulting dataset contains 2,793 trajectories spanning 306 task settings, yielding 33,932 supervised decision steps.”
- **trainingData** — “we combine expert demonstrations collected in four simulators with visual question answering examples.”
- **compute** — “The 30 RL updates require approximately 650 GPU-hours, reducing GPU-hour consumption by a factor of 30 compared with PEAR.”
- **hzNote** — “We define inference latency as the time from submitting the current observation to receiving a complete tool call.”
- **hzNote** — “Fast-RUA achieves an inference latency of less than one second, enabling substantially faster responses than PEAR or frontier models accessed through APIs.”
- **hzNote** — “maintaining sub-second per-turn decision latency.”
- **benchmark** — “On LIBERO, the Fast-RUA achieved 88.76% after 30 RL updates in about 10 hours, above GPT-6 Astra’s 80.6% reference.”
- **benchmark** — “Fast-RUA succeeds on 45 of 50 layouts (90.0%) and achieves the same success rate on the subset of layouts unseen during SFT (36/40).”
- **benchmark** — “after performing tool-augemented SFT, the success rate increased from 20.0% to 42.1%, and RL on LIBERO further increase the success rate to 50.8%”
- **benchmark** — “Across all 50 trials, Fast-RUA achieves a 70% overall zero-shot success rate (35/50), outperforming the harness-equipped base model at 18% (9/50) by 52 percentage points.”
- **benchmark** — “On the held-out RoboLab benchmark, the base model achieves 20.0%, and LIBERO RL improves paired zero-shot success from 42.1% after SFT to 50.8%.”
- **openness.weights** — “We open-sourced the full Fast-RUA training/inference codebase and released all 5 model checkpoints (27B-RL, 27B-Real, 27B-SFT, 9B-SFT, 4B-SFT) on Hugging Face（来源：官方仓库，非论文正文）”
- **openness.code** — “This repository is licensed under the Apache License 2.0 (see LICENSE and NOTICE).（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」官方 HF/ModelScope 发布 Fast-RUA-SFT-Action（33,932 train + 255 val）、Fast-RUA-SFT-Action-Reasoning 与 Fast-RUA-SFT-VQA 数据集；data 记 open”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **license** — “「注」GitHub 仓库与 HF 模型卡为 Apache-2.0；论文为 arXiv.org perpetual non-exclusive license”
- **links.github** — “「注」https://github.com/roboterax/Fast-RUA（官方仓库，可访问，Apache-2.0）”
- **links.site** — “「注」https://roboterax.github.io/Fast-RUA/（官方项目页）”
- **links.hf** — “「注」HF 集合 https://huggingface.co/collections/Haodong082399/fast-rua-6b13c0b0edd1cd05b2ad2935 含 27B-RL/27B-Real/27B-SFT/9B-SFT/4B-SFT 五个 checkpoint”

### Helix（`figure-helix`）

- 论文：https://www.figure.ai/news/helix
- 机构 / 发布：Figure AI · 2025-02
- 框架：S2 为 7B 参数开源开放权重 VLM（互联网规模预训练）；S1 为 80M 参数交叉注意力 encoder-decoder 视觉运动 transformer，视觉骨干是全卷积多尺度网络、由纯仿真预训练初始化 + 无动作 token 化，S1 直接输出 35-DoF 上半身连续控制（腕部位姿、手指屈伸与外展、躯干与头部朝向），并额外附加一个合成的「任务完成百分比」动作让模型自判终止
- 参数量：S2 7B + S1 80M　速度：200 Hz　训练数据：约 500 小时多机器人、多操作员遥操作数据，用自动标注 VLM 生成 hindsight 语言指令；官方称约为既有 VLA 数据集的 <5%
- 开源：权重 closed / 代码 closed / 数据 closed / 许可 未公开
- 来源：<https://www.figure.ai/news/helix>

正文核对：
- **released** — “February 20, 2025”
- **org** — “We find that Figure robots equipped with Helix can pick up virtually any small household object（来源：官方博客，非论文正文）”
- **framework.backbone** — “S2 is built on a 7B-parameter open-source, open-weight VLM pretrained on internet-scale data.（来源：官方博客，非论文正文）”
- **framework.backbone** — “S1, an 80M parameter cross-attention encoder-decoder transformer, handles low-level control.（来源：官方博客，非论文正文）”
- **framework.params** — “Using just one set of neural network weights (7B for System 2, 80M for System 1)（来源：官方博客，非论文正文）”
- **framework.architecture** — “Helix uses a single set of neural network weights to learn all behaviors（来源：官方博客，非论文正文）”
- **framework.architecture** — “System 2 (S2): An onboard internet-pretrained VLM operating at 7-9 Hz for scene understanding and language comprehension（来源：官方博客，非论文正文）”
- **framework.actionHead** — “S1 outputs full upper body humanoid control at 200hz, including desired wrist poses, finger flexion and abduction control, and torso and head orientation targets.（来源：官方博客，非论文正文）”
- **framework.actionHead** — “Helix coordinates a 35-DoF action space at 200Hz（来源：官方博客，非论文正文）”
- **perf.controlHz** — “System 1 (S1): A fast reactive visuomotor policy that translates the latent semantic representations produced by S2 into precise continuous robot actions at 200 Hz.（来源：官方博客，非论文正文）”
- **perf.controlHz** — “S1 executes as a separate real-time process, maintaining the critical 200Hz control loop required for smooth whole upper body action.（来源：官方博客，非论文正文）”
- **perf.hzNote** — “each equipped with dual low-power-consumption embedded GPUs（来源：官方博客，非论文正文）”
- **training.data** — “We collect a high quality, multi-robot, multi-operator dataset of diverse teleoperated behaviors, ~500 hours in total.（来源：官方博客，非论文正文）”
- **training.data** — “We train Helix with ~500 hours of high quality supervised data in total, a small fraction of the size of previously collected VLA datasets (<5%)（来源：官方博客，非论文正文）”
- **perf.benchmarks** — “In systematic testing, the robots successfully handled thousands of novel items in clutter（来源：官方博客，非论文正文）”
- **links.site** — “「注」https://www.figure.ai/news/helix（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://www.figure.ai/news/helix（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://www.figure.ai/news/helix（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### FlashRUA（`flashrua`）

- 论文：https://arxiv.org/abs/2612.13580
- 机构 / 发布：上海交通大学 / 中关村学院（Shanghai Jiao Tong University / Zhongguancun Academy） · 2026-12
- 框架：Slow Planner 用前沿模型（Gemini-4-Argon、gpt-6.2-astra）；本地 7B 规划器/Spotter 用 RoboBrain2.0-7B；Spotter 也可换云端 gpt-6.2-sol + 不训练连续动作头：Slow Planner 输出 JSON Action Queue（从 AST 参数提升的盲操 Action Library 选原语），底层以 20–50 Hz OSC_POSE 速度增量执行；1-token 三元 Quick Spotter 给 GO/PASS/ABORT，0 ms 本体反射急停
- 参数量：未公开　速度：未公开　训练数据：免训练 harness 不训参数；7B 后训练用 20.9k 条 Spatial-CoT + 3D grounding 记录（1,086 个随机种子）做 Joint Visual-Spatial SFT（解冻 visual.merger，ViT/LLM LoRA r=64），再在线 PAP-GRPO + HQS；未见测试布局 seed=1..12
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2612.13580>

正文核对：
- **framework.backbone** — “All matched methods use the exact same Slow Planner (gpt-6.2-astra at medium reasoning effort via Codex)”
- **framework.backbone** — “evaluating Joint Visual-Spatial SFT and online PAP-GRPO + HQS (Unpruned vs. Intra-Pruned) on a local 7B planner (RoboBrain2.0-7B)”
- **framework.backbone** — “Gemini-4-Argon Slow Planner + local RoboBrain2.0-7B Spotter”
- **framework.actionHead** — “Externalizing stopping to a 1-token ternary Quick Spotter (GO / PASS / ABORT) and 0 ms contact reflexes strips perception out of skills into blindfolded micro-actions”
- **framework.actionHead** — “enabling automatic AST Parameter Lifting into a compact Action Library and amortized multi-stage Action Queues.”
- **framework.architecture** — “a slow-early, fast-late framework uniting a preemptible execution harness with queue-level post-training and reinforcement learning.”
- **framework.architecture** — “pairing front-loaded spatial calibration and an AST-lifted Action Library with multi-step Action Queues, ternary (GO / PASS / ABORT) local visual monitoring”
- **framework.params** — “on a local 7B planner (RoboBrain2.0-7B)”
- **perf.hzNote** — “We consider tabletop manipulation controlled at frequency f_ctrl=20--50 Hz over discrete control steps indexed by t”
- **perf.hzNote** — “Serving RoboBrain2.0-7B locally cuts mean decision latency by 10.6 x (to 0.70 s/call)”
- **perf.hzNote** — “cloud gpt-6.2-sol averages 7.42 s per recorded decision”
- **perf.hzNote** — “Across all five tasks, FlashRUA reduces mean wakeups by 2.77 x (36.0 to 13.0) and mean wall time by 2.13 x (800.4 s to 375.5 s)”
- **perf.benchmarks** — “single-action binary stopping with local RoboBrain2.0-7B achieves the highest observed success rate (60.0%, 6/10), tripling Step-Wise RUA B1”
- **perf.benchmarks** — “reaches 60.0% (3.0 x Step-Wise RUA) on libero_spatial”
- **perf.benchmarks** — “compresses wakeups to 5 (16.4 x vs. Single-Action) and wall time to 304.9 s (5.60 x speedup)”
- **perf.benchmarks** — “Training-free, FlashRUA compresses physical Tower of Hanoi from 82 to 5 wakeups (5.60 x faster)”
- **perf.benchmarks** — “Mean across All 5 Tasks (4/5 Solved Both)”
- **perf.benchmarks** — “strict 0-violation success jumps to 50.0% (6/12) under greedy decoding (100.0% format valid”
- **perf.benchmarks** — “66.7% (8/12) under matched sampling”
- **perf.benchmarks** — “Online strict success 23.8% to 51.2% (8 rollouts/step); aborts 3.08 to 1.50; winning wakeups 7 to 4; winning steps 1070 to 984”
- **training.data** — “After Joint Visual-Spatial SFT on 20.9k pure Spatial-CoT + 3D grounding records across 1,086 randomized seeds (unfreezing visual.merger with ViT/LLM LoRA r=64)”
- **training.compute** — “under a clean 4-GPU DDP protocol (G=8 rollouts/step, 1400-step episode budget)”
- **openness.license** — “License: arXiv.org perpetual non-exclusive license”
- **openness** — “「注」论文正文未给出代码、权重或数据集发布链接，GitHub/HF 检索未见官方仓库，openness 三项均记 unknown”
- **family** — “「注」判定：具名 RUA agent 系统发布（FlashRUA 架构：Action Library + Action Queue + 三元 Spotter + 队列级 RL），有架构图与多基准成绩，按 agent 系统收录，归入 EmbodiedAgent”
- **org** — “School of Computer Science, Shanghai Jiao Tong University, Shanghai, China”
- **org** — “Zhongguancun Academy, Beijing, China”
- **released** — “arXiv:2612.13580v3 [cs.RO] 10 Dec 2026”

### FlowStride（`flowstride`）

- 论文：https://arxiv.org/abs/2611.41600
- 机构 / 发布：University of Twente（特温特大学） · 2026-11
- 框架：本体感受历史编码器 MLP（3 层×256，GELU，128 维潜观测） + 去噪器参数化条件流速度场 MLP（7 层×512），4 步 Euler 积分出关节位置 chunk
- 参数量：1.94 M（评测配置 H=1, N=4）　速度：50 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.41600>

正文核对：
- **framework.backbone** — “It is an MLP with three hidden layers of width 256 and GELU activations [ 56 ], scaled up from BiRoDiff for the larger observation space.”
- **framework.actionHead** — “we parameterise the velocity field of FlowStride through a denoiser D_theta(A,tau,z) that predicts the clean chunk”
- **framework.architecture** — “A conditional flow-matching locomotion policy that maps a proprioceptive history to chunks of joint-position targets with one to four ODE steps.”
- **framework.architecture.velocityField** — “It is an MLP with seven hidden layers of width 512 and GELU activations, the depth of the BiRoDiff denoiser at twice its width.”
- **framework.params** — “FlowStride, H=1 (evaluated) 4 14.17 1.94 M”
- **perf.controlHz** — “Policies run at f_c=50 Hz and send joint-position targets to the PD law ( 1 ).”
- **perf.benchmarks[0]** — “FlowStride ( H=1 , N=4 ) 100 100 100 0 0 0 0 0 0 0.0”
- **perf.benchmarks[1]** — “FlowStride also tracks velocity best among the learned policies on seen commands ( e_v=0.104 m/s, matching the experts, vs. 0.114 for DDPM and 0.134 for MLP-BC)”
- **openness** — “「注」论文未给出权重/代码发布入口；GitHub 与 HF 搜 'FlowStride' 只命中同名前端测试框架，与本文无关。论文引用的 unitree_rl_gym 是专家策略，非 FlowStride 本体。”
- **released** — “arXiv:2611.41600v1 [cs.RO] 30 Nov 2026”

### Forget-Me-Not（`forget-me-not`）

- 论文：https://arxiv.org/abs/2612.12774
- 机构 / 发布：Technical University of Darmstadt / Amazon FAR（达姆施塔特工业大学 / Amazon FAR） · 2026-12
- 框架：Transformer-XL（6 层、dim 256、8 heads，相对位置编码）作为 10 Hz 记忆主干；CNN 抽深度特征，记忆编码器融合本体感受与任务指令成一个 256 维观测 latent；注意力分数驱动的长时条目选择（非 FIFO），条目带 age / 位姿 / 注意力 tag；另有独立学习的 odometer GRU 与辅助预测头 + 50 Hz 残差编码器每步处理本体感受、指令和最新深度特征成 z_t 绕过记忆主干；动作头读记忆读数 h_k 与 z_t 预测关节目标均值，按高斯采样；关节目标由 PD 控制器跟踪
- 参数量：6.72 M（正文 Table IV：6 层 Transformer-XL、dim 256、8 heads，总策略参数 6.72 M）　速度：50 Hz　训练数据：LAFAN1/AMASS/BONES-SEED 参考动作（tracking 任务）；踏脚石与搬运任务靠课程 RL，无需外部动捕；深度图 72×42、0.2–4.0 m
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 Apache-2.0（代码）
- 来源：<https://arxiv.org/abs/2612.12774> · <https://github.com/amazon-far/forget-me-not>

正文核对：
- **framework.architecture** — “We propose Forget-Me-Not , an architecture that keeps a long-horizon visual memory for RL policies in three ways.”
- **framework.architecture** — “Forget-Me-Not splits the policy into a memory backbone running at 10 Hz and an action head running at 50 Hz”
- **framework.backbone** — “As the memory backbone, we use a Transformer-XL [ 14 ] with relative position encodings.”
- **framework.actionHead** — “Then the action head combines h_k and z_t to predict the mean target joint positions, from which the action is sampled as”
- **framework.actionHead** — “a residual encoder processes p_t , c_t , and the latest depth features at every time step into a feature vector z_t that bypasses the memory backbone.”
- **framework.backbone** — “We therefore introduce a learned odometer, a small GRU network separate from the Transformer-XL of the policy.”
- **framework.params** — “Forget-Me-Not 6 layers, dim. 256, 8 heads 6.72 M”
- **perf.controlHz** — “In sync with p_t and c_t , the policy outputs actions at 50 Hz, while we encode a new depth image only at 10 Hz.”
- **perf.hzNote** — “The Transformer-XL attends over a memory of recent and long-term entries at 10 Hz, while a residual path handles the current observations at 50 Hz.”
- **perf.benchmarks[0]** — “Without a box, Forget-Me-Not completes 5 of 5 trials at 10 s and 30 s waits and generalizes to 5 of 5 trials at 60 s with low timing errors”
- **perf.benchmarks[1]** — “With a box, Forget-Me-Not completes 6 of 6 round trips with the small box and 6 of 6 with the tall box.”
- **perf.benchmarks[2]** — “Forget-Me-Not continuously tracks chains of unseen reference motions for 10 min in 3 of 3 trials (no falls or safety stops) with an average final drift of 22+- 2 cm.”
- **perf.benchmarks[3]** — “Forget-Me-Not matches the oracle at nearly 100% success across the 2 to 10 stone training range and out to 18 stones”
- **perf.benchmarks[4]** — “Forget-Me-Not matches the oracle across all corridor lengths for both boxes, achieving 85% to 95% success inside the training range and generalizing well to up to 18 stones.”
- **perf.benchmarks[5]** — “Finally, we repeat the persistence test from Figure 5 (g) in the real world, where Forget-Me-Not passes 5 of 5 trials”
- **training.compute** — “In each of the three tasks, every policy is trained for 25.2 billion environment steps on 8 L40S GPUs, which takes 50 to 65 hours for Forget-Me-Not .”
- **openness.code** — “This code is released under the Apache-2.0 license. See LICENSE for details.（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方仓库 amazon-far/forget-me-not 提供 JAX 训练/评测代码，但只把 checkpoint 存到 logs/train/ 本地路径，未提供公开权重下载；HF 未见作者发布的模型页。”
- **openness.data** — “「注」训练参考动作来自 LAFAN1/AMASS/BONES-SEED 公开 mocap；官方仓库 README 明确 Bones-SEED 未随仓库提供，需按各自许可另行获取，未见作者整理的数据包。”
- **released** — “「注」arXiv v1 提交于 2026-12-08，released 取 2026-12。”

### FreeStrike（`freestrike`）

- 论文：https://arxiv.org/abs/2612.26546
- 机构 / 发布：北京大学 / 北京加速进化科技有限公司（Booster Robotics） · 2026-12
- 框架：PPO actor/critic 为分离的 (512,256,128) MLP（ELU + 观测归一化），94 维观测（躯干系姿态、5 帧羽毛球位置、关节位置/速度、上一动作）；可选 AMP 判别器 + actor 输出每个驱动关节一个位置偏移（归一化策略命令），50 Hz 更新；部署只转移 actor 与冻结观测归一化器，丢弃 critic 与 AMP 判别器
- 参数量：未公开　速度：50 Hz　训练数据：Isaac Lab 中 Booster T1 仿真训练（4,096 并行环境）；T1/T2 重定向参考动作供 AMP；真机 27 次硬件会话、84 个可识别来球评估
- 开源：权重 未公开 / 代码 open / 数据 partial / 许可 MIT（代码，官方仓库）
- 来源：<https://arxiv.org/abs/2612.26546> · <https://github.com/ailab-pku/BadmintonLab-Motion>

正文核对：
- **released** — “arXiv:2612.26546v1 [cs.RO] 16 Dec 2026”
- **family** — “「注」具名人形羽毛球 RL 系统与全身策略，50 Hz 输出关节位置目标并真机部署，归 MotionControl”
- **framework.architecture** — “We present FreeStrike, a reinforcement learning system that trains whole-body policies to satisfy these objectives jointly.”
- **framework.backbone** — “Both actor and critic use the same ordered 94-dimensional observation in the reference runner”
- **framework.backbone** — “Actor and critic Separate (512,256,128) MLPs with ELU and observation normalization”
- **framework.actionHead** — “The actor outputs one position offset per actuated joint.”
- **framework.actionHead** — “Deployment transfers the striking actor and its frozen observation normalizer, without the critic or the AMP discriminator.”
- **framework.params** — “「注」正文只给 actor/critic 隐层 (512,256,128) 与 94 维观测，未报总参数量，params 写未公开”
- **perf.controlHz** — “Each simulation step is 5 ms; actions are updated every four simulation steps, at 50 Hz.”
- **perf.controlHz** — “Five shuttle samples span 80 ms at uninterrupted 50 Hz control.”
- **perf.hzNote** — “Distance and filtered contact force are sampled at 200 Hz, using pre-impact geometry and velocity on the contact substep.”
- **perf.hzNote** — “One control step contains four 5 ms physics substeps.”
- **perf.hzNote** — “「注」50 Hz 为策略观测/动作更新频率（每控制步 4×5 ms 物理子步）；200 Hz 是接触力/距离采样率，不是控制频率”
- **perf.benchmarks[0]** — “Across 122,880 attempts, task-only clear combined contact with no fall or excessive-tilt termination in 99.84% of cases.”
- **perf.benchmarks[0]** — “separately trained clear, drop, and lift policies reached their target regions on 64.65–82.23% of attempts”
- **perf.benchmarks[0]** — “Clear No 99.92 99.85 79.88 0.037”
- **perf.benchmarks[0]** — “Drop No 99.97 91.81 82.23 0.005”
- **perf.benchmarks[0]** — “Lift No 99.80 89.08 64.65 0.172”
- **perf.benchmarks[1]** — “Across 27 hardware sessions, 54 of 84 identified feeds (64.3%) met the outgoing speed and direction criteria”
- **perf.benchmarks[1]** — “48 of the same 84 feeds qualified (57.1%; Table IV).”
- **training.data** — “The simulation uses Isaac Lab with a floating-base Booster T1 articulation, self-collision enabled, and eight position and four velocity solver iterations.”
- **training.data** — “Parallel environments 4,096”
- **training.compute** — “50,000 and 1,000 PPO iterations, respectively”
- **training.compute** — “「注」正文未报训练 GPU 型号与总卡时；参考配置为 4,096 并行环境、50,000 PPO iterations（AMP 1,000），compute 写未公开”
- **openness.code** — “MIT License（来源：官方仓库，非论文正文）”
- **openness.code** — “T1 shot-specific registrations are: BadmintonLab-Motion BadmintonLab-Motion-Clear BadmintonLab-Motion-Drop BadmintonLab-Motion-Lift（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方仓库 ailab-pku/BadmintonLab-Motion 含训练/回放脚本、参考动作与 demo/t1 演示视频，但无 checkpoint 或 HF 权重页；weights 判 unknown（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」官方仓库打包 T1/T2 参考动作 npz 与场地/机器人资产，未见真机日志或完整训练轨迹数据；data 判 partial（来源：官方仓库，非论文正文）”
- **openness.data** — “packaged T1 and T2 reference clips used by AMP（来源：官方仓库，非论文正文）”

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

### GaLaDrive（`galadrive`）

- 论文：https://arxiv.org/abs/2612.22137
- 机构 / 发布：The University of Tokyo（东京大学）/ Xi'an Jiaotong University / Yinwang Intelligent Technologies / Peking University · 2026-12
- 框架：Gaussian Perception：ResNet-50–FPN（OPUS 初始化）处理 8 路 320×608 环视图像，800 seed queries 输出 28,800 个语义高斯；GaussianAE 压成 512×32 潜变量；WorldDiT/ActionDiT 各 12 层、宽 768、12 头 + ActionDiT 经单向 MoT 注意力读取 WorldDiT 中间世界特征（KV 缓存复用），以 flow matching 生成 ego 轨迹；默认 W1/A2（一次世界前向复用两次动作更新）
- 参数量：421M 在线参数（正文未拆分 Gaussian Perception / GaussianAE / WorldDiT / ActionDiT 各占多少；总参数量未另报）　速度：未公开　训练数据：由公开 OpenScene trainval 与 NuPlan-Occ 对齐构建 576,025 帧语义占据训练集；联合训练用 85,109 个 navtrain 锚点
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.22137> · <https://github.com/SYangKay/GaLaDrive>

正文核对：
- **released** — “arXiv:2612.22137v1 [cs.CV] 14 Dec 2026”
- **org** — “The University of Tokyo”
- **org** — “Affiliation: Xi’an Jiaotong University”
- **org** — “Affiliation: Yinwang Intelligent Technologies Co., Ltd.”
- **org** — “Affiliation: Peking University”
- **family** — “「注」判 WAM：具名驾驶世界动作模型，联合预测未来语义高斯场景潜变量与 ego 轨迹，有架构、参数量与 NAVSIM 成绩”
- **framework.architecture** — “We propose GaLaDrive, an efficient WAM that models world dynamics in semantic Gaussian latent space.”
- **framework.architecture** — “We introduce GaLaDrive, which jointly models future world states and driving actions in a compact 3D semantic Gaussian latent space.”
- **framework.architecture** — “WorldDiT predicts future scene latents, while ActionDiT reads intermediate world features through one-way MoT attention to generate the ego trajectory.”
- **framework.backbone** — “Gaussian Perception uses a ResNet-50–FPN backbone initialized from OPUS [ 30 ] to process eight camera views at 320x 608 resolution.”
- **framework.backbone** — “WorldDiT and ActionDiT each use 12 layers, a hidden dimension of 768, and 12 attention heads”
- **framework.backbone** — “GaussianAE produces a 512x 32 latent representation.”
- **framework.actionHead** — “ActionDiT reads intermediate world features through one-way attention, using representations learned from future-scene supervision to generate trajectories.”
- **framework.params** — “With 421M online parameters, GaLaDrive achieves 90.0 and 36.7 EPDMS on NAVSIM v2 Navtest and Navhard, respectively.”
- **framework.params** — “「注」正文仅报 421M online parameters，未拆分 Gaussian Perception/GaussianAE/WorldDiT/ActionDiT 各占多少；Gaussian Perception 与 GaussianAE 训练时冻结但推理仍运行（附录 C），总参数量未另报”
- **training.data** — “we construct a dataset of 576,025 frames with semantic occupancy labels by aligning the 2 Hz nuPlan recordings in OpenScene trainval”
- **training.compute** — “All training stages use eight NVIDIA B200 GPUs.”
- **training.compute** — “Joint training uses 85,109 navtrain samples for 100 epochs, with a global batch size of 192 and a warmup–cosine learning-rate schedule.”
- **hzNote** — “GaLaDrive uses 421M parameters and runs in 140 ms with 1.95 GB peak GPU memory.”
- **hzNote** — “「注」正文未给闭环控制频率；140 ms 为单张 A100 上端到端推理（batch=1，W1/A2），峰值显存 1.95 GB；不把 1/140 ms 反推为 Hz”
- **benchmark** — “GaLaDrive achieves 90.0 EPDMS on Navtest, outperforming the compared conventional end-to-end planners, vision language planners, and world action models (Table 2 ).”
- **benchmark** — “It exceeds Metis by 0.5 points and falls only 0.3 points below the human reference.”
- **benchmark** — “GaLaDrive achieves 36.7 EPDMS in pseudo closed loop evaluation with 421M parameters”
- **benchmark** — “GaLaDrive achieves 90.8 PDMS on NAVSIM v1 Navtest, outperforming all compared conventional end-to-end planners, vision–language planners, and world–action models in Table S1 .”
- **weights** — “Checkpoints are coming soon. No pretrained weights are included in this revision.（来源：官方仓库，非论文正文）”
- **code** — “Code: github.com/SYangKay/GaLaDrive”
- **code** — “Official repository SYangKay/GaLaDrive provides configs, src, scripts, tests and occ_baseline（来源：官方仓库，非论文正文）”
- **data** — “「注」训练数据由公开 OpenScene/nuPlan-Occ/NAVSIM 对齐构建（576,025 帧），官方仓库声明不重分发数据、未发布自建对齐数据集，data 判 unknown”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **license** — “「注」官方仓库未见显式 LICENSE 文件，第三方组件保留原许可”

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

### GazeWAM（`gazewam`）

- 论文：https://arxiv.org/abs/2612.06653
- 机构 / 发布：Meta · Georgia Institute of Technology · 2026-12
- 框架：Cosmos3-Nano 双塔：冻结的 Qwen3-VL-8B reasoner（读凝视中心裁剪图与意图问题）+ rectified-flow 生成器，读 reasoner 各层 K/V + 生成器去噪未来视频潜变量与头部/腕部动作；凝视 token 携带历史凝视点并用 3D RoPE 定位所注视视频块
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 open / 数据 partial / 许可 CC BY-NC（官方仓库；第三方 cosmos-framework 为 OpenMDW-1.1）
- 来源：<https://arxiv.org/abs/2612.06653> · <https://github.com/facebookresearch/GazeWAM>

正文核对：
- **released** — “arXiv:2612.06653v1 [cs.CV] 04 Dec 2026”
- **framework.architecture** — “We present GazeWAM, to our knowledge the first world action model that reads intent from natural gaze, built on Cosmos 3 [ 56 ] .”
- **framework.architecture** — “From 0.75 s of past video, head and wrist motion, and gaze, it generates the next 2 s of video and motion.”
- **framework.backbone** — “Cosmos3-Nano is a mixture of transformers with two equally deep towers: a Qwen3-VL reasoner ( R ) [ 2 ] and a generator ( G ) .”
- **framework.backbone** — “The reasoner is initialized from Qwen3-VL-8B and further trained in Cosmos 3.”
- **framework.backbone** — “The frozen Cosmos 3 reasoner reads one image-text prompt: a fixed caption, an image prefix, 13 gaze-centered image crops, and the intent question.”
- **framework.actionHead** — “The generator denoises future video latents and head and wrist actions.”
- **framework.architecture** — “At every layer, it reads the keys and values of the reasoner ( K_R,V_R ) through a shared attention.”
- **framework.actionHead** — “Gaze tokens carry the past gaze samples and take the 3D RoPE position of the gazed video patch.”
- **framework.params** — “We initialize from Cosmos3-Nano and follow its official action post-training setup [ 56 ] .”
- **framework.params** — “This pathway adds no parameters.”
- **perf.controlHz** — “「注」模型输出未来 2 s 视频/头腕运动，用于人因辅助预测，不是机器人闭环控制器，controlHz 写未公开”
- **hzNote** — “Their gaze was recorded at 30 Hz, so we keep every third sample to match the 10 Hz gaze of the other recordings.”
- **benchmark** — “With gaze, correct reaches rise from 53.9% to 61.9% when three or more other objects are closer to the hand than the target, and false reaches drop from 14.7% to 11.1%.”
- **benchmark** — “GazeWAM (ours) ✓ 70.5 64.9 61.9 11.1”
- **benchmark** — “GazeWAM sees only the past, yet it picks the right object almost as often: in 70.5% of positives, against 71.3% for TextWAM ( Tab. 2 )”
- **weights** — “官方 README：GazeWAM weights, frozen data, motion encoder — huggingface.co/facebook/GazeWAM (coming soon)；当前 HF 页面不可访问，weights 写 unknown（来源：官方仓库，非论文正文）”
- **code** — “官方仓库 facebookresearch/GazeWAM 于 2026-12-04 发布 GazeWAM code release，含训练/采样/评分/数据构建代码（来源：官方仓库，非论文正文）”
- **data** — “官方 README：NymeriaPlus 原始数据须在项目页接受许可后下载；冻结标签与索引随 HF 发布标为 coming soon，data 判 partial（来源：官方仓库，非论文正文）”
- **license** — “官方仓库：The majority of GazeWAM is licensed under CC-BY-NC, however portions of the project are available under separate license terms（来源：官方仓库，非论文正文）”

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

### Genie 3（`genie-3`）

- 论文：https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/
- 机构 / 发布：Google DeepMind · 2025-08
- 框架：未公开 + 未公开
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 closed / 代码 closed / 数据 未公开 / 许可 未公开
- 来源：<https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/>

正文核对：
- **released** — “August 5, 2025”
- **family** — “a general purpose world model that can generate an unprecedented diversity of interactive environments（来源：官方博客，非论文正文）”
- **perf.hzNote** — “Genie 3 can generate dynamic worlds that you can navigate in real time at 24 frames per second, retaining consistency for a few minutes at a resolution of 720p.（来源：官方博客，非论文正文）”
- **perf.hzNote** — “with visual memory extending as far back as one minute ago（来源：官方博客，非论文正文）”
- **perf.hzNote** — “The model can currently support a few minutes of continuous interaction, rather than extended hours.（来源：官方博客，非论文正文）”
- **framework.architecture** — “During the auto-regressive generation of each frame, the model has to take into account the previously generated trajectory that grows with time.（来源：官方博客，非论文正文）”
- **framework.architecture** — “which we refer to as promptable world events（来源：官方博客，非论文正文）”
- **framework.architecture** — “Other methods such as NeRFs and Gaussian Splatting also allow consistent navigable 3D environments, but depend on the provision of an explicit 3D representation.（来源：官方博客，非论文正文）”
- **openness.weights** — “we are announcing Genie 3 as a limited research preview, providing early access to a small cohort of academics and creators（来源：官方博客，非论文正文）”
- **links.site** — “「注」https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://deepmind.google/blog/genie-3-a-new-frontier-for-world-models/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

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

### Genius-Holo（`genius-holo`）

- 论文：https://arxiv.org/abs/2612.15208
- 机构 / 发布：Jingshuo.ai（通讯作者邮箱 qian.ye@weride.ai） · 2026-12
- 框架：理解塔与生成塔均由 Qwen3-VL-2B 初始化（双塔独立参数）；T-RAE 视频 latent 编码器冻结，采用 ViT 重建主干 + 冻结 VFM + STA Pool + TCA Decoder，latent C=1152、时序压缩 4x + 生成塔以 flow matching 对连续动作与未来视觉 latent 联合去噪；动作从高斯噪声出发、UniPC 迭代去噪，经逆运动学转为机器人关节指令；LIBERO 8 步 / RoboTwin 2.0 32 步动作块
- 参数量：未公开　速度：未公开　训练数据：多源联合预训练：机器人操作轨迹、带动作标注的的第一人称人类视频、无动作标注人类视频、通用视频、视觉语言与文本数据；T-RAE 独立用机器人/第一人称人类/通用动作视频做视频重建训练
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文正文）
- 来源：<https://arxiv.org/abs/2612.15208>

正文核对：
- **architecture** — “In this work, we propose Genius-Holo ( Fig. 1 ), a unified Mixture-of-Transformers (MoT) model [ 46 ] for vision-language understanding, world prediction, and action generation.”
- **architecture** — “we adopt an MoT architecture [ 46 ] ( Fig. 2 ), in which two towers with separate parameters handle understanding and generation.”
- **architecture** — “Genius-Holo employs understanding and generation towers with separate parameters.”
- **backbone** — “The understanding tower U and generation tower G are initialized from Qwen3-VL-2B [ 4 ]”
- **backbone** — “the input projections and output heads for actions and vision are randomly initialized”
- **params** — “The understanding tower U and generation tower G are initialized from Qwen3-VL-2B [ 4 ]”
- **params** — “T-RAE remains frozen, and all other parameters are optimized jointly.”
- **actionHead** — “The understanding factor models text output autoregressively, and the generation factor models actions and future visual states via flow matching.”
- **actionHead** — “Actions are initialized from Gaussian noise, iteratively denoised with UniPC [ 89 ] , and converted into joint commands of the target robot via inverse kinematics.”
- **hzNote** — “The AP action horizon is 8 steps for LIBERO and 32 steps for RoboTwin 2.0.”
- **benchmark** — “Genius-Holo achieves the highest average success rate of 99.2%,”
- **benchmark** — “Genius-Holo achieves the highest average success rate of 92.6%,”
- **benchmark** — “It leads in the clean setting with a success rate of 93.5% and maintains a high success rate of 91.7% under randomization.”
- **benchmark** — “Genius-Holo achieves an average success rate of 80.0%,”
- **benchmark** — “Genius-Holo achieves an overall success rate of 85.0%,”
- **trainingData** — “Genius-Holo is jointly pretrained on robot manipulation trajectories, human videos, general videos, and vision-language and text data.”
- **compute** — “For the main benchmark results, we post-train on LIBERO for 10 epochs using 16 GPUs and on RoboTwin 2.0 for 10 epochs using 64 GPUs.”
- **released** — “arXiv:2612.15208v2 [cs.RO] 10 Dec 2026”
- **org** — “Jingshuo.ai”
- **org** — “qian.ye@weride.ai”
- **license** — “License: CC BY 4.0”
- **hzNote** — “「注」正文未给闭环控制频率；无 Hz 或延迟数值，仅给动作块长度（LIBERO 8 步、RoboTwin 2.0 32 步）与 UniPC 迭代去噪”
- **params** — “「注」新增动作/视觉输入投影与输出头参数量正文未报”
- **weights** — “「注」论文正文无官方 GitHub/HF 权重入口，外部检索亦未找到 Genius-Holo 官方模型卡，判 unknown（未见公开）”
- **code** — “「注」论文正文无官方代码仓库链接，外部检索亦未找到 Genius-Holo 官方代码仓库，判 unknown（未见公开）”
- **data** — “「注」论文给出预训练数据配方但未发布数据集下载入口，判 unknown（未见公开）”

### GeoAlign-WAM（`geoalign-wam`）

- 论文：https://arxiv.org/abs/2612.16256
- 机构 / 发布：Nanyang Technological University（南洋理工大学） · 2026-12
- 框架：沿用 Fast WAM 的 Wan2.2-5B 视频扩散 Transformer 世界主干；冻结视频 VAE 分别编码 RGB 与机器人基座坐标 XYZ 点图；主视角+腕部两个 RGB-D，4 个 224×224 panel 拼成 224×896 输入；文本条件 T5 宽 4096 + 较小 action expert 经共享注意力由当前 clean context 预测 7 维 delta 末端执行器动作块（32 步）；推理做 K=10 次 flow 更新、执行前 10 步后 replan；训练期轻量 CNN 辅助头从未来 latent 预测动作，对称几何-动作对齐损失，部署时移除未来生成分支与辅助头
- 参数量：6.3B　速度：20 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 closed / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.16256>

正文核对：
- **released** — “arXiv:2612.16256v1 [cs.RO] 10 Dec 2026”
- **framework.architecture** — “We present GeoAlign-WAM, a geometry-aware world action model that combines a pretrained video prior with pixel-aligned pointmaps in the robot base frame.”
- **framework.backbone** — “GeoAlign-WAM builds on Fast WAM [ 31 ] , coupling the Wan2.2-5B video diffusion transformer [ 28 ] to a smaller action expert through shared attention.”
- **framework.params** — “Model size 6.3B parameters”
- **perf.controlHz** — “Actions follow the seven-dimensional delta end-effector interface of Eq. ( 2 ) at 20 Hz.”
- **framework.actionHead** — “At inference, the expert performs K=10 flow updates, executes the first ten actions, and replans.”
- **framework.architecture** — “Structured attention prevents the action branch from accessing future tokens, allowing the future-generation branch and auxiliary head to be removed at deployment.”
- **hzNote** — “Both provide 640x 480 color and depth images at 15 Hz.”
- **benchmark** — “GeoAlign-WAM achieves 97.4% success on LIBERO, 81.0% on LIBERO-Plus, 83.1% on LIBERO-Occ, and 84.0% across three real-robot tasks.”
- **benchmark** — “On LIBERO-Occ (Table 4 ), GeoAlign-WAM achieves 83.1% mean success, compared with 71.2% for Fast WAM, a gain of 11.9 percentage points.”
- **benchmark** — “Table 6 reports success rates of 80%, 84%, and 88% for GeoAlign-WAM on Pick Cup, Stack the Cup, and Color Match, respectively”
- **benchmark** — “Mean success is 84.0%, compared with 70.7% for RGB-only Fast WAM and 62.7% for pi_0.5 , giving gains of 13.3 and 21.3 percentage points.”
- **site** — “Project page: https://lzrbit.github.io/GeoAlign-WAM/ .”
- **code** — “The code repository is not publicly accessible（来源：官方仓库，非论文正文）”
- **weights** — “「注」论文正文与官方项目页均未提供 HF 模型页或 checkpoint 下载，外部检索未见官方权重发布，weights 判 unknown”
- **data** — “「注」论文使用公开 LIBERO 系列基准与自采真机数据，未给出本项目数据发布入口，data 判 unknown”

### GeoVLA（`geovla`）

- 论文：https://arxiv.org/abs/2508.09071
- 机构 / 发布：Tianjin University / Dexmal / Tsinghua University · 2025-08
- 框架：Prismatic-7B（VLM），用 OpenVLA 发布的预训练权重初始化 + 3D-enhanced Action Expert（3DAE）：模态专属专家融合视觉与几何特征，输出动作序列（官方仓库为 DiT 动作头，含 MoE 变体）
- 参数量：未公开　速度：未公开　训练数据：VLM 继承 OpenVLA 在 Open X-Embodiment 上的预训练权重；仿真 LIBERO / ManiSkill2，真机 WidowX-250s + RealSense-435i
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 MIT（官方仓库）；论文 CC BY-NC-SA 4.0
- 来源：<https://arxiv.org/abs/2508.09071> · <https://github.com/linsun449/geovla.code>

正文核对：
- **name** — “In this paper, we present GeoVLA, a novel VLA framework that effectively integrates 3D information to advance robotic manipulation.”
- **framework.backbone** — “The VLM component in GeoVLA is Prismatic-7B ( Karamcheti et al., 2024 ) , initialized using the pre-trained weights released by OpenVLA”
- **framework.params** — “The VLM component in GeoVLA is Prismatic-7B ( Karamcheti et al., 2024 ) , initialized using the pre-trained weights released by OpenVLA”
- **framework.architecture** — “it converts depth maps into point clouds and employs a customized point encoder, called Point Embedding Network, to generate 3D geometric embeddings independently.”
- **framework.actionHead** — “called 3D-enhanced Action Expert, which combines information from different sensor modalities to produce precise action sequences.”
- **perf.benchmark** — “Overall, GeoVLA achieves an average success rate of 97.7%, outperforming both CogACT ( Li et al., 2024 ) (93.2%) and OpenVLA-OFT ( Kim et al., 2025a ) (95.3%).”
- **perf.benchmark** — “GeoVLA achieves the highest overall success rate of 77%, clearly surpassing both CogACT (69%) and Dita (66%).”
- **perf.benchmark** — “yielding an overall average success rate of 86.3%, which outperforms pi_0 and CogACT 28.8% and 10.0% respectively by a clear margin.”
- **openness.code** — “this is the official implementation of GeoVLA（来源：官方仓库，非论文正文）”
- **openness.license** — “MIT License（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方仓库仅提供训练/微调/部署代码，训练需从 OpenVLA Prismatic checkpoint 初始化，未找到 GeoVLA 权重下载页或 HF 模型卡”
- **perf.controlHz** — “「注」全文未出现 Hz、推理时延或闭环控制频率，perf.controlHz 记为未公开”

### GET-VLA（`get-vla`）

- 论文：https://arxiv.org/abs/2612.21757
- 机构 / 发布：Tsinghua University · 2026-12
- 框架：XS-VLA（SmolVLA 0.24B 变体；SmolVLM2-256M-Video-Instruct 主干，16 层） + XS-VLA 流匹配动作专家（flow-matching action expert）；每次查询预测 50×7 维动作块，10 步去噪，执行前 10 步后重观测
- 参数量：部署 244.85M（244,853,416）；训练总计 331.97M，可训练 217.15M　速度：未公开　训练数据：LIBERO 40-task 1,693 条演示（273,465 帧，HuggingFaceVLA/libero）+ ALOHA 三任务真机演示 1 h 13 min 28 s（30 FPS）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license（论文）；MIT（官方项目页仓库）
- 来源：<https://arxiv.org/abs/2612.21757>

正文核对：
- **released** — “arXiv:2612.21757v1 [cs.RO] 14 Dec 2026”
- **org** — “Affiliation: Department of Computer Science and Technology, Tsinghua University”
- **framework.architecture** — “We introduce Grounded Execution Tokens (GET), a continuous execution interface jointly shaped by task discrimination and spatial future-feature prediction.”
- **framework.architecture** — “GET forms four execution tokens from current images and instructions to condition actions, retaining direct visual and state pathways.”
- **framework.architecture** — “At each policy query, GET reads the current images and instruction to form continuous execution tokens.”
- **framework.architecture** — “The action branch receives these tokens alongside direct visual and robot-state inputs, with its raw text positions masked.”
- **framework.backbone** — “Built on XS-VLA, GET-VLA achieves 92.75% mean success across two training seeds on LIBERO, 2.50 percentage points above XS-VLA’s reported two-seed mean”
- **framework.backbone** — “the SmolVLA (0.24B) variant [ 41 ] , based on SmolVLM2-256M-Video-Instruct [ 19 ] (SmolVLM2-256M for short), and label our partially unfrozen retraining SmolVLA (256M backbone).”
- **framework.backbone** — “We instantiate GET-VLA on XS-VLA [ 25 ] , treating the inherited controller as an implementation platform.”
- **framework.actionHead** — “GET-VLA uses the flow-matching action expert and latent conditioning from XS-VLA [ 25 ] (Sections 3.2 and 3.5).”
- **framework.actionHead** — “Each query generates a 50-action chunk; evaluation executes its first ten actions before acquiring a new observation and recomputing GET.”
- **framework.actionHead** — “The action branch consumes all four GET vectors together with pre-language visual embeddings and robot state.”
- **framework.params** — “GET-VLA has 331,970,856 parameters during training, of which 217,152,552 are trainable. Its deployment checkpoint stores 244,853,416 parameters (about 245M).”
- **framework.params** — “GET-VLA has 244.85M deployment, 331.97M training-total, and 217.15M trainable parameters (Appendix A.1 ).”
- **training.data** — “The main GET run uses all 1,693 demonstrations (273,465 frames) in the 40-task HuggingFaceVLA/libero version.”
- **training.data** — “The demonstrations, recorded at 30 FPS, totaled 1 hour 13 minutes 28 seconds.”
- **training.compute** — “For LIBERO, we train GET-VLA mainly on two RTX 3090 GPUs and evaluate on one, excluding pretraining and CSD.”
- **training.compute** — “We report 80K checkpoints; the main GET run was configured for 160K.”
- **training.compute** — “We use four RTX 3090 GPUs with training seed 1000 and an effective batch size of 32”
- **perf.controlHz** — “「注」正文未给闭环控制频率或推理延迟数值，仅给动作块与去噪步数，perf.controlHz 记未公开。”
- **perf.hzNote** — “For the local XS-VLA run and both GET-VLA training seeds, each policy query executes ten actions and uses ten flow-denoising steps.”
- **perf.hzNote** — “「注」未给 Hz/延迟；50 步动作块、执行前 10 步、10 步去噪为正文口径，未拿底层仿真频率冒充。”
- **perf.benchmarks[0]** — “GET reports two training seeds with 100 rollouts per suite per seed”
- **perf.benchmarks[0]** — “Table 1 compares GET-VLA’s 92.75% two-seed mean with XS-VLA’s reported 90.25% two-seed mean [ 25 ] , a difference of 2.50 percentage points.”
- **perf.benchmarks[0]** — “Overall success is 93.50% for seed 1000 and 92.00% for seed 1002.”
- **perf.benchmarks[0]** — “GET-VLA 0.24485 d 96.00 94.50 90.50 90.00 92.75”
- **perf.benchmarks[1]** — “On a physical ALOHA robot, one jointly trained policy succeeds in 20/20 cup placements, 18/20 spoon-and-bowl placements, and 4/20 cube-stacking trials (Appendix H ).”
- **perf.benchmarks[1]** — “We ran 20 trials per task.”
- **perf.benchmarks[2]** — “Our reported LIBERO-Plus subset [ 14 ] contains one variant per retained category for each of 40 base tasks: six categories and 240 variants.”
- **perf.benchmarks[2]** — “Across all rollouts, XS-VLA achieves 57.35% success and GET-VLA 56.81%. Giving each category equal weight yields 60.38% and 57.29%, respectively.”
- **perf.benchmarks[2]** — “In a post-hoc analysis excluding camera viewpoint, five-category macro success rises from 61.95% to 63.65%.”
- **perf.benchmarks[2]** — “GET-VLA scores 27.00 percentage points below XS-VLA on camera shifts and 17.50 points below it on layout changes.”
- **perf.benchmarks[3]** — “With both auxiliary weights set to zero, the retained GET architecture achieves 324/400 successes (81.00%) using the base-policy objective alone.”
- **perf.benchmarks[3]** — “Task CE alone yields 87.25%, while future supervision alone yields 77.00%, with Goal at 46%. Combining both objectives yields 93.50%.”
- **perf.benchmarks[3]** — “The seed-1000 normal evaluation (93.50%) is shared by both comparisons; zero and fixed-initial GET score 61.50% and 83.75%.”
- **openness.code** — “Code is coming soon（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方项目页/仓库（https://github.com/999tom/get-vla）仅含页面与 README，未见权重或 HF 模型页；README 写 Code is coming soon，判 unknown（未见公开）。”
- **openness.data** — “「注」训练用公开 LIBERO 演示（HuggingFaceVLA/libero）与自采 ALOHA 真机数据，官方未发布数据入口，判 unknown（未见公开）。”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **license** — “MIT License（来源：官方仓库，非论文正文）”
- **links.site** — “https://999tom.github.io/get-vla/（来源：官方页面，非论文正文）”
- **判定** — “「注」判定：具名紧凑 VLA 策略 GET-VLA（完整策略发布，含架构、参数量、LIBERO 与 ALOHA 真机成绩）；按 VLA 收录。”

### GigaBrain-0（`gigabrain-0`）

- 论文：https://arxiv.org/abs/2510.19430
- 机构 / 发布：GigaAI · 2025-10
- 框架：PaliGemma2 VLM + SigLIP（首层卷积零初始化扩到 RGB-D 输入，训练时随机丢掉深度通道）；Small 版换 SmolVLM2 + action DiT + flow matching 预测动作 chunk；VLM 头另加离散动作 token 预测；具身 CoT 用 10 个可学习轨迹 token + GRU 回归 2D 轨迹
- 参数量：GigaBrain-0-Small 402M（动作专家约 100M）；GigaBrain-0 本体论文未给参数量，官方 HF 模型卡为 3.5B（GigaBrain-0-3.5B-Base）　速度：未公开　训练数据：自采 1182 小时真机数据（AgiBot G1 983 小时 + Agilex Cobot Magic 199 小时，14 类真实场景）+ 世界模型生成数据（视频生成、Real2Real、human transfer、view transfer、Sim2Real）
- 开源：权重 open / 代码 open / 数据 closed / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2510.19430> · <https://github.com/open-gigaai/giga-brain-0>

正文核对：
- **backbone** — “it leverages a pretrained Vision-Language Model (VLM), PaliGemma2 ( Steiner et al., 2024 ) , to encode multimodal inputs, and employs an action Diffusion Transformer (DiT)”
- **actionHead** — “we augment the VLM head with discrete action token prediction ( Pertsch et al., 2025 ) , which significantly accelerates pretraining convergence”
- **architecture** — “GigaBrain-0 adopts a mixture-of-transformers ( Liang et al., 2024 ) architecture”
- **params** — “GigaBrain-0-Small 840 402 M 1.9 0.13 80%”
- **params** — “https://huggingface.co/open-gigaai/GigaBrain-0-3.5B-Base（来源：官方模型卡，非论文正文）”
- **trainingData** — “we collect 1182 hours proprietary data using Agilex Cobot Magic platform (199 hours) and the AgiBot G1 platform (983 hours)”
- **hzNote** — “GigaBrain-0-Small 840 402 M 1.9 0.13 80%”
- **benchmark** — “GigaBrain-0-Small 840 402 M 1.9 0.13 80%”
- **benchmark** — “Further increasing alpha to 75% and 90% yields additional gains, pushing the success rate above 80%”
- **benchmark** — “As alpha increases from 0 to 75%, the success rate climbs sharply, surpassing 90%”
- **benchmark** — “As alpha increases from 0 to 90%, the success rate rises sharply, exceeding 80%”
- **weights** — “[2025/11/27] Released GigaBrain-0 model weights.（来源：官方仓库，非论文正文）”
- **code** — “[2025/11/27] Released the model architecture, as well as the pre-training and post-training implementations.（来源：官方仓库，非论文正文）”
- **data** — “「注」正文写明 1182 小时为 proprietary data；官方仓库 Data 段只描述后续 GigaBrain-0.7 的 37.3k 小时数据构成，HF 上 open-gigaai 仅放出 GigaBrain-0.7-SampleData 等样例数据，未见 GigaBrain-0 训练数据 → 判 closed”
- **license** — “license: apache-2.0（来源：官方模型卡，非论文正文）”
- **links.github** — “https://github.com/open-gigaai/giga-brain-0（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “https://gigabrain0.github.io（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **released** — “「注」arXiv 2510.19430 首次提交于 2025-10，released 取 2025-10”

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

### GigaWorld-0（`gigaworld-0`）

- 论文：https://arxiv.org/abs/2511.19861
- 机构 / 发布：GigaAI · 2025-11
- 框架：GigaWorld-0-Video-Dreamer：3D VAE（4,8,8 压缩，16 通道）+ T5 文本编码 + 稀疏注意力 DiT + MoE FFN（4 专家）；3D 侧用 3DGS/Trellis 重建与 Qwen3-VL 物理专家 + 无端到端动作头：GigaWorld-0-IDM 从生成视频反推机械臂动作；GigaWorld-0-3D-Act 合成可执行机械臂运动，产物供 VLA 训练
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0（官方仓库 LICENSE / HF 模型卡）
- 来源：<https://arxiv.org/abs/2511.19861> · <https://github.com/open-gigaai/giga-world-0>

正文核对：
- **framework.backbone** — “The core generative backbone of GigaWorld-0-Video-Dreamer is a DiT built upon sparse attention mechanisms ( Hassani et al., 2023 ) .”
- **framework.backbone** — “For text conditioning, we utilize the T5 encoder ( Raffel et al., 2020 ) to extract textual embeddings.”
- **framework.actionHead** — “We then train an Inverse Dynamics Model, GigaWorld-0-IDM , to infer the corresponding robotic arm actions from these generated videos.”
- **framework.architecture** — “the introduced GigaWorld-0 comprises GigaWorld-0-Video and GigaWorld-0-3D .”
- **framework.architecture** — “GigaWorld-0-Video-Dreamer serves as our Video Foundation Model—a Mixture-of-Experts (MoE) architecture for image-text-to-video (IT2V) generation”
- **params** — “GigaWorld-0-Video-Dreamer , with only 2B activated parameters, consistently outperforms the comparable Cosmos-Predict2.5-2B”
- **benchmark** — “GigaWorld-0-Video-Dreamer 2B(Act.) 97.6 97.6 48.1 93.6 66.8 99.2 12.6 91.9 88.2 82.07”
- **benchmark** — “GigaWorld-0-Video-Dreamer 2B(Act.) 0.966 0.586 0.529 0.920 0.540 0.481 0.894 0.638 0.446”
- **hzNote** — “「注」世界模型作数据引擎，不闭环控制；正文未报控制频率或推理延迟”
- **code** — “官方仓库 open-gigaai/giga-world-0 公开训练/推理脚本与配置，LICENSE 为 Apache-2.0（来源：官方仓库，非论文正文）”
- **weights** — “HF 仓库 open-gigaai/GigaWorld-0-Video-Pretrain-2b 与 open-gigaai/GigaWorld-0-Video-GR1-2b 放出 2b 权重（来源：官方仓库，非论文正文）”
- **data** — “「注」仓库只提供用户自备视频的数据打包脚本，未发布 GigaWorld-0 预训练语料包，判为未见公开”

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

### Gradient-Fidelity WM-BPTT（`gradient-fidelity-wm-bptt`）

- 论文：https://arxiv.org/abs/2612.05318
- 机构 / 发布：Humanoid Robotics (Shanghai) Co., Ltd. / 北京理工大学 · 2026-12
- 框架：沿用 SuperMimic 的 29-DoF G1 前馈 actor + 在线拟合的神经前向世界模型 f_φ（GenCoord 68 维 / MaxCoord） + 前馈策略直接输出关节动作（无测试时规划）；训练早期叠加余弦衰减到 0 的运动学+残差逆动力学先验 h_ω
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.05318>

正文核对：
- **framework.backbone** — “using SuperMimic ’s exact actor, world model, reward, and simulator”
- **framework.backbone.worldModel** — “A neural forward model f_phi(s_rep,a_t,c_sim) predicts frame-local velocity increments integrated into (hats_t+1,hatr_t,hatp_t) , trained on 8-frame autoregressive real windows”
- **framework.actionHead** — “actions for k<2000 add a detached kinematic-plus-residual prior scaled by alpha(k) :”
- **framework.architecture** — “We present a unified gradient-fidelity algorithm addressing all three factors jointly via median-capped long-horizon backpropagation with cosine annealing”
- **framework.architecture.bptt** — “we unite Sobolev derivative supervision [ 2 ] , generalized advantage estimation (GAE) [ 15 ] , prioritized sampling [ 14 ] , and vanishing residual scaffolding”
- **framework.params** — “(512,512,256) MLP branching into alive-return and failure-probability heads (psi_0,psi_1)”
- **framework.params.note** — “「注」论文给出 critic (512,512,256)、IDM h_ω (512,256) 的隐层结构，未报告总参数量；actor/世界模型沿用 SuperMimic。”
- **perf.controlHz** — “「注」全文为仿真研究，未报告闭环控制频率；H=48 为想象 rollout 步数，不是控制频率。”
- **perf.benchmarks[0]** — “Full Lib. (Final) 38.76 29.00 - 25.2% 57.25 42.40 - 25.9%”
- **perf.benchmarks[1]** — “81 Agile (Final) 52.38 37.89 - 27.7%”
- **openness** — “「注」论文正文与 arXiv 页面未给代码/权重/数据发布入口；截至核对日检索未见本文方法的官方仓库或 HF 模型卡（上游 SuperMimic 有开源实现，但不是本文发布）。”
- **released** — “arXiv:2612.05318v1 [cs.RO] 03 Dec 2026”

### GraspGen（`graspgen`）

- 论文：https://arxiv.org/abs/2507.13097
- 机构 / 发布：NVIDIA · 2025-07
- 框架：Diffusion-Transformer（点云编码器 + 扩散生成器）+ 判别器；无 VLM + 不输出机器人动作：以迭代扩散去噪生成 6-DOF 抓取位姿，判别器打分过滤采样结果
- 参数量：未公开　速度：未公开　训练数据：新发布仿真数据集：超过 5300 万个抓取
- 开源：权重 open / 代码 open / 数据 open / 许可 数据集 CC BY 4.0（HF nvidia/PhysicalAI-Robotics-GraspGen）；代码仓库无标准 SPDX
- 来源：<https://arxiv.org/abs/2507.13097> · <https://github.com/NVlabs/GraspGen>

正文核对：
- **backbone** — “consists of a Diffusion-Transformer architecture that enhances grasp generation, paired with an efficient discriminator to score and filter sampled grasps. We introduce a nove”
- **actionHead** — “We build upon the recent success on modeling the object-centric grasp generation process as an iterative diffusion process. Our proposed framework, GraspGen , consists of a Di”
- **benchmark** — “GraspGen 90.5% 83.3% 80.0% 71.4% 81.3% M2T2 ( Yuan et al., 2023 ) 81.0% 75.0% 40.0% 14.3% 52.6% AnyGrasp ( Fang et al.,”
- **benchmark** — “GraspGen achieved an overall success rate of 81.3 % , outperforming M2T2 and AnyGrasp by 28 % and 17.6 % respectively. GraspGen performed well across different environmen”
- **benchmark** — “GraspGen outperforms baselines by over 48 % in terms of Area Under Curve (AUC). All methods with discriminative reasoning (GraspGen, DexDiffuser, M2T2) outperformed SE3-D”
- **trainingData** — “we release a new simulated dataset consisting of over 53 million grasps. We demonstrate that GraspGen outperforms prior methods in simulations with singulated o”
- **compute** — “requiring approximately 3K GPU hours on NVIDIA V100 8-GPU nodes for data generation and training. References (1) Creative commons by. URL https://creativecommon”
- **weights** — “官方仓库 NVlabs/GraspGen 提供 HF checkpoint adithyamurali/GraspGenModels，数据集在 HF nvidia/PhysicalAI-Robotics-GraspGen（CC BY 4.0）（来源：官方仓库/模型卡，非论文正文）”
- **links.github** — “https://github.com/NVlabs/GraspGen（可访问；论文正文只给项目页 graspgen.github.io；来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/NVlabs/GraspGen（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### GraspGen-X（`graspgen-x`）

- 论文：https://arxiv.org/abs/2606.00998
- 机构 / 发布：NVIDIA / 普林斯顿大学 · 2026-06
- 框架：Diffusion-Transformer（在 GraspGen 上扩展，生成器与判别器都条件于夹爪表示）；无 VLM + 不输出机器人动作：扩散生成 6-DOF 抓取位姿；夹爪用 12 维 swept-volume 向量表示
- 参数量：未公开　速度：未公开　训练数据：程序化生成的 25 种夹爪（10 平行、10 旋转 2 指、5 高自由度 3 指）+ 20 亿次仿真抓取
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0（代码，来源：官方仓库）；checkpoint 在 HF adithyamurali/GraspGenXModel
- 来源：<https://arxiv.org/abs/2606.00998> · <https://github.com/NVlabs/GraspGenX>

正文核对：
- **backbone** — “We extend its design by conditioning both the generator and the discriminator on the gripper’s representation. Here, we propose to parameterize the gripper by its Swept Volume”
- **actionHead** — “We propose a swept-volume heuristic for encoding the gripper. We train our cross-embodiment model with procedural grippers and a large-scale dataset of 2 Billion grasps.”
- **benchmark** — “GraspGen-X ( Ours ) 0.502 0.413 0.699 0.506 Table 1 shows the zero-shot performance of 10 test grippers by category. GraspGen-DTR”
- **benchmark** — “GraspGen-X(Ours) 85.7% 71.4% 79.0% GraspGen-RTG Murali et al. (2025) 73.3% 57.1% 65.2% AnyGrasp ( Fang et al., 2023 ) 80.0% 42.9%”
- **benchmark** — “GraspGen-X achieved an overall success rate of 79.0 % , outperforming both GraspGen and AnyGrasp. GraspGen-X performed well across both environments, though it struggled”
- **trainingData** — “trained with a large scale dataset of procedural grippers and 2 Billion simulated grasps. We achieve zero-shot generalization to both unknown objects as well as grippers in th”
- **weights** — “官方仓库 NVlabs/GraspGenX（Apache-2.0）提供 HF checkpoint adithyamurali/GraspGenXModel（来源：官方仓库/模型卡，非论文正文）”
- **links.github** — “https://github.com/NVlabs/GraspGenX（论文摘要页印出该地址）”
- **links.site** — “https://graspgenx.github.io（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### GraspVLA（`graspvla`）

- 论文：https://arxiv.org/abs/2505.03233
- 机构 / 发布：Galbot / 北京大学 / 香港大学 / 北京智源研究院 · 2025-05
- 框架：可训练 LLM（InternLM2 1.8B）+ 融合冻结 DINO-v2 与 SigLIP 的视觉编码器 + 可训练 projector + 条件 flow matching 动作专家，生成 chunked 末端 delta 动作
- 参数量：未公开　速度：未公开　训练数据：SynGrasp-1B：1000 万条轨迹、约 10 亿帧合成抓取数据（10680 个物体 / 240 类，域随机化），加互联网 GRIT 语义数据
- 开源：权重 open / 代码 open / 数据 open / 许可 未公开
- 来源：<https://arxiv.org/abs/2505.03233> · <https://github.com/PKU-EPIC/GraspVLA>

正文核对：
- **params** — “It comprises a trainable large language model(InternLM2 1.8B[69]), a vision encoder that fuses features from frozen DINO-v2[70]and SigLIP[71]”
- **backbone** — “It comprises a trainable large language model(InternLM2 1.8B[69]), a vision encoder that fuses features from frozen DINO-v2[70]and SigLIP[71]”
- **actionHead** — “We use a conditional flow matching action expert[72]for fine-grained end-effector action generation.”
- **architecture** — “the action expert generates action chunk conditioned on the VLM's key-value cache of both input and intermediate reasoning tokens”
- **trainingData** — “The dataset consists of 10 million trajectories, each containing approximately 100 frames, resulting in a total of 1 billion frames”
- **trainingCompute** — “SynGrasp-1B, using 160 NVIDIA 4090 GPUs for 10 days”
- **benchmark** — “Ours 93.3 96.6 93.3 93.3 90.0 87.2 93.3 90.0 93.3 86.6 86.6 84.7”
- **benchmark** — “Ours(zero-shot)82.0 91.2 94.1”
- **benchmark** — “Ours 93.3 93.3 93.3 86.6 5 Hz”
- **controlHz** — “component inference time(ms)vision encoder 9 bounding boxes(8 tokens)72 grasp pose(6 tokens)50 flow matching 64”
- **github** — “https://github.com/PKU-EPIC/GraspVLA”
- **site** — “https://pku-epic.github.io/GraspVLA-web”
- **hf** — “https://huggingface.co/vegebirrd/GraspVLA”
- **openness.weights** — “We provide the checkpoint of GraspVLA on huggingface（来源：官方仓库，非论文正文）”
- **openness.data** — “https://huggingface.co/datasets/vegebirrd/SynGrasp-1B（来源：官方仓库，非论文正文）”
- **openness.code** — “Release the GraspVLA model, simulation playground and real world control interface.（来源：官方仓库，非论文正文）”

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

### GRIPWorld（`gripworld`）

- 论文：https://arxiv.org/abs/2612.04926
- 机构 / 发布：哈尔滨工业大学（深圳） · 2026-12
- 框架：双分支 DiT 视频世界模型：RGB 分支 Wan2.2-TI2V-5B、深度分支 Wan2.1-T2V-1.3B，各 30 block，rank-64 LoRA 适配，VAE 冻结；DPT 头初始化自 Depth Anything 3 + 不适用（只预测未来观测，不产动作）；下游 pi_0.5 策略消费预测帧。深度分支在 sigma=1 单次前向给出预测几何特征，逐层残差注入 RGB DiT 去噪，不采样完整未来深度
- 参数量：未公开　速度：未公开　训练数据：RoboTwin 2.0 RGB-D 双臂演示 27,500 条（50 任务×550）；真机 Cobot Magic 250 条演示（5 任务）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2612.04926>

正文核对：
- **backbone** — “Our model uses Wan2.2-TI2V-5B as its RGB generation backbone and Wan2.1-T2V-1.3B [ 27 ] as its depth backbone.”
- **params** — “Both backbones are adapted using rank-64 LoRA, while the pretrained VAEs remain frozen.”
- **architecture** — “GRIPWorld consists of an action-conditioned depth prediction branch and an RGB generation branch.”
- **trainingData** — “The dataset contains 27,500 demonstrations, with 550 per task.”
- **compute** — “For the main RoboTwin comparison, we train for 50K optimization steps with an effective batch size of 16 on four RTX PRO 6000 GPUs.”
- **benchmark** — “Ours 24.53 0.7483 0.1589 0.5442 0.5432 0.6310 5.695”
- **hz** — “GRIPWorld achieves 5.695 FPS, retaining 86.8% of the throughput of the fastest baseline, BWM, and outperforming the other three baselines by 2.38–5.07 x in throughput.”
- **hz** — “「注」5.695 FPS 是视频 rollout 吞吐，不是闭环控制频率；20 Hz 为附录 D.1 的演示数据记录频率，故 controlHz 留空。”
- **benchmark** — “We compare task success rates from 20 closed-loop trials per task in each world model with 20 physical trials per task of the same fixed pi_0.5 checkpoint.”
- **benchmark** — “As shown in table 2 , GRIPWorld achieves the lowest MAE at 12 percentage points, reducing the error of the next-best model by 45.5%.”
- **benchmark** — “It also obtains the highest Pearson ( r=0.641 ) and Spearman ( rho=0.359 ) correlations”
- **benchmark** — “As shown in table 3 , GRIPWorld augmentation increases average success from 53% to 66%, improving all five tasks over the 50% real-data baseline.”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **weights** — “「注」正文与 arXiv 页面均未给出官方仓库 / Hugging Face 权重或代码；检索亦未找到对应官方发布，故 weights / code / data 均记 unknown（未见公开）。论文 PDF 首页所列项目页当前返回 404，未作为 site 收录。”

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

### GR00T N1.5（`groot-n15`）

- 论文：https://nvidianews.nvidia.com/news/nvidia-powers-humanoid-robot-industry-with-cloud-to-robot-computing-platforms-for-physical-ai
- 机构 / 发布：NVIDIA · 2025-05
- 框架：NVIDIA Eagle VLM（N1.5 起自 Eagle 2.5 调优，预训练与微调全程冻结）编码图像与文本；图像走 SigLIP2 ViT、文本走 T5，本体状态用按 embodiment ID 索引的 MLP 编码 + flow matching 动作变换器（实现为 DiT，用 AdaLN 注入扩散步条件），一次出一段连续 action chunk；动作经每个 embodiment 独立的 MLP 编码/解码，输出为连续值向量，维度随机器人自由度而定
- 参数量：3B（GR00T-N1.5-3B 为中等规模版，safetensors 标注 3B params）；其中 VLM 为 2.1B　速度：未公开　训练数据：预训练混合：内部 GR-1 数据、OpenXE、仿真 GR-1（DexMG）、DreamGen 神经轨迹、AgiBot-Beta；官方另发布含 24,000 条人形运动轨迹的 Open-Source Physical AI Dataset 用于训练 GR00T N 系列（HF 模型卡关联数据集 nvidia/PhysicalAI-Robotics-GR00T-X-Embodiment-Sim）
- 开源：权重 open / 代码 open / 数据 partial / 许可 NVIDIA License（仅限非商用）
- 来源：<https://nvidianews.nvidia.com/news/nvidia-powers-humanoid-robot-industry-with-cloud-to-robot-computing-platforms-for-physical-ai> · <https://github.com/NVIDIA/Isaac-GR00T/tree/main>

正文核对：
- **released** — “May 18, 2025”
- **name** — “NVIDIA today announced NVIDIA Isaac GR00T N1.5（来源：官方新闻稿，非论文正文）”
- **framework.params** — “Isaac GR00T N1.5-3B is the medium-sized version of our model built using pre-trained vision and language encoders（来源：官方模型卡，非论文正文）”
- **framework.params** — “3B params（来源：官方模型卡，非论文正文）”
- **framework.params(VLM)** — “GR00T N1.5 VLM 2.1B 40.4 89.6（来源：官方项目页，非论文正文）”
- **framework.backbone** — “As with N1, GR00T N1.5 uses an NVIDIA Eagle VLM to encode text and visual observations.（来源：官方项目页，非论文正文）”
- **framework.backbone** — “We have updated the VLM of GR00T N1.5, starting from Eagle 2.5 and tuned for better grounding capabilities and physical understanding.（来源：官方项目页，非论文正文）”
- **framework.backbone** — “The VLM model is frozen during both pretraining and finetuning.（来源：官方项目页，非论文正文）”
- **framework.backbone** — “Red, Green, Blue (RGB) camera frames are processed through a pre-trained vision transformer (SigLip2).（来源：官方模型卡，非论文正文）”
- **framework.actionHead** — “uses a flow matching action transformer to model a chunk of actions conditioned on vision, language and proprioception（来源：官方模型卡，非论文正文）”
- **framework.actionHead** — “The flow matching transformer is implemented as a diffusion transformer (DiT), in which the diffusion step conditioning is implemented using adaptive layernorm (AdaLN).（来源：官方模型卡，非论文正文）”
- **framework.architecture** — “In GR00T-N1.5, the MLP connector between the vision-language features and the diffusion-transformer (DiT) has been modified for improved performance on our sim benchmarks.（来源：官方模型卡，非论文正文）”
- **framework.architecture** — “In addition to the flow matching loss used by N1, for N1.5 we add Future LAtent Representation Alignment (see FLARE project).（来源：官方项目页，非论文正文）”
- **training.compute** — “We trained GR00T N1.5 for 250K steps on 1K H100 GPUs with global batch size 16384.（来源：官方项目页，非论文正文）”
- **training.data** — “Our pretraining mixture included internal GR-1 data, OpenXE, simulated GR-1 (a.k.a. DexMG), neural trajectories from DreamGen , and AgiBot-Beta（来源：官方项目页，非论文正文）”
- **training.data** — “which now includes 24,000 high-quality humanoid robot motion trajectories used to develop GR00T N models（来源：官方新闻稿，非论文正文）”
- **training.compute** — “in just 36 hours, compared with what would have taken nearly three months of manual human data collection（来源：官方新闻稿，非论文正文）”
- **perf.controlHz** — “to model a chunk of actions conditioned on vision, language and proprioception（来源：官方模型卡，非论文正文）”
- **perf.benchmarks.LanguageTable** — “Language table 52.8% 93.2%（来源：官方项目页，非论文正文）”
- **perf.benchmarks.SimGR1Language** — “Sim GR-1 Language 36.4% 54.4%（来源：官方项目页，非论文正文）”
- **perf.benchmarks.realGR1** — “Overall success rate 43.3% 83.0%（来源：官方项目页，非论文正文）”
- **perf.benchmarks.unitreeG1** — “Success rate 44.0% 98.8% 84.2%（来源：官方项目页，非论文正文）”
- **perf.benchmarks.robocasa** — “RoboCasa, 30 Demos per Task 17.4 47.5（来源：官方项目页，非论文正文）”
- **perf.benchmarks.dreamGenVerbs** — “We find that GR00T N1.5 achieved a 38.3% success rate across 12 DreamGen tasks, versus 13.1% for GR00T N1.（来源：官方项目页，非论文正文）”
- **openness.weights** — “NVIDIA Isaac GR00T N1.5 is an open foundation model for generalized humanoid robot reasoning and skills.（来源：官方模型卡，非论文正文）”
- **openness.code** — “GitHub • Model Card（来源：官方项目页，非论文正文）”
- **openness.data** — “Our pretraining mixture included internal GR-1 data（来源：官方项目页，非论文正文）”
- **openness.license** — “This model is ready for non-commercial use.（来源：官方模型卡，非论文正文）”
- **links.github** — “「注」https://github.com/NVIDIA/Isaac-GR00T/tree/main（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://research.nvidia.com/labs/gear/gr00t-n1_5/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.github** — “「注」https://github.com/NVIDIA/Isaac-GR00T/tree/main（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://research.nvidia.com/labs/gear/gr00t-n1_5/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.github** — “「注」https://github.com/NVIDIA/Isaac-GR00T/tree/main（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “「注」https://research.nvidia.com/labs/gear/gr00t-n1_5/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### GR00T N1.7（`groot-n17`）

- 论文：https://huggingface.co/nvidia/GR00T-N1.7-3B
- 机构 / 发布：NVIDIA · 2026-02
- 框架：Cosmos-Reason2-2B（Qwen3-VL 架构）做视觉语言主干，取代 N1.6 的 Eagle；视觉 SigLIP2 + 文本 T5 编码器 + 流匹配 DiT 动作头（16 层 diffusion transformer，AdaLN 做去噪步条件），action_horizon 40，state/action 维度 132
- 参数量：3B（3,000,000,000）　速度：35.9 Hz　训练数据：13 个数据集、21.6M 数据点；含 20K 小时 EgoScale 人类视频 + 机器人双臂/半人形/人形演示（人-机、真机-仿真混合采集）
- 开源：权重 open / 代码 open / 数据 partial / 许可 代码 Apache-2.0；权重 NVIDIA Open Model License
- 来源：<https://huggingface.co/nvidia/GR00T-N1.7-3B> · <https://github.com/NVIDIA/Isaac-GR00T>

正文核对：
- **params** — “**Number of Model Parameters:** 3,000,000,000（来源：官方模型卡，非论文正文）”
- **backbone** — “**New VLM backbone:** Cosmos-Reason2-2B (Qwen3-VL architecture), replacing the Eagle backbone used in N1.6.（来源：官方仓库，非论文正文）”
- **actionHead** — “Action head remains flow-matching DiT, but changes from `32` to `16` diffusion layers（来源：官方仓库，非论文正文）”
- **actionHead** — “State and action dimensions expanded from `29` to `132`, and `action_horizon` expanded from `16` to `40`（来源：官方仓库，非论文正文）”
- **trainingData** — “N1.7 is pretrained on 20K hours of EgoScale human video data alongside diverse robot demonstrations.（来源：官方仓库，非论文正文）”
- **trainingData** — “The total size (in number of data points): 21.6 million <br> Total number of datasets: 13（来源：官方模型卡，非论文正文）”
- **compute** — “64 GB200 nodes * 4 gpus per node x 1200W x 0.001 x 0.8 x 120 hours * 1.4 =  41288 kWh（来源：官方模型卡，非论文正文）”
- **controlHz** — “| **TensorRT (Full Pipeline)** | **6.2 ms** | **8.8 ms** | **12.3 ms** | **27.9 ms** | **35.9 Hz** | **3.08x** |（来源：官方模型卡，非论文正文）”
- **benchmark** — “| Spatial   | 195/200 (97.65%)        | 20K       | 1                | 640        |（来源：官方仓库，非论文正文）”
- **benchmark** — “| **Average** | **56.6%** | **62.3%** |（来源：官方仓库，非论文正文）”
- **benchmark** — “| **Average** | **52.0%** | **72.5%** |（来源：官方仓库，非论文正文）”
- **license** — “- **Code:** Apache 2.0 — see [LICENSE](LICENSE) / - **Model weights:** [NVIDIA Open Model License]（来源：官方仓库，非论文正文）”
- **released** — “「注」HF 模型页 nvidia/GR00T-N1.7-3B 创建于 2026-02-25，README 标注 GR00T N1.7 General Availability（来源：官方仓库/模型卡，非论文正文）”
- **weights** — “README 的 Checkpoint 表列出 nvidia/GR00T-N1.7-3B（Base，3B params）及 LIBERO / DROID / SimplerEnv-Bridge / SimplerEnv-Fractal 四个微调 checkpoint（来源：官方仓库，非论文正文）”
- **backbone** — “Pretrain tags 覆盖 DROID、XDOF、REAL_G1（Unitree G1）、REAL_R1_PRO_SHARPA 等本体，posttrain 另有 LIBERO_PANDA、SIMPLER_ENV_GOOGLE/WIDOWX、UNITREE_G1_SONIC（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/NVIDIA/Isaac-GR00T（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “https://developer.nvidia.com/isaac/gr00t（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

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

### HACo（`haco`）

- 论文：https://arxiv.org/abs/2609.36596
- 机构 / 发布：The University of Hong Kong / BAAI / Johns Hopkins University · 2026-09
- 框架：从 GR00T N1.7 初始化（部署脚本另下载 Cosmos-Reason2-2B 做视觉语言侧）；动作专家用 conditional flow matching 训练 + flow-matching 动作专家输出柔顺关节动作；指尖触觉形变/力信号 + 关节力矩经门控 cross-attention（CGM）注入动作生成
- 参数量：未公开　速度：未公开　训练数据：五个真机力敏感灵巧任务（插卡、翻书、气球作画、拧瓶盖、挤牙膏），每任务 20 次物理 rollout；数据为 LeRobot v2 格式、30 Hz
- 开源：权重 partial / 代码 open / 数据 partial / 许可 Apache-2.0（代码，来源：官方仓库）
- 来源：<https://arxiv.org/abs/2609.36596> · <https://github.com/OpenDriveLab/HACo>

正文核对：
- **backbone** — “HACo, GR00T, and GR00T + Tactile are initialized from GR00T N1.7 and optimized with AdamW using a learning rate of 2 x 10^-5”
- **actionHead** — “Trained with conditional flow matching, the action expert learns compliant actions from force-regulated demonstrations”
- **benchmark** — “HACo 18/20 17/20 14/20 19/20 15/20 83%”
- **benchmark** — “T-Rex [ 8 ] 4/20 6/20 2/20 12/20 11/20 35%”
- **weights** — “仓库 Apache-2.0，提供 GR00T-N1.7-3B 与 Cosmos-Reason2-2B 基座下载与部署脚本，但未见 HACo 自身训练后 checkpoint 的公开下载入口（来源：官方仓库/模型卡，非论文正文）”
- **links.github** — “https://github.com/OpenDriveLab/HACo（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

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

### HoloMotion-2（`holomotion-2`）

- 论文：https://arxiv.org/abs/2611.41643
- 机构 / 发布：Horizon Robotics（地平线机器人） · 2026-11
- 框架：Transformer 稀疏先验 + latent-routed MoE 状态-动作流解码器（6 层/宽 512，64 维潜变量） + MoE 流解码器：K=5 Euler 步生成 5 步状态-动作序列，执行首动作
- 参数量：未公开　速度：50 Hz　训练数据：未公开
- 开源：权重 partial / 代码 partial / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.41643> · <https://github.com/HorizonRobotics/HoloMotion>

正文核对：
- **framework.backbone** — “trains a transformer sparse prior paired with a latent-routed Mixture-of-Experts (MoE) state–action flow decoder”
- **framework.actionHead** — “The denoised sequence x^(K) is then denormalized to obtain X_t , from which the first joint action a_t is extracted for execution.”
- **framework.architecture** — “a generative behavior foundation model trained in two stages. First, we train a sparse prior and latent-routed Mixture-of-Experts (MoE) state–action flow policy”
- **framework.architecture.stage1** — “via behavior cloning and DAgger, distilling dense demonstrations to handle spatio-temporally sparse commands”
- **framework.architecture.stage2** — “Second, we perform physical post-training via closed-loop RL with a differentiable world model”
- **framework.params** — “「注」论文给出架构超参（稀疏先验 6 层/宽 512、64 维潜变量、MoE Top-2/1024 专家），未报告总参数量。”
- **perf.controlHz** — “HoloBrain-0.5 predicts task-driven motion commands from onboard perception, and HoloMotion-2 executes them in closed loop at 50 Hz.”
- **perf.benchmarks[0]** — “HoloMotion-2 reaches 76.78% Avg. SR, 90.04% Overall SR, and 0.0580 rad MPJPE”
- **perf.benchmarks[1].SR** — “HoloMotion-2 maintains 99.27% overall SR, and its nearly identical full-rollout and early-termination errors indicate consistent tracking across the corpus.”
- **perf.benchmarks[1].MPKPE** — “It reduces full-rollout XY and XY+Yaw errors to 19.66 mm and 19.08 mm (28.3% and 25.3% below HEFT PMG)”
- **openness.weights** — “[v2.0 pretrained checkpoint](https://huggingface.co/HorizonRobotics/HoloMotion_models/tree/main/HoloMotion_motion_tracking_model_v2.0.0)（来源：官方仓库，非论文正文）”
- **openness.code** — “The HoloMotion-2 technical report describes v2.1. We are preparing the v2.1 code for release.（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」语料来自公开 mocap/视频重建数据（>99%）加少量内部采集与机器人轨迹；官方未发布该训练语料包。”
- **released** — “arXiv:2611.41643v1 [cs.RO] 30 Nov 2026”
- **family** — “「注」可微世界模型做控制：世界模型 + 解析梯度优化策略，归「运控」而非 VLA / WorldModel”

### HWM-0（`hwm-0`）

- 论文：https://arxiv.org/abs/2612.24933
- 机构 / 发布：Horizon Robotics（地平线）World Model Team · 2026-12
- 框架：理解分支 Qwen3.5 2B VLM（2.213B，由 RynnBrain 1.1 具身预训练权重初始化）；视频分支 32 层 DiT（4.083B）+ Wan 2.2 TI2V-5B 因果视频 VAE（0.705B）；动作分支 32 层 DiT（0.952B）；总参数 7.248B（不含 VAE 与本体专属投影/头） + 动作 DiT 以流匹配生成共享任务空间动作 chunk：1 个干净本体状态 token + 48 个带噪动作 token（每步 30 Hz，覆盖 1.6 s），输出双臂 EEF 位姿（3D 位置 + 6D 旋转）与夹爪开合（20 维）；需要时加本体专属输入投影与输出头预测关节/手指/移动基座等原生控制
- 参数量：7.248B（理解 2.213B + 视频 DiT 4.083B + 动作 DiT 0.952B；视频 VAE 0.705B 单独计，不含本体专属投影/头）　速度：30 Hz　训练数据：108.2K 小时 / 568 万 episodes（人类第一视角 98,904.64 h、真机 7,029.42 h、仿真 2,221.34 h；16,306 任务）；119.83M VQA 记录、26.84M 子任务标注
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license（论文）；feat/mind2act 分支代码为 MIT License
- 来源：<https://arxiv.org/abs/2612.24933> · <https://github.com/HorizonRobotics/HWM>

正文核对：
- **released** — “arXiv:2612.24933v1 [cs.RO] 15 Dec 2026”
- **org** — “Horizon Robotics World Model Team”
- **family** — “「注」HWM-0 同时预测未来视频与动作并做闭环真机执行，按站内口径归 WAM（输出动作的世界模型），非仅预测未来的 WorldModel。”
- **backbone** — “The understanding branch is a vision-language model (VLM) that encodes the instruction and visual input into semantic representations.”
- **backbone** — “to predict future observations in the latent space of the causal video VAE from Wan 2.2 TI2V-5B”
- **backbone** — “initialized with the embodied-pretrained weights of RynnBrain 1.1”
- **backbone** — “The action branch predicts action chunks in a shared action representation comprising end-effector (EEF) poses and opening. It is a 32-block transformer with hidden size 1,024.”
- **actionHead** — “The state token is followed by 48 noisy action tokens, one per step at 30 Hz.”
- **actionHead** — “Each side is represented by a 3D position, a 6D rotation representation, and a scalar opening value, yielding a 20-dimensional shared action representation for both sides.”
- **actionHead** — “we add an embodiment-specific input projection and output head for its native state and action channels”
- **actionHead** — “The flow velocity of each action token is predicted through a linear projection.”
- **architecture** — “The video and action branches form a dual-branch mixture of transformers (MoT)”
- **architecture** — “the action branch attends to intermediate video features at selected layers, capturing both current observations and predicted dynamics without RGB decoding.”
- **architecture** — “During joint training on action-labeled samples, the action loss can also update the video branch.”
- **architecture** — “HWM-0 is trained in three stages.”
- **architecture** — “In HWM-E2E ( Figure 4 , left), we jointly train the embodied VLM from Stage 1 as an internal VLM planner with HWM-0.”
- **architecture** — “In HWM-Agent (right), we compose HWM-0 with an external agent to address tasks that require more flexible reasoning and planning.”
- **params** — “The video and action DiTs together contain 5.035B parameters. Including the VLM brings the total to 7.248B.”
- **params** — “Understanding branch (2.213B)”
- **params** — “Video DiT (4.083B) and separate video VAE (0.705B)”
- **params** — “Action DiT (0.952B)”
- **trainingData** — “The corpus spans approximately 108.2K hours across 5.68 million episodes”
- **trainingData** — “Egocentric human videos account for the majority of the corpus (98.9K hours, approximately 91%).”
- **trainingData** — “The corpus contains approximately 120 million vision-language question-answer pairs and 26.8 million annotated subtasks.”
- **trainingCompute** — “Training is conducted on 64 NVIDIA B300 GPUs with a per-device batch size of 64, yielding a global batch size of 4,096.”
- **trainingCompute** — “We train for approximately 188,000 steps (Table 19), adding RoboLab demonstrations for the final 6,500.”
- **controlHz** — “The state token is followed by 48 noisy action tokens, one per step at 30 Hz.”
- **controlHz** — “sampled at control rate r_a”
- **hzNote** — “Prediction horizon 1.6 s, with 8 future frames at 5 Hz and 48 actions at 30 Hz”
- **benchmark** — “Averaged over three seeds, HWM-0 achieves the highest overall progress score (48.20 PS) and terminal success rate (40.89% SR) in Table 2”
- **benchmark** — “Across the Clean and Random settings, HWM-0 achieves an overall score of 17.92 and SR of 17.26%”
- **benchmark** — “Under the default instructions, HWM-0 achieves 52.0% overall SR and a completion score of 66.7, the highest reported values for both metrics in Table 4.”
- **benchmark** — “Across all 50 tasks, HWM-0 achieves the highest overall SR in Table 5: 64.1%, compared with 62.1% for Motubrain 2.0.”
- **benchmark** — “Averaged across the two splits, HWM-0 achieves 91.35% SR, the highest mean in Table 6”
- **benchmark** — “On the clean split, HWM-0 achieves 93.08% SR, ranking third behind CloudRobo-WM (95.28%) and Noe-0-Preview (94.30%).”
- **benchmark** — “On the randomized split, HWM-0 ranks first at 89.62% SR, exceeding the next-best policy, Noe-0-Preview, by 2.18 percentage points.”
- **benchmark** — “HWM-0 achieves an out-of-the-box mean success rate of 94.5% with equal weighting of the seven categories, ranking second to Motubrain 2.0 (95.4%) in Table 8.”
- **benchmark** — “HWM-0 achieves an out-of-the-box mean SR of 66.56% across the Object, Position, Semantic, and Task settings (Table 7)”
- **benchmark** — “highest overall SR and composite score among the compared policies, at 57.4% and 67.16, respectively”
- **benchmark** — “HWM-0 achieves 78.1% mean SR across all eleven tasks and 77.5% on the ten-task subset excluding iPad (Table 10).”
- **benchmark** — “it exceeds PointWAM [43] by 8.5 percentage points”
- **benchmark** — “HWM-0 achieves 43.0% full-horizon SR, exceeding OpenWAM by 13.9 percentage points.”
- **benchmark** — “HWM-0 achieves the highest mean PS of 75.75%, surpassing the next-best model, GR00T 1.7 (67.39%), by 8.36 percentage points, while achieving a competitive SR of 35.00% (28/80)”
- **benchmark** — “Across 60 trials, the adapted policies achieve a mean PS of 84.50% and an SR of 65.00% (39/60)”
- **benchmark** — “HWM-0 uses HWM-E2E (Section E.3.1).”
- **benchmark** — “Many RoboDojo tasks require coordinating multiple subtasks over extended horizons. We therefore adopt HWM-E2E (Section 3.4) for benchmark-specific post-training”
- **benchmark** — “The RoboLab-120 comparison, InstructMove policy comparison, and real-world DROID evaluation use a shared HWM-0 checkpoint post-trained on DROID for 20,000 steps.”
- **benchmark** — “LIBERO-Plus and LIBERO-Pro are evaluated directly with Stage 3 mid-training checkpoints without benchmark-specific post-training.”
- **benchmark** — “We fine-tune HWM-0 for 20,000 steps per task on teleoperated demonstrations collected on this platform”
- **benchmark** — “「注」正文另报单 Stage 3 checkpoint OOB（无 benchmark 专属后训练）5 项仿真基准：LIBERO-Plus 94.50%、LIBERO-Pro 66.56%、InstructMove 37.39 PS；RoboDojo/RoboLab-120 的 OOB 值仅见 Figure 6 柱状图，不与后训练成绩混用。”
- **weights** — “This snapshot contains the HWM 50k EMA weights, frozen video VAE and text encoder, inference configuration（来源：官方模型卡，非论文正文）”
- **weights** — “HWM-0-Preview combines a vision-language subtask planner, visual and semantic memory, and joint video/action flow matching for dual-arm manipulation.（来源：官方模型卡，非论文正文）”
- **code** — “官方仓库 HorizonRobotics/HWM 的 hwm-robocasa365 分支含 hwm Python 包、run.sh、install.sh 与权重下载/评测流程；feat/mind2act 分支含 serve_policy.sh、scene_geometry.py 与推理服务。（来源：官方仓库，非论文正文）”
- **code** — “Use the `hwm` Python package to evaluate the `hwm0` policy on the RoboCasa365 benchmark.（来源：官方仓库，非论文正文）”
- **code** — “The service executes 20 denoising steps in BF16. It returns the first 30 commands from a 48-command prediction.（来源：官方仓库，非论文正文）”
- **code** — “「注」官方仓库公开的是评测/推理/服务代码与配置，未见完整预训练/后训练代码；code 判 open（可复现实验推理），权重另见官方 HF 模型页。”
- **weights** — “「注」HF 官方组织 HorizonRobotics 下 HWM-0-* 共 9 个模型页均含 model.safetensors 等权重；为各 benchmark/部署 bundle，非单一通用 checkpoint，weights 判 open。”
- **data** — “「注」论文称语料 108.2K 小时 / 5.68M episodes，但正文与官方仓库、HF 均未见该语料或标注数据的发布入口；HF 官方组织下未见 HWM-0 训练集，data 判 unknown（未见公开）。”
- **license** — “MIT License Copyright (c) StarVLA Team.（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/HorizonRobotics/HWM”
- **links.site** — “https://horizonrobotics.github.io/HWM”
- **links.hf** — “https://huggingface.co/collections/HorizonRobotics/hwm”
- **evidence** — “「注」arXiv HTML 在 §4.1.1 后截断；§4.1.2 起与附录（含 7.248B 参数、30 Hz 控制步率、benchmark 后训练配置）取自 arXiv PDF 逐字原文并回灌 data/cache/2612.24933.full.txt。”

### Hy-Embodied-0.5-VLA（`hy-embodied-0-5-vla`）

- 论文：https://arxiv.org/abs/2606.14409
- 机构 / 发布：腾讯 Robotics X 福田实验室 / 腾讯混元团队（Tencent Hy） · 2026-06
- 框架：Hy-Embodied-0.5-MoT（4B，面向边缘部署；Hy-ViT 2.0 原生分辨率 ViT，视觉/文本不共享 QKV 与 FFN，只在共享 self-attention 交互） + 双塔 flow-matching 动作专家：hidden 2048→1024、intermediate 6144→2048，有效参数 370M；预测 delta-chunk 动作序列，部署时 H=50 @50 Hz
- 参数量：主干 4B + 动作专家有效 370M　速度：50 Hz　训练数据：自研指尖 UMI 采集装置 + 动捕笼，采 1 万小时以上第一视角亚毫米精度人类示范（Hy-UMI-10K，2.75K episodes / 6M+ 帧）；Track-A 真机遥操作 4 任务 × 300 demo，Track-B 纯 UMI 跨本体（JAKA K1 / Astribot S1）
- 开源：权重 open / 代码 open / 数据 open / 许可 Apache-2.0（HF 模型页标注）
- 来源：<https://arxiv.org/abs/2606.14409> · <https://github.com/Tencent-Hunyuan/Hy-Embodied-0.5-VLA>

正文核对：
- **backbone** — “a compact model with 4 B parameters optimized for edge deployment”
- **backbone** — “The backbone encodes images with Hy-ViT 2.0, a native-resolution Vision Transformer (ViT) [ 24 , 25 ] that accepts arbitrary input resolutions”
- **actionHead** — “its hidden and intermediate sizes are scaled down from 2048 to 1024 and from 6144 to 2048 , respectively, yielding an effective parameter count of 370 M”
- **architecture** — “HyVLA-0 . 5 separates the joint transformer into an understanding-oriented VLM tower and a generation-oriented action-expert tower”
- **params** — “HyVLA-0 . 5 builds upon the embodied VLM Hy-Embodied-0.5-MoT [ 15 ] , a compact model with 4 B parameters optimized for edge deployment”
- **trainingData** — “we develop a custom fingertip UMI device with a motion-capture cage to collect over 10,000 hours of egocentric, sub-millimeter-precision human demonstrations”
- **hz** — “For real-world deployment , actions are sampled at 50 Hz with an action-chunk horizon of H=50 and a history interval of 1 second.”
- **hz** — “predicts a future action chunk of horizon H=50 at 10 Hz”
- **benchmark** — “HyVLA-0 . 5 attains the best success rate in both settings, reaching 90.9% on Clean and 90.1% on Randomized”
- **benchmark** — “RPRO bm99 +- 0.6 % 16 s bm99 +- 0.7 % 21 s bm98 +- 0.9 % 22 s bm94”
- **openness** — “Github: github.com/Tencent-Hunyuan/Hy-Embodied-0.5-VLA”
- **license** — “license:apache-2.0（来源：Hugging Face 模型页，非论文正文）”
- **released** — “Submitted on 12 Jun 2026（来源：arXiv 摘要页，非论文正文）”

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

### Hy-Embodied-Apexio-1.0（`hy-embodied-apexio-1-0`）

- 论文：https://arxiv.org/abs/2612.13810
- 机构 / 发布：Tencent Robotics X · Futian Laboratory · Tencent Hy Team · 2026-12
- 框架：按需认知层规划内核：Cognition-Sys2（GPT-6 Astra，reasoning effort low；生成式设置用 gemini-nano-banana-2.1）；Cognition-Sys1 用 HY-Embodied-0.5（4B 总参/2.2B 激活）作具身 VLM，把子目标编码成 32 个缓存 goal token + PerAction 的 goal-conditioned Action Expert 出 15 步 action chunk（H=15，1.0 s），经 ≥100 Hz 全身柔顺执行层 / Reflex Trigger 下发；标准化 100-D whole-body 状态-动作槽
- 参数量：PerAction 三档 nano 0.47B / s 1.46B / m 3.26B（控制环参数，含冻结 DINOv3）；Cognition-Sys1 为 HY-Embodied-0.5　速度：15 Hz　训练数据：30.6k 有效小时跨本体机器人与人类数据（17 个数据源、2,934,783 episodes；人类 UMI + 真机轨迹 + 仿真），按 √hours 加权采样
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0（代码与 PerAction 权重；*-hy05 检查点的 Cognition-Sys1 另受 Tencent HY Community License 约束；arXiv 论文 CC BY 4.0）
- 来源：<https://arxiv.org/abs/2612.13810> · <https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0>

正文核对：
- **released** — “arXiv:2612.13810v1 [cs.RO] 08 Dec 2026”
- **family** — “「注」具名 X-agent，含按需认知层（Sys2 规划 / Sys1 grounding）+ 常驻 PerAction + 反射执行层，按 EmbodiedAgent 归档；PerAction 本体为 VLA/WAM 混合 MoT”
- **architecture** — “a stratified embodied architecture decoupling an on-demand cognition tier from an always-on perception–action (PerAction) core via top-down delegation and bottom-up escalation.”
- **architecture** — “an always-on geq 15 Hz perception–action (PerAction) core, and a reflexive geq 100 Hz execution tier.”
- **backbone** — “using the same Cognition-Sys2 VLM (GPT-6 Astra at reasoning effort low )”
- **backbone** — “we additionally instantiate Cognition-Sys2 with the image-generation model gemini-nano-banana-2.1 .”
- **backbone** — “the released Apexio-1.0 family ( nano , s , and m paired with HY-Embodied-0.5 as Cognition-Sys1)”
- **actionHead** — “a goal-conditioned Action Expert generating action chunks and estimating subgoal progress”
- **actionHead** — “mapped into a standardized 100-D whole-body state–action vector”
- **architecture** — “We therefore adopt a single MoT backbone partitioned not by data modality, but by causal role : Perception, Action, and Prediction.”
- **params** — “three PerAction tiers, nano (0.47B), s (1.46B), and m (3.26B), counting all control-loop parameters executed per step (including frozen DINOv3).”
- **controlHz** — “An always-on ≥ 15 Hz perception–action (PerAction) core unifies Perception, Action, and Prediction”
- **controlHz** — “A reflexive ≥ 100 Hz execution tier handles low-level control and physical feedback through a Reflex Trigger.”
- **latency** — “pure model-forward medians span 7.8–28.1 ms for 4-step action generation and 9.7–34.9 ms for the full perception–action–prediction loop”
- **benchmark** — “our flagship model reaches 79.4% average success (71.3% Clean-to-Random) on RoboTwin 2.0 [ 30 ] with Cognition-Sys2 guidance, leading all compared baselines”
- **benchmark** — “the flagship model reaches 79.4% average success on RoboTwin 2.0 with high-level guidance from a generative Cognition-Sys2 (72.6% standalone)”
- **benchmark** — “fine-tuned Apexio-1.0 achieves 83.3% real-robot manipulation success, outperforming pi_0.5 [ 17 ] by 16.6 pp.”
- **benchmark** — “on-demand escalation matches periodic polling at 95% success while cutting the Cognition-Sys2 input-token rate by 74%”
- **trainingData** — “We pre-train this model family on up to 30.6k effective hours of cross-embodiment robot and human data.”
- **trainingData** — “we curate a cross-embodiment pre-training corpus spanning 17 data sources and 2,934,783 episodes”
- **license** — “License: CC BY 4.0”
- **github** — “GitHub: https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0”
- **hf** — “Hugging Face: https://huggingface.co/collections/tencent/hy-embodied-apexio-10”
- **site** — “Project Page: https://tairos.tencent.com/openSourceModels/hy-embodied-apexio-1.0”
- **weights** — “2026-12-03 : code and pretrained checkpoints released.（来源：官方仓库，非论文正文）”
- **weights** — “The checkpoints download from Hugging Face, and the DINOv3 vision encoder they rebuild is a gated repository（来源：官方仓库，非论文正文）”
- **license** — “Apache-2.0: LICENSE, for the code and the released PerAction weights（来源：官方仓库，非论文正文）”

### HY-World 2.0（`hy-world-2`）

- 论文：https://arxiv.org/abs/2604.14268
- 机构 / 发布：Tencent Hunyuan · 2026-04
- 框架：多模态扩散 Transformer（MMDiT）主干；世界展开阶段用关键帧 DiT 做相机引导生成，并微调 DiT 匹配关键帧 latent 空间 + 无动作输出。输出 3D 世界表示：全景图、3D 高斯（3DGS）场景、点云、深度、法线、相机参数
- 参数量：未公开　速度：未公开　训练数据：真实采集 + 合成/渲染两类数据源；正文称本次升级显著扩大了训练数据的丰富度与多样性
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2604.14268> · <https://github.com/Tencent-Hunyuan/HY-World-2.0>

正文核对：
- **backbone** — “adaptive mapping strategy powered by a Multi-Modal Diffusion Transformer (MMDiT)”
- **architecture** — “a) Panorama Generation with HY-Pano 2.0, b) Trajectory Planning with WorldNav, c) World Expansion with WorldStereo 2.0, and d) World Composition with WorldMirror 2.0”
- **trainingData** — “Specifically, our upgraded dataset integrates two primary data sources”
- **benchmark** — “WorldStereo 2.0 achieves the highest point cloud F1 and AUC scores, surpassing all video-based and 3D-based competitors”
- **benchmark** — “WorldMirror 2.0 consistently reduces AbsRel (medium: 0.178 to 0.167; high: 0.195 to 0.162) and achieves the best delta<1.25 accuracy (0.815 at high resolution)”
- **benchmark** — “achieves the best SSIM (0.726 at high resolution)”
- **hzNote** — “The full combination of SP, BF16, and FSDP on 4 GPUs achieves the best trade-off: 128 views in 5.60s with 42.71 GB per GPU”
- **weights** — “We release all model weights, code, and technical details to facilitate reproducibility and support further research on 3D world models.”
- **links.github** — “https://github.com/Tencent-Hunyuan/HY-World-2.0（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### HY-WorldPlay（`hy-worldplay`）

- 论文：https://arxiv.org/abs/2512.14614
- 机构 / 发布：Tencent Hunyuan · 2025-12
- 框架：以 Wan / HunyuanVideo 一类视频扩散模型为主干，按 chunk 做自回归（每 chunk 4 个 latent，即 16 帧）；双动作表示把键盘/鼠标输入换成连续相机位姿 + 离散按键 + 无动作输出。以动作为条件做下一 chunk（16 帧）视频预测，输出流式视频
- 参数量：WorldPlay-8B（HY Video 主干）/ WorldPlay-5B（WAN 主干）（来源：官方仓库，非论文正文）　速度：未公开　训练数据：约 320K 条真实与合成视频，配自建渲染与处理管线
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Tencent HY-WorldPlay Community License
- 来源：<https://arxiv.org/abs/2512.14614> · <https://github.com/Tencent-Hunyuan/HY-WorldPlay>

正文核对：
- **architecture** — “This paper presents WorldPlay, a streaming video diffusion model that enables real-time, interactive world modeling with long-term geometric consistency”
- **trainingData** — “The model is built on a large-scale, curated dataset of 320K real and synthetic videos with a custom rendering and processing platform.”
- **hzNote** — “unlocking an interactive streaming experience at 24 FPS and 720p resolution on 8×H800 GPUs”
- **benchmark** — “Ours (full) ✔ 21.92 0.702 0.247 0.031 0.121 18.94 0.585 0.371 0.332 0.797”
- **benchmark** — “We employ LPIPS, PSNR, and SSIM to measure visual quality and R_dist and T_dist to quantify action precision.”
- **params** — “HY-WorldPlay 仓库同时提供 WorldPlay-8B（HY Video 主干，含双向/自回归/RL 后训练/4 步蒸馏四个 checkpoint）与 WorldPlay-5B（WAN 主干）（来源：官方仓库，非论文正文）”
- **license** — “HF 模型卡 tencent/HY-WorldPlay 标注 license_name: tencent-hy-worldplay-community，许可文件指向仓库 License.txt（来源：官方模型卡，非论文正文）”
- **weights** — “HF 模型卡 tencent/HY-WorldPlay 说明本仓库即论文 WorldPlay（HF papers 2512.14614）的模型权重，含 ar_model / bidirectional_model / ar_rl_model / ar_distilled_action_model（来源：官方模型卡，非论文正文）”
- **links.github** — “https://github.com/Tencent-Hunyuan/HY-WorldPlay（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “https://3d.hunyuan.tencent.com/sceneTo3D?tab=worldplay（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### I-WAM（`i-wam`）

- 论文：https://arxiv.org/abs/2612.21000
- 机构 / 发布：澳门大学 / 香港大学 / 港科大（广州）等 · 2026-12
- 框架：Wan2.2-TI2V-5B 视频世界模型（30 层、宽 3,072）冻结，仅训练 rank-16 LoRA；复制 10 个均匀间隔 block 组成控制分支 C（零初始化残差注入）；提取器 Q 为 4 层 Transformer decoder（宽 256、8 头、FFN 1,024），把人类演示编码为 region/state/relation 交互 token；训练时同时编码机器人当前视图 + 轻量动作头 π_ψ：每臂 2 层 Transformer decoder（宽 256、8 头、FFN 1,024）+ GRU，从冻结世界模型观测帧特征 F_t^wm（3,072 维）、交互 token (Z^H,Z_t^R) 与本体状态 q_t 直接解码 K=3 步相对末端位姿与夹爪开合，不生成未来 RGB
- 参数量：未公开　速度：未公开　训练数据：主训练约 4.4K 对 human-robot 视频（2,027 H2R + 2,000 RH20T + 360 仿真对），无额外机器人轨迹；平台后训练：RoboTwin 2.0 43 任务 4,000 步（每任务 50 条轨迹 + 录制人类视频），真机 1 小时遥操作数据 5,000 步
- 开源：权重 partial / 代码 partial / 数据 未公开 / 许可 Apache-2.0（代码）；CC BY-NC 4.0（aligner 权重）
- 来源：<https://arxiv.org/abs/2612.21000> · <https://github.com/primorLee/I-WAM>

正文核对：
- **released** — “arXiv:2612.21000v1 [cs.RO] 13 Dec 2026”
- **framework.architecture** — “We introduce I-WAM, a world action model that supervises these interactions explicitly.”
- **framework.architecture** — “I-WAM consists of three coupled components ( Figure 2 ): an extractor Q that encodes D into structured interaction tokens Z , a conditioned video world model”
- **framework.architecture** — “I-WAM extracts structured tokens covering the interaction region (hand and object locations and appearances), interaction state (binary hand opening)”
- **framework.architecture** — “interaction relation (pairwise relative positions among hands and objects and how they change over time)”
- **framework.architecture** — “Conditioned on these global tokens together with progress-aligned local demonstration frames, the world model predicts robot dynamics and decodes closed-loop actions.”
- **framework.architecture** — “In each closed-loop control step, the policy estimates p_t , selects the corresponding local clip, encodes the current robot views without synthesizing future RGB frames”
- **framework.architecture** — “we use a progressive training schedule that transitions from robot to human prompts, masks the demonstrator’s hand, up-weights contact regions”
- **framework.backbone** — “I-WAM builds on Wan2.2-TI2V-5B [ 64 ] , taking multi-view robot observations from the past 1 s to predict the next 4 s ( Figure 2 ).”
- **framework.backbone** — “The backbone stays frozen except for rank- 16 LoRA adapters, while 10 evenly spaced blocks are duplicated into a control branch C injected through zero-initialized residuals”
- **framework.backbone** — “All unmasked demonstration tokens Z^H across the demonstration, together with projected object-pair features R , enter C via zero-initialized cross-attention”
- **framework.backbone** — “Q is a 4-layer Transformer decoder with width 256, 8 attention heads, and feed-forward width 1,024 (pre-normalization, no dropout).”
- **framework.actionHead** — “a lightweight head pi_psi (detailed in Section 7.6 ) decodes horizon- K end-effector poses and gripper openings a_t+1:t+K per arm directly from observed-frame world-model features”
- **framework.actionHead** — “attends via a 2-layer Transformer decoder (width 256, 8 heads, feed-forward width 1,024) over memory containing F_t^wm”
- **framework.actionHead** — “A GRU aggregates decoder outputs over time, and linear projections predict K=3 relative future end-effector poses (translation and rotation vector) and gripper openings per arm.”
- **framework.params** — “「注」总参数量未公开；按组件给出 Wan2.2-TI2V-5B 主干（30 层、宽 3,072）+ rank-16 LoRA + 10 block 控制分支 + 4 层 Q + 2 层动作头”
- **hzNote** — “SAM 2 [ 58 ] tracks their masks at 5 Hz along the original timeline (retaining the first and last frames).”
- **hzNote** — “「注」正文未给闭环控制频率；动作头每次输出 K=3 步相对末端位姿，经机器人控制器执行；5 Hz 为 SAM 2 离线跟踪演示视频的频率，不是控制频率”
- **benchmark** — “Across all 7 unseen tasks, I-WAM ranks first with 51.7% average success ( Table 3 ; one-sided Wilcoxon test over the 7 tasks, P<0.008 ).”
- **benchmark** — “Text-conditioned baselines reach only 14.1% ( pi_0.5 )”
- **benchmark** — “Under the shared corpus mathcalD , I-WAM outperforms HOST by 8.6 points and our Zero-WAM reimplementation (39.6%) by 12.1 points”
- **benchmark** — “HOST [ 8 ] 21.40 41.80 52.20 63.40 37.60 83.60 1.60 43.09”
- **benchmark** — “I-WAM achieves 57.4% average success, outperforming HOST by 14.0 points and Zero-WAM by 21.1 points”
- **benchmark** — “Avg. 18.5 20.7 26.5 36.3 43.4 34.8 57.4”
- **benchmark** — “I-WAM leads all five splits with 58.6% average success, 3.9 points above HOST ( Table 5 ).”
- **benchmark** — “I-WAM 72.0 51.2 48.8 66.0 55.2 58.6 80.0”
- **benchmark** — “I-WAM also reaches 80.0% step-order accuracy (+7.3 points over HOST)”
- **benchmark** — “removing interaction supervision lowers success by 18.4 points, with larger drops as paired data shrinks.”
- **benchmark** — “w/o all interaction supervision 41.9 53.2 66.3”
- **benchmark** — “I-WAM w/o supervision 24.60 22.40 46.60 42.80 25.80 66.20 4.60 33.29”
- **trainingData** — “With these components, I-WAM completes main training on ~ 4.4K paired human-robot videos and no additional robot trajectories.”
- **trainingData** — “2,027 H2R [ 72 ] pairs, 2,000 RH20T [ 18 ] pairs, and 360 simulated pairs ( ~ 4.4K pairs in total, excluding the two held-out benchmark tasks)”
- **trainingData** — “4,000 steps on 43 RoboTwin 2.0 training tasks (50 trajectories per task paired with our recorded human videos) for simulation transfer”
- **trainingData** — “or 5,000 steps on 1 hour of teleoperated data for the physical robot”
- **compute** — “Batch size 24 clips (8 GPUs x 3)”
- **compute** — “Main steps 9,274 / 3,000 / 47,000 (Stages 1–3)”
- **compute** — “Steps / hardware 20,000 (Stage 4) / 8 H800 GPUs”
- **weights** — “I-WAM 官方 HF 仓库 wenqqqq/I-WAM 目前仅发布 offline progress aligner（182,657 参数）；README 标注主训练与 RoboTwin 后训练 checkpoint 仍在准备中，weights 判 partial（来源：官方模型卡，非论文正文）”
- **code** — “代码仓库 github.com/primorLee/I-WAM 为 Apache-2.0 部分发布：含模型与 Stage A–D 训练代码及 aligner，但评测代码、数据准备与仿真对生成尚未包含，code 判 partial（来源：官方仓库，非论文正文）”
- **data** — “数据仓库 huggingface.co/datasets/wenqqqq/I-WAM 已创建但文件尚未上传（README 标注 release in preparation），data 判 unknown（来源：官方仓库，非论文正文）”
- **license** — “代码 Apache-2.0（来源：官方仓库）；offline progress aligner 权重 CC BY-NC 4.0（来源：官方模型卡，非论文正文）”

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

### Instruct2Act（`instruct2act`）

- 论文：https://arxiv.org/abs/2305.11176
- 机构 / 发布：上海 AI Lab（OpenGVLab） · 2023-05
- 框架：LLM 代码生成：text-davinci-003（OpenAI API）/ LLaMA-Adapter；感知侧 SAM 定位 + CLIP 分类 + LLM 生成 Python 程序，调用预定义 API 组成感知-规划-动作循环，输出中间层动作原语（抓取/放置/移动）
- 参数量：未公开　速度：未公开　训练数据：无需训练；在 VIMABench 六个元任务上零样本评测
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2305.11176> · <https://github.com/OpenGVLab/Instruct2Act>

正文核对：
- **backbone** — “we used two language models: (i) the text-davinci-003 language model via the OpenAI API, which is a fine-tuned variant of the InstructGPT [ 26 ] language model optimized by us”
- **actionHead** — “Instruct2Act employs the LLM model to generate Python programs that constitute a comprehensive perception, planning, and action loop for robotic tasks. In the perception secti”
- **benchmark** — “further incorporation of image pre-processing achieves the peak success rate of 84.1% . It is worth noting that using only image pre-processing leads to no improvement in performan”
- **params** — “Parameters(M) 149.6 427.6 986.1 Table 4: Results with different CLIP backbones.”
- **weights** — “系统本身不训练权重：官方仓库 OpenGVLab/Instruct2Act 要求用户自备 SAM 与 OpenCLIP 的 checkpoint，并通过 OpenAI API 调用 LLM，故无自有权重可发布（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/OpenGVLab/Instruct2Act（论文摘要页印出该地址）”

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

### JALA（`jala`）

- 论文：https://arxiv.org/abs/2602.21736
- 机构 / 发布：北京大学 / 中国人民大学 / BeingBeyond · 2026-02
- 框架：InternVL3-2B 视觉-语言主干（28 层 attention），视觉编码器为 DINOv3 或 V-JEPA2，接入 Latent Action Perceiver（LAP） + DiT 策略头（16 层、32 头、隐维 2048）做 flow matching，推理 4 步去噪输出机器人动作
- 参数量：约 2B（InternVL3-2B 主干，论文归入 ≤3B 组）　速度：未公开　训练数据：UniHand-Mix：7.5M 视频、>2,000 小时，实验室标注 + in-the-wild 人类操作视频（新增 2.5M 野外样本）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 README 标 MIT 徽章，但仓库暂未放 LICENSE 文件
- 来源：<https://arxiv.org/abs/2602.21736> · <https://github.com/BeingBeyond/JALA>

正文核对：
- **backbone** — “JALA follows the Being-H0 design and is built on InternVL3-2B [ 62 ] as the vision-language backbone of 28 attention layers”
- **actionHead** — “we fine-tune JALA on LIBERO, RoboCasa and real-world tasks using a flow-matching head.”
- **architecture** — “JALA bypasses full visual dynamic reconstruction, instead learns a predictive action embedding aligned with both inverse dynamics and real actions.”
- **params** — “JALA-dino achieves a new SoTA average success rate of 92.3% among models with comparable backbone scale (<3B parameters)”
- **benchmark** — “JALA-dino attains the highest overall average success rate of 96.9% without any pretraining on robotic data”
- **benchmark** — “JALA-dino achieves a new SoTA average success rate of 92.3% among models with comparable backbone scale (<3B parameters)”
- **benchmark** — “Model RoboCasa Syn. RoboCasa Human GR1 Tabletop GR00T N1.5 20.83 35.17 20.41”
- **benchmark** — “JALA 27.58 35.42 26.33”
- **benchmark** — “JALA-dino 60.0 58.0 83.3 80.0 73.3”
- **trainingData** — “UniHand-Mix , a 7.5M video corpus (>2,000 hours) blending laboratory and in-the-wild footage”
- **compute** — “30k steps ( ~ 8 hours) on LIBERO, 60k steps ( ~ 16 hours) on RoboCasa”
- **released** — “Submitted on 25 Feb 2026”
- **openness** — “仓库当前只有 README 与 docs，无训练/推理代码（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/BeingBeyond/JALA（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### JAM（`jam-joint-embedding-predictive-action-model`）

- 论文：https://arxiv.org/abs/2612.10944
- 机构 / 发布：Shanghai Jiao Tong University, School of Artificial Intelligence · 2026-12
- 框架：DINOv3-initialized ViT（LIBERO 用 ViT-S/16，先冻结 1000 步后微调末 8 块）+ MLP Aggregator；多视角 CLS/register token 融合为单个 384 维 scene token；冻结 SigLIP 文本编码器 + Transformer decoder 动作头，时间条件 query 并行解码 action chunk；LIBERO 输出 8×7 OSC 控制，RoboTwin 输出 24×16 双臂位姿/夹爪目标
- 参数量：0.09B（LIBERO Small）/ 0.37B（RoboTwin Base），均不含冻结 SigLIP 文本编码器　速度：未公开　训练数据：LIBERO（Fast-WAM 预处理 4×10 任务，external+wrist RGB 224×224，OSC 动作）；RoboTwin 2.0（50 双臂任务，每任务 Clean50 + Randomized500 演示）
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 MIT license for JAM（GitHub README）
- 来源：<https://arxiv.org/abs/2612.10944> · <https://github.com/Mengmouxu/JAM>

正文核对：
- **released** — “arXiv:2612.10944v1 [cs.RO] 04 Dec 2026”
- **architecture** — “We introduce JAM , a Joint-Embedding Predictive Action Model that uses one learned scene token per multi-view observation as the common interface for dynamics and control”
- **architecture** — “Within this embedding space, the shared causal predictor serves as both a world model and a control policy.”
- **backbone** — “The visual encoder consists of a DINOv3-initialized ViT backbone [ 43 ] and an MLP Aggregator.”
- **actionHead** — “The action head A uses a transformer decoder with time-conditioned queries for the action steps [ 68 ] .”
- **params** — “At deployment, our 0.09B policy generates action chunks in closed loop from a history of multi-view RGB observations and language instructions, without proprioceptive input.”
- **params** — “The 0.09B Small and 0.37B Base RoboTwin models also adapt the final eight visual blocks.”
- **benchmark** — “On the 40 LIBERO tasks, JAM achieves 98.4% average success with a 0.09B policy, excluding its frozen text encoder, and a model-query latency of 25.7 ms.”
- **benchmark** — “The 0.37B Base model achieves 85.44% success on Clean and 83.84% on Random, averaging 84.64% ( Tab. 2 ).”
- **latency** — “taking an average of 25.7 ms on an A100.”
- **hz** — “「注」正文未报闭环控制频率；仅给采样/执行口径（LIBERO RGB 10 Hz、action 20 Hz，整段 8 步 chunk 执行后才重查询；RoboTwin 视觉 8.33 Hz、50 Hz 目标），25.7 ms 为 A100 单次模型查询延迟，controlHz 记 null。”
- **trainingData** — “We use Fast-WAM’s preprocessed LIBERO demonstrations [ 63 ] , with external and wrist RGB at 224x 224 and operational space control (OSC) actions”
- **openness** — “The code and model checkpoints will be publicly available at https://mengmouxu.github.io/Jam/ .”
- **openness** — “This repository contains the official PyTorch implementation of JAM.（来源：官方仓库，非论文正文）”
- **openness** — “hf download Mengmouxu/JAM-LIBERO-Small --local-dir checkpoints/libero（来源：官方仓库，非论文正文）”
- **openness** — “hf download Mengmouxu/JAM-RoboTwin-Base --local-dir checkpoints/robotwin（来源：官方仓库，非论文正文）”
- **openness** — “「注」2026-12-10 实测 GitHub 官方仓库有实现/推理/评测，HF 上 Mengmouxu/JAM-LIBERO-Small 与 JAM-RoboTwin-Base 模型页可访问（private=false）；代码与权重 open，data 未见 JAM 自有数据集记 unknown。”
- **family** — “「注」JAM 自述为 WAM：共享因果预测器同时充当世界模型与控制策略，动作头直接出 chunk；虽为语言引导控制，归 WAM 而非纯 VLA。”
- **decision** — “「注」收录：具名模型 JAM，有 DINOv3 ViT + MLP Aggregator + 因果 Transformer + 动作头架构，LIBERO 98.4% / RoboTwin 2.0 84.64% 成绩，非纯训练方法。”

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

### KA-VLA（`ka-vla`）

- 论文：https://arxiv.org/abs/2612.22208
- 机构 / 发布：BYD Company Limited（比亚迪）Automotive New Technology Research Institute · 2026-12
- 框架：未公开 + 流匹配动作专家生成 H_a=50 步动作 chunk（10 步 flow matching）；每臂 7 维绝对世界系 EEF 目标 [x,y,z,φ,θ,ψ,g]（位置 + RPY + 夹爪开合），双臂拼接 14 维；由仿真器低层控制器转关节运动并处理冗余
- 参数量：未公开　速度：未公开　训练数据：Stage 1：20 万条合成臂（6–9 DOF 各 50,000，每类 1,024 留出）；Stage 2 源本体示教：X-RoboTwin 四本体（ARX-X5/Franka/Piper/UR5，14 任务×300 示教/任务/配置），Aloha-AgileX 留出；可选 mid-training：9 个数据组共 151,069 episodes（AgiBotWorld G2A、Galaxea R1Lite、EBench Lift2、DROID、RoboMIND 等）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license（论文）
- 来源：<https://arxiv.org/abs/2612.22208>

正文核对：
- **released** — “arXiv:2612.22208v1 [cs.RO] 14 Dec 2026”
- **org** — “Automotive New Technology Research Institute, BYD Company Limited”
- **family** — “「注」KA-VLA 是运动学条件化的端到端 VLA 策略，直接输出 EEF 动作，按站内口径归 VLA。”
- **backbone** — “KA-VLA follows the pi_0.5 VLM/action-expert architecture”
- **backbone** — “a flow-matching action expert [ 31 ] , with separate Transformer weights as in pi_0 [ 32 ] , attends to this prefix to generate continuous actions.”
- **backbone** — “A Joint adapter maps g_i=MLP_ja(z_i) to the VLM embedding dimension of 2048.”
- **backbone** — “Kinematic Tokenizer L_enc=6 , d_model=512”
- **actionHead** — “Each arm’s action contains an absolute world-frame EEF target and gripper opening”
- **actionHead** — “Concatenating both arms gives a 14-dimensional action. Conditioned on the multimodal prefix, the action expert generates chunks of H_a=50 actions using ten flow-matching steps.”
- **actionHead** — “The simulator’s low-level controller converts EEF targets into joint motion and handles redundancy resolution.”
- **architecture** — “We pretrain a structure encoder and joint-state projection on synthetic forward and inverse kinematics tasks, then freeze the structure encoder for VLA conditioning.”
- **architecture** — “These tokens provide explicit structural and state information alongside visual and language inputs, enabling the policy to incorporate the target robot’s kinematics”
- **architecture** — “At its core is a structure encoder that uses the Product-of-Exponentials (POE) formulation to encode diverse robot kinematics in a shared latent space.”
- **architecture** — “The VLM processes a prefix of visual, language, and adapted kinematic tokens”
- **architecture** — “Stage 2 freezes the StructureEncoder and learns to use the state-conditioned joint tokens through the Adapter and policy on source demonstrations.”
- **architecture** — “Between synthetic representation pretraining and downstream adaptation, we mid-train the morphology-conditioned VLA on heterogeneous real-robot demonstrations.”
- **params** — “Stage-1 model ~ 50M params; d=512 , 8 heads, 6 encoder layers, 8 layers each for the FK and IK heads”
- **params** — “The VLM backbone and action expert sizes follow the pi_0.5 -paradigm reproduction baseline to ensure a fair comparison.”
- **params** — “「注」VLA 主体沿用 pi_0.5 规模，论文未给 VLM/动作专家参数量；仅报 Stage-1 运动学模型约 50M，VLA 总参数量写未公开。”
- **trainingData** — “The experimental pool contains 50,000 arms for each of 6, 7, 8, and 9 DOF”
- **trainingData** — “The dataset [ 35 ] provides 14 manipulation tasks with 300 demonstrations per task per configuration.”
- **trainingData** — “The mid-training corpus combines AgiBotWorld G2A, Galaxea R1Lite, EBench Lift2, G2A/R1Lite recording subsets, DROID, and RoboMIND Franka data”
- **trainingData** — “Total 151,069”
- **trainingCompute** — “Stage-1 training 500k steps; 16-GPU DDP”
- **trainingCompute** — “Post-training runs for 15,000 steps with an initial learning rate of 2x 10^-4”
- **trainingCompute** — “Mid-training uses 80,000 optimization steps and batch size 384.”
- **trainingCompute** — “「注」正文未报 GPU 型号与总卡时，训练算力仅给步数、batch 与 16-GPU DDP。”
- **controlHz** — “「注」全文无 Hz / 控制周期 / 延迟数值；动作专家 10 步 flow matching 出 H_a=50 步 EEF 目标 chunk，无法据此推算闭环频率，controlHz 留空（null）。”
- **hzNote** — “the action expert generates chunks of H_a=50 actions using ten flow-matching steps”
- **hzNote** — “The simulator’s low-level controller converts EEF targets into joint motion and handles redundancy resolution.”
- **benchmark** — “On X-RoboTwin, KA-VLA raises held-out-target success from 54.3% to 64.3%, exceeding a baseline trained with target-robot demonstrations (60.0%).”
- **benchmark** — “Multi-embodiment mid-training further increases success to 68.6%”
- **benchmark** — “The five-robot KA-VLA reference reaches 65.0%, only 0.7 percentage points above four-robot KA-VLA”
- **benchmark** — “Across 640 arm states, mean FK error is 4.12 mm / 0.51 ∘ , with a pooled position-error 95th percentile of 7.89 mm.”
- **benchmark** — “A single differential-IK update reduces the mean pose discrepancy from 197.46 mm / 43.55 ∘ to 22.13 mm / 3.40 ∘ .”
- **benchmark** — “KA-VLA achieves 64.3% success, compared with 52.9% for raw POE and 57.1% for the randomly initialized encoder.”
- **benchmark** — “KA-VLA Without 4 90/140 64.3”
- **benchmark** — “KA-VLA With 4 96/140 68.6”
- **benchmark** — “pi_0.5 Without 4 76/140 54.3”
- **benchmark** — “pi_0.5 Without 5 84/140 60.0”
- **benchmark** — “KA-VLA Without 5 91/140 65.0”
- **weights** — “「注」论文正文、arXiv 页面与官方检索均未见代码/权重/HF 入口；BYD 未发布 KA-VLA 权重，weights 判 unknown（未见公开）。”
- **code** — “「注」正文与 arXiv 页面未给代码仓库，GitHub/HF 检索未见官方 KA-VLA 实现，code 判 unknown（未见公开）。”
- **data** — “「注」合成臂池与 X-RoboTwin 后训练数据未随论文发布；mid-training 使用 AgiBotWorld / DROID / RoboMIND 等公开数据，data 判 unknown（未见公开）。”
- **license** — “License: arXiv.org perpetual non-exclusive license”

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

### Kin-Π（`kin-pi`）

- 论文：https://arxiv.org/abs/2612.18220
- 机构 / 发布：NaturalPad（Mohamed Adjel） · 2026-12
- 框架：3.25M 参数运动学树 Transformer（kinematic-tree attention），在 40 个参数化人体 + 6 台机器人上单卡训练 + 变量阻抗 PD 动作空间、960 Hz 变阻抗控制（来源：官方仓库，非论文正文；论文摘要未描述动作头）
- 参数量：3.25M 参数（约 325 万）　速度：960 Hz　训练数据：40 个参数化人体 + 6 台机器人（<6 小时，单卡 RTX 4070）；扩展版 1,168 clean clips；另 2 小时噪声+延迟微调
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.18220> · <https://github.com/Naturalpad-studio/kin-pi>

正文核对：
- **released** — “[Submitted on 11 Dec 2026]”
- **family** — “「注」摘要描述人形全身运动跟踪控制器（无语言/视觉输入），归 MotionControl；控制频率仅见官方仓库且正文仅有摘要，confidence 判 medium”
- **framework.backbone** — “lets one 3.25M-parameter Transformer trained on 40 parametric humans and 6 robots (under 6 hours on one RTX 4070)”
- **framework.params** — “one 3.25M-parameter Transformer”
- **framework.architecture** — “Our policy, Kin- $\Pi$, combines four physics normalizations:”
- **framework.architecture** — “combines four physics normalizations: automatic pelvis re- rooting, dimensionless Buckingham-$\Pi$ scaling, exact joint-axis sign symmetry, and kinematic-tree attention”
- **training.data** — “trained on 40 parametric humans and 6 robots (under 6 hours on one RTX 4070)”
- **training.data** — “Scaling training to 1,168 clean clips lifts 100-clip performance on those eight unseen robots to 93.4% no-fall and 80.9% strict tracking”
- **training.compute** — “Two hours of noise-and-delay fine-tuning further raises unseen-robot completion under 33.3 ms command delay”
- **benchmark** — “Kin-$\Pi$ achieves 89.6% no-fall completion and 73.4% strict pose tracking on our 24-clip suite, while completing 100% of clips on Unitree G1.”
- **benchmark** — “completing all 30 s walking trials”
- **benchmark** — “pushes by +32.5 percentage points”
- **perf.controlHz** — “spans 12 to 52 active DoFs with 960 Hz variable-impedance control （来源：官方仓库，非论文正文）”
- **perf.hzNote** — “Download the default `13 MB` pretrained checkpoint and run a closed-loop 960 Hz rollout （来源：官方仓库，非论文正文）”
- **framework.actionHead** — “ImpedanceMimic (variable-impedance PD action space) （来源：官方仓库，非论文正文）”
- **weights** — “All checkpoints are published under Releases (`v1.0.0`) as lightweight `13 MB` deployment weights （来源：官方仓库，非论文正文）”
- **code** — “git clone https://github.com/Naturalpad-studio/kin-pi.git （来源：官方仓库，非论文正文）”
- **code** — “Released under the Apache 2.0 License. （来源：官方仓库，非论文正文）”
- **data** — “「注」官方仓库仅附 assets/samples/walk.npz 示例动作，未给出 40 人体+6 机器人或 1,168 clips 训练集下载入口，data 判 unknown”
- **benchmark** — “「注」官方仓库另报 12 台未见机器人 95.0%/83.7%（100 clips），论文为 8 台未见厂商机器人 93.4%/80.9%，口径不同未混用”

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

### LaDi-WM（`ladi-wm`）

- 论文：https://arxiv.org/abs/2505.11528
- 机构 / 发布：国防科技大学 / 北京大学 / 深圳大学 · 2025-05
- 框架：预训练视觉基座模型的潜空间：DINO（几何）+ SigLIP（语义）；去噪网络为 8 层 transformer（hidden 384）+ cross-attention 让两路潜表示交互 + 世界模型本身只预测未来潜状态；配套 diffusion policy 在 DINO/CLIP 潜空间内用预测状态迭代精化动作序列
- 参数量：未公开　速度：未公开　训练数据：任务无关视频片段训练世界模型（LIBERO-90），策略在 LIBERO-LONG / CALVIN D-D 上训练，真机每任务 10 条示范微调
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2505.11528> · <https://github.com/GuHuangAI/LaDiWM>

正文核对：
- **params** — “For the denoising process, we adopt an 8-layer transformer with a hidden dimension of 384 as the decomposition network.”
- **backbone** — “LaDi-WM leverages the well-established latent space aligned with pre-trained Visual Foundation Models(VFMs), which comprises both geometric features(DINO-based)and semantic features(CLIP-based)”
- **actionHead** — “we design a diffusion policy that iteratively refines output actions by incorporating forecasted states, thereby generating more consistent and accurate results”
- **architecture** — “we introduce an interactive diffusion process that performs cross-attention between clean latent components decomposed from noisy latent representations of geometry and semantics”
- **benchmark** — “Ours 88.3 68.3 63.3 45.0 83.3 65.0 78.3 63.3 60.0 71.7 68.7”
- **benchmark** — “Ours 92.7 83.1 72.1 61.2 54.1 3.63”
- **benchmark** — “Ours 55.0 45.0 35.0 65.0 75.0 70.0 75.0 60.0”
- **controlHz** — “「注」全文 0 次出现 Hz 或控制频率；只讨论推理时的迭代精化次数（Tab. 4：1–4 iter imagination）。”
- **github** — “https://github.com/GuHuangAI/LaDiWM”
- **openness.weights** — “The weights contain DINO, Siglip, world model and policy model.（来源：官方仓库，非论文正文）”
- **openness.code** — “code for CoRL2025 LaDiWM: A Latent Diffusion-based World Model for Predictive Manipulation（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」训练数据是公开的 LIBERO / CALVIN，官方未发布自建数据集，判 unknown。”

### LaDrive（`ladrive`）

- 论文：https://arxiv.org/abs/2612.25437
- 机构 / 发布：Archimedes, Athena Research Center / valeo.ai / National Technical University of Athens / University of Crete / IACM-Forth / Sorbonne Université, CNRS, ISIR（希腊/法国） · 2026-12
- 框架：冻结 DINOv2-B（ViT-B/14，4 层中间特征拼接 3072 维，224×448 前视单目）或 V-JEPA 2.1-L（4 层特征 4096 维，256×512，1 Hz）；tokenizer 编码器/解码器各 2 层 transformer（hidden 1536，6 头，bottleneck 256）；预测器 12 层 spatio-temporal transformer（宽 1152，8 头） + 单个 Joint World-Action DiT 以 flow matching 联合去噪未来场景潜变量与 ego 动作；动作 token 在 0.5 s 间隔上预测 8 步（4 s 时域），单次前向、1 个采样步，轨迹为预测位姿增量累积；无自回归 rollout 或迭代去噪
- 参数量：约 0.4B 可训练参数（不含冻结视觉编码器）；LaDrive+ 采用 V-JEPA 2.1-L 并在 PhysicalAI-AV 上训练　速度：2 Hz　训练数据：NAVSIM navtrain（20 epoch、26,600 步、16 GPU）；LaDrive+ 另加 PhysicalAI-AV 随机 25% 片段（60k 步、32 GPU）；评测 NAVSIM navtest/navhard、HUGSIM、AlpaSim（nuPlan/Physical AI）、Odyssey
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文）
- 来源：<https://arxiv.org/abs/2612.25437>

正文核对：
- **released** — “arXiv:2612.25437v1 [cs.CV] 15 Dec 2026”
- **org** — “Affiliation: Archimedes, Athena Research Center, Greece”
- **org** — “Affiliation: valeo.ai”
- **org** — “Affiliation: National Technical University of Athens”
- **org** — “Affiliation: University of Crete”
- **org** — “Affiliation: IACM-Forth”
- **org** — “Affiliation: Sorbonne Université, CNRS, ISIR, Paris, France”
- **family** — “「注」判 WAM：具名驾驶世界动作模型，冻结 VFM 上联合预测未来场景潜变量与 ego 轨迹并输出 4 s 轨迹；非纯方法改进”
- **decision** — “「注」收录判定：LaDrive 为具名 world-action model，具备完整独立架构（冻结 VFM + 联合训练 tokenizer + 单 transformer 联合预测场景与动作）、0.4B 可训练参数与 NAVSIM/HUGSIM/AlpaSim/Odyssey 成绩，符合模型发布口径”
- **framework.architecture** — “We therefore propose LaDrive , which learns a compact prediction space on top of frozen, general-purpose VFM features, shaped jointly by forecasting and planning.”
- **framework.architecture** — “A tokenizer and a single transformer are trained end-to-end to predict future scene latents and ego actions”
- **framework.architecture** — “while a reconstruction loss preserves information from the VFM features.”
- **framework.architecture** — “LaDrive is a world-action model for driving built on a frozen VFM”
- **framework.architecture** — “It has three components: the frozen VFM, a tokenizer that compresses VFM features into a compact latent space, and a world-action predictor”
- **framework.architecture** — “a single transformer that generates future latents and ego actions together by flow matching”
- **framework.architecture** — “the tokenizer is not trained for reconstruction alone; it is optimized jointly with the predictor”
- **framework.architecture** — “all adaptation to driving takes place in the latent space learned on top of it.”
- **framework.architecture** — “action tokens attend to all visual tokens of their frame, whereas visual tokens do not attend to action tokens.”
- **framework.architecture** — “we apply a reconstruction loss to both the encoded latents and the predicted future latents”
- **framework.backbone** — “By default, LaDrive uses a frozen DINOv2-B encoder (four intermediate layers, 3072 -d features) on 224x 448 front-camera frames”
- **framework.backbone** — “a tokenizer with a 256 -d bottleneck, and a 12 -block spatio-temporal transformer predictor, with about 0.4 B trainable parameters.”
- **framework.backbone** — “By default, we use DINOv2-Reg with ViT-B/14 as the visual encoder”
- **framework.backbone** — “two transformer blocks per side with a hidden dimension of 1536 , 6 attention heads”
- **framework.backbone** — “the predictor has 12 blocks of width 1152 and 8 attention heads.”
- **framework.backbone** — “With V-JEPA 2.1-L, we extract features from L=4 intermediate layers (5, 11, 17, and 23), giving D_f=4096 , from frames resized to 256x 512”
- **framework.actionHead** — “The model takes 4 context frames, predicts 8 future frames and actions at 0.5 s intervals (a 4 s horizon) in a single forward pass”
- **framework.actionHead** — “The entire planning horizon is generated in a single forward pass, without autoregressive rollout or iterative denoising.”
- **framework.actionHead** — “while each future action token, denoised in the same pass as the future scene, reads the predicted scene at its own time step.”
- **framework.actionHead** — “The trajectory is the cumulative sum of the predicted pose differences.”
- **framework.params** — “We introduce LaDrive , a simple, annotation-free WAM that jointly generates future scene latents and ego actions with a single transformer”
- **framework.params** — “plans in a single forward pass, using about 0.4B trainable parameters.”
- **framework.params** — “In total, LaDrive has approximately 0.4 B trainable parameters, excluding the frozen visual encoder.”
- **framework.params** — “「注」正文报约 0.4B 可训练参数（不含冻结 VFM）；LaDrive+ 用 V-JEPA 2.1-L 并在 PhysicalAI-AV 上训练，未另报总参数量”
- **training.data** — “LaDrive learns from driving demonstrations alone, using a single front camera.”
- **training.data** — “LaDrive is trained on the navtrain split of NAVSIM [ 10 ] and evaluated on navtest and navhard [ 6 ] .”
- **training.data** — “LaDrive + is trained jointly on navtrain and on a random 25% subset of the clips of PhysicalAI-AV [ 40 ]”
- **training.compute** — “The model is trained for 20 epochs on navtrain, i.e., 26,600 optimizer steps, on 4 nodes (16 GPUs)”
- **training.compute** — “training lasts 60k steps at the same batch size of 64 on 8 nodes (32 GPUs)”
- **perf.controlHz** — “the policy is queried at 2 Hz for ten decisions”
- **perf.hzNote** — “「注」2 Hz 为 AlpaSim 闭环评测中策略的查询/决策频率（每 0.5 s 一次，共 10 次决策/场景）；HUGSIM/Odyssey 正文未给查询频率；81.7 ms 为 batch=1 单场景 GPU 推理耗时，不反推为 Hz”
- **perf.hzNote** — “LaDrive is the fastest world-action model, about 10x and 6x faster than WA-JEPA and SimWAM at batch size 1 .”
- **perf.hzNote** — “DrivoR is faster at batch size 1 ( 61.9 vs. 81.7 ms)”
- **benchmark** — “On navtest, LaDrive obtains 91.1 PDMS and 91.3 EPDMS with both VFM encoders”
- **benchmark** — “LaDrive + reaches 91.3 and 91.4.”
- **benchmark** — “LaDrive (DINOv2-B) 1xCam 99.2 +- 0.1 98.0 +- 0.1 84.4 +- 0.2 97.2 +- 0.1 100 91.1 +- 0.1 91.3 +- 0.1 37.4 +- 0.3”
- **benchmark** — “With one camera, LaDrive achieves similar HD-Scores with both VFMs (48.6 with V-JEPA 2.1-L), above WA-JEPA with four cameras (44.7)”
- **benchmark** — “Adding PAI data ( LaDrive + ) further raises the HD-Score to 54.3”
- **benchmark** — “On the nuPlan track, LaDrive outperforms all compared methods with either VFM, reaching a scene score of 94.4 with V-JEPA 2.1-L, against 89.7 for WA-JEPA.”
- **benchmark** — “On the Physical AI track, which is zero-shot for the models trained on NAVSIM only, LaDrive reaches 52.4 with V-JEPA 2.1-L”
- **benchmark** — “Without route input, LaDrive outperforms all compared methods with either VFM and under both traffic settings”
- **benchmark** — “reaching 40.7 RouteDS with reactive traffic, well above WA-JEPA (35.6).”
- **benchmark** — “conditioning LaDrive + on the SD route further raises the RouteDS to 50.1 under both traffic settings”
- **openness.weights** — “「注」论文称提供代码与权重（https://github.com/Sta8is/LaDrive），但核对时该仓库返回 404（GitHub API 404，Sta8is 公开仓库无 LaDrive），HF 搜索无 LaDrive 模型，weights 判 unknown”
- **openness.code** — “「注」论文给出官方代码仓库 https://github.com/Sta8is/LaDrive，但核对时该 URL 返回 404，未找到可访问代码，code 判 unknown”
- **openness.data** — “「注」训练用公开 NAVSIM navtrain 与 PhysicalAI-AV，未发布本项目数据；data 判 unknown”
- **openness.license** — “License: CC BY 4.0”
- **links.github** — “「注」论文所列 https://github.com/Sta8is/LaDrive 核对时返回 404，未写入 links.github 以免页面出现死链”

### LARO（`laro`）

- 论文：https://arxiv.org/abs/2612.26008
- 机构 / 发布：浙江大学（Zhejiang University） · 2026-12
- 框架：冻结 Depth Anything V2 ViT-S 作 RGB 骨干 + 可训练时空前端（2 个融合块：patch-grid 空间聚合 + 时序卷积/多尺度帧差）；训练时用冻结 eVGGT 做 3D 几何蒸馏，推理丢弃 + 16 层因果 Transformer 扩散策略（384 维、8 头）交叉注意 (h_t, g_t) 去噪 H=8 相对 SE(2) 航点；Look-Ahead 逆动力学头（2 层 Transformer、6 头）出草稿并融合；Roll-Out 按目标相似度选 Top-4 平均
- 参数量：104M（Fig. 1 标注；正文未报总参数量）　速度：10 Hz　训练数据：四个真实机器人导航数据集官方训练集约 13K 轨迹段：RECON、SCAND、SACSoN/HuRoN、TartanDrive；输入 224×224
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可
- 来源：<https://arxiv.org/abs/2612.26008>

正文核对：
- **released** — “arXiv:2612.26008v1 [cs.RO] 16 Dec 2026”
- **family** — “「注」图像目标（无语言指令）的双模式世界动作模型，输出 SE(2) 航点并联合预测未来潜，归 WAM”
- **framework.architecture** — “We propose LARO ( Look-Ahead and Roll-Out ), a dual-mode world-action model that uses one latent world model to guide trajectory generation and evaluate candidates in real time.”
- **framework.backbone** — “We resize input images to 224x 224 and use Depth Anything V2 [ 20 ] ViT-S as the frozen visual backbone.”
- **framework.backbone** — “We use eVGGT [ 27 ] as the frozen teacher for training-only geometric distillation.”
- **framework.actionHead** — “The diffusion policy pi uses a 16-layer causal Transformer decoder with 384-dimensional embeddings and 8 attention heads.”
- **framework.actionHead** — “W is a 4-layer block-causal Transformer decoder with 384-dimensional embeddings and 8 attention heads.”
- **framework.params** — “「注」正文未报告总参数量；Fig. 1 标注 104M（50.3 Hz · 104M），未在正文表格复述，params 记 104M 并注明来源”
- **perf.controlHz** — “LARO runs on a Jetson Orin NX Super with TensorRT FP16.”
- **perf.controlHz** — “86.7% zero-shot quadruped success rates with substantially fewer collisions, and 10 Hz onboard deployment.”
- **perf.latencyMs** — “With 16 candidates and 10 DDPM denoising steps, LARO takes 19.87 ms per planning query on a single RTX 3090 using TensorRT 10.9 with mixed FP16 precision (50.33 queries/s).”
- **perf.hzNote** — “「注」10 Hz 为四足机载闭环部署频率（Jetson Orin NX Super + TensorRT FP16）；19.87 ms 是 RTX 3090 上单次规划查询延迟（50.33 queries/s，K=16、10 DDPM 步），不含主机端图像预处理与传输”
- **perf.benchmarks[0]** — “LARO reaches 1.13/0.33 macro ATE/RPE across four real-world navigation datasets, 41.5% simulation and 86.7% zero-shot quadruped success rates”
- **perf.benchmarks[0]** — “LARO achieves the lowest ATE and RPE on all four real-robot datasets, with macro averages of 1.125 and 0.328”
- **perf.benchmarks[1]** — “In 200 zero-shot Isaac Sim episodes, LARO reaches the goal 83 times (41.5%), exceeding NoMaD (33.0%) by 8.5 percentage points”
- **perf.benchmarks[1]** — “SPL rises from 32.9% to 40.8% and MinDist falls from 3.032 to 2.866 m.”
- **perf.benchmarks[2]** — “Across the six quadruped scenarios, LARO reaches the goal in 52 of 60 trials (86.7%), compared with 41 of 60 for NoMaD (68.3%) and 19 of 60 for GNM (31.7%).”
- **training.data** — “We train a single navigation model on approximately 13K trajectory segments from the official training splits of the four datasets.”
- **training.compute** — “「注」正文未报训练 GPU 型号与卡时，仅报推理硬件 RTX 3090 与 Jetson Orin NX Super，compute 写未公开”
- **openness.code** — “Code (Coming soon)（来源：官方项目页，非论文正文）”
- **openness.weights** — “「注」项目页仅标 Code (Coming soon)，未见权重/HF 模型页；GitHub 检索 laronav 无官方仓库，weights 判 unknown（来源：官方项目页，非论文正文）”
- **openness.data** — “「注」使用 RECON、SCAND、SACSoN/HuRoN、TartanDrive 公开数据集，未另发本项目数据包，data 判 unknown”
- **links.site** — “Project page: https://laronav.github.io/”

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

### LAXE（`laxe`）

- 论文：https://arxiv.org/abs/2612.17745
- 机构 / 发布：University of California, Irvine / Meta · 2026-12
- 框架：编码器适配自 Qwen3-VL-8B（VLM，LoRA 微调），把 17 帧片段压成 1 个 latent token（K=1）；解码器适配自 Cosmos3-Nano WAM（16B），以 latent token 替换原 WAM 的文本输入；下游 latent policy 初始化自 Xiaomi-Robotics-1（Qwen3-VL-4B backbone） + WAM 解码器在 latent 条件下去噪，联合生成视频与机器人原生动作；推理时 latent policy 每 T 步预测一次 latent，冻结的解码器把它转成 T 步动作块执行，一步去噪即可；单步切换动作段时复用上一 latent 可省去编码
- 参数量：编码器 8B VLM（消融对照 63M DINOv3 编码器）+ 解码器 16B WAM（消融对照 52M MLP）；latent policy 5B（Table 1 记为 5B + 16B 解码器，解码器不参与策略训练）　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.17745>

正文核对：
- **released** — “arXiv:2612.17745v1 [cs.RO] 10 Dec 2026”
- **architecture** — “We introduce a framework that learns a unified latent action space across embodiments, with a vision-language encoder and a world-action-model decoder trained jointly”
- **architecture** — “We therefore propose an encoder-decoder that adapts a vision-language model (VLM) as the encoder and a WAM as the decoder”
- **architecture** — “The VLM encodes a clip of video frames into a latent action token, and the WAM decodes it into video and actions.”
- **backbone** — “Our decoder is adapted from the Cosmos3-Nano WAM ( NVIDIA, 2026 )”
- **backbone** — “our encoder is adapted from a Qwen3-VL-8B ( Bai et al., 2025 ) vision-language model that maps each 17-frame clip to one latent token”
- **actionHead** — “We adapt it from a generative model to a latent decoder by replacing the WAM’s text input with the latent tokens.”
- **params** — “For the encoder ablation, we replace the 8B VLM with a 63M-parameter encoder that takes frozen DINOv3 ViT-L/16 features”
- **params** — “For the decoder ablation, we replace the 16B WAM with per-dataset MLPs (52M parameters in total) that turn the latent and robot state into actions.”
- **architecture** — “both are trained jointly on 19 datasets for 200,000 steps on 128 GPUs”
- **hzNote** — “on one A100, a control step of our latent policy takes 1.11 s for 16 actions (69 ms per action), against 2.68 s for 32 actions (84 ms per action) for the Cosmos3 policy.”
- **hzNote** — “(c) Our latent policy predicts one latent action of 0.5–3 s, which the decoder turns into actions.”
- **benchmark** — “reaches 49.7% SR, outperforming the Cosmos3 policy (36.8%), Xiaomi-Robotics-1 (40.3%) and the best open-source policy, FLUX 3 Action (42.9%)”
- **benchmark** — “Replanning every 4 actions gives 65.2% success versus 57.6% for our reproduction of the original RT-1 policy on the same episodes”
- **site** — “Project page: https://facebookresearch.github.io/laxe/”
- **code** — “We will release the code for our method.”
- **weights** — “「注」论文 Table 1 的本模型 Open 列标为 –（未放权重），正文与官方项目页均无 HF 模型页或 checkpoint 下载，weights 判 unknown”
- **code** — “「注」正文只承诺 will release，官方项目页未见代码仓库链接，尚未实际放出，code 判 unknown”
- **data** — “「注」论文用 19 个机器人/人类数据集合训（含自采人手视频），未给本项目数据发布入口，data 判 unknown”
- **latency** — “「注」69 ms/动作是单卡 A100 上的推理延迟，非闭环控制频率，controlHz 留 null，口径写入 hzNote”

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

### Lento 1.0（`lento-1-0`）

- 论文：https://arxiv.org/abs/2612.18627
- 机构 / 发布：清华大学 / Striding AI / Infinigence / 中关村学院（Zhongguancun Academy） · 2026-12
- 框架：Qwen3.8-27B（CoT-free VLM 策略；冻结 ViT + rank-64 LoRA 微调，合并为 BF16）；Observer 复用同一 27B 权重；语义定位用冻结 MolmoPoint（Molmo2-8B），感知用 FastSAM-x + SigLIP2（或 SAM 3） + VLM 每轮输出一个短 canonical Python cell（无显式 CoT），只调用 Min ARI 五原语 ground / move_pose / move_delta / set_gripper / finish（双臂/移动底盘扩展 arm、navigate_to、move_base、move_torso）；自然语言目标经 MolmoPoint 解析为 3D 坐标，执行返回结构化 receipt，支持轮内分支与下一轮闭环自纠错
- 参数量：27B（Qwen3.8-27B，64 层；LoRA r=64 合并）；辅助模型 Molmo2-8B、FastSAM-x、SigLIP2/SAM 3　速度：未公开　训练数据：纯仿真闭环轨迹 SFT：约 6.6k（6,584）条 curated 闭环交互轨迹 / 108,251 个监督 Python cell，来自 4 个已见仿真来源（LIBERO-130、RoboTwin、RoboCasa-Seen、RoboPainter-Seen），由 GPT-6 Astra、Claude Opus 5.5 等专有多轮仿真交互规范化；无 RL、无真机数据
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0（HF 权重与 RPent 仓库）；论文 CC BY 4.0
- 来源：<https://arxiv.org/abs/2612.18627> · <https://github.com/RLinf/RPent>

正文核对：
- **org** — “1 Tsinghua University 2 Striding AI 3 Infinigence 4 Zhongguancun Academy”
- **released** — “arXiv:2612.18627v1 [cs.RO] 11 Dec 2026”
- **framework.backbone** — “Guided by these findings, we introduce Lento 1.0 , an open-weight RUA built on Qwen3.8-27B at a concrete Min ARI via pure-simulation closed-loop trajectory SFT.”
- **framework.backbone** — “Qwen3.8-27B (64 decoder layers, enable_thinking=False )”
- **framework.backbone** — “MolmoPoint ( Molmo2-8B [ 25 ] , frozen)”
- **framework.actionHead** — “On the output side, without explicit CoT, Lento emits only short, canonical Python cells, while remaining compatible with future RL and adaptive reasoning.”
- **framework.actionHead** — “visual localization ( ground ), grounded reaching ( move_pose ), 3D relative motion ( move_delta ), gripper actuation ( set_gripper ), and task termination ( finish )”
- **framework.architecture** — “We therefore introduce RUAInfer , an open-source embodied serving and execution system that addresses both demands across two coordinated layers.”
- **framework.architecture** — “we pair Lento with RUAInfer , combining multi-model cloud acceleration and collaborative cloud-edge acceleration to minimize turn-to-turn latency.”
- **framework.params** — “Lento 1.0, a real-time generalist open-weight Robot-Use Agent (merged BF16 dense checkpoint and quantized serving builds)”
- **framework.params** — “Frozen pretrained ViT + rank-64 LoRA”
- **perf.hzNote** — “Lento averages 0.89 s per steady-state action with a 0.97 s median”
- **perf.hzNote** — “RUAInfer reaches sub-second inter-action latency at 0.93 s on 8xH100 and 0.57 s on 1xB300”
- **perf.hzNote** — “Active checks finish in 172.4 ms in simulation and 416.8 ms on physical Franka hardware”
- **perf.benchmarks** — “Across all ten splits, Lento lifts Base Qwen from 7.04% to 52.44% on average, closely approaching unconstrained GPT-6 Astra at 54.40%.”
- **perf.benchmarks** — “it surpasses unconstrained GPT-6 Astra on LIBERO [ 34 ] at 84.87% versus 80.00%, bimanual RoboTwin [ 35 ] at 64.00% versus 54.00%, and RoboPainter-Seen [ 36 ] at 39.50 versus 25.25”
- **perf.benchmarks** — “It achieves 76.67% on LIBERO-Pro, 65.50% on VLABench [ 38 ] , 55.50% on RoboLab [ 39 ] , and 59.00% on RoboColiseum [ 40 , 41 ] .”
- **perf.benchmarks** — “RoboCasa-Seen Wheeled mobile kitchen SR (%) / 0.00 55.88 39.21”
- **perf.benchmarks** — “Across the four suites, simulation-only closed-loop SFT raises real-world success from 30.0% for zero-shot Base Qwen to 82.5% for Lento, a gain of 52.5 percentage points.”
- **perf.benchmarks** — “Enabling the Observer adds another 5.0 percentage points to reach 49.2% overall”
- **training.data** — “we curate our training dataset mathcalD of roughly 6.6k simulator-verified closed-loop interaction trajectories in mathcalI^star across the four seen benchmark sources”
- **training.compute** — “Distributed training runs across multi-node GPU clusters orchestrated with Ray and PyTorch FSDP2”
- **openness.code** — “We open-source our RUAInfer multi-model inference serving infrastructure”
- **openness.code** — “Released Lento 1.0, our first open-source System 2 embodied brain built on RPent with the Minimal-Complete Agent-Robot Interface（来源：官方仓库，非论文正文）”
- **openness.weights** — “Lento 1.0 is an open-weight, real-time generalist Robot-Use Agent (RUA) built on Qwen/Qwen3.8-27B at a Minimal-Complete Agent-Robot Interface（来源：官方模型卡，非论文正文）”
- **openness.weights** — “「注」官方 HF 模型卡 https://huggingface.co/RLinf/Lento-1.0 公开可下载（Apache-2.0，created 2026-12-13），weights 记 open”
- **openness.code** — “「注」官方代码：RPent https://github.com/RLinf/RPent（Apache-2.0，dev/rpent-lento 分支）+ RUAInfer（RLinf/RUAInfer）+ RLark（RLinf/RLark）；项目页 https://lento-1.github.io 可访问”
- **openness.data** — “「注」论文与官方仓库/HF 未提供 6,584 条训练轨迹数据集下载，data 记 unknown；评测基准为公开 LIBERO/RoboTwin/RoboCasa 等”
- **openness.license** — “License: CC BY 4.0”
- **openness.license** — “License: Apache-2.0（来源：官方模型卡，非论文正文）”
- **family** — “「注」判定：具名开源权重 RUA 模型与系统发布（Lento 1.0 27B 策略 + Min ARI + RUAInfer 运行时，有八基准/真机成绩与 HF 权重），按模型/系统收录，归入 EmbodiedAgent”

### LinearEWM（`linearewm`）

- 论文：https://arxiv.org/abs/2612.10559
- 机构 / 发布：Peking University / Shanghai Jiao Tong University / Xiaomi Corporation · 2026-12
- 框架：混合线性注意力视频 Transformer：主用 Sana Video 2.0 5B（线性块+周期 softmax 块），另有 Wan2.2-TI2V-5B 与 MiniMax H3 33B 变体；八帧上下文锚定首帧预测未来 40 帧 + URAE 统一动作编码：RPE（按 token 射线坐标变换编码双腕位姿，线性复杂度）+ Multiview Plücker（稠密射线场作 per-token 残差）+ 夹爪/机器人状态；轻量适配器约主干 0.2x 参数，四步 DMD 蒸馏做闭环生成
- 参数量：动作控制模块约 0.85B（Sana）/ 1.16B（Wan）/ 2.97B（H3）；URAE 适配器约主干 0.2x；主干 Sana 5B / Wan 5B / H3 33B　速度：未公开　训练数据：官方 TriWorldBench（RoboTwin 情节，头+双腕同步视频）；下游用其生成轨迹做策略 SFT/DAgger 后训练；物理机器人三项任务（refill printer 等）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可（论文）；TriWorldBench 基准另有独立 GitHub
- 来源：<https://arxiv.org/abs/2612.10559>

正文核对：
- **released** — “arXiv:2612.10559v1 [cs.RO] 07 Dec 2026”
- **architecture** — “we introduce LinearEWM, a video world model that acts as a fast, closed-loop simulator for robot manipulation”
- **architecture** — “it predicts what the head camera and the two wrist cameras will see next”
- **backbone** — “Our primary model uses the hybrid linear-attention backbone of Sana Video 2.0”
- **architecture** — “With four-step distillation, LinearEWM generates a 40-frame 480p clip in about 1 s on a single RTX 4090.”
- **actionHead** — “Together, these encodings form Unified Robot Action Encoding (URAE), a lightweight adapter ( ~ 0.2 x the backbone parameters)”
- **actionHead** — “Multiview Plücker encodes robot actions as dense ray fields aligned with the head”
- **params** — “Their action-control modules contain approximately 0.85B, 1.16B, and 2.97B parameters.”
- **benchmark** — “state-of-the-art TWB-Score among robot simulators built for policy interaction (67.63, versus 65.54 for BWM and 65.39 for WoVR+)”
- **benchmark** — “mean success rises from 71.5% to 98.0% on RoboTwin (Table 1 ) and from 88.1% to 96.8% on LIBERO (Table 4 )”
- **hz** — “「注」正文未报闭环控制频率；18.3 FPS（736x1280 四步 Sana）与 72.7 FPS（256x256）为视频生成吞吐，非闭环控制频率；生成 40 帧 480p 片段约 1s。controlHz 记 null。”
- **openness** — “「注」2026-12-12 检索论文正文与 arXiv 页未见 LinearEWM 官方 GitHub / Hugging Face 入口；正文仅引用 TriWorldBench 基准仓库与开源世界模型相关工作，未声明放出自身代码/权重，权重/代码/数据三项记 unknown（未见公开）。”
- **family** — “「注」LinearEWM 自述为 video world model / closed-loop robot simulator：以动作与观测为条件预测三视角未来视频，不直接输出动作，属于只预测未来的世界模型；虽用于下游策略数据引擎，仍归 WorldModel 而非 WAM/VLA。”
- **decision** — “「注」收录：具名模型 LinearEWM，有独立架构（URAE 动作编码 + 混合线性注意力主干 + 四步蒸馏）与 TriWorldBench 67.63 / RoboTwin 98.0% / LIBERO 96.8% 成绩，非纯方法改进。”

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
- **family** — “「注」触觉表征模块：输入是触觉信号/触觉图，输出给上层策略用，本身不产生动作，故归「感知」而非 VLA”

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

### LLaDA-VLA（`llada-vla`）

- 论文：https://arxiv.org/abs/2509.06932
- 机构 / 发布：中国科学技术大学 / 南京大学 / Dexmal（原力灵机） · 2025-09
- 框架：语言主干 LLaDA（用 LLaDA-V 预训练权重）+ SigLIP-2 视觉编码器 + MLP 投影器 + 掩码扩散动作解码：局部特殊 token 分类 + 分层动作结构化解码；每步动作 7 个 token，chunk 5，推理 10 步扩散（每动作 2 步）
- 参数量：未公开　速度：未公开　训练数据：CALVIN（ABC→D）、SimplerEnv WidowX Visual Matching、WidowX 250S 真机 8 个任务（4 已见 + 4 OOD）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2509.06932>

正文核对：
- **backbone** — “we use LLaDA [ 39 ] as the language backbone, and adopt SigLIP-2 [ 49 ] as the vision encoder and MLP as projector, respectively”
- **actionHead** — “In our main experiments, the action chunk size is set to 5, and the model predicts delta actions.”
- **actionHead** — “During inference, we use 10 iterative diffusion steps, with 2 iterations per action.”
- **architecture** — “We propose the first Vision-Language-Diffusion-Action model (LLaDA-VLA) built on pretrained d-VLMs, establishing a new paradigm for robotic policy learning.”
- **params** — “「注」正文只写语言主干为 LLaDA、预训练权重取自 LLaDA-V，全文未给总参数量，故 params 记未公开（不按 LLaDA-8B 推算）”
- **trainingData** — “Following the ABC-D protocol, we train on environments A, B, and C, and evaluate generalization on environment D.”
- **compute** — “All our experiments are fine-tuned for 3 epochs, with a learning rate of 2e-5 and a batch size of 128.”
- **hzNote** — “We adopt the dllm-cache [ 34 ] method to accelerate the decoding.”
- **benchmark** — “LLaDA-VLA 56.9 76.3 30.6 58.3 55.5”
- **benchmark** — “LLaDA-VLA 95.6 87.8 79.5 73.9 64.5 4.01”
- **benchmark** — “LLaDA-VLA achieves an average success rate of 58% across four real-world manipulation tasks”
- **conflicts** — “LLaDA-VLA achieves an average performance of 55.1, which is significantly higher than OpenVLA, a typical”
- **weights** — “「注」官方项目页 wenyuqing.github.io/llada-vla 只挂出 github.com/wenyuqing/LLaDA-VLA，该仓库仅含项目页静态文件（index.html / css），无代码与权重；HF 搜 LLaDA-VLA 无模型卡 → 判 unknown（未见公开）”
- **code** — “「注」同上：官方仓库 wenyuqing/LLaDA-VLA 未见任何训练或推理代码，论文正文也未声明开源 → 判 unknown（未见公开）”
- **data** — “「注」论文未提供训练数据下载入口（SimplerEnv / CALVIN 为公开基准，真机 WidowX 数据未发布）→ 判 unknown（未见公开）”
- **links.site** — “https://wenyuqing.github.io/llada-vla/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **released** — “「注」arXiv 2509.06932 首次提交于 2025-09，released 取 2025-09”

### LoNG（`long-humanoid`）

- 论文：https://arxiv.org/abs/2612.15247
- 机构 / 发布：ETH Zurich Robotic Systems Lab / Flexion Robotics AG · 2026-12
- 框架：卷积高度网格编码器 + 单个空间增强循环单元（SRU，width 512）作为策略主干，无预训练模块 + MLP 输出高斯动作均值，设定全身关节位置目标，由 PD 控制器在 200 Hz 跟踪；头部注视也是动作一部分
- 参数量：未公开　速度：50 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.15247>

正文核对：
- **name** — “We present LoNG, which learns locomotion, navigation, and gaze in one policy and one training stage, without human motion references, a teacher policy, or pretrained modules.”
- **framework.architecture** — “LoNG separates these time scales in the objective: a dense stability channel and a sparse navigation channel each have their own critic and horizon.”
- **framework.architecture** — “we reproject each depth frame explicitly into a robot-centric height grid”
- **framework.backbone** — “The encoded observation z_t=[x^prop_t;x^goal_t;e_t] is integrated by one spatially-enhanced recurrent unit (SRU) [ 26 ] of width 512”
- **framework.actionHead** — “The action sets the position targets of the joints, which PD controllers track at 200 Hz .”
- **perf.benchmarks** — “With separate horizons, the same reward, actor network, and sample budget yield 80.9 % on the terrain suite, including 77 % of its goals beyond 6 m , and 64.6 % in the mazes.”
- **perf.benchmarks** — “single-critic PPO succeeds on 20.2 % of the walking goals of the terrain suite”
- **perf.controlHz** — “the policy and the reprojection of Section IV-C run at 50 Hz on an onboard Jetson Thor computer”
- **released** — “arXiv:2612.15247v1 [cs.RO] 09 Dec 2026”
- **org** — “F. Yang, C. Cadena, and M. Hutter are with the Robotic Systems Lab, ETH Zurich, 8092 Zurich, Switzerland”
- **framework.params** — “「注」正文只给出 SRU 宽度 512，未报网络总参数量”
- **hzNote** — “「注」50 Hz 为机载策略闭环频率；PD 200 Hz 为底层关节位置跟踪，不计入闭环”
- **training.data** — “「注」正文只描述程序化地形/目标分布，未报训练数据规模”
- **training.compute** — “「注」正文未报训练 GPU 型号、卡数或卡时”
- **family** — “「注」单策略全身运控+导航+注视，无语言输入，非 VLA/VLN；按人形运动控制归入 MotionControl（该家族字面强调可微WM，此处为 RL 策略，供复核）”
- **openness** — “「注」官方项目页 long-humanoid.github.io 只有论文、演示视频与第三方 InteriorAgent 数据集链接，未见代码/权重/自采数据 release（来源：官方仓库，非论文正文）”

### Long-VLA（`long-vla`）

- 论文：https://arxiv.org/abs/2508.19958
- 机构 / 发布：Westlake University / Zhejiang University / Xi'an Jiaotong University / UESTC · 2025-08
- 框架：MDT（主实验骨干；另在 HULC 上验证架构无关性） + 条件扩散模型生成动作，DDIM 采样去噪，两层 MLP + GELU 映射为动作向量
- 参数量：未公开　速度：未公开　训练数据：基于 CALVIN 原始轨迹构造 L-CALVIN，按 moving / interaction 两段切分任务
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2508.19958>

正文核对：
- **name** — “Our approach features a novel phase-aware input masking strategy that adaptively segments each subtask into moving and interaction phases”
- **framework.backbone** — “While our main experiments use MDT [52] as the backbone, we also report results with HULC [62].”
- **framework.actionHead** — “After decoding through the diffusion model, the output is mapped to action vectors via a two-layer MLP with GELU activation.”
- **framework.actionHead** — “with the reverse process implemented using DDIM sampling”
- **training.data** — “We further propose the L-CALVIN benchmark to systematically evaluate long-horizon manipulation.”
- **perf.benchmark** — “Long-VLA 0.92 0.74 0.65 0.50 0.43 0.39 0.36 0.30 0.26 0.20”
- **perf.benchmark** — “while the success rate of the base policy drops to zero after the seventh task, our approach is still able to achieve a success rate of nearly 25% across all eight tasks.”
- **openness.code** — “Code (Coming Soon)（来源：官方仓库，非论文正文）”
- **perf.controlHz** — “「注」全文未出现 Hz、推理时延或闭环控制频率，perf.controlHz 记为未公开”
- **framework.params** — “「注」论文未给出模型参数量，framework.params 记为未公开”
- **papers** — “「注」arXiv 无 HTML 版本，正文引文取自官方 arXiv PDF（2508.19958v2）并逐字核对”

### LongContextVLA（`longcontextvla`）

- 论文：https://arxiv.org/abs/2612.03534
- 机构 / 发布：Stanford University · 2026-12
- 框架：Qwen3.5-4B VLM，原生 262K token 上下文（可扩到 1M）；复用缓存视觉特征与模型状态 + 并行解码 reasoning、分组预测 action token，保持实时推理
- 参数量：Qwen3.5-4B 骨干（总参数未单列）　速度：未公开　训练数据：RoboMME 仿真任务 + 真机 shell-game 与 drawer put-away；训练含 reasoning / subtask 监督
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-ND 4.0（论文）
- 来源：<https://arxiv.org/abs/2612.03534>

正文核对：
- **params** — “Built on Qwen3.5-4B, LongContextVLA combines dense visual history with reasoning supervision”
- **backbone** — “Our model is based on Qwen3.5 ( Qwen Team, 2026 ) , a vision-language model (VLM) that natively supports context lengths of 262K tokens (extendable up to 1M tokens)”
- **benchmark** — “achieving an average success rate of 74.4%, compared with 44.4% for the strongest competing baseline”
- **latency** — “a decision takes 381 ms. It reaches 538 ms at 516k tokens and 824 ms at 1M tokens”
- **compute** — “inference times of 381 ms at 258k visual tokens (3.6k images) and 824 ms at one million tokens (13.9k images) on a single H100”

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

### MaD-WAM（`mad-wam`）

- 论文：https://arxiv.org/abs/2612.07090
- 机构 / 发布：Stanford University · 2026-12
- 框架：冻结 Cosmos 视觉 tokenizer + 从 Lumos-1 初始化的单一 Transformer 预测器，共享类别预测头重建离散视频与动作 token + 与视频 token 共用离散 token 空间与共享类别预测器；执行时已提交动作 token 固定，同一 Transformer 迭代补全剩余轨迹
- 参数量：未公开　速度：20 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.07090>

正文核对：
- **released** — “arXiv:2612.07090v1 [cs.RO] 04 Dec 2026”
- **framework.backbone** — “MaD-WAM uses a frozen Cosmos visual tokenizer and a predictor initialized from Lumos-1.”
- **framework.backbone** — “Initialized from Lumos-1 [ 107 ] , one embedding table, Transformer, and output matrix process every completion configuration.”
- **framework.architecture** — “A single Transformer learns to reconstruct discrete video and action tokens with a shared categorical predictor.”
- **framework.architecture** — “Joint completion permits bidirectional video–action interaction, while modality-conditioned completion supports forward and inverse dynamics.”
- **framework.actionHead** — “During execution, committed action tokens remain fixed while the model completes the remaining trajectory, enabling asynchronous control without RTC-specific training.”
- **framework.params** — “「注」正文未给出参数量，只说明冻结 Cosmos tokenizer、预测器从 Lumos-1 初始化，params 写未公开”
- **perf.controlHz** — “At 20 Hz, the controller replans every 16 control steps with a 32-step action horizon.”
- **benchmark** — “MaD-WAM 97.8scriptstyle+- 0.9 99.2scriptstyle+- 0.6 98.2scriptstyle+- 1.2 97.0scriptstyle+- 1.0 98.1scriptstyle+- 0.5”
- **benchmark** — “MaD-WAM achieves competitive performance across the four LIBERO suites, with a higher average success rate than the discrete-diffusion baselines in Tab. 1 .”
- **benchmark** — “On randomized-goal Push-T, MaD-WAM achieves a coverage score of 0.846, outperforming the strongest baseline in Tab. 2 , UVA fine-tuned on data from this setting”
- **benchmark** — “MaD-WAM achieves higher success than pi_0.5 on both tasks ( Tab. 6 ).”
- **benchmark** — “MaD-WAM 93.3 83.3”
- **weights** — “「注」论文正文与 arXiv 页面均未给出官方仓库/HF 权重链接，检索亦未找到官方发布，weights 写 unknown”
- **code** — “「注」论文正文与 arXiv 页面均未给出官方代码仓库，检索亦未找到官方发布，code 写 unknown”
- **data** — “「注」训练用 LIBERO/Push-T/RoboCasa 等既有数据，未见发布新数据集，data 写 unknown”

### ManualVLA（`manualvla`）

- 论文：https://arxiv.org/abs/2512.02013
- 机构 / 发布：北京大学 · 香港中文大学 · 至简动力 · 2025-12
- 框架：Janus-Pro 基座（VQGAN 式视觉 tokenizer + SigLIP-Large 384 连续视觉编码器），语言骨干 DeepSeek-LLM 1.5B + 扩散式动作专家：两层 MLP 噪声编码器/解码器 + 两层 MLP 机器人状态编码器；50 步去噪，动作分块预测
- 参数量：未公开　速度：未公开　训练数据：40 万+ 条跨本体装配轨迹（Open X-Embodiment / Droid / Robomind）+ 自建/3DGS 合成说明书数据；每下游任务约 100 条轨迹微调
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文）
- 来源：<https://arxiv.org/abs/2512.02013>

正文核对：
- **framework.backbone** — “ManualVLA adopts Janus-Pro [ 14 ] as its foundation model due to its strong capability in general multimodal understanding and generation.”
- **framework.actionHead** — “ManualVLA employs a diffusion-based approach for action modeling, therefore, a noise encoder is introduced to inject the noised actions into the action expert”
- **framework.architecture** — “we introduce ManualVLA, a unified VLA framework built upon a Mixture-of-Transformers (MoT) architecture, enabling coherent collaboration”
- **params** — “The base language model in ManualVLA is DeepSeek-LLM 1.5B [ 4 ] .”
- **benchmark** — “ManualVLA 0.95 0.90 0.85 0.85 0.90 0.75 0.65 0.65 0.90 0.70 0.80 0.65”
- **benchmark** — “ManualVLA (ours) 0.90 0.90 0.90 1.00 0.85 0.30 0.50 0.70 0.65 0.35 0.70 +- 0.02”
- **hzNote** — “Each trajectory is recorded at a frequency of 15hz, and each step contains a third-angle image shaped 640x480”
- **hzNote** — “we utilize an Intel RealSense 455 camera to capture a static third-person view at the speed of 30Hz.”
- **code** — “「注」项目页 sites.google.com/view/maunalvla 与论文均未给代码仓库，检索未找到官方仓库，判为未见公开”
- **weights** — “「注」未见 HF 模型卡或 checkpoint 链接，判为未见公开”
- **data** — “「注」预训练用 Open X-Embodiment / Droid / Robomind 等公开数据集，未发布整理后的预训练语料，判为未见公开”

### MCL-VLA（`mcl-vla`）

- 论文：https://arxiv.org/abs/2612.17896
- 机构 / 发布：Université Grenoble Alpes（APTIKAL, LIG）/ Valeo.ai / Sorbonne Université · 2026-12
- 框架：FastVLM-0.5B MLLM 主干（ViT 视觉编码器 + LLM，语言模型 LoRA 微调）；视觉编码器、projector、轨迹/评分 query 与解码 MLP 全量训练 + 复制轨迹 query 块与解码 MLP 为 K=3 个假设，单次前向输出 K 条几何路径与时间轨迹；n 个评分 query 输出 K 个 logit，选 argmax 轨迹执行（WTA 训练）
- 参数量：总参数 644M；可训练 150M（含 LoRA）；scorer 后训练仅更新 703,107 参数（0.11%）　速度：未公开　训练数据：SimLingo 数据集约 15k 路线、2.04M 帧 + 自采 LEAD 数据约 9k 路线、1.04M 帧；scorer 后训练用 400 条 CARLA 路线 ×5 seeds 的 29 h on-policy 驾驶
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-ND 4.0（arXiv 页面）
- 来源：<https://arxiv.org/abs/2612.17896>

正文核对：
- **released** — “arXiv:2612.17896v1 [cs.CV] 11 Dec 2026”
- **org** — “APTIKAL, LIG, Universit´e Grenoble Alpes”
- **org** — “Valeo.ai”
- **org** — “Sorbonne Universit´e”
- **family** — “「注」判 VLA：具名驾驶视觉-语言-动作策略，单次前向输出 K 条候选轨迹并由内置 scorer 选择执行，有架构、参数量与闭环驾驶成绩”
- **framework.architecture** — “We introduce MCL-VLA, a driving VLA trained with Multiple Choice Learning: a short suffix of learnable queries predicts several trajectories in the same forward pass”
- **framework.architecture** — “Since the ego vehicle can only execute one trajectory at each step, MCL-VLA must also decide which of the K hypotheses to act on”
- **framework.architecture** — “We initialize post-training from the final checkpoint of the initial training (Eq. 3) and update only the n scoring queries and the K scorer heads”
- **framework.backbone** — “We consider a base single-hypothesis model that, similarly to SimLingo [50], is built on an MLLM-based planner, where the front camera image is encoded by a ViT-based model”
- **framework.backbone** — “The language model is fine-tuned with LoRA [18], while the vision encoder, its projector, the trajectory and scoring queries and decoding MLPs are fully trained”
- **framework.actionHead** — “The blocks follow one another under the attention of the LLM, so block k also attends to the blocks before it.”
- **framework.actionHead** — “The n outputs are averaged into one vector, from which each of the K MLP heads produces a single logit”
- **framework.params** — “for a total of 150 M trainable parameters.”
- **framework.params** — “The trained modules, the scorer heads and the scoring queries, amount to 0.11 % of the model’s 644 M parameters.”
- **framework.params** — “update only the n scoring queries and the K scorer heads (703,107 parameters, 0.11% of the model).”
- **training.data** — “We use SimLingo’s dataset [50] of ∼15k routes, 2.04 M frames, where the data is collected using the PDM-Lite rule-based agent [3].”
- **training.data** — “We add data to the driving task with ∼9k routes (1.04 M frames) that we collect with the LEAD rule-based agent [41].”
- **training.compute** — “Hardware 8× NVIDIA H100”
- **training.compute** — “4× NVIDIA H100 (7.6 h)”
- **hzNote** — “s/tick: inference time per simulation step.”
- **hzNote** — “✓ ✓ ✗ 91.50 78.64 150 M 1.64”
- **hzNote** — “✗ ✗ ✗ 89.57 74.55 148 M 1.58”
- **hzNote** — “Closed-loop evaluation Precision fp16 (pure) Attention eager Hardware NVIDIA V100”
- **hzNote** — “「注」正文未给闭环控制频率；Table 4 报单步推理 1.64 s（K=3，单假设 1.58 s，约 +4%；V100 闭环评测），不把 1/1.64 s 反推为 Hz”
- **benchmark** — “MCL-VLA (ours) 1 92.59 ±0.49 80.76 ±2.23¶”
- **benchmark** — “improving on the previous best results of LinkVLA by 1.6 DS and of AnchorVLA by 3.5 SR.”
- **benchmark** — “On in-distribution routes, MCL-VLA achieves the best driving score and the second-best success rate.”
- **benchmark** — “MCL-VLA (ours) 86.4 83.0 84.7 78.5 −9.2 67.0 −19.3 72.3 −14.6”
- **benchmark** — “it outperforms all other image-only methods, reaching 78.5 driving score and 67.0 in success rate.”
- **benchmark** — “MCL-VLA (zero-shot) 1 83.0 6.6 2.2 84.6 0.30”
- **benchmark** — “MCL-VLA (fine-tuned) 1 90.6 4.1 0.3 87.7 0.49”
- **benchmark** — “MCL-VLA (zero-shot) 1 57.3 5.7 4.3 59.8 0.75”
- **benchmark** — “MCL-VLA (fine-tuned) 1 65.2 5.9 4.1 80.3 0.76”
- **benchmark** — “After fine-tuning, MCL-VLA reaches 90.6 on nuPlan and 65.2 on PAI, the best scores in Tab. 5.”
- **benchmark** — “Trained in CARLA only, MCL-VLA also shows strong capabilities in real-world driving in AlpaSim zero-shot, and fine-tuning on real drives improves it further.”
- **weights** — “「注」摘要称 Code and checkpoints will be released，但正文未给仓库或 HF 链接；GitHub/HF 检索未见官方发布，weights 判 unknown”
- **code** — “「注」正文未给代码仓库链接，仅称 Code and checkpoints will be released；GitHub 检索未见官方仓库，code 判 unknown”
- **data** — “「注」训练用 SimLingo 数据集（约 15k 路线、2.04M 帧）与自采 LEAD 数据（约 9k 路线、1.04M 帧），正文未给数据发布入口，data 判 unknown”
- **license** — “https://creativecommons.org/licenses/by-nc-nd/4.0/（来源：arXiv 页面，非论文正文）”
- **evidence** — “「注」arXiv HTML/ar5iv 均只返回摘要页，extract.mjs 仅得摘要；正文引文取自 arXiv PDF 逐字原文并回灌 data/cache/2612.17896.full.txt，架构/参数/成绩均在 PDF 正文可复核”

### MemE-WAM（`meme-wam`）

- 论文：https://arxiv.org/abs/2612.03426
- 机构 / 发布：清华大学 / Spirit AI · 2026-12
- 框架：Mixture-of-Transformers：Wan2.2-TI2V-5B 视频专家 + 两个独立 1B DiT（动作专家、训练专用 latent-action 专家）；多尺度历史（当前 / 中期 / 长期） + 动作专家 flow matching 出 action chunk；latent-action 专家只在训练时预测过去/未来 transition，推理不增加计算
- 参数量：未公开　速度：未公开　训练数据：RMBench 9 个双臂任务（每任务 50 条演示、100 rollouts）；RoboMME 16 任务（每任务 100 条演示）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可
- 来源：<https://arxiv.org/abs/2612.03426>

正文核对：
- **backbone** — “The video expert is initialized from Wan2.2-TI2V-5B [ 43 ], while the action and latent-action experts are two independently parameterized 1B DiTs initialized from Wan2.2-derived weights.”
- **actionHead** — “we employ a training-only latent-action expert to predict past and future transitions, shaping compressed historical representations to retain task-relevant spatiotemporal information”
- **benchmark** — “MemE-WAM achieves state-of-the-art performance among WAMs, with average success rates of 87.0% on RMBench [ 5 ] and 69.5% on RoboMME [ 6 ]”
- **benchmark** — “It further achieves an average success rate of 76.7% across three real-world manipulation tasks”
- **latency** — “MemE-WAM also delivers 2.8 x faster action-chunk inference than LingBot-VA, with a latency of 244 ms.”
- **trainingData** — “we use 50 expert demonstrations per task and evaluate 100 rollouts per task”

### MIND-V（`mind-v`）

- 论文：https://arxiv.org/abs/2512.06628
- 机构 / 发布：清华大学 · 中国地质大学 · 中山大学 · X Square Robot · 港科大 · 中南大学 · 2025-12
- 框架：SRH 用 Gemini-2.5-Pro 做规划 + Affordance-R1 做视觉定位；MVG 由 CogVideoX-5B 初始化（3D VAE + 潜扩散 Transformer） + 无动作输出：SRH/BSB 产出子任务与轨迹条件，MVG 条件化渲染视频，产物给下游策略当数据
- 参数量：MVG 约 5.9B（CogVideoX-5B 微调）；SRH 用闭源 Gemini-2.5-Pro　速度：未公开　训练数据：Bridge V2（480×640，每子任务 37 帧）做 SFT；GRPO 后训练 1,500 迭代
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2512.06628> · <https://github.com/Richard-Zhang-AI/MIND-V>

正文核对：
- **framework.backbone** — “The MVG is initialized from the pretrained CogVideoX-5B Yang et al. (2024) architecture.”
- **framework.backbone** — “The SRH employs Gemini-2.5 Pro Comanici et al. (2025) as the core Vision-Language Model and Affordance-R1 Wang et al. (2025) as the visual localizer.”
- **framework.architecture** — “(1) a Semantic Reasoning Hub (SRH) that performs high-level task planning via a pretrained Vision-Language Model (VLM)”
- **framework.architecture** — “a GRPO-based RL post-training stage guided by a Physical Foresight Coherence (PFC) reward, which employs V-JEPA2 as a physics referee”
- **params** — “HF 模型卡 safetensors 总参数量 5,905,943,680（来源：官方模型卡，非论文正文）”
- **benchmark** — “MIND-V M I N D - V (Ours) 0.462 0.613 49”
- **benchmark** — “MIND-V M I N D - V + IL 51.7 48.3 30.4 43.5”
- **hzNote** — “At inference time, generating a 111-frame long-horizon video spanning three subtasks requires approximately 50 GB of VRAM.”
- **training.compute** — “All experiments are run on four NVIDIA H200 GPUs”
- **code** — “「注」官方仓库 Richard-Zhang-AI/MIND-V 公开推理与训练脚本（长程视频流水线 + GRPO 后训练）”
- **weights** — “「注」官方 HF 仓库 Richard-ZZZZZ/MIND-V 放出微调后的 transformer 权重（3 个 safetensors 分片）”
- **data** — “「注」训练用 Bridge V2 + 自建 GRPO 数据，官方仓库未提供数据集下载，故判为未见公开”

### MiVLA（`mivla`）

- 论文：https://arxiv.org/abs/2512.15411
- 机构 / 发布：同济大学 · 电子科技大学 · 2025-12
- 框架：DINOv2 + SigLIP 视觉 tokenizer（224×224，每帧 392 个视觉 token）+ T5 语言 tokenizer，本体状态用 MLP 编码（无 VLM 底座） + 扩散 Transformer 动作解码器（self-attention / cross-attention block，flow matching 迭代去噪），预测 H 步动作 chunk
- 参数量：未公开　速度：未公开　训练数据：模拟机器人数据 + 人类视频做互模仿预训练（正文未给具体数据集名与规模）；RoboTwin-2.0 每任务 50 条演示微调
- 开源：权重 open / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-ND 4.0（论文）
- 来源：<https://arxiv.org/abs/2512.15411>

正文核对：
- **framework.backbone** — “we adopt DINOv2 [ 22 ] and Siglip [ 31 ] as the vision tokenizers, and use T5 [ 23 ] as the language tokenizer”
- **framework.actionHead** — “MiVLA uses a diffusion transformer as the action decoder, where each computational block is built upon self-attention/cross-attention mechanism”
- **framework.architecture** — “we propose MiVLA, a generalizable VLA empowered by human-robot mutual imitation pre-training, which leverages inherent behavioral similarity between human hands and robotic arms”
- **params** — “「注」正文未报参数量；官方 HF 仓库 Jingkuan/MiVLA 的 pytorch_model.bin 约 4.12 GB，config.json 显示沿用 H-RDT 式 DiT（depth 16、hidden 2176、action_dim 76）”
- **benchmark** — “It achieves an average success rate of 69% under easy mode and 66% within hard mode”
- **benchmark** — “proposed MiVLA achieves an average full-task success rate of 55%, and sub-task success rate of 69%”
- **training.compute** — “Proposed MiVLA is pre-trained on 4 A100 GPUs.”
- **weights** — “「注」官方 HF 仓库 Jingkuan/MiVLA 公开权重（pytorch_model.bin，2025-12-15 创建）”
- **code** — “「注」论文与项目页均未给出代码仓库链接，检索也未找到官方仓库，判为未见公开”
- **data** — “「注」预训练用模拟机器人数据与人类视频，正文未给数据集清单，官方也未发布数据，判为未见公开”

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

### MobileRUA（`mobilerua`）

- 论文：https://arxiv.org/abs/2612.14377
- 机构 / 发布：北京大学 / 清华大学 / 香港大学 / 香港科技大学（广州）/ 中国科学院 / 浙江大学 / 中山大学 · 2026-12
- 框架：GPT-6.2-sol（M-LLM，medium 推理档）；对照 GPT-6.1-sol；单模型配置零样本，无任务微调或 task-ID 路由 + 不训练动作头：M-LLM 输出参数化原语调用（goal-level 导航/抓取目标与 motion-level 航点、基座速度、EEF 位姿、躯干/夹爪/关节命令），由 onboard 导航与操作控制器转成连续电机指令
- 参数量：未公开　速度：未公开　训练数据：不训练策略；离线用 M-LLM 从训练演示抽取静态自然语言任务先验（空间布局/物体位置/任务注意事项），评测时只用文本先验、无演示访问；B1K 100 任务 + RAB 37 任务
- 开源：权重 未公开 / 代码 open / 数据 open / 许可 MIT（代码与数据集，官方仓库）；论文 CC BY 4.0
- 来源：<https://arxiv.org/abs/2612.14377> · <https://github.com/kaname-madoka18/MobileRUA>

正文核对：
- **framework.backbone** — “Our primary configuration uses GPT-6.2-sol and is compared against GPT-6.1-sol (both configured with medium reasoning effort)”
- **framework.actionHead** — “the M-LLM policy decides what to do and where to act from, onboard navigation and manipulation controllers translate a_k into continuous motor commands”
- **framework.actionHead** — “MobileRUA exposes both goal-level and motion-level primitives directly to the policy”
- **framework.architecture** — “MobileRUA organizes multimodal spatial observations, hierarchical action primitives, and measured execution feedback into a single closed-loop control architecture.”
- **perf.hzNote** — “onboard controllers read proprioceptive states at high control frequency (e.g., 30 Hz) to update motor commands and monitor target arrival, physical contact, or stagnation”
- **perf.hzNote** — “averages 276.5 decision turns and 101.51M total tokens per episode”
- **perf.hzNote** — “spending 128.2 minutes waiting on M-LLM inference out of a 170.7-minute average wall-clock episode duration”
- **perf.hzNote** — “128.2 minutes per episode (75.1% of wall-clock time, or 27.8 s/decision)”
- **perf.hzNote** — “Inference cost constraints also confine model querying to low-frequency decisions rather than continuous real-time servoing”
- **perf.benchmarks** — “MobileRUA (GPT-6.2-sol) achieves a 0.5485 Q-score and 42.00% success rate on 100 BEHAVIOR-1K tasks”
- **perf.benchmarks** — “Compared with RoboHarness V2 (0.4572 Q-score, 26.00% SR)”
- **perf.benchmarks** — “it attains a five-dimension average of 70.5 across all 37 tasks”
- **perf.benchmarks** — “outperforming the top official generalist RUA, Codex / Astra 6.2 (62.3)”
- **training.data** — “MobileRUA uses an M-LLM offline, once per task, to extract lightweight natural-language task priors from training demonstrations”
- **training.data** — “At evaluation time, the policy has no access to demonstrations and receives only this static text summary.”
- **openness.code** — “2026-11 MobileRUA Codebase : Core MobileRUA framework and unified BEHAVIOR-1K / RobotAgentBench evaluation runners open-sourced on GitHub（来源：官方仓库，非论文正文）”
- **openness.data** — “2026-11 MobileRUA-Dataset : Evaluation trajectories, 500 BEHAVIOR-1K multi-view videos, and redistributable R1 Pro assets released on Hugging Face（来源：官方仓库，非论文正文）”
- **openness.license** — “License: CC BY 4.0”
- **openness.license** — “License: MIT（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」M-LLM 为闭源 GPT-6.2-sol API，未发布策略权重；框架代码与评测轨迹/数据集已开源（GitHub + Hugging Face）”
- **family** — “「注」判定：具名 RUA 框架发布（MobileRUA，含多尺度空间提示/两级原语架构与 B1K、RAB 成绩），按 agent 系统收录，归入 EmbodiedAgent”
- **org** — “1]Peking University 2]Tsinghua University 3]The University of Hong Kong 4]HKUST (GZ)”
- **released** — “arXiv:2612.14377v2 [cs.RO] 12 Dec 2026”

### MoBridge（`mobridge`）

- 论文：https://arxiv.org/abs/2612.13011
- 机构 / 发布：中国科学院计算技术研究所 / 中国科学院大学 / Cardiff University / KlingAI Research · 2026-12
- 框架：Wan2.1-I2V-14B-480P 预训练视频解码器（DiT/CLIP/VAE/UMT5-XXL）；三专家 Mixture-of-Transformers 中 latent 与 action 专家各 512 隐宽、约 1.01B 参数 + 潜在动作/相机 flow matching 头：联合重建视频、body action（共享 TCP 运动）与相机轨迹；MoBridge-13-AC 用 Wan2.1-T2V-1.3B 初始化的 latent predictor 从显式控制预测潜在量，驱动同一冻结解码器
- 参数量：4.639B 总参数（2.214B 可训练，含共享冻结视觉编码器与视频编解码器）；AdaLN 变体 4.350B（1.925B 可训练）　速度：未公开　训练数据：未公开
- 开源：权重 open / 代码 open / 数据 partial / 许可 代码 Apache-2.0（sagileo/MoBridge），论文 CC BY-NC-ND 4.0；权重在 HF sagileo/MoBridge 开放下载
- 来源：<https://arxiv.org/abs/2612.13011> · <https://github.com/sagileo/MoBridge>

正文核对：
- **released** — “arXiv:2612.13011v1 [cs.CV] 08 Dec 2026”
- **family** — “「注」判 WorldModel：MoBridge 输出为未来视频帧，不产出可执行的机器人动作；正文称把潜在接口用到策略模型、闭环执行是否成功仍属未来工作/开放问题，故不归 WAM。”
- **family** — “We introduce MoBridge , an end-to-end latent-action world model that learns transferable motion representations from egocentric human and robot videos.”
- **family** — “Whether the transferred motion succeeds in closed-loop execution, or whether training a policy on the generated demonstrations improves task success, remains open.”
- **family** — “Future work will apply this latent interface to policy models and explore real-time interactive world modeling.”
- **framework.backbone** — “We initialize the latent backbone from Wan2.1-I2V-14B [ 57 ] , linearly interpolating pretrained weight tensors along dimensions that differ in size.”
- **framework.backbone** — “Joint visual–kinematic flow matching trains video, body-action, and camera-trajectory generation with a pretrained video decoder.”
- **framework.actionHead** — “A latent expert contextualizes source motion with the target’s first frame, initial state, and embodiment; the pretrained backbone synthesizes video.”
- **framework.actionHead** — “For downstream action-driven world modeling, MoBridge-13-AC predicts latents from explicit controls to drive the same frozen decoder, demonstrating the interface’s predictability.”
- **framework.architecture** — “Our dual-mask latent motion encoder uses grouped queries to extract complementary evidence, while Restricted Information Flow separates the pathways”
- **framework.architecture** — “Body–Camera-Disentangled Latent World Model : an end-to-end architecture combining dual feature masks, Restricted Information Flow, and a target-conditioned latent expert”
- **framework.params** — “The latent and action experts each have a hidden width of 512 and about 1.01B parameters.”
- **framework.params** — “AdaLN has 4.350B parameters (1.925B trainable); all other settings have 4.639B (2.214B trainable).”
- **perf.controlHz** — “「注」世界模型无闭环控制，controlHz 置 null；正文只有视频生成延迟（MoBridge-13 每 13 帧 18.87 s，A800），不反推为控制频率。”
- **hzNote** — “MoBridge-13 takes 18.87 s per clip”
- **hzNote** — “Timing starts with inputs in memory and ends with decoded RGB frames on the host.”
- **benchmark** — “MoBridge-13 0.23 0.06 0.26 0.26 0.20 80.73 80.54 72.31 77.86”
- **benchmark** — “MoBridge-13 23.428 0.8856 0.0832”
- **benchmark** — “After one epoch on clean data, it reaches 25.423 dB on mixed clean/random targets, exceeding BWM [ 7 ] by 5.20 dB.”
- **benchmark** — “Aligned hand MPJPE/MPVPE, following JointControlVideo [ 75 ] , are 3.36/3.24 mm, approximately 7% below FlexAM [ 53 ] .”
- **benchmark** — “MoBridge-13 reduces body-motion ADE from 2.14 to 1.52 pixels over the best video-driven baseline; MoBridge-13-AC reaches 1.25 with GT actions.”
- **weights** — “hf download sagileo/MoBridge mobridge.pt（来源：官方仓库，非论文正文）”
- **weights** — “https://huggingface.co/sagileo/MoBridge”
- **code** — “Code: https://github.com/sagileo/MoBridge”
- **code** — “This project is released under the Apache License 2.0.（来源：官方仓库，非论文正文）”
- **data** — “「注」训练用 400 h 公开操作视频（AgiBot World、RealSource、Galaxea R1 Lite 各约 100 h，Ego4D、EgoDex 各约 50 h）；仓库给出统一数据格式与训练配置，但未放整理好的训练包，data=partial。”
- **data** — “MoBridge is trained in two stages on a unified five-source dataset（来源：官方仓库，非论文正文）”
- **confidence** — “「注」backbone/架构/参数/成绩均有正文逐字引文；闭环频率为世界模型按设计不适用；权重 HF 与代码 GitHub 已实测可达，confidence=high。”

### MonoDream（`monodream`）

- 论文：https://arxiv.org/abs/2508.02549
- 机构 / 发布：中国人民大学 / 地平线机器人 / 新加坡国立大学 · 2025-08
- 框架：NVILA-lite-2B（SigLIP 视觉编码器 + projection module + Qwen2 语言模型），2B 参数 + 以自然语言形式自回归预测接下来 3 个动作；动作空间四类：前进（25/50/75 cm）、左转/右转（15/30/45 度）、停止
- 参数量：2B（论文 Table 7；HF safetensors 总参数 2,000,137,328）　速度：未公开　训练数据：仅用 R2R-CE 与 RxR-CE 仿真数据，不用外部数据（External Data 0K）
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 MIT（HF 权重）/ Apache-2.0（RoboOrchard）
- 来源：<https://arxiv.org/abs/2508.02549> · <https://github.com/HorizonRobotics/RoboOrchard>

正文核对：
- **framework.backbone** — “which includes a SigLIP vision encoder ( Tschannen et al. 2025 ) , a projection module, and a Qwen2-based language model ( Bai et al. 2025 )”
- **framework.actionHead** — “The action space of the agent is designed into four categories: move forward, turn left, turn right, and stop.”
- **framework.architecture** — “Panoramic RGB and depth signals are not required during inference, where the agent predicts actions based on monocular RGB images with the internalized global awareness.”
- **framework.params** — “MonoDream (Ours) 2B 0.8s”
- **controlHz** — “we report the size of model parameters and the average inference time per step on a single NVIDIA 4090 GPU with the same local hardware.”
- **benchmark** — “MonoDream (Ours) checkmark 5.45 61.5 55.8 49.1 0K”
- **benchmark** — “MonoDream (Ours) 6.38 55.8 49.4 40.9”
- **site** — “https://horizonrobotics.github.io/robot_lab/monodream（来源：官方仓库，非论文正文）”
- **github** — “https://github.com/HorizonRobotics/RoboOrchard（来源：官方仓库，非论文正文）”
- **hf** — “hf://HorizonRobotics/MonoDream（来源：官方仓库，非论文正文）”
- **openness.weights** — “llm/model.safetensors（来源：官方仓库，非论文正文）”
- **openness.code** — “robo_orchard_lab.models.monodream.processor（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」训练只用公开的 R2R-CE/RxR-CE 仿真数据，官方未发布自建数据集，判 unknown。”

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

### Motus（`motus`）

- 论文：https://arxiv.org/abs/2512.13030
- 机构 / 发布：清华大学 · 北京大学 · 地平线 · 2025-12
- 框架：视频生成专家 Wan 2.2 5B + 理解专家 Qwen3-VL-2B（Mixture-of-Transformers 三专家） + 动作专家：与 Wan 同深度的 Transformer block（AdaLN 注入 rectified flow 时间步 + FFN + Tri-model Joint Attention），flow matching 10 步推理
- 参数量：总 8B（VGM 5.00B + VLM 2.13B + 动作专家 641.5M + 理解专家 253.5M）　速度：未公开　训练数据：六层数据金字塔：Egodex 等第一视角人类视频、合成数据、任务无关数据、多机器人轨迹（AgiBot World 等），最后在目标机器人数据上 SFT
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache-2.0（官方仓库 LICENSE）
- 来源：<https://arxiv.org/abs/2512.13030> · <https://github.com/thu-ml/Motus>

正文核对：
- **params** — “Model Scale VGM 5.00B VLM 2.13B Act. Expert 641.5M Und. Expert 253.5M Total 8B”
- **framework.backbone** — “For the generative expert, we employ Wan 2.2 5B [ 42 ] as the video foundation model for its accessibility and ease of use.”
- **framework.backbone** — “We select Qwen3-VL-2B [ 2 , 44 , 3 ] for our understanding expert due to its inherent capabilities in 3D grounding, spatial understanding, and precise object localization”
- **framework.actionHead** — “For the action expert, we construct a Transformer block of the same depth as Wan.”
- **framework.actionHead** — “Each block comprises AdaLN for injecting rectified flow timesteps, a Feed-Forward Network (FFN), and the Tri-model Joint Attention for cross-expert interaction.”
- **framework.architecture** — “Motus introduces a Mixture-of-Transformer (MoT) architecture to integrate three experts”
- **hzNote** — “Sampling Rate Video Frames 8 @ 5Hz Action Chunk 48 @ 30Hz Flow Matching Inference Steps 10”
- **benchmark** — “Average (%) 42.98 43.84 72.80 72.84 72.8 77.00 82.86 81.86 88.66 87.02”
- **benchmark** — “our method achieves an average success score of 97.6 , matching the best reported performance of X-VLA and thereby reaching state-of-the-art results on this benchmark”
- **benchmark** — “In Distribution pi_0.5 0.56 0.3 0.42 0.43 Motus 0.63 0.47 0.33 0.48 Cross Category pi_0.5 0.06 0.24 0.36 0.22 Motus 0.14 0.40 0.20 0.25”
- **benchmark** — “Average 14.79 25.86 63.22”
- **benchmark** — “Average 48.60 26.60 59.30”
- **code** — “「注」官方仓库 thu-ml/Motus 2025-12-16 放出预训练 checkpoint 与训练代码，Apache-2.0”
- **weights** — “「注」官方 HF 组织 motus-robotics 放出 Motus / Motus_robotwin2 / Motus_Wan2_2_5B_pretrain 三个 checkpoint”
- **data** — “「注」训练用 RoboTwin 2.0 与公开数据集，仓库提供数据转换脚本但未打包全部预训练数据，判为 partial”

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

### MoWM（`mowm`）

- 论文：https://arxiv.org/abs/2509.21797
- 机构 / 发布：清华大学（Tsinghua University）/ 上海交通大学 / Manifold AI · 2025-09
- 框架：像素世界模型用 SVD（按 VPP 的实现）；潜空间世界模型用 V-JEPA 2 的 ViT-g 编码器 + 24 层 transformer + Diffusion Policy 动作解码器，以融合后的未来状态特征为条件做多步去噪；真机输出 30 步（1 秒）动作 chunk
- 参数量：潜空间世界模型约 400M（24 层 transformer）；像素世界模型沿用 SVD；分析用可视化解码器约 8.04M　速度：未公开　训练数据：CALVIN（ABC→D，只用带语言指令的数据）+ AgileX 双 Piper 臂真机叠衣服 600 条轨迹
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2509.21797> · <https://github.com/tsinghua-fib-lab/MoWM>

正文核对：
- **backbone** — “For the pixel-space world model, we leverage Stable Video Diffusion (SVD) ( Blattmann et al., 2023 ) as the base model, following the practice in VPP”
- **params** — “The latent world model is built upon the ViT-g encoder from V-JEPA 2 ( Assran et al., 2025 ) and comprises a 24-layer transformer network with approximately 400M parameters.”
- **actionHead** — “we adopt a Diffusion Policy ( Chi et al., 2023 ) as the action decoding module.”
- **architecture** — “This concatenated representation is then passed through a linear projection layer, yielding the fused feature representation”
- **trainingData** — “On the AgileX platform, we use two Piper robot arms and three cameras (one top-down and two wrist-mounted), applying a challenging cloth-folding task for validation.”
- **trainingData** — “We train the model using 600 trajectories for this task.”
- **trainingData** — “we train our model exclusively on data with language instructions and assess its generalization performance using the ABC rightarrow D split”
- **compute** — “For the second stage, we trained our end-to-end action planning module on four NVIDIA H20 GPUs for 13 hours.”
- **hzNote** — “For efficiency, we reduce the controller frequency from 50 Hz to 30 Hz.”
- **hzNote** — “The average inference latency is 110 ms for 50 steps.”
- **benchmark** — “MoWM 0.943 0.873 0.812 0.750 0.675 4.10”
- **code** — “The code is available at: https://github.com/tsinghua-fib-lab/MoWM .”
- **weights** — “「注」官方仓库 tsinghua-fib-lab/MoWM 的 README 只有标题、没有任何权重下载链接，HF 搜 MoWM 无对应模型卡 → 判 unknown（未见公开）”
- **data** — “「注」论文只声明代码开源；CALVIN 为公开基准，自采 600 条 AgileX 真机轨迹未发布，官方仓库无数据入口 → 判 unknown（未见公开）”
- **links.github** — “https://github.com/tsinghua-fib-lab/MoWM（可访问；正文亦有同一链接）”
- **released** — “「注」arXiv 2509.21797 首次提交于 2025-09，released 取 2025-09”

### MPI（`mpi`）

- 论文：https://arxiv.org/abs/2406.00439
- 机构 / 发布：上海 AI Lab（OpenDriveLab） · 2024-06
- 框架：ViT（Small 22M / Base 86M）视觉编码器，预训练时配 token aggregator 与预测头 + 不直接出动作：预训练表征供下游行为克隆策略使用，策略以 action chunking 预测连续 delta 末端位姿
- 参数量：22M（ViT-Small）/ 86M（ViT-Base）　速度：未公开　训练数据：Ego4D 第一视角人类视频（预训练）；下游用 Franka Kitchen、Meta-World 与真机 Franka 演示
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 MIT（代码，来源：官方仓库）
- 来源：<https://arxiv.org/abs/2406.00439> · <https://github.com/OpenDriveLab/MPI>

正文核对：
- **backbone** — “we adhere to the established Vision Transformer (ViT) framework [ 15 ] . The input frame F_i is divided into non-overlapping patches with a window size s , and then trans”
- **params** — “MPI (Ours) ViT-Small 22M 83.3 50.3 89.0 59.7 100.0 76.5 MVP [ 47 ] ViT-Base 86M 79.0 48.0 90.7 41.0 100.0 71.7 Voltron [”
- **params** — “MPI (Ours) ViT-Base 86M 89.0 57.7 93.7 54.0 100.0 78.9 TABLE IV: Robustness evaluation under Franka Kitchen environment”
- **actionHead** — “predict continuous delta end-effector poses through action chunking [ 64 ] . To ensure fair comparisons with prior works [ 43 , 47 ] , we solely employ the aggregated visual e”
- **benchmark** — “MPI (Ours) ViT-Small 22M 83.3 50.3 89.0 59.7 100.0 76.5 MVP [ 47 ] ViT-Base 86M 79.0 48.0 90.7 41.0 100.0 71.7 Voltron [ 31 ] ViT-Base 86M 76.0 45.3 91.0 41.0 9”
- **benchmark** — “MPI (Ours) ViT-Base 86M 89.0 57.7 93.7 54.0 100.0 78.9 TABLE IV: Robustness evaluation under Franka Kitchen environment , with varying background distraction an”
- **benchmark** — “MPI (Ours) ViT-Small 22M 69.0 64.0 98.7 100 96.0 85.7 3) Meta-World Motivation. While the scene comprises only a singular object, Meta-World [ 62 ] introduces r”
- **hzNote** — “An Operational Space Controller operating at 20Hz, as detailed in Deoxys [ 66 ] , is utilized. In the evaluation phase, we use the frozen visual encoder to extr”
- **trainingData** — “All models are pre-trained on 8 NVIDIA A100 GPUs. The ViT-Small version is trained for 200 epochs, using an initial learning rate of 1e-4 and a batch size of 64”
- **trainingData** — “Ego4D [ 24 ] , Something-Something V2 [ 23 ] , and Epic Kitchens [ 10 ] , to bootstrap representation learning for robot manipulation.”
- **weights** — “官方仓库 OpenDriveLab/MPI（MIT）README 记录 “We released the model weights”，MPI-Small 22M 与 MPI-Base 86M 的 checkpoint 放在 GoogleDrive（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/OpenDriveLab/MPI（论文正文摘要页印出该地址）”
- **links.site** — “https://opendrivelab.com/MPI/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### Muscle-SuperMimic（`muscle-supermimic`）

- 论文：https://arxiv.org/abs/2611.33460
- 机构 / 发布：Clone Robotics / 清华大学 / 北京大学 · 2026-11
- 框架：确定性策略 e=π_θ(o,g)：encoder MLP(2048,1024,512,256)→z∈R^32，decoder MLP(2048,1024,512,256)→肌肉激励；critic MLP(256,128) + sigmoid 输出每块肌肉激励（MS-Human-700 694 维 / MyoFullBody 354 维），Beta 噪声探索；测试时经世界模型 5 步梯度上升精修动作
- 参数量：未公开　速度：50 Hz　训练数据：未公开
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache-2.0（代码）
- 来源：<https://arxiv.org/abs/2611.33460> · <https://github.com/kaibohex/muscle-supermimic>

正文核对：
- **framework.backbone** — “The policy is an encoder-decoder ( Fig. S1 ): an MLP (2048, 1024, 512, 256) encodes the goal to zinmathbbR^32 (tanh), and an MLP (2048, 1024, 512, 256) maps”
- **framework.backbone.critic** — “The critic is an MLP (256, 128).”
- **framework.actionHead** — “The policy maps the observation and an encoding of the goal to e=sigmoid(cdot) , and a Polyak average barpi of it is deployed”
- **framework.actionHead.refine** — “we move the deployed policy’s action e_pi by K normalized gradient-ascent steps on the imagined return of Eq. 6”
- **framework.architecture** — “We learn a world model f_phi from simulator transitions and train the policy pi_theta by backpropagating the analytic tracking reward through rollouts of f_phi ( Fig. 2 )”
- **framework.params.note** — “「注」论文给出策略 encoder/decoder MLP(2048,1024,512,256) 与 critic MLP(256,128) 的层结构，未报告总参数量；文中 50M 参数指 PPO 基线的 MuscleMimic tracker，非本文策略。”
- **perf.controlHz** — “(d) 50 Hz control. The policy acts every 20 ms, so an imagined horizon of the same duration has half the steps.”
- **perf.benchmarks[0]** — “ours, 50 Hz MS-Human-700, KIT, 20 min 0.936 3.0 3.37 1.91 5.36 18.2”
- **perf.benchmarks[1]** — “ours, 50 Hz MyoFullBody, KIT, 20 min 0.906 1.0 5.45 2.59 8.44 28.0”
- **perf.benchmarks[2]** — “On one RTX 5090 it trains MS-Human-700 in 6.3 minutes to the held-out return that SuperMimic’s published hyperparameters reach in 3.9 hours”
- **openness.weights** — “The checkpoints of iterations 10000 and 16000 of both runs are on Hugging Face: Beanpow/muscle-supermimic.（来源：官方仓库，非论文正文）”
- **openness.code** — “Code, the training recipe and videos are on the project page https://muscle-supermimic.beanpow.top/ .”
- **openness.data** — “「注」训练用 MuscleMimic 的 KIT（AMASS）split，为 gated 数据集需接受条款方可下载；官方仓库提供 retarget 脚本，但不随仓库再分发动作片段。”
- **released** — “arXiv:2611.33460v1 [cs.LG] 24 Nov 2026”

### MuscleMan（`muscleman`）

- 论文：https://arxiv.org/abs/2612.10181
- 机构 / 发布：FieldAI / Carnegie Mellon University / Simon Fraser University · 2026-12
- 框架：身体流 warm-start 自 SONIC（大规模动捕训练的全身跟踪器）；手部流预训练为两只力受限腕部的悬浮 Dex3 手，与全身平衡解耦后单独学习抓取 + 两个编码器 E_B/E_H 出 token；残差自注意力块融合后由 D_B/D_H 解码为身体与手指关节目标；共享头输出 log-stiffness 调整各关节 PD 增益以权衡力矩与发热；动作是关节位置目标+刚度，由 PD 控制器转为力矩
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.10181>

正文核对：
- **family** — “「注」收录判定：MuscleMan 有具名双流策略架构（零初始化注意力块融合身体/手部先验）并输出关节目标与刚度，属具名控制器/策略发布；参考动作精修与 CMDP 约束训练是配套方法，不单独构成收录理由”
- **released** — “arXiv:2612.10181v1 [cs.RO] 07 Dec 2026”
- **framework.architecture** — “MuscleMan fuses separately pretrained whole-body and dexterous-hand priors in a dual-stream policy architecture.”
- **framework.backbone** — “Pretrained priors. We warm-start the body stream from SONIC [ 9 ] , a whole-body tracker trained on large-scale motion capture.”
- **framework.backbone** — “We pretrain the hand stream as two floating Dex3 hands with force-limited wrists.”
- **framework.actionHead** — “The action consists of joint pose targets and joint stiffness for variable impedance control [ 3 ] , which a PD controller converts into motor torques tau_t .”
- **framework.architecture** — “Encoders E_B and E_H map the body reference and the hand and object reference to tokens z_B and z_H , and one residual self-attention block mathcalA fuses the two streams.”
- **framework.architecture** — “Its output projection is zero-initialized so that fine-tuning starts exactly from the two priors.”
- **framework.actionHead** — “Decoders D_B and D_H turn the fused tokens into body and finger joint targets.”
- **benchmark** — “TABLE I: Simulation comparison with baselines and hardware results. Entries are task success | constraint satisfaction (%).”
- **benchmark** — “MuscleMan 93.2 99 87 100 65.6 100 98.6 100 98.6 100 98.6 100 91.1 99 59.9 100 17.7 100 83.3 100 18.3 100 0 100”
- **benchmark** — “Hardware, % of five trials”
- **benchmark** — “Max. MuscleMan success 20.4 kg 14.2 kg 19.5 kg 315 kg”
- **benchmark** — “MuscleMan performs a clean and jerk with a 20.4 kg barbell, carries a 14.2 kg ladder, transports a 19.5 kg dolly”
- **benchmark** — “and pushes a 315 kg pallet truck.”
- **benchmark** — “To our knowledge, these results are best in class for an unmodified Unitree G1 with Dex3-1 hands, far exceeding its rated payloads of 3 kg per arm and 0.5 kg per hand [ 16 ] .”
- **params** — “「注」论文未给出 MuscleMan 参数量，只描述双流先验融合与零初始化注意力块（SONIC 身体先验 + 预训练手部流），params 写未公开”
- **hzNote** — “「注」论文正文无 Hz/闭环控制频率数值，controlHz 写 null（未公开），不拿仿真步长或电机采样周期冒充”
- **site** — “Project website: https://muscleman-robot.github.io”
- **weights** — “「注」论文正文只给项目主页，未见 HF 模型页或 checkpoint 下载；外部检索亦未见官方权重发布，weights 判 unknown”
- **code** — “「注」论文正文与项目主页均未给出官方代码仓库，外部检索未见官方代码发布，code 判 unknown”
- **data** — “「注」论文用自采参考动作与仿真数据训练，未给出数据发布入口，data 判 unknown”

### Myodyssey（`myodyssey`）

- 论文：https://arxiv.org/abs/2611.40448
- 机构 / 发布：New Jersey Institute of Technology · 2026-11
- 框架：策略 MLP：隐藏层 2,048 / 2,048 / 1,024；世界模型 MLP 三隐层 4,096（只学骨骼与接触动力学）；肌骨几何代理 MLP 三隐层 512 + 输出全部 354 块肌肉的激励（excitation），100 Hz 逐控制步下发；观测用关节力矩构成的 recruitment-invariant observation（RIO）
- 参数量：未公开　速度：100 Hz　训练数据：未公开
- 开源：权重 closed / 代码 closed / 数据 closed / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.40448> · <https://github.com/Fitz-Yuan/Myodyssey>

正文核对：
- **framework.backbone** — “The policy pi_theta^tau is a multilayer perceptron with hidden layers of 2,048, 2,048 and 1,024 units.”
- **framework.actionHead** — “It outputs the excitations of all 354 muscles.”
- **framework.architecture** — “A hybrid differentiable world model that computes the muscles analytically and learns only the skeletal and contact dynamics from the joint torques.”
- **framework.params** — “「注」正文只给出策略 MLP 2048-2048-1024、世界模型 MLP 3×4096 与几何代理 3×512 的隐层，未报总参数量”
- **perf.controlHz** — “At 100 Hz it maps an observation o_t of the body and of the reference to the excitations u_t=pi_theta(o_t) of all 354 muscles”
- **benchmark** — “Under the 0.5 m rule, the policy tracks 97.8 % of the BONES-SEED test clips and all KIT test motions.”
- **benchmark** — “92 to 100 % success on stairs, ramps, seats and box steps and 81 % on KIT terrain”
- **family** — “「注」正文称 trained through a differentiable musculoskeletal world model，策略在冻结世界模型的 32 步想象 rollout 上用 BPTT 更新，100 Hz 出肌肉激励，符合运控定义”
- **openness** — “It contains no code, no model weights and no motion capture data.（来源：官方仓库，非论文正文）”

### ∇PO (NablaPO)（`nabla-po`）

- 论文：https://arxiv.org/abs/2611.39503
- 机构 / 发布：UC Davis（加州大学戴维斯分校） · 2026-11
- 框架：NablaEngine 可微 GPU 物理引擎（MuJoCo 接触动力学精确 adjoint；20 ms 控制步含 4×5 ms 子步），支持在线学习世界模型/解析 surrogate 作反向梯度源 + 动作目标回归：裁剪梯度按 δ/RMS 归一化为关节单位目标 y_t，策略经 M=8 步回归；输出 29 维关节设定点（PD 控制）
- 参数量：未公开　速度：50 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 open / 数据 partial / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.39503> · <https://github.com/sailab-ai/NablaPO>

正文核对：
- **framework.backbone** — “nabla PO, a first-order policy optimization framework built on three pillars: per-sample gradient clipping relative to the batch median”
- **framework.architecture** — “ultrafast exact adjoints in NablaEngine—our GPU physics engine that computes exact MuJoCo contact adjoints 8–12 x faster and forward dynamics 5 x faster”
- **framework.actionHead** — “nabla PO converts the clipped gradients tildeg_t into fixed target actions y_t and regresses the policy onto them with M minibatch steps”
- **framework.params** — “Goal encoder–decoder MLP 2048 – 1024 – 512 – 256 ( to 32 -D tanh latent), LayerNorm + SiLU, µP initialization; outputs joint offsets around the reference frame”
- **perf.controlHz** — “A nabla Mimic tracker deploys directly from simulation to a physical Unitree G1 at 50 Hz, with no real-world data, system identification, or fine-tuning.”
- **perf.benchmarks[0]** — “It converges to 0.929+- 0.002 with zero fallen clips”
- **perf.benchmarks[1]** — “Across 16 DeepMind Control and Brax benchmarks, nabla PO reaches 80% of peak return faster than PPO on 14 of 16 tasks , achieves the highest final return on 13 of 16”
- **openness.weights** — “「注」官方仓库 README 写 released policies 将在后续版本发布；HF Weyl09/NablaPO 仅空 README，无权重文件。”
- **openness.code** — “Apache License 2.0 (`LICENSE`, `NOTICE`); third-party code, models and data: `THIRD_PARTY_NOTICES.md`.（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」官方仓库提供 BONES-SEED 数据脚本与 LAFAN1 下载脚本（LAFAN1 CC BY-NC-ND 4.0），未提供作者自采数据集。”
- **released** — “arXiv:2611.39503v1 [cs.RO] 29 Nov 2026”

### NativeMEM（`nativemem`）

- 论文：https://arxiv.org/abs/2607.06678
- 机构 / 发布：香港大学 / Horizon Robotics（OpenDriveLab） · 2026-07
- 框架：π0.5 VLA（冻结后再解冻微调），复用其视觉编码器压缩历史帧 + 沿用 π0.5 的 action head 输出动作；记忆 token 追加到原输入序列后由策略注意力读取
- 参数量：未公开　速度：30 Hz　训练数据：仿真与真机演示混合训练记忆 tokenizer（含 RMBench 记忆型任务），下游任务用目标任务演示
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache-2.0（代码）；checkpoint 在 HF Ziyeeee/NativeMEM
- 来源：<https://arxiv.org/abs/2607.06678> · <https://github.com/OpenDriveLab/NativeMEM>

正文核对：
- **backbone** — “NativeMEM uses the pi_0.5 backbone. In Stage 1, we freeze the pretrained VLA backbone and action head and train the memo”
- **actionHead** — “In Stage 1, we freeze the pretrained VLA backbone and action head and train the memory branch for 50k steps with the native action prediction objective. Each sample includes the fi”
- **controlHz** — “the robot operates at 30 Hz with a 50-step action horizon. Each simulation and real-world task is evaluated over 100 and 50 trials”
- **benchmark** — “Ours 94 88 94 100 44 84.0 Table 1: Task success rates ( % ) in simulation evaluation. The benchmark includes t”
- **benchmark** — “Ours 100 98 96 100 100 100 100 100 98.7 Table 2: Real-world cumulative task success rates (%). S1-S3 denote cu”
- **compute** — “this stage is trained for 50,000 steps with a batch size of 16 and a learning rate of 5x 10^-5 , taking approximately 16 hours on 4 NVIDIA H100 GPUs. Stage 2: Finetuning the VLA wi”
- **weights** — “官方仓库 OpenDriveLab/NativeMEM（Apache-2.0）README 列出 Released checkpoints：Stage 1 记忆 tokenizer 与 Stage 2 各任务策略托管在 HF Ziyeeee/NativeMEM（来源：官方仓库/模型卡，非论文正文）”
- **links.hf** — “Ziyeeee/NativeMEM 收录 checkpoints/mem_tokenizer_pretrain 与 checkpoints/nativemem_pi05/<task>/19999（来源：官方仓库/模型卡，非论文正文）”
- **links.github** — “https://github.com/OpenDriveLab/NativeMEM（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### Nav-RUA（`nav-rua`）

- 论文：https://arxiv.org/abs/2612.20497
- 机构 / 发布：未公开（独立作者 Lei Zhang；邮箱 leizhangbuaa@163.com） · 2026-12
- 框架：单一冻结 VLM：DeepSeek-V4.1-Flash（经 ProviderGateway 解耦）；同一模型也用于异步关键帧语义标注（非阻塞 FIFO VLM worker） + VLM 经统一 MCP 工具服务器 mcp_vlnce 输出工具调用（归一化图像点导航、A* 路径跟随、前沿探索、关键帧 POI 检索与 3D 反投影等），由确定性占用栅格/GVD/A* 与 Habitat-Sim 离散动作（前进 0.25 m、转向 ±15°、Stop）落地
- 参数量：未公开　速度：未公开　训练数据：不训练（training-free，零样本）；评测 R2R-CE OpenNav-100（100 集，10 个 MP3D 场景）与 MP3D ObjectNav-100（100 个单层 episode，seed 42，11 场景，自定义子集协议）；另做保留 atlas 的顺序 ObjectNav 观察性分析
- 开源：权重 未公开 / 代码 open / 数据 partial / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.20497> · <https://github.com/leilegelei1/nav-rua>

正文核对：
- **org** — “Lei Zhang ( leizhangbuaa@163.com )”
- **released** — “arXiv:2612.20497v1 [cs.RO] 13 Dec 2026”
- **framework.backbone** — “We present Nav-RUA , a training-free Robot-Use Agent harness that unifies all four navigation behaviors on a single frozen vision-language model ( DeepSeek-V4.1-Flash )”
- **framework.actionHead** — “A single streamable-HTTP MCP server exposes four invariant capability groups—Sense & Act, Online Map & Plan, Exploration & Scan, and Keyframe Memory Recall”
- **framework.actionHead** — “four discrete primitives ( Stop , MOVE_FORWARD 0.25 m , TURN_LEFT +15^circ , TURN_RIGHT -15^circ )”
- **framework.architecture** — “We decouple decision making, declarative task skills, deterministic spatial tools, and simulation into a four-layer harness”
- **framework.architecture** — “Nav-RUA treats spatial memory as cross-task knowledge constructed in two parallel layers inside one canonical-frame SQLite database”
- **framework.architecture** — “Four declarative skills compose this invariant tool surface without modifying server signatures”
- **perf.hzNote** — “Even with a lightweight flash model ( DeepSeek-V4.1-Flash ), 9 of 100 VLN episodes hit the per-episode execution timeout”
- **perf.hzNote** — “keeping high-frequency locomotion strictly inside deterministic controllers”
- **perf.benchmarks** — “On OpenNav-100 (Table 2 ), Nav-RUA succeeds on 63 of 100 episodes ( 63.0% SR ), with 69.0% OSR , mean geodesic NE of 3.84 m (exact 3.841 m ), and 40.2 SPL (exact 40.22 ).”
- **perf.benchmarks** — “Nav-RUA succeeds on 58 of 100 episodes ( 58.0% SR ) with 24.8 SPL (exact 24.77 ), 60.0% logged OSR ( 61.0% consistent all-goal OSR)”
- **perf.benchmarks** — “Cleared Atlas ( unmapped ) 100 58.0 24.77 291.23 16.72”
- **perf.benchmarks** — “Retained Atlas (dual-skill) 100 62.0 35.65 200.23 17.12”
- **training.data** — “Both zero-shot batches evaluate 100-episode subsets rather than full R2R-CE val-unseen (1,839 episodes) or full MP3D ObjectNav (2,195 episodes, including multi-floor trajectories)”
- **openness.code** — “Code and declarative skill specifications are publicly available at https://github.com/leilegelei1/nav-rua .”
- **openness.code** — “An indoor navigation research stack built on a Codex Agent , MCP , and vision-language models（来源：官方仓库，非论文正文）”
- **openness.code** — “「注」官方仓库 https://github.com/leilegelei1/nav-rua 可访问，含 nav_robot_agent/mcps/vlnce 完整栈与两个 100 集 episode JSON；无 LICENSE 文件；README 称基于 Codex Agent/MCP，与论文 DeepSeek-V4.1-Flash 表述不完全一致。”
- **openness.data** — “data/opennav_r2r_ce_100.json OpenNav-100: 100 language-navigation episodes from R2R / VLN-CE val_unseen（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」未发布模型权重：使用冻结 DeepSeek-V4.1-Flash API，weights 记 unknown”
- **openness.license** — “License: arXiv.org perpetual non-exclusive license”
- **family** — “「注」判定：具名 RUA 系统发布（Nav-RUA：四层解耦 harness + 四技能 + 持久场景图谱，有 R2R-CE/ObjectNav 成绩与官方代码），按 agent 系统收录，归入 EmbodiedAgent”

### Nav2Manip（`nav2manip`）

- 论文：https://arxiv.org/abs/2612.20732
- 机构 / 发布：北京大学 / 清华大学 / Galbot · 2026-12
- 框架：pi_0.5 底座：PaliGemma 视觉-语言主干（SigLIP 视觉编码器 + 18 层 Gemma-2B 语言模型）+ Gemma-300M 流匹配动作专家，均从 pi_0.5 base 权重初始化；VLM prefill 产出 KV cache 供动作专家条件化；视觉编码器冻结，其余全训 + Gemma-300M 流匹配动作专家，一次预测 H=50 步动作 chunk（20 Hz 下 2.5 s，11 维：base 增量 Δx/Δy/Δθ、躯干高度、右臂 TCP 平移/旋转增量、夹爪）；CANF 预测观测条件全协方差高斯源（均值 + 下三角 Cholesky 因子），推理用 10 步 Euler 流匹配积分；评测每 5 个控制步查询一次，执行 chunk 前 5 个动作
- 参数量：未公开　速度：20 Hz　训练数据：仅仿真训练：Nav2Manip 仿真器采集 67,449 条 episode（293.4 h、21.1M 帧），覆盖 280 个训练场景 + 20 个 eval-seen 场景、460+ 物体、175+ 平台；另有 RoboCasa365 官方训练集；真机 100 次零样本试验无微调
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.20732>

正文核对：
- **released** — “arXiv:2612.20732v1 [cs.RO] 13 Dec 2026”
- **framework.architecture** — “We introduce Nav2Manip, to our knowledge the first unified model for Vision-Language Navigation and Manipulation (VLNM)”
- **framework.architecture** — “we propose a unified vision-language-action (VLA) framework for VLNM, enabling a single policy to perform extended navigation and physical manipulation”
- **framework.architecture** — “we first introduce an Asymmetric Temporal Memory (ATM) that incorporates temporal embeddings into visual tokens and selectively integrates historical information”
- **framework.architecture** — “Correlation-Aware Noise Forcing (CANF) , which predicts an observation-conditioned full-covariance Gaussian source distribution to model dependencies across action dimensions”
- **framework.architecture** — “The flow-matching action expert attends only to these contextualized current representations, with direct access to historical tokens masked.”
- **framework.backbone** — “Nav2Manip builds on pi_0.5 [ 10 ] : a PaliGemma vision–language backbone (SigLIP vision encoder and the 18-layer Gemma-2B language model)”
- **framework.backbone** — “and a Gemma-300M flow-matching action expert, both initialized from the pi_0.5 base weights.”
- **framework.backbone** — “The VLM prefill processes these multimodal inputs into contextualized representations, whose key-value cache conditions the action expert.”
- **framework.actionHead** — “The policy predicts a chunk of H=50 actions (2.5 s at 20 Hz) in the 11-D action space of Sec. 8.3.1 .”
- **framework.actionHead** — “It returns a chunk of 11-D actions: base increments Delta x , Delta y , Deltatheta in the body frame, a torso target, right-TCP translation and rotation increments”
- **framework.actionHead** — “At inference, the action chunk is obtained by integrating from tau=1 to tau=0 with 10 Euler steps.”
- **framework.params** — “All parameters except the vision encoder are trained.”
- **framework.params** — “「注」总参数量未公开；按组件给出 PaliGemma（SigLIP + 18 层 Gemma-2B）+ Gemma-300M 动作专家，params 如实写组件规模”
- **perf.controlHz** — “The control period is 0.05 s (20 Hz). Each action is applied once and followed by 100 physics steps.”
- **hzNote** — “The policy is queried every 5 steps (synchronous inference), so inference time does not consume simulated time.”
- **hzNote** — “Every model is queried every 5 control steps (0.25 s), and the first 5 actions of each chunk are executed, regardless of the chunk length.”
- **hzNote** — “「注」40 Hz 为脚本专家指令率、20 Hz 为数据录制/仿真快照率；策略闭环控制为 20 Hz”
- **benchmark** — “Our policy achieves 42.1% average Success Rate (SR) on Nav2Manip-Bench and 32.9% SR on RoboCasa365.”
- **benchmark** — “Nav2Manip 59.8 49.2 46.5 37.0 49.8 43.0 26.5 24.8 45.6 38.5”
- **benchmark** — “As shown in Table 2 , Nav2Manip achieves an overall SR of 32.9%, compared with 16.9% for pi_0.5 .”
- **benchmark** — “Notably, Nav2Manip improves SR on Compositional Seen and Unseen tasks from 7.1% to 21.9% and from 1.2% to 12.4%, respectively.”
- **benchmark** — “Nav2Manip 61.0 21.9 12.4 32.9”
- **benchmark** — “As shown in Figure 6 , our method achieves an overall SR of 58%”
- **benchmark** — “For real-world evaluation, we conducted 100 zero-shot trials across four indoor scenarios to assess sim-to-real transfer and flexible instruction following.”
- **benchmark** — “RAX reaches 42.0% SR with Fine and 30.0% with Coarse instructions, against 30.0% and 26.0% for Nav2Manip.”
- **benchmark** — “On 50 episodes this difference is not significant”
- **trainingData** — “It contains 67,449 distinct episodes (293.4 h, 21.1M frames)”
- **trainingData** — “Trained on only simulated data, Nav2Manip improves Success Rate by 18.8 percentage points over the baseline on Nav2Manip-Bench”
- **trainingData** — “Nav2Manip is trained only on RoboCasa365 data following the official multi-task learning benchmark.”
- **compute** — “We train for 20k updates with a global batch of 1,024 samples in bfloat16 on 128 accelerators (8 nodes).”
- **weights** — “「注」项目页标注 Code Soon、Benchmark & Data Soon，论文称 We will release the benchmark, the data and the model；官方入口尚未见权重发布，判 unknown”
- **code** — “「注」项目页与 arXiv 页面均未给出官方代码仓库（PKU-EPIC/Nav2Manip-Web 仅为项目页仓库），判 unknown”
- **data** — “「注」论文称数据将公开（67,449 条 episode），项目页标注 Benchmark & Data Soon，外部检索未见 Nav2Manip 数据集发布，判 unknown”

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

### Neso（`neso`）

- 论文：https://arxiv.org/abs/2612.02557
- 机构 / 发布：MolinX Team · 2026-12
- 框架：Neso-27B 由 Qwen3.8-27B 初始化；Neso-4B 由 Qwen3.5-4B 初始化（27B 成功轨迹蒸馏 + 继续 RL） + 不另训动作头：LLM 直接输出任务空间末端位姿/夹爪工具调用（move_to / move_by / set_gripper），经 MCP 机器人接口由后端控制器执行
- 参数量：Neso-27B 27B；Neso-4B 4B　速度：未公开　训练数据：仅 LIBERO-Spatial 仿真交互，无专家演示/外部动作策略：27B 用 1,500 个任务-初始状态对（full/pick/place 各半）；4B 用约 18,000 条 27B 成功轨迹（Neso-18K）SFT + 500 个全任务实例继续 RL；真机为 OpenArm 4 任务×10 trials 零样本
- 开源：权重 open / 代码 open / 数据 open / 许可 Apache-2.0（HF 模型卡）；论文 CC BY 4.0；GitHub 仓库未附 LICENSE
- 来源：<https://arxiv.org/abs/2612.02557> · <https://github.com/molinx-ai/Neso>

正文核对：
- **family** — “「注」按任务性质归类：robot-use agent（LLM 直接输出末端控制命令的具身智能体），归入 EmbodiedAgent”
- **family** — “「注」收录判定：发布具名开源 RUA 模型家族 Neso-4B/Neso-27B（直接输出末端控制），有架构、多 benchmark 与真机成绩，权重/代码/数据均开源”
- **released** — “「注」arXiv 首次提交 2026-12-01，released 记 2026-12”
- **org** — “MolinX Team”
- **backbone** — “Built on Qwen3.8-27B [Qwen Team, 2026], Neso-27B achieves 70.6% success rate on LIBERO-Spatial”
- **backbone** — “We initialize Neso-4B from Qwen3.5-4B Team [2026], fine-tune it on successful 27B rollouts, and then continue with reinforcement learning.”
- **params** — “We introduce Neso, a family of open-weight robot-use agent (RUA) with 4B and 27B variants for closed-loop robot manipulation.”
- **actionHead** — “Both models issue end-effector commands directly from task instructions, visual observations, and robot state.”
- **actionHead** — “The policy issues high-level task-space and gripper commands through move_by , move_to , and set_gripper .”
- **architecture** — “Our harness is developed on top of Codex CLI OpenAI [2025] and follows the interleaved reasoning-and-acting structure of ReAct Yao et al. [2022].”
- **architecture** — “The server exposes six tools whose JSON schemas are generated automatically for the active backend and arm configuration.”
- **architecture** — “Neso enables direct robot control (d) through an observe–reason–act loop: it observes the environment and robot state, reasons over episode context, and generates robot commands”
- **trainingData** — “We train Neso-27B through simulated interaction on LIBERO-Spatial tasks, without expert demonstrations or external action policies.”
- **trainingData** — “The training pool for Neso-27B contains 1,500 task and initial-state pairs, evenly split among full tasks, picking, and placement.”
- **trainingData** — “We build Neso-4B , a competitive 4B model trained with minimal effort using only 18K RL rollouts from Neso-27B.”
- **compute** — “with approximately 1,000 H100-equivalent GPU-hours of RL post-training”
- **compute** — “All RL experiments run on 32 NVIDIA H20 GPUs.”
- **hzNote** — “Neso-4B reduces total token usage per trajectory by 48.7% relative to Neso-27B (21,564 vs. 42,001)”
- **hzNote** — “driven by both shorter per-turn outputs (200 vs. 450 tokens) and fewer steps per episode (25 vs. 42)”
- **hzNote** — “「注」正文未报控制频率或单步延迟；只报 token/步（27B 450、4B 200）、步/轨迹（42 vs 25）与总 token（42,001 vs 21,564）”
- **benchmark** — “On LIBERO-Spatial, post-training raises the success rate of Neso-27B from 0.2% to 70.6%, and the 4B model even reaches 71.6%.”
- **benchmark** — “Neso-27B shows strong robustness to various task perturbations, obtaining 67.8% and 68.2% success rates on the Spatial subsets of LIBERO-Plus and LIBERO-PRO, respectively.”
- **benchmark** — “On LIBERO-Goal, Neso-27B transfers zero-shot to achieve 30.4%, 26.5%, and 24.4% on Origin, Plus, and Pro, respectively”
- **benchmark** — “without ever seeing these scenes or task definitions in training, Neso-27B reaches 64.0%, 64.0%, and 36.0% on Levels 1, 2, and 3”
- **benchmark** — “Neso-27B substantially outperforms its Qwen3.8-27B backbone, achieving an average success rate of 25.1%.”
- **benchmark** — “it achieves 60.0% zero-shot success rate on the general-pickup task of RoboDojo (dual-arm ARX-X5 in simulation)”
- **benchmark** — “Overall, Neso-27B achieves 30% success (12/40) and 38.8% average progress”
- **openness.weights** — “We release Neso-27B , a robot-use agent trained for direct robot control without expert demonstrations or agent trajectories distilled from larger models.”
- **openness.weights** — “「注」HF 发布 Neso-27B 与 Neso-4B 权重（Apache-2.0），并发布 Neso-18K 数据集；weights 记 open”
- **openness.code** — “「注」官方仓库 https://github.com/molinx-ai/Neso 可访问，含训练/评测/harness 代码；仓库未附 LICENSE 文件；code 记 open”
- **openness.data** — “We open-source Neso-4B as well as the Neso-18K dataset to advance the progress of local robot-use agent.”
- **license** — “License: CC BY 4.0”
- **license** — “「注」HF 模型卡标注 Apache-2.0；GitHub 仓库未附 LICENSE；论文为 CC BY 4.0”
- **links.github** — “「注」https://github.com/molinx-ai/Neso（官方仓库，可访问）”
- **links.site** — “「注」https://molinx.com/research/neso/（官方项目页）”
- **links.hf** — “「注」HF 集合 https://huggingface.co/collections/molinx-ai/neso 含 Neso-27B 与 Neso-4B；数据集 https://huggingface.co/datasets/molinx-ai/Neso-18K”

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

### NetVLA（`netvla`）

- 论文：https://arxiv.org/abs/2612.17748
- 机构 / 发布：University of Nebraska-Lincoln（内布拉斯加大学林肯分校） · 2026-12
- 框架：共享 LLM 骨干初始化自 OpenVLA-OFT（4,096 维语言模型，rank-32 LoRA / alpha=16），置于边缘服务器；冻结 DINOv2 + SigLIP 视觉编码器 + 每台机器人本地 3D FlowMatch Actor denoiser（hidden width 912，16 heads，5 步 Euler 流匹配），输出 16 步末端位姿块 + 连续夹爪命令
- 参数量：双机器人服务器共享骨干约 168M 可训练参数；各机器人本地 denoiser 208M（全局共享）　速度：20 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.17748>

正文核对：
- **released** — “arXiv:2612.17748v1 [cs.RO] 10 Dec 2026”
- **framework.architecture** — “In this paper, we propose NetVLA , a new networked VLA model for temporally and spatially coordinated multi-robot manipulation.”
- **framework.architecture** — “NetVLA includes three key components: a persistent shared 3D scene, a shared reasoning backbone, and robot-specific action experts.”
- **framework.architecture** — “The fundamental idea is to centralize team reasoning over a common scene representation on an edge server, while retaining robot-specific action generation in individual robots.”
- **framework.architecture** — “10k steps of fusion pretraining, 3k steps of backbone alignment, and 10k steps of joint training”
- **framework.backbone** — “We initialize the backbone from OpenVLA-OFT [ 11 ] and use bidirectional attention over the instruction prompt”
- **framework.backbone** — “We initialize the backbone’s 4,096 -dimensional language model and visual projector from OpenVLA-OFT, fine-tune the projector”
- **framework.backbone** — “adapt the language model with rank- 32 LoRA ( alpha=16 , zero dropout).”
- **framework.backbone** — “We extract patch features with the frozen DINOv2 and SigLIP vision encoder adopted from OpenVLA-OFT [ 11 ] .”
- **framework.actionHead** — “Conditioned on these inputs, a 3D FlowMatch Actor denoiser [ 15 ] with hidden width 912 and 16 attention heads predicts a 16 -step action chunk.”
- **framework.actionHead** — “At inference, five uniform Euler steps integrate the velocity from flow time 1 to 0 , and the final denoiser evaluation at flow time 0.2 supplies the gripper predictions.”
- **framework.params** — “The two-robot server has approximately 168 million trainable parameters.”
- **framework.params** — “Each robot runs the denoiser locally, and all robots share its 208 million trainable parameters.”
- **perf.controlHz** — “Each robot predicts a 16-step action chunk and executes its first 8 steps at a control frequency of 20 Hz, which corresponds to a nominal policy-update frequency of 2.5 Hz”
- **perf.hzNote** — “The vision encoder requires 11.4–12.3 ms per robot, while the shared backbone requires 40.9–80.7 ms for one forward pass over the team scene.”
- **benchmark** — “NetVLA achieves an average success rate of 80.9%, which exceeds the strongest average baseline, pi_0.5 , by 17.7 percentage points.”
- **benchmark** — “on Pass Shoe, which requires coordinated handover under partial wrist observations, NetVLA achieves 70.5% success compared with 19.0% for the strongest evaluated baseline.”
- **benchmark** — “We evaluate NetVLA in RoboFactory involving two to four robots, where results show that NetVLA achieves 80.9% mean success”
- **weights** — “「注」论文正文、arXiv 页面与 GitHub/HF 检索均未见 NetVLA 官方权重发布入口，weights 判 unknown”
- **code** — “「注」论文正文、arXiv 页面与 GitHub/HF 检索均未见 NetVLA 官方代码仓库，code 判 unknown”
- **data** — “「注」论文称用 RoboFactory 每任务 150 条演示训练，未给出数据集或本项目数据发布入口，data 判 unknown”

### Next-WAM（`next-wam`）

- 论文：https://arxiv.org/abs/2612.05971
- 机构 / 发布：香港中文大学 MMLab / CPII (InnoHK) / 复旦大学 / NovaXBot / 香港科技大学（广州）/ 中新国际联合研究院 · 2026-12
- 框架：Lance-3B（理解专家含 Qwen2.5-VL ViT + MLP projector；生成专家用冻结 Wan2.2 VAE） + 流匹配动作专家，36 个 Transformer block，hidden 512 / FFN 2048，线性输出头预测 action velocity；10 步积分，执行 action chunk 前缀后 replan
- 参数量：主干 Lance-3B + 约 382M 动作专家参数（默认 0.4B；另有 0.2B / 1.0B 变体）　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.05971>

正文核对：
- **framework.backbone** — “We initialize Next-WAM from the pretrained Lance-3B [ 20 ] and attach an action expert with about 382M parameters.”
- **framework.actionHead** — “The action expert contains 36 Transformer blocks with hidden and feed-forward dimensions of 512 and 2048, respectively.”
- **framework.architecture** — “Built upon a Mixture-of-Transformers (MoT) architecture, our model consists of understanding, generation, and action experts with disjoint parameters”
- **framework.params** — “We initialize Next-WAM from the pretrained Lance-3B [ 20 ] and attach an action expert with about 382M parameters.”
- **perf.benchmark** — “Trained without extra embodied pretraining, Next-WAM attains 98.4% success on LIBERO and 72.5% on LIBERO-Plus, outperforming Fast-WAM by 0.8% and 21.0%, respectively.”
- **perf.controlHz** — “The combined execution optimizations reduce 20-step inference latency from 1965.98 ms to 201.64 ms.”
- **openness.weights** — “「注」论文写 Source code and checkpoints will be made public；截至核对日 GitHub/HF 未见官方仓库或模型页，三项判 unknown。”
- **released** — “「注」arXiv:2612.05971 首次提交 2026-12-03，取 2026-12。”

### NORA（`nora`）

- 论文：https://arxiv.org/abs/2504.19854
- 机构 / 发布：Singapore University of Technology and Design & Lambda Labs · 2025-04
- 框架：Qwen-2.5-VL-3B 多模态模型 + FAST+ action tokenizer 离散化动作序列后自回归解码（7-DoF）；NORA-Long 变体一次预测 5 步动作
- 参数量：3B　速度：未公开　训练数据：970k 条真机机器人示范（Open X-Embodiment）
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2504.19854> · <https://github.com/declare-lab/nora>

正文核对：
- **params** — “we propose NORA, a 3B-parameter model designed to reduce computational overhead while maintaining strong task performance”
- **backbone** — “NORA adopts the Qwen-2.5-VL-3B multimodal model as its backbone, leveraging its superior visual-semantic understanding to enhance visual reasoning and action grounding.”
- **actionHead** — “our NORA is trained on 970k real-world robot demonstrations and equipped with the FAST+ tokenizer for efficient action sequence generation”
- **architecture** — “NORA-Long shares the exact same architecture as NORA, but predicts an action horizon of 5 actions from a given state.”
- **benchmark** — “Spatial Move the banana close to the pan 30 50 50 80 Average 4.4 40 11.1 56.7”
- **benchmark** — “NORA -Long-fine-tuned(Ours)92.2 95.4 89.4 74.6 87.9”
- **controlHz** — “Since we currently lack access to a robotic embodiment capable of high-frequency control, we evaluate this hypothesis in the LIBERO simulation environment, which operates at 20 Hz.”
- **github** — “https://github.com/declare-lab/nora”
- **site** — “https://declare-lab.github.io/nora”
- **hf** — “https://huggingface.co/collections/declare-lab/nora-6811ba3e820ef362d9eca281”
- **openness.weights** — “All the eval scripts and model checkpoints have been released.（来源：官方仓库，非论文正文）”
- **openness.code** — “Training scripts have been released.（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」训练数据是公开的 Open X-Embodiment，官方未发布自建数据集，判 unknown。”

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

### ObjMimic（`objmimic`）

- 论文：https://arxiv.org/abs/2611.39343
- 机构 / 发布：未公开（正文未列机构） · 2026-11
- 框架：Contact-Patch World Model（CP-WM）：物体坐标系 64 个 patch token（PointNet 编码每点 32 近邻），接触边 + edge transformer 耦合，摩擦锥内脉冲，SE(3) 刚体推进 + 目标条件策略：本体感觉 + 部分点云 patch token + 目标位姿 → actor；冻结 CP-WM 的短想象 rollout 反传更新 actor/critic（RGI 可靠性门控）
- 参数量：CP-WM 约 2.7M；actor 1.4M　速度：未公开　训练数据：程序化生成器 5 类接触机制轨迹 + 人机交互视频恢复的 6-DoF 物体运动；ManiSkill3 训练，reBot B601 真机零样本迁移
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.39343>

正文核对：
- **architecture** — “We introduce ObjMimic, whose contact-patch world model operates on partial point clouds and couples contacts through friction-cone-constrained impulses.”
- **actionHead** — “updates the actor and critic by backpropagation through short imagined rollouts of the frozen model”
- **architecture** — “The Contact-Patch World Model (CP-WM) operates on partial point clouds: patch tokens fixed in the object frame form candidate contact edges with the gripper and the scene”
- **params** — “CP-WM has about 2.7M parameters and the actor 1.4M.”
- **hz** — “Each iteration collects transitions with probes in 4096 parallel environments at 20 Hz, fits CP-WM on a replay buffer of recent transitions”
- **hzNote** — “「注」20 Hz 为仿真并行环境的过渡采集频率，不是闭环控制频率；真机闭环频率未公开。”
- **benchmark** — “On these trajectories, ObjMimic reaches 78.2% tracking success and matches a fixed target success rate with 12.7 times fewer simulator steps than PPO in the same simulator”
- **benchmark** — “ObjMimic succeeds in 43 of 60 trials, against 22 for PPO-Sim”
- **weights** — “「注」论文提到 released code（程序化生成器参数范围见 released code），但未给出仓库/HF 地址；GitHub 与 HF 检索未找到官方入口，权重/代码/数据均未见公开。”
- **family** — “「注」可微世界模型做控制：世界模型 + 解析梯度优化策略，归「运控」而非 VLA / WorldModel”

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

### OTTER（`otter`）

- 论文：https://arxiv.org/abs/2503.03734
- 机构 / 发布：UC Berkeley & Meta · 2025-03
- 框架：冻结的预训练 CLIP（真机 ViT-L/14、仿真 ViT-L/32）视觉与文本编码器 + causal transformer 策略（4/8 个 attention block、latent 512/768），自回归预测动作；真机动作视界 12
- 参数量：策略 transformer 11,790,522（真机加大版 25,516,986）　速度：未公开　训练数据：LIBERO-Spatial/Object/Goal/90 仿真数据、真机 pick-and-place 与多任务（pouring/drawer/poking）数据，可选 OXE 预训练
- 开源：权重 未公开 / 代码 open / 数据 open / 许可 Apache 2.0
- 来源：<https://arxiv.org/abs/2503.03734> · <https://github.com/FangchenLiu/otter_jax>

正文核对：
- **params** — “# Parameter 11,790,522 (25,516,986)”
- **backbone** — “We use CLIP for its zero-shot capabilities and wide adoption, employing a lightweight selection mechanism to preserve its pre-trained vision-language understanding”
- **actionHead** — “With a context window of T steps, the model autoregressively predicts the future actions(a_t)at each step.”
- **architecture** — “OTTER selectively extracts and passes only task-relevant visual features that are semantically aligned with the language instruction to the policy transformer”
- **benchmark** — “OTTER(Ours)84% +- 1.0% 89% +- 1.2% 79% +- 0.9% 84% +- 1.1% 61% +- 1.1%”
- **benchmark** — “OTTER(Ours)68% +- 4.3% 62% +- 4.2%”
- **controlHz** — “This enables the ViT-L/14 OTTER model to perform inference at 50Hz on a single NVIDIA 3090Ti, allowing real-time control.”
- **github** — “https://github.com/FangchenLiu/otter_jax”
- **site** — “https://ottervla.github.io/”
- **openness.code** — “This repo contains the official implementation for Otter: A Vision-Language-Action Model with Text-Aware Feature Extraciton.（来源：官方仓库，非论文正文）”
- **openness.data** — “We host the OTTER dataset on Hugging Face.（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」JAX 官方仓库 Updates 写「WIP: release pretrained models」，PyTorch 版推理示例要求自备 model_ckpt_folder；HF 上未见 OTTER 权重页（同名 Otter 为其他项目），判 unknown。”
- **license** — “This project is under the Apache 2.0 license.（来源：官方仓库，非论文正文）”

### P2P-T（`p2p-t`）

- 论文：https://arxiv.org/abs/2609.35375
- 机构 / 发布：香港大学 / 上海创智学院 / 小米汽车（OpenDriveLab） · 2026-09
- 框架：Stage 1 世界模型：SigLIP + 冻结 DINOv2 + T5 指令编码的自回归 transformer，在 6D 工具位姿潜空间上预测未来；Stage 2 姿态感知扩散策略 + 两阶段：先预测未来工具 6D 位姿潜变量，再由扩散策略在 receding-horizon 下解码机器人动作
- 参数量：1.19B / 1.92B / 2.83B 三档（Small/Base/Large），主结果用 Base 1.92B　速度：30 Hz　训练数据：TACO 轨迹与人类演示（自动解析 6D 工具位姿）；真机每任务 100 条演示
- 开源：权重 partial / 代码 open / 数据 partial / 许可 MIT（代码，来源：官方仓库）
- 来源：<https://arxiv.org/abs/2609.35375> · <https://github.com/OpenDriveLab/P2P-T>

正文核对：
- **backbone** — “Stage 1: An autoregressive transformer learns an object-centric world model from human demonstrations by fusing observations encoded with SigLIP [ 20 ] and DINOv2 [ 21 ] , instruct”
- **actionHead** — “integrating these priors into an efficient, pose-aware low-level policy. By utilizing a robust automated data processing pipeline powered by modern fo”
- **params** — “we compare three variants of our framework: P2P-T-Small (1.19B parameters), P2P-T-Base (1.92B parameters), and P2P-T-Large (2.83B parameters). As shown in Table III , performance i”
- **controlHz** — “compared with 30 Hz for P2P-T . Conversely, while P2P-T occasionally shows minor grasping instability due to its smaller pretraining scale,”
- **benchmark** — “P2P-T (Ours) 0.59 0.60 0.55 0.54 0.57 0.58 0.57 30 IV Experiments The primary goal of our evaluation is to assess whethe”
- **benchmark** — “P2P-T-Base reaches 0.60, and P2P-T-Large reaches 0.66. Scaling allows the architecture to absorb more complex spatial distributions. Qualitatively, th”
- **trainingData** — “Each model is fine-tuned with 100 demonstrations and evaluated over 50 trials per task.”
- **weights** — “官方仓库 OpenDriveLab/P2P-T（MIT）说明大型数据集、基础模型权重与训练好的 checkpoint 作为 external artifacts 记录在 release_manifest.yaml，仓库本身只放代码与 UR10e 数据流程（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/OpenDriveLab/P2P-T（论文正文摘要页亦印出该地址）”
- **links.site** — “https://opendrivelab.com/P2P-T（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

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

### ParticleFormer（`particleformer`）

- 论文：https://arxiv.org/abs/2506.23126
- 机构 / 发布：Stanford University / RAI Institute · 2025-06
- 框架：FoundationStereo 立体匹配重建稠密点云 + GroundingDINO/SAM 分割目标粒子；3 层多头自注意力 Transformer 动力学主干（L=3，无需位置编码） + 世界模型本身不出动作：配 MPPI 在采样动作序列上滚动预测轨迹、选最低代价序列；训练时自回归展开 k=5 步
- 参数量：未公开　速度：未公开　训练数据：NVIDIA FleX 仿真每任务 1000 条 episode；真机每任务 500 s 随机机器人-物体交互
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文）
- 来源：<https://arxiv.org/abs/2506.23126>

正文核对：
- **framework.backbone** — “we apply a stack of L=3 multi-head self-attention layers, implemented as a dynamics transition module f_dyn”
- **framework.actionHead** — “The learned world model f is deployed for downstream robotic manipulation via model-based control.”
- **framework.actionHead** — “we set k=5 to balance long-term supervision and computational efficiency”
- **framework.architecture** — “leverages a hybrid point cloud loss that jointly optimizes the Chamfer Distance and a differentiable approximation of the Hausdorff Distance”
- **framework.params** — “「注」正文只给 L=3 自注意力层与嵌入维度 d，未报总参数量，判未公开。”
- **controlHz** — “A ZED-2i camera is positioned in front of the workspace to capture stereo RGB images at 10 Hz”
- **benchmark** — “MSE downarrow Ours 0.0023 0.0013 0.0008”
- **benchmark** — “CD+HD downarrow Ours 0.484 0.216 0.328”
- **site** — “https://suninghuang19.github.io/particleformer_page/（来源：官方仓库，非论文正文）”
- **openness.code** — “Code (Coming soon)（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方项目页只有 Code (Coming soon)，未见权重仓库或 HF 模型页，判 unknown。”
- **openness.data** — “「注」训练数据为自建仿真/真机交互轨迹，项目页与 HF 均未见数据集下载入口，判 unknown。”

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

### PAT（`pat`）

- 论文：https://arxiv.org/abs/2612.04896
- 机构 / 发布：东北大学（美国）/ 佐治亚大学 / 罗格斯大学 / 香港中文大学 · 2026-12
- 框架：编排器 Qwen3.8-27B（LoRA rank64/alpha128，蒸馏自 GPT-5.5，合并后 FP8、关 thinking）；执行器 π0.5-DROID VLA + π0.5 输入双相机图+本体感觉，输出关节位置动作；grasp/place 工具兜底；全量微调，每批半 kept 半 DROID
- 参数量：编排器 LoRA 更新 499M 参数（占 1.8%）；执行器 π0.5 全量微调　速度：未公开　训练数据：自身成功轨迹（全部动作来自 π0.5）+ DROID 回放；蒸馏数据为 GPT-5.5 在 33 个 Robolab-Vague 任务上的 2,080 次成功编排器调用
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 论文 arXiv.org perpetual non-exclusive license；项目页未给代码/权重
- 来源：<https://arxiv.org/abs/2612.04896>

正文核对：
- **framework.backbone** — “GPT-5.5 runs VoLo Full on 33 Robolab-Vague tasks, and its calls in its successes, including those where we drop or move objects mid-episode, fine-tune Qwen3.8-27B (Sec. G ).”
- **framework.actionHead** — “The executor is pi_0.5 -DROID [ 16 , 18 ] , which maps this sentence, two camera images and its proprioception to joint-position actions.”
- **framework.architecture** — “executor self-bootstrapping teaches the VLA to carry out the orchestrator’s subgoals, and orchestrator distillation trains a local vision-language model”
- **framework.params** — “Token embeddings, normalization layers and all other weights stay frozen, so training updates 499M parameters, 1.8% of the model.”
- **training.data** — “GPT-5.5 runs VoLo Full on Robolab-Vague’s 33 distillation tasks in two runs, and we distill the orchestrator on the 2,080 orchestrator calls of their 526 successful episodes.”
- **perf.benchmark** — “it performs significantly better than its own self-bootstrapped pi_0.5 run alone on RoboVoLo and Robolab-Vague (33.9% against 14.3% on the former; Table H.2 ).”
- **perf.benchmark** — “On RoboLab-120, the full 120-task suite of the RoboLab benchmark [ 46 ], self-bootstrapping also boosts overall agent success from 26.4% to 33.3% (Table 1 ).”
- **perf.benchmark** — “On LIBERO-Plus, both significantly outperform an agent whose pi_0.5 trains for as many steps as PAT’s but on only LIBERO’s training set (86.2% for PAT against 83.6%)”
- **perf.controlHz** — “at each benchmark’s control rate f (15 Hz on RoboLab, 10 Hz on DOMINO), and measure W_orch and W_tool from logs”
- **openness.code** — “「注」官方项目页 https://lukelin-web.github.io/pat-website/ 只给论文与 leaderboard；作者 GitHub 仅有 pat-website 仓库，未见 PAT 代码/权重/数据发布，三项判 unknown。”
- **released** — “「注」arXiv:2612.04896 首次提交 2026-12-03，取 2026-12。”

### PAWN（`pawn-uav-vln`）

- 论文：https://arxiv.org/abs/2611.38696
- 机构 / 发布：中山大学（Sun Yat-Sen University） · 2026-11
- 框架：Qwen2.5-VL-7B 共享视觉语言骨干（7B） + 策略头生成候选动作序列（N 个采样），世界模型头预测各候选的未来任务进度与视觉潜变量，执行进度最高者；进度头 cross-attention + 池化 + MLP + sigmoid
- 参数量：未公开　速度：未公开　训练数据：AirNav（室外）与 IndoorUAV（Habitat 室内，>1000 场景 / 16000 轨迹）仿真数据
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.38696>

正文核对：
- **backbone** — “We use Qwen2.5-VL-7B as the visual-language backbone.”
- **architecture** — “PAWN consists of three components: a shared visual-language backbone, a policy head, and a world model head.”
- **actionHead** — “the policy head generates multiple candidate action sequences, the world model predicts future progress for each”
- **hz** — “At N=5 , PAWN’s inference latency is 1.85 s/step”
- **hzNote** — “「注」1.85 s/step 为云端推理延迟，不是闭环控制频率；真机闭环频率未公开。”
- **benchmark** — “On the test unseen split, PAWN achieves an SR of 56.08% and an SPL of 54.77%, validating its generalization to unseen environments.”
- **benchmark** — “PAWN achieves a success rate of 54/200 with a navigation error of 89.2 m, significantly outperforming traditional imitation learning methods”
- **weights** — “「注」正文未给出官方仓库/HF 地址；GitHub 与 HF 检索未找到 PAWN 对应官方入口，权重/代码/数据均未见公开。”

### Perceptive Whole-Body Loco-Manipulation Policy（`perceptive-whole-body-loco-manipulation`）

- 论文：https://arxiv.org/abs/2612.00607
- 机构 / 发布：ETH Zurich / ANYbotics AG · 2026-12
- 框架：两阶段强化学习：多批评家 actor-critic（PPO）教师策略，DAgger 蒸馏为学生；外感知编码器 128 维、特权编码器 32 维，本体感受经长短期输入输出（LSIO，时序 CNN）编码器 + 输出 18 维关节位置目标（腿 12 + 臂 6），由 400 Hz 底层跟踪；末端以 6D twist 指令驱动，ScLERP 生成恒 twist 参考轨迹
- 参数量：未公开　速度：50 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.00607>

正文核对：
- **name** — “We present a perceptive whole-body policy that unifies the capabilities of the best existing rough-terrain locomotion policies with precise task-space end-effector twist tracking.”
- **framework.backbone** — “In the second stage, the teacher policy is distilled into a student policy without access to privileged information, so that it can be deployed on the real robot”
- **framework.actionHead** — “sets the joint-position targets that are tracked at 400 Hz (Supplementary Text).”
- **framework.architecture** — “expressing manipulation references in a terrain-adaptive control frame, training with constant-twist trajectories via screw linear interpolation”
- **perf.controlHz** — “The policy acts at a control step of Delta t_c=0.02 s (50 Hz).”
- **perf.benchmark** — “with a mean end-effector position error of 2.4 cm in the laboratory (11 texts) and 4.9 cm while climbing outdoor stairs (12 texts).”
- **perf.benchmark** — “with a median position error of 3.4 cm (Supplementary Text).”
- **perf.benchmark** — “our controller achieved mean position and orientation errors of 1.58 cm and 0.91 ∘ on the real robot”
- **framework.params** — “「注」正文只给观测与动作维度，未给出策略网络参数量，framework.params 记为未公开”
- **openness.code** — “「注」论文与检索到的官方渠道均未给出代码仓库、权重下载或项目页，openness 三项记为未见公开”
- **perf.noBenchmarkNote** — “「注」论文以真机/仿真任务绝对误差为指标，无标准 benchmark，故写 noBenchmarkNote”

### Phycoder（`phycoder`）

- 论文：https://arxiv.org/abs/2612.15470
- 机构 / 发布：Tsinghua University / Manifold AI / Zhongguancun Academy / Xi’an Jiaotong University · 2026-12
- 框架：Qwen3.8-27B（Base VLM，保留原生 <think> 推理；从 Base 直接做在线 RL，不换动作头） + Physical Coding：每轮在 <think> 后输出可执行的 6-DoF 多路点动作块（机器人原生 URDF 基座坐标系，经 IK 执行）；执行后回传测量位移/夹爪/接触/RGB 作为 physical receipts
- 参数量：27B（Qwen3.8-27B）　速度：未公开　训练数据：零演示、零课程、零外部 3D 工具：在 LIBERO 全部 40 个任务（Spatial/Object/Goal/Long）上从 Step 0 用二值仿真成功奖励联合训练，纯 URDF 运动学、raw RGB
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文）
- 来源：<https://arxiv.org/abs/2612.15470>

正文核对：
- **framework.backbone** — “Trained from the Qwen3.8-27B base model across all 40 LIBERO tasks from Step 0”
- **framework.params** — “Trained from the Qwen3.8-27B base model”
- **framework.actionHead** — “synthesize structured, executable multi-waypoint 6-DoF motion chunks directly in the robot’s native URDF base frame”
- **framework.actionHead** — “a general VLM observes raw RGB frames and emits physical robot control directly in its language interface, acting as a physical coding model”
- **framework.architecture** — “Inside a constant Markov state of live RGB views and verified physical receipts, Phycoder compiles scene understanding into executable 6-DoF motion chunks”
- **framework.architecture** — “Every Phycoder completion follows a strict causal physical-coding layout: native <think> reasoning, a compact memory slot restricted solely to summarize already-executed receipts”
- **framework.architecture** — “SPARK’s state-aligned horizon-decoupled policy optimization (SA-HDPO) enforces variance-normalized zero-sum contrast at shared t=0”
- **training.data** — “SPARK trains Phycoder across all four LIBERO suites, namely Spatial, Object, Goal, and Long comprising 40 tasks in total, jointly from Step 0”
- **training.data** — “zero demonstrations, zero external 3D tools, and zero manual task curriculum across all 40 LIBERO tasks from Step 0”
- **training.compute** — “climbing steeply from 8.1% to 75.0% in 3.1k H100 GPU-hours and surpassing PEAR’s 74.4% at 33k H100 GPU-hours with > 10x less LIBERO compute”
- **training.compute** — “wall-clock training compute is normalized to H100 GPU-hours by dense BF16 throughput.”
- **perf.hzNote** — “Continuous multi-waypoint physical coding collapses Phycoder’s mean successful episode length from PEAR’s 19.7 turns to 2.89 rounds per win”
- **perf.benchmarks** — “Starting from 8.1%, SPARK trains Phycoder to 75.0% in 3.1k H100 GPU-hours”
- **perf.benchmarks** — “Phycoder leads PEAR by 8.6 percentage points on Goal at 70.0% versus 61.4% and by 1.7 percentage points on Spatial at 87.5% versus 85.8%. It also achieves 95.0% on Object.”
- **perf.benchmarks** — “Phycoder reaches 62.4% macro success versus 62.1% for PEAR in 3.08 mean rounds per win”
- **perf.benchmarks** — “On LIBERO-Plus , Phycoder achieves 72.5% overall versus 62.2% for PEAR, a margin of 10.3 percentage points”
- **perf.benchmarks** — “under Robot Initial-State perturbations, where PEAR drops to 37.9%, Phycoder doubles robustness to 80.0%”
- **links.site** — “Webpage: https://manifoldai-research.github.io/phycoder/”
- **links.hf** — “Model: https://huggingface.co/manifoldai-research/phycoder”
- **openness.code** — “Code · Coming soon（来源：官方页面，非论文正文）”
- **openness.weights** — “「注」论文正文给出 Model 地址 https://huggingface.co/manifoldai-research/phycoder，但 2026-12-15 实测返回 401，且不在 manifoldai-research 公开模型列表；项目页标注 Code · Coming soon，权重暂不可公开获取”
- **openness.code** — “「注」项目页 Code 链接标注 Coming soon；GitHub 上 manifoldai-research/phycoder 仅托管项目网页（index.html/assets/paper.pdf），无训练或推理代码”
- **openness.data** — “「注」正文、项目页与官方 GitHub 组织均未提供训练数据/轨迹发布入口，data 记 unknown”
- **family** — “「注」判定：具名模型发布（Phycoder，基于 Qwen3.8-27B 的物理编码模型，O(1) 马尔可夫记忆 + 6-DoF 动作块 + SPARK RL 架构，LIBERO 75.0% / LIBERO-Plus 72.5% 成绩），按 agent 系统收录，归入 EmbodiedAgent”
- **org** — “Tsinghua University 2 Manifold AI 3 Zhongguancun Academy 4 Xi’an Jiaotong University”
- **released** — “arXiv:2612.15470v1 [cs.RO] 09 Dec 2026”
- **license** — “License: CC BY 4.0”

### PhysiAgent（`physiagent`）

- 论文：https://arxiv.org/abs/2509.24524
- 机构 / 发布：清华大学 AIR / 北京大学 / UC Berkeley · 2025-09
- 框架：规划器/推理内核：Gemini 2.0 Flash 作 Planner 与 Reflector，Gemini 2.0 Flash Lite 作 Monitor；VLM 全部免微调、只做 prompt 工程 + 动作落地靠低层 VLA：RDT-1B 与 Diffusion Policy 两个实例（在域内演示上微调），跑在 AIRBOT 6-DOF 机械臂上
- 参数量：未公开　速度：未公开　训练数据：自采真机桌面操作演示：5 个 VLA 子任务各 150 条人工遥操作；Diffusion Policy 多任务版用 ResNet-50 + FiLM 训 120 万步，RDT-1B 微调 5 万步
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2509.24524>

正文核对：
- **backbone** — “we deploy Gemini 2.0 Flash Lite as the Monitor , and Gemini 2.0 Flash as both the Planner and Reflector .”
- **actionHead** — “one using RDT-1B ( Liu et al., 2024a ) and the other using Diffusion Policy ( Chi et al., 2024 ) as the low-level controller”
- **architecture** — “Specifically, PhysiAgent consists of five key components: Planner , Monitor , Reflector , Memory , and Toolbox .”
- **params** — “「注」PhysiAgent 是 training-free 框架，自身不训练任何权重；正文只写所用 VLM 为 Gemini 2.0 Flash / Flash Lite，未给参数量 → 记未公开”
- **trainingData** — “Each task comprises 150 human teleoperated demonstrations, collected under real-world tabletop manipulation settings.”
- **compute** — “This model is trained on the dataset described in Appendix C for 1.2 million steps using 4 NVIDIA A800 GPUs in 27 hours”
- **hzNote** — “our framework achieved a substantial improvement in task success rates while maintaining an acceptable operational frequency”
- **noBenchmarkNote** — “The main experimental results are presented in Figure. 7 , with performance averaged over five independent trials.”
- **weights** — “「注」框架无自有权重，官方也未发布任何 checkpoint；GitHub 搜 PhysiAgent 无官方仓库 → 判 unknown（未见公开）”
- **code** — “「注」论文正文与 arXiv HTML 均未给代码链接，GitHub 搜 PhysiAgent 无官方仓库 → 判 unknown（未见公开）”
- **data** — “「注」Appendix C 只描述自采 5×150 条演示的采集方式，未给下载入口 → 判 unknown（未见公开）”
- **released** — “「注」arXiv 2509.24524 首次提交于 2025-09，released 取 2025-09”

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

### PIN-WM（`pin-wm`）

- 论文：https://arxiv.org/abs/2504.16693
- 机构 / 发布：国防科技大学 / 武汉大学 / 深圳大学 · 2025-04
- 框架：可微物理仿真（3D 刚体动力学参数端到端辨识）+ 2D Gaussian Splatting 渲染给出的观测损失，无需状态估计 + 模型本身不出动作：辨识出的世界模型用于 model-based RL 训练任务策略，再做 Sim2Real 迁移
- 参数量：未公开　速度：未公开　训练数据：少样本、任务无关的随机推/戳交互轨迹（真实世界采集 + 仿真）
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2504.16693> · <https://github.com/XuAdventurer/PIN-WM>

正文核对：
- **params** — “「注」全文未出现参数量；模型主体是可微物理参数辨识与 2D Gaussian Splatting，判未公开。”
- **backbone** — “Adopting differentiable physics simulation, PIN-WM can be learned with only few-shot and task-agnostic physical interaction trajectories.”
- **actionHead** — “we opt to learn a world model of the 3D rigid body dynamics involved in non-prehensile manipulations and use it for model-based reinforcement learning”
- **architecture** — “we turn the learned PIN-WM into a group of Digital Cousins via physics-aware randomizations which perturb physics and rendering parameters”
- **benchmark** — “PIN-WM w/ PADC 97% 30.1 83% 11.4”
- **benchmark** — “PIN-WM w/ PADC 75 % 37.5 65 % 11.3”
- **benchmark** — “PIN-WM 1.7x 10^-2 1.3x 10^-1 1.4x 10^-2 0.3”
- **controlHz** — “「注」全文 0 次出现 Hz 或控制频率；Table I/III 只给成功率与平均步数（#Steps）。”
- **github** — “https://github.com/XuAdventurer/PIN-WM”
- **site** — “https://pinwm.github.io”
- **openness.code** — “Release the code of data preparation. Release the code of 2dgs training. Release the code of physical parameters identification.（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方仓库 TODO 只勾了数据准备 / 2DGS 训练 / 物理参数辨识三步，未见 checkpoint 或 HF 模型页，判 unknown。”
- **openness.data** — “「注」仓库只提供数据采集脚本（collect_2dgs_data.py / collect_video_data.py），未发布交互轨迹数据集，判 unknown。”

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

### PPGeo（`ppgeo`）

- 论文：https://arxiv.org/abs/2301.01006
- 机构 / 发布：Shanghai Jiao Tong University / Shanghai AI Laboratory · 2023-01
- 框架：ResNet-34 视觉编码器 + DepthNet + PoseNet，两阶段自监督几何预训练 + 无动作输出。预训练好的视觉编码器交给下游模仿学习/强化学习驾驶策略（CILRS、TCP）
- 参数量：未公开　速度：未公开　训练数据：80 万帧、1 Hz 采样的无标注驾驶视频；下游 CARLA 4K–40K 标注样本
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0（代码，来源：官方仓库）
- 来源：<https://arxiv.org/abs/2301.01006> · <https://github.com/OpenDriveLab/PPGeo>

正文核对：
- **benchmark** — “PPGeo (ours) 42.0 +- 2.0 73.3 +- 6.1 91.3 +- 1.2 96.7 +- 1.2”
- **trainingData** — “We sample 0.8 million frames in total at 1 Hz for training”
- **backbone** — “the backbone of visual encoder phi(x) has gained knowledge about the driving policy from the diverse driving vi”
- **compute** — “we train the model for 30 epochs by Adam”
- **weights** — “README 提供 Visual Encoder (ResNet-34)、DepthNet、PoseNet 三个预训练 checkpoint 的 Google Drive/Baidu 下载，代码 Apache-2.0（来源：官方仓库/模型卡，非论文正文）”

### Praxis-1（`praxis-1`）

- 论文：https://arxiv.org/abs/2612.04352
- 机构 / 发布：Runway · 2026-12
- 框架：27B MoE 视频基础模型（每 token 激活 2.8B），改造成 chunk-causal 世界模型；动作专家通过 taps 读视频骨干 + 小动作专家与视频骨干联合去噪下一段视频与动作，DDT 编码器上再挂一个解码器
- 参数量：27B 总参数（2.8B 激活/token）　速度：3 Hz　训练数据：互联网视频预训练 + 具身中训（DROID、YAM 等）+ 目标机器人短微调；单臂 Franka、双臂 YAM、移动 manipulator
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2612.04352> · <https://github.com/runwayml/praxis-1-oss>

正文核对：
- **params** — “It builds on a 27B-parameter mixture-of-experts video foundation model with 2.8B parameters active per token”
- **backbone** — “Praxis-1 is a visuomotor policy built on a 27B-parameter mixture-of-experts video foundation model.”
- **actionHead** — “A small action expert reads the video backbone while both denoise the next chunk of video and actions”
- **benchmark** — “top open-source robot foundation model on NVIDIA’s RoboLab-120 leaderboard [ 75 ] at the time we published the weights (555 of 1,200 episodes under the official protocol)”
- **benchmark** — “On a real Franka arm it achieves a competitive success rate against FLUX 3 Action [ 9 ] ... with 88 of 100 episodes against 80 on that model’s published tasks”
- **benchmark** — “Fine-tuned on RT-1’s data [ 10 ] , it reaches 80.0% on SimplerEnv, against 39.7% for FLUX 3 Action fine-tuned on the same data”
- **hz** — “The robot runs at about 3 Hz. Each recorded step becomes one model frame, so a 24-row chunk is 24 robot steps.”
- **weights** — “We release four checkpoints and the code to run, serve, simulate and fine-tune them”
- **license** — “license: apache-2.0（来源：官方 Hugging Face 模型卡，非论文正文）”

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

### PTR（`ptr`）

- 论文：https://arxiv.org/abs/2603.16542
- 机构 / 发布：Peking University / Tsinghua University / BeingBeyond · 2026-03
- 框架：建立在 Being-H0.5 VLA 之上（200 维统一动作空间，跨本体映射到共享语义槽）；PTR 只改后训练阶段的样本权重，不动骨干与动作头 + 沿用 Being-H0.5 的 flow-matching / diffusion 动作头；PTR 用自归一化加权回归替换均匀监督
- 参数量：未公开　速度：未公开　训练数据：LIBERO 四套件（2000 episodes）+ RoboCasa 24 任务（1200 trials）+ 三台真机 12 任务（240 trials）；后训练 60k steps、batch 128
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2603.16542> · <https://github.com/BeingBeyond/PTR>

正文核对：
- **backbone** — “All methods build on Being-H0.5”
- **benchmark** — “PTR 98.0 99.2 97.6 97.0 97.8 38.3 73.0 55.5 55.6”
- **benchmark** — “Across all 12 tasks, PTR averages 67.1 % versus 60.8 % for SFT ( +6.3 pp )”
- **benchmark** — “PTR-Specialist 97.8 55.6 66.7 61.7 78.3 61.7 73.5”
- **benchmark** — “Under Action Noise Injection, SFT drops by 5.1 pp on LIBERO while PTR drops by only 2.4 pp”
- **architecture** — “PTR encodes the observed post-action consequence as a latent target”
- **code** — “仓库 BeingBeyond/PTR 目前只有框架图与引用、无训练/推理代码与 checkpoint 下载（来源：官方仓库/模型卡，非论文正文）”
- **links.github** — “https://github.com/BeingBeyond/PTR（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### PyRUA-Coder 1.0（`pyrua-coder-1-0`）

- 论文：https://arxiv.org/abs/2612.17172
- 机构 / 发布：DAGroup, Peking University（合作：NVIDIA / Magenta Labs, Impossible Inc.） · 2026-12
- 框架：Qwen3.8-27B（27B VLM；视觉编码器全程冻结；另蒸馏原生 MTP 草稿头 + FP8 本地服务） + Code as Action：每轮写可执行 Python 调用统一 Robot API（12 个函数：EEF 目标/夹爪/相机/感知），单代码块可链多个动作（action chunk）；代码与打印结果留在同一会话中，执行后按轮重规划，无独立动作头、无脚本技能
- 参数量：27B（Qwen3.8-27B）　速度：未公开　训练数据：2,048 条 GPT-6 Astra 成功轨迹做残差上下文蒸馏冷启动（LIBERO 与 RoboDojo 各半）；随后在 40 个 LIBERO 任务 + 21 个 RoboDojo 任务上联合在线 RL；仅仿真、零真机数据、无人工演示
- 开源：权重 closed / 代码 open / 数据 未公开 / 许可 Apache 2.0（官方仓库代码）；论文 arXiv perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2612.17172> · <https://github.com/DAGroup-PKU/PyRUA-Lean/tree/Coder>

正文核对：
- **framework.backbone** — “We post-train Qwen3.8-27B [ 44 ] in only two simulators, LIBERO [ 30 ] and RoboDojo [ 6 ] , keeping the vision encoder frozen throughout”
- **framework.params** — “introduce PyRUA-Coder 1.0 , an open 27B robot-use agent trained exclusively in simulation through Residual Context Distillation and reinforcement learning”
- **framework.actionHead** — “robo.move_to takes a Cartesian end-effector target in a canonical table frame, robo.set_gripper sets the parallel-jaw opening, and robo.home returns the arm”
- **framework.actionHead** — “Because every cell runs in one persistent Python session and earlier cells stay in the model’s context, variables such as measured positions”
- **framework.architecture** — “We unify four simulation suites and a physical dual-arm Franka Research 3 under one shared system prompt, one low-level Robot API of twelve Python functions”
- **framework.architecture** — “Residual Contextual Reasoning (RCR) , which replaces standalone reasoning with line-level semantic annotations that preserve task-relevant context”
- **framework.architecture** — “We post-train Qwen3.8-27B purely in simulation with Residual Context Distillation, a form of context distillation, followed by binary-reward RL with GRPO and Score Centering.”
- **training.data** — “we collect a balanced cold-start corpus of 2,048 successful trajectories split evenly between LIBERO and RoboDojo”
- **training.data** — “we run online multi-simulation RL jointly on all 40 LIBERO tasks and on the 21 RoboDojo tasks in the 5%–85% SFT success band”
- **training.compute** — “Training took about 12,000 H100-equivalent GPU-hours.”
- **perf.hzNote** — “A PyRUA-Coder 1.0 turn on LIBERO takes 0.91 s on the RTX 4090 GPU shared with SAM 3 segmentation and ZED-M stereo depth”
- **perf.hzNote** — “a PyRUA-Coder 1.0 turn on LIBERO generates 154 tokens on average, against 2,850 for a PEAR turn”
- **perf.benchmarks** — “PyRUA-Coder 1.0 reaches 88.5% on LIBERO and 80.6% on LIBERO-PRO”
- **perf.benchmarks** — “the frontier GPT-6 Astra, controlling the end effector directly at maximum reasoning effort, scores 77.5% and 73.1% in our runs with PEAR’s protocol”
- **perf.benchmarks** — “On RoboDojo our policy scores 34.1% on our 270-episode set”
- **perf.benchmarks** — “PyRUA-Coder 1.0 reaches 57.1%, about 3.8 times the best of them, while PEAR, which reasons at length before every end-effector target, reaches 12.2%.”
- **perf.benchmarks** — “success rises from 20.0% for the base model to 52.5% after SFT and 61.2% after multi-simulation RL.”
- **perf.benchmarks** — “Goal-Image Stacking 70% (7/10)”
- **perf.benchmarks** — “Clutter Search 80% (8/10)”
- **links.github** — “GitHub Repo] https://github.com/DAGroup-PKU/PyRUA-Lean/tree/Coder”
- **links.site** — “Project Page] https://dagroup-pku.github.io/PyRUA-Lean/coder/”
- **openness.code** — “This branch releases its harness. The model is served through the PyRUA-Coder API.（来源：官方仓库，非论文正文）”
- **openness.weights** — “The model is served through the PyRUA-Coder API.（来源：官方仓库，非论文正文）”
- **openness.license** — “License: Apache 2.0（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」论文正文称其为 open 27B，但官方仓库 Coder 分支 README 明确写只发布 harness、模型经 PyRUA-Coder API 提供；HF 组织下仅有前代 PyRUA-Lean-Coder-v0.1-4B，未见 PyRUA-Coder 1.0 27B 权重，故 weights 记 closed（API-only）”
- **openness.data** — “「注」正文与官方仓库均未提供训练数据/轨迹下载；仓库只含 harness、评测协议与参考结果，data 记 unknown”
- **family** — “「注」判定：具名 RUA agent 系统发布（PyRUA-Coder 1.0，27B，Code-as-Action + RCR 架构，五仿真基准 + 真机成绩），按 agent 系统收录，归入 EmbodiedAgent”
- **org** — “DAGroup, Peking University”
- **released** — “arXiv:2612.17172v1 [cs.RO] 10 Dec 2026”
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

### ReconVLA（`reconvla`）

- 论文：https://arxiv.org/abs/2508.10333
- 机构 / 发布：HKUST(GZ) / Westlake University / Zhejiang University / Monash University · 2025-08
- 框架：LLaVA-7b（LLM 为 Qwen2-7b，视觉编码器 siglip-so400m-patch14-384） + 动作部分输出离散动作 token，并自回归生成；重建部分为轻量 diffusion transformer，以重构 token 为条件从噪声还原 gaze 区域
- 参数量：7B（LLaVA-7b / Qwen2-7b）　速度：未公开　训练数据：自建 100k+ 轨迹、2M 样本预训练集（BridgeData V2 + LIBERO + CALVIN，用 Grounding DINO 自动标注 gaze 区域）
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache 2.0（HF 模型卡）；代码 MIT
- 来源：<https://arxiv.org/abs/2508.10333> · <https://github.com/Chowzy069/Reconvla>

正文核对：
- **name** — “we propose ReconVLA , a reconstructive VLA model with an implicit grounding paradigm.”
- **framework.backbone** — “we construct our ReconVLA based on a pretrained vision-language model LLaVA-7b ( Liu et al. 2024b ) , which uses Qwen2-7b ( Yang et al. 2024a ) as the LLM backbone”
- **framework.params** — “we construct our ReconVLA based on a pretrained vision-language model LLaVA-7b ( Liu et al. 2024b ) , which uses Qwen2-7b ( Yang et al. 2024a ) as the LLM backbone”
- **framework.actionHead** — “For the action part, the model outputs discrete action tokens.”
- **framework.architecture** — “Conditioned on the model’s visual outputs, a diffusion transformer aims to reconstruct the gaze region of the image, which corresponds to the target manipulated objects.”
- **training.data** — “we curated a pretraining dataset containing over 100k trajectories and 2 million data samples.”
- **perf.benchmark** — “ReconVLA (ours) ABC rightarrow D 95.6 87.6 76.9 69.3 64.1 3.95”
- **perf.benchmark** — “successfully completing an average of 4.23 out of 5 consecutive tasks, with a success rate of 98.0% on the first task.”
- **openness.weights** — “This repository contains the model introduced in ReconVLA: Reconstructive Vision-Language-Action Model as Effective Robot Perceiver（来源：官方仓库，非论文正文）”
- **openness.license** — “license: apache-2.0（来源：官方仓库，非论文正文）”
- **openness.code** — “Official implementation of ReconVLA: Reconstructive Vision-Language-Action Model as Effective Robot Perceiver.（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」官方仓库声明不附带原始数据，仅列出 BridgeData V2 / LIBERO / CALVIN 三个公开数据集及预处理脚本；自建 100k 轨迹 gaze 数据集未公开”
- **perf.controlHz** — “「注」全文未出现 Hz、推理时延或闭环控制频率，perf.controlHz 记为未公开”

### RefWAM（`refwam`）

- 论文：https://arxiv.org/abs/2612.03827
- 机构 / 发布：Joule Leap · 北京大学 · 西安电子科技大学 · 中国矿业大学 · 天津大学 · 2026-12
- 框架：规划器 Qwen-Image-2.1（改图像编码器+输入/输出 adapter、投影头、DiT LoRA）；执行器 Wan2.2-Fun-5B-InP（DiT 加 LoRA 与动作趋势 AdaLN） + 无独立动作头：执行器以流匹配联合预测未来视频、动作块与剩余进度，时间弹性缓冲扩展未来观测
- 参数量：未公开　速度：未公开　训练数据：JouleClaw 38,232 条轨迹 / 340.95 小时（自建工程机械平台）；仿真只用 LIBERO-Plus 与 RoboCasa365 原始演示，不加额外本体数据
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.03827>

正文核对：
- **framework.backbone** — “we leverage a pretrained image editing model as the backbone of our planner. Specifically, we adapt Qwen-Image-2.1”
- **framework.backbone** — “we adopt the Wan2.2-Fun-5B-InP [ 12 ] as our backbone, which meets our inpainting requirement.”
- **framework.architecture** — “We present RefWAM, a WAM-based framework that translates reference images into executable actions.”
- **framework.params** — “We initialize the image and action modules from Qwen-Image-2.1 [ 11 ] and Wan2.2-Fun-5B-InP [ 12 ] , respectively, and adapt both with LoRA.”
- **benchmark** — “RefWAM outperforms the compared baselines on LIBERO-Plus Object and RoboCasa365 Atomic-Seen , achieving success rates of 75.0% and 52.3%, respectively”
- **hzNote** — “「注」正文未报闭环控制频率；只给流匹配生成与分阶段执行，controlHz 留空”
- **weights** — “「注」检索未见 RefWAM 官方仓库或 HF 模型页；论文只写 will be open-sourced upon acceptance，判 unknown”
- **code** — “「注」论文承诺接受后开源代码/数据，当前未见官方仓库，判 unknown”
- **data** — “「注」JouleClaw 数据集与硬件图纸承诺接受后开源，当前未见官方发布，判 unknown”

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

### RISE（`rise`）

- 论文：https://arxiv.org/abs/2602.11075
- 机构 / 发布：香港中文大学 / Kinetix AI / 香港大学 / 上海创智学院 / 地平线 / 清华大学（OpenDriveLab） · 2026-02
- 框架：策略为预训练 VLA π0.5；价值模型也从 π0.5 初始化；动力学（世界）模型从高效视频扩散模型 GE-Base 预训练而来 + 沿用 π0.5 的策略头输出动作 chunk（chunk size 50），训练时以优势信号为条件；动作由机器人控制器按 30 Hz 执行
- 参数量：未公开　速度：30 Hz　训练数据：先在机器人数据上预训练动力学模型（Task-centric Batching），再按任务微调 π0.5；离线数据含专家演示、成功/失败 rollout 与人工纠正
- 开源：权重 partial / 代码 open / 数据 未公开 / 许可 代码 Apache 2.0；checkpoint CC BY-NC-SA 4.0（官方仓库）
- 来源：<https://arxiv.org/abs/2602.11075> · <https://github.com/OpenDriveLab/RISE>

正文核对：
- **backbone** — “Built on an efficient video diffusion model [ 59 , 28 ] , we pre-train our dynamics model on large-scale robot datasets”
- **backbone** — “The value model is initialized from a pre-trained VLA backbone [ 8 ] and adapted with both progress estimate”
- **actionHead** — “we fine-tune the pre-trained policy, i.e. , pi_0.5 [ 8 ] , on offline collected data, comprising expert demonstrations, policy rollout with success and failure, and human-intervened correction.”
- **architecture** — “These components are combined to compute advantages for candidate actions, enabling stable policy improvement via advantage-conditioned training.”
- **hz** — “while the robot controller executes joint commands at a 30 Hz frequency”
- **benchmark** — “RISE (Ours) 85.00 9.78 85.00 9.50 95.00 9.88”
- **benchmark** — “pi_0.5 [ 8 ] 35.00 8.28 30.00 4.25 35.00 7.50”
- **openness** — “Training code and pre-trained dynamics model are released.（来源：官方仓库 README，非论文正文）”
- **license** — “All assets and code in this repository are under the Apache 2.0 license unless specified otherwise. The data and checkpoint are under CC BY-NC-SA 4.0.（来源：官方仓库 README，非论文正文）”
- **released** — “Submitted on 11 Feb 2026”

### RLPF（`rlpf`）

- 论文：https://arxiv.org/abs/2506.12769
- 机构 / 发布：北京大学 / BeingBeyond · 2025-06
- 框架：LLaMA2-7B（扩展词表，加入动作码本 token）+ motion tokenizer（VQ-VAE 编解码） + LLM 自回归生成 motion token，经 tokenizer 解码为关节轨迹，再由 RL 训练的动作跟踪策略在仿真/真机执行
- 参数量：7B（LLaMA2-7B 主干）　速度：50 Hz　训练数据：CMU MoCap 与 AMASS 数据集（含测试集划分）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2506.12769> · <https://github.com/beingbeyond/RLPF>

正文核对：
- **params** — “We use LLaMA2-7B ( Touvron et al., 2023b ) as our base large language model. Evaluation Metrics. We consider b”
- **backbone** — “In this work, our model extends the LLM’s vocabulary with K discrete codes from a motion codebook. Our LLM backbone Theta , implemented as a”
- **actionHead** — “RLPF employs a motion tracking policy to assess feasibility in a physics simulator, generating rewards for fine-tuning the motion generator. Furthermore, RLPF i”
- **controlHz** — “The control policy runs at an inference frequency of 50 Hz. The low-level interface operates at 200 Hz, ensuring smooth”
- **benchmark** — “RLPF-MA 0.95 0.18 0.13 0.75 0.28 0.23 RLPF-TA 0.97 0.20 0.14”
- **benchmark** — “RLPF-MA 0.92 0.18 0.13 0.63 0.28 0.46 RLPF-TA 0.90 0.19 0.15”
- **benchmark** — “RLPF-MA 3.61 0.26 0.42 0.56 3.63 3.34 0.28 0.46 0.58 3.75 RLPF-TA 8.23 0.21 0.38 0.54 3.65 4.47 0.26 0.41 0.52 3.70 4.2 High-level”
- **trainingData** — “we conduct experiments on datasets including CMU ( Carnegie Mellon University, 2007 ) and AMASS ( Mahmood et al., 2019 ) .”
- **code** — “官方仓库 beingbeyond/RLPF 的 README 只写 “We will release our code soon.”，截至核对日未见代码与权重（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/beingbeyond/RLPF（可访问；论文正文只给项目页 beingbeyond.github.io/RLPF；来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/beingbeyond/RLPF（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### RoboNaldo（`robo-naldo`）

- 论文：https://arxiv.org/abs/2606.11092
- 机构 / 发布：香港大学 / 上海创智学院 / 小米汽车（OpenDriveLab） · 2026-06
- 框架：无 VLM；PPO（RSL-RL）训练的低层全身控制策略，actor/critic 为三层 MLP（512-256-128，ELU） + 低层策略输出关节目标，经 DDS 下发；ONNX 策略机载运行，高层用启发式/可替换控制器给「移动指令 + 踢球触发」接口
- 参数量：未公开　速度：50 Hz　训练数据：单条人类踢球参考动作 + 仿真课程（Isaac Lab），随机球位/时机；球半径 0.115 m、质量约 0.41 kg
- 开源：权重 未公开 / 代码 open / 数据 partial / 许可 MIT（代码，来源：官方仓库）；论文页为 CC BY-NC
- 来源：<https://arxiv.org/abs/2606.11092> · <https://github.com/OpenDriveLab/RoboNaldo>

正文核对：
- **backbone** — “Actor and critic are 3 -layer MLPs ( 512to256to128 , ELU) with empirical observation normalization; initial action noise std 1.0 .”
- **controlHz** — “The ONNX policy runs onboard at 50 Hz over DDS, with no motion-capture or offboard state estimation. A head-mounted Livox MID-360 and chest-mounted RealSense D435 localiz”
- **benchmark** — “RoboNaldo demonstrates free-kick shot error 48.6% lower and shoot velocity 2.96x than prior work baselines. In real world on a Unitree G1 with onboard perception, RoboNal”
- **benchmark** — “RoboNaldo attains 0.73 m and 0.86 m average target shooting error from 3 m away in free-kick and moving-ball cases, accordingly. And the post-contact ball velocity reaches 13.”
- **benchmark** — “the post-contact ball velocity reaches 13.10 m/s, which is 59–71% of reported professional open-play shot speed. Project page: https://opendrivelab.com/RoboNaldo . Figure”
- **trainingData** — “The ball is a rigid sphere (radius 0.115 m, mass ~ 0.41 kg, restitution 0.95 )”
- **code** — “官方仓库 OpenDriveLab/RoboNaldo（MIT）README 记录 “2026-06 Training and deployment code release”，但 checkpoint 需自行按课程逐阶段训练，未放预训练权重（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/OpenDriveLab/RoboNaldo（可访问；论文正文只给项目页 opendrivelab.com/RoboNaldo；来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/OpenDriveLab/RoboNaldo（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### RoboDual（`robodual`）

- 论文：https://arxiv.org/abs/2410.08001
- 机构 / 发布：上海 AI Lab / 香港大学 / 上海交通大学 / AgiBot · 2024-10
- 框架：通用策略用 OpenVLA（7B 参数、Prismatic-7B 视觉语言架构，自回归输出动作 token）；专用策略是随机初始化的扩散 Transformer（DiT） + DiT 专用策略以通用策略给出的动作 chunk 为条件，做多步动作 rollout（扩散去噪），并配延迟感知训练增强
- 参数量：通用 OpenVLA 7B；专用 DiT 仅 20M 可训练参数　速度：15 Hz　训练数据：CALVIN ABC 数据集 + 真机遥操作数据；专用策略在 5% 演示数据下仍保持性能
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache 2.0（官方仓库 LICENSE）
- 来源：<https://arxiv.org/abs/2410.08001> · <https://github.com/OpenDriveLab/RoboDual>

正文核对：
- **backbone** — “model is built upon OpenVLA ( Kim et al., 2024 ) , a 7B-parameter autoregressive vision-language-action model trained with a large corpus of robotic manipulation data”
- **actionHead** — “A diffusion transformer-based specialist is devised for multi-step action rollouts, exquisitely conditioned on the h”
- **architecture** — “RoboDual, a synergistic dual-system that supplements the merits of both generalist and specialist policy.”
- **params** — “introducing a specialist policy with merely 20M trainable parameters”
- **hz** — “RoboDual achieves a control frequency of 15 Hz in our real-world setup using NVIDIA A5000 Ada GPUs”
- **latency** — “Operating at only 3.9 Hz within our system, it significantly alters the system dynamics compared to the 20 Hz non-blocking controller used in our real-world tasks.”
- **benchmark** — “RoboDual (Ours) 91.8 81.8 68.5 57.8 48.8 3.47”
- **benchmark** — “Ours-single-task 93.3 80.0 60.0 46.7 70.0 Ours-multi-task 86.7 73.3 53.3 60.0 68.3”
- **benchmark** — “Method Success Rate Diffusion Policy 26.7 OpenVLA 46.6 RoboDual 60.0”
- **trainingData** — “It maintains strong performance with 5% of demonstration data only, and enables a 3.8 x higher control frequency in real-world deployment.”
- **compute** — “Introducing merely 20M trainable parameters and 8 GPU-hours of training with our specialist model”
- **openness** — “Code of RoboDual released. Check it out!（来源：官方仓库 README，非论文正文）”
- **openness** — “Model Checkpoints - Generalist Policy: https://huggingface.co/qwbu/RoboDual-OpenVLA-Generalist ; Specialist Policy: https://huggingface.co/qwbu/RoboDual-Specialist（来源：官方仓库 README，非论文正文）”
- **license** — “Apache License Version 2.0, January 2004（来源：官方仓库 LICENSE，非论文正文）”
- **released** — “Submitted on 10 Oct 2024”
- **links.github** — “https://github.com/OpenDriveLab/RoboDual（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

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

### Robota-RSI（Robota-Harness）（`robota-rsi`）

- 论文：https://arxiv.org/abs/2612.13193
- 机构 / 发布：NVIDIA · 2026-12
- 框架：模型无关 harness：主结果用 Claude Opus 5.5 与 GPT-6.2 Astra；另直接迁移到 PEAR（Qwen3.8-27B-PEAR）、Kimi K3.1 Pro，并在 LIBERO 上测基座 Qwen3.8-27B；控制器权重全程冻结 + 不生成连续动作：控制器输出原生工具调用（JSON schema，如 carry/stand_up/locate/press 等），由 harness 在仿真/真机执行感知、运动、检查与恢复；也可调用 run_program 跑程序
- 参数量：未公开　速度：未公开　训练数据：27 个 RoboDojo 任务（34 个配置、6 类，340 episodes/系统）做共享预训练与整合；10 个 RoboWild 任务（每任务 30 次 RSI 更新；每个初始化共 40 个最终测试 episode）做后训练；LIBERO-Long 10 任务×5 未见初始状态（50 episodes）做跨 benchmark 迁移；真机为双臂 YAM 单元 real-to-sim 重建
- 开源：权重 未公开 / 代码 partial / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.13193> · <https://github.com/robota-ai/robota>

正文核对：
- **family** — “「注」按任务性质归类：robot-use agent harness（工具调用型具身智能体系统），归入 EmbodiedAgent”
- **family** — “「注」收录判定：发布具名 agent 系统 Robota-Harness（共享策略 + 原生技能库 + 平台 adapter），有完整架构与多 benchmark/真机成绩，非纯方法或纯 benchmark”
- **released** — “arXiv:2612.13193v1 [cs.RO] 08 Dec 2026”
- **backbone** — “We evaluate the proprietary models Claude Opus 5.5 and GPT-6.2 Astra and the open-weight Qwen3.8-27B-PEAR (PEAR) [11], keeping model weights fixed.”
- **actionHead** — “The controller now invokes native tools instead of generating programs, cutting output per decision from about 2,840 to 325 tokens.”
- **architecture** — “Robota-Harness connects a controller with fixed weights to shared tools and platform adapters.”
- **architecture** — “Pre-training learns one shared strategy and executable library across source tasks.”
- **architecture** — “Consolidation packages recurring subgoals into skills exposed as native tools.”
- **architecture** — “A new adapter and profile connect the same strategy and tools to a new platform.”
- **trainingData** — “We retain 27 of 42 RoboDojo tasks [12] after reviewing mass, dimensions, friction, collision geometry, and joints.”
- **trainingData** — “For each of ten Mobile ALOHA tasks, we compare three initializations”
- **compute** — “「注」正文未报训练算力/GPU 小时或总 API 花费；只报每 episode 模型成本（USD 1.266→0.690）与评测规模（340 episodes/系统）”
- **hzNote** — “consolidation reduces mean completion time from 10.12 to 6.81 minutes (1.49x faster) and estimated model cost from USD 1.266 to USD 0.690”
- **hzNote** — “Although decisions increase from 6.35 to 17.99 per matched episode, output tokens fall from 18,046 to 5,846.”
- **hzNote** — “「注」项目页另报相对无 harness 的 2.44× 加速、$0.52/episode（12.65→5.19 min）；与论文 1.49×（相对预训练 harness、101 个联合成功布局）对照基线不同，不构成冲突”
- **benchmark** — “On 34 RoboDojo configurations, Robota-Harness raises Opus 5.5 success from 9.1% to 49.4%.”
- **benchmark** — “Consolidating the pretrained harness raises success from 38.5% to 49.4% and task score from 0.485 to 0.549 across 340 matched development episodes”
- **benchmark** — “Direct transfer of the Opus-consolidated Robota-Harness raises PEAR success from 16.8% to 24.4% and GPT-6.2 Astra success from 48.5% to 65.3%.”
- **benchmark** — “Direct deployment with Kimi K3.1 Pro raises success from 19/340 (5.6%) without harness to 86/340 (25.3%).”
- **benchmark** — “For Opus 5.5 on LIBERO-Long, success on unseen initial states rises from 56% to 80%, median model calls fall from 33 to 5, and model cost from USD 1.19 to 0.29 per episode.”
- **benchmark** — “The base Qwen3.8-27B, without PEAR’s robot training, rises from 1/48 to 18/48.”
- **benchmark** — “Post-training from Robota-Harness reaches mean final task progress of 0.488, compared with 0.392 from the pretrained harness and 0.293 from scratch.”
- **benchmark** — “Native success is 6/40 (15.0%), 2/40 (5.0%), and 1/40 (2.5%), respectively”
- **openness.weights** — “「注」官方仓库与项目页未发布 Robota-Harness 权重/checkpoint；方法保持模型权重固定，控制器用外部 Claude Opus 5.5 / GPT-6.2 Astra / Qwen3.8-27B；weights 记 unknown”
- **openness.code** — “「注」官方仓库 https://github.com/robota-ai/robota 仅含 README/assets/CITATION，README 写 “Full code release: coming in two weeks”，代码尚未发布；code 记 partial”
- **openness.data** — “「注」未发布训练/评测数据或可执行技能库文件；data 记 unknown”
- **license** — “License: arXiv.org perpetual non-exclusive license”
- **license** — “「注」仓库暂无 LICENSE 文件；论文为 arXiv.org perpetual non-exclusive license”
- **links.github** — “「注」https://github.com/robota-ai/robota（官方仓库，可访问；代码 release 标注 coming in two weeks）”
- **links.site** — “「注」https://robota-ai.github.io/robota-rsi/（官方项目页，可访问）”

### RobotZero（`robotzero`）

- 论文：https://arxiv.org/abs/2612.03019
- 机构 / 发布：University of Maryland, College Park · 2026-12
- 框架：Cosmos3-Nano（预训练视频扩散 DiT，rectified-flow）；HF 放出 LoRA rank 64/alpha 128 + 接触头（来源：官方模型卡） + 无动作头：以 Visual Geometry Action（相机系稠密表面法线）为条件预测未来 RGB；VCF 线性读出接触，供离线排序/rollout 选择
- 参数量：未公开　速度：未公开　训练数据：HOT3D 人类第一视角交互（RGB + 手/物体网格 + 相机轨迹）做后训练；机器人数据只用于评估
- 开源：权重 partial / 代码 未公开 / 数据 未公开 / 许可 Apache-2.0（HF 模型卡）
- 来源：<https://arxiv.org/abs/2612.03019>

正文核对：
- **framework.backbone** — “We introduce RobotZero, a world model built on a pretrained video diffusion backbone.”
- **framework.architecture** — “We use only these human data to adapt Cosmos3-Nano [ 1 ] , a pretrained video model built on a diffusion transformer (DiT).”
- **framework.actionHead** — “Given historical RGB, the supplied VGA, and the camera trajectory, RobotZero jointly predicts future RGB and contact.”
- **framework.params** — “「注」正文未给参数量；HF 模型卡只给 LoRA rank 64/alpha 128 与接触头结构，判未公开”
- **benchmark** — “Across five robot embodiments, RobotZero ranks first on 18 of 20 dataset–metric pairs for video fidelity and action following against recent world models.”
- **hzNote** — “「注」世界模型只预测未来 RGB 与接触，不闭环控制；正文未报控制频率或单次推理延迟”
- **weights** — “HF 仓库 JiayiWuLeo/RobotZero 给出 robotzero.safetensors（LoRA adapters + contact readout head），需配 nvidia/Cosmos3-Nano 基座，判 partial（来源：官方仓库，非论文正文）”
- **code** — “官方仓库 jiayi-wu-umd/RobotZero 目前为空（API 显示 This repository is empty），未见代码（来源：官方仓库，非论文正文）”
- **data** — “「注」后训练用 HOT3D 人类第一视角数据，未发布新数据集，判 unknown”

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

### RoboWorld4D（`roboworld4d`）

- 论文：https://arxiv.org/abs/2612.23210
- 机构 / 发布：Technical University of Munich / MCML / University of Cambridge / University of Oxford · 2026-12
- 框架：冻结 ViT-Tiny 图像编码器（DeiT-Tiny 配置，由 DINOv3 特征蒸馏，特征宽 192）+ 冻结 SigLIP 文本塔（110M，可训练投影）；2 层可训练融合层 + 10 层 768 维 12 头解码器 + 不直接出动作：单次前向在任意时空查询点解码米制 3D 轨迹、可见性与位置不确定度，构成 3D goal flow；下游扩散策略（DP temporal U-Net 或 DiT）以 goal flow 为条件输出动作块
- 参数量：世界模型 240M（124M 可训练；冻结图像/文本编码器 116M）；推理端到端含策略 0.39B（DP）/ 0.40B（DiT）　速度：10 Hz　训练数据：LIBERO 四 suite + ManiSkill3 三任务联合预训练后分任务微调；真机 Franka FR3 四任务 320 条演示（10 Hz），每任务 10 trials；RoboDojo 双臂四任务每任务 100 条演示
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license（论文）
- 来源：<https://arxiv.org/abs/2612.23210>

正文核对：
- **released** — “arXiv:2612.23210v1 [cs.RO] 14 Dec 2026”
- **architecture** — “We introduce RoboWorld4D, a 4D world model that predicts metric 3D scene motion at arbitrary query locations in a single feed-forward pass.”
- **architecture** — “By separating scene encoding from trajectory decoding, RoboWorld4D focuses computation selectively on interacting bodies.”
- **architecture** — “we introduce Rigid Motion Coupling (RMC), which estimates pairwise motion affinities and pulls point predictions towards shared rigid motions via differentiable registration”
- **backbone** — “A frozen ViT-Tiny encoder in the DeiT-Tiny configuration”
- **backbone** — “encodes the images with feature width 192, and a frozen SigLIP text tower followed by a trainable projection encodes the instruction”
- **backbone** — “two scene/action fusion layers, and ten 768-dimensional decoder layers with 12 heads”
- **actionHead** — “We use a diffusion policy”
- **actionHead** — “with either a temporal U-Net or a DiT denoiser”
- **params** — “The WM has 240M parameters, of which 124M are trained; the image and text encoders (116M) stay frozen.”
- **params** — “The full world model has 240M parameters, of which 124M are trained”
- **params** — “The DP average of 96.1% with 0.39B parameters”
- **hz** — “the goal flow is refreshed after each executed action chunk, realizing reactive closed-loop guidance at the 10 Hz control frequency of the robot”
- **hz** — “Because RoboWorld4D forecasts in 26 ms, the goal flow is refreshed after each executed action chunk”
- **hz** — “On a real Franka FR3, RoboWorld4D controls the robot at 10 Hz and more than doubles the success of both the Diffusion Policy and the DiT baseline.”
- **training.data** — “A Franka FR3 with an agent-view D455 RGB-D camera and a D405 wrist camera records 320 demonstrations of four tasks at 10 Hz”
- **benchmark** — “With the full world model and the DP denoiser, RoboWorld4D reaches 96.6%, 98.8%, 97.8% and 91.0% on Spatial, Object, Goal and Long”
- **benchmark** — “The DP average of 96.1% with 0.39B parameters”
- **benchmark** — “On ManiSkill3 (Table 1 ), RoboWorld4D reaches 80.7 and 87.2% on average with the DP and DiT, against 22.0 and 23.7% for RoboFlow4D.”
- **benchmark** — “With RoboWorld4D, the DP policy succeeds in 20 of 40 trials, and the DiT policy in 18, compared with 9 for the official Diffusion Policy, 5 for the DiT baseline”
- **benchmark** — “it takes about 107 and 123 ms with the DP and DiT policies, compared to 767 and 1144 ms with RoboFlow4D”
- **benchmark** — “DiT w/ RoboWorld4D reaches 48.7% on Make kong, against 26.7% for pi_0.5”
- **benchmark** — “and averages 15.3% over the four tasks”
- **family** — “「注」RoboWorld4D 是查询式 4D 几何世界模型：只预测米制 3D 轨迹/可见性/不确定度，不直接输出动作；动作由下游 DP/DiT 策略产生，故归 WorldModel 而非 WAM/VLA。”
- **openness** — “「注」2026-12-18 检索 arXiv 正文、arXiv 源页与官方项目页 https://cnlintum.github.io/RoboWorld4D/ ：项目页标注 Code soon（按钮为 btn-off），未见 GitHub/HF 权重入口；权重/代码/数据记 unknown（未见公开）。”
- **decision** — “「注」收录：具名世界模型 RoboWorld4D，有完整架构（ViT-Tiny/SigLIP 编码 + 查询解码 + RMC）与正文成绩（LIBERO 96.1%、ManiSkill3 87.2%、真机 20/40 vs DP 9/40、RoboDojo 15.3%），并给出 10 Hz 闭环与 26 ms 延迟；非纯方法改进/综述/benchmark。”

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

### RxBrain-1.0（`rxbrain`）

- 论文：https://arxiv.org/abs/2607.14187
- 机构 / 发布：Tencent Hunyuan · 2026-07
- 框架：Modality-Aware Mixture-of-Transformers：文本分支用因果注意力，视觉 token 用逐帧双向注意力；生成的视觉 token 经 VAE 解码器还原图像 + 流匹配动作头：本体状态经轻量编码器压成一个 proprioception token，接下来 H 步组成 action chunk，每步一个 action token
- 参数量：6.2B 总参（文本分支与视觉理解分支各约 1.5B）　速度：未公开　训练数据：机器人任务视频 + 腕部人类演示 + 仿真 + 第一视角人类活动；清洗后 50,177.2 小时、21,506,919 个可训练片段（原始约 28.61M 候选，75.18% 通过率）
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2607.14187> · <https://github.com/Tencent-Hunyuan/Hy-Embodied-RxBrain-1.0>

正文核对：
- **params** — “the base RxBrain model contains 6.2 B parameters in total. The text and visual-understanding branches are of roughly equal size ( ~ 1.5 B each)”
- **actionHead** — “the next H steps form an action chunk in which each step is one action token. Actions are generated with flow-matching formulation”
- **backbone** — “a hybrid attention design: causal attention is used for autoregressive text generation, whereas frame-wise bidirectional attention is applied to visual tokens”
- **trainingData** — “50,177.2 hours and contains 21,506,919 trainable segments retained from approximately 28.61 M candidates at a reported 75.18% pass rate.”
- **benchmark** — “our method achieves success rates of 97% on Set the Table , 95% on Fold and Store Glasses and 68% on Pick Trash , resulting in an average success rate of 87%”
- **benchmark** — “pi_0 and pi_0.5 achieve average success rates of 68% and 82% , respectively”
- **benchmark** — “On embodied and spatial reasoning , RxBrain leads CV-Bench ( 88.59 ), EmbSpatial ( 82.3 ), and DA-2k ( 83.4 )”
- **benchmark** — “attains the best score on 3DRSBench ( 54.1 ), MMSI-Bench ( 35.8 ), MindCube ( 47.5 ), and SITE-Bench-Image ( 54.9 )”
- **hzNote** — “Because the unoptimized model has high per-step latency, asynchronous serving injects observation lag that surfaces as jitter and degrades fine manipulation”
- **weights** — “https://huggingface.co/tencent/Hy-Embodied-RxBrain-1.0 https://github.com/Tencent-Hunyuan/Hy-Embodied-RxBrain-1.0”
- **license** — “HF 模型卡 tencent/Hy-Embodied-RxBrain-1.0 标注 license: apache-2.0（来源：官方模型卡，非论文正文）”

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

### Sage-DexMan（`sage-dexman`）

- 论文：https://arxiv.org/abs/2612.24998
- 机构 / 发布：上海人工智能实验室 / 复旦大学 / 华东师范大学 / 电子科技大学 · 2026-12
- 框架：预训练 4B Cosmos3-Edge-DROID 视频/动作主干（Cosmos 3 共享生成专家 + Joint Attention）；3D 点流用预训练 Sonata 编码器（2 cm 体素）；手拓扑由 URDF 正运动学得到；Wan 视频 VAE 冻结 + 四模态共享生成专家 + 模态专属编解码器，flow matching 联合去噪视频 latent、3D 点流（1024 点）、手拓扑与动作；动作 token 用时间-only mRoPE (t,0,0)，输出 H=32 步关节位置指令（单臂 27 维 / 双臂 54 维）；真机 3 步去噪、每 16 步异步请求新块
- 参数量：未公开　速度：15 Hz　训练数据：仿真：Bench2Dex 22 个五指灵巧手任务联合训练（渲染深度供点流，120k updates，200 rollouts/task）；真机：两个 7-DoF Tianji 臂 + 20-DoF Wuji 手，6 任务（单臂 27 维 / 双臂 54 维），每任务约 100 条遥操示范、20 trials；头戴 RealSense D435 + 双腕相机，Fast-FoundationStereo 估深度
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可（论文）；官方仓库暂无 LICENSE 文件
- 来源：<https://arxiv.org/abs/2612.24998> · <https://github.com/Sage-PhysicalAI/Sage-DexMan>

正文核对：
- **released** — “arXiv:2612.24998v2 [cs.RO] 16 Dec 2026”
- **org** — “Shanghai Artificial Intelligence Laboratory”
- **org** — “Fudan University”
- **org** — “East China Normal University”
- **org** — “University of Electronic Science and Technology of China”
- **family** — “「注」Sage-DexMan 自述为 physically grounded world action model，联合预测视频、3D 点流、手拓扑与动作，既预测未来又出动作，归 WAM 而非 VLA/WorldModel。”
- **framework.architecture** — “a physically grounded world action model for dexterous manipulation that jointly predicts the chain mediating this correspondence”
- **framework.architecture** — “Camera projection, local 3D motion, and forward kinematics constrain the three adjacent links”
- **framework.backbone** — “We initialize Sage-DexMan from the pretrained 4B-parameter Cosmos3-Edge-DROID backbone”
- **framework.backbone** — “the pretrained backbone and Sonata are fine-tuned, and the video VAE is frozen.”
- **framework.actionHead** — “All four modalities use the shared generation expert, with modality-specific input encoders and prediction decoders.”
- **framework.actionHead** — “Each sample contains H=32 future joint-position commands, sampled at 20 Hz in simulation and 15 Hz in the real world.”
- **framework.actionHead** — “At inference, the model jointly generates all four modalities conditioned on the current observations, robot state, language instruction, and geometric anchors”
- **framework.params** — “「注」正文只报主干 4B（Cosmos3-Edge-DROID）与几何分支 d=256、Sonata 随主干微调，未报总参数量；总参数记未公开。”
- **training.data** — “We jointly train and evaluate a single policy on the 22 five-fingered dexterous-hand tasks of Bench2Dex”
- **training.data** — “We collect approximately 100 teleoperated demonstrations per task and evaluate each policy over 20 trials, reporting SR and LSCR.”
- **training.compute** — “The final simulation co-training run uses 32 A800 GPUs and a global batch size of 256.”
- **training.compute** — “Real-world training uses eight A800 GPUs for T1–T4 and 16 for T5–T6, with a global batch size of 128.”
- **perf.controlHz** — “Each sample contains H=32 future joint-position commands, sampled at 20 Hz in simulation and 15 Hz in the real world.”
- **perf.hzNote** — “Physics runs at 60 Hz and policy actions at 20 Hz.”
- **perf.hzNote** — “The client requests a new 32-action prediction every 16 action steps (approximately 1.07 s)”
- **perf.hzNote** — “real-world deployment performs three denoising steps and requests a new chunk every 16 action steps asynchronously”
- **perf.benchmarks** — “Sage-DexMan leads both metrics in Table 1 , achieving 53.2% SR and 73.5% LSCR averaged across 22 five-fingered dexterous-hand tasks.”
- **perf.benchmarks** — “Sage-DexMan achieves 62.5% SR and 86.5% LSCR on average, exceeding Cosmos 3, the strongest baseline, by 16.7 and 20.1 percentage points.”
- **openness.weights** — “「注」官方 GitHub 仓库 Sage-PhysicalAI/Sage-DexMan 已公开，但当前仅 README.md + docs/media；README 写明代码计划 2027-01 底开源，尚无训练/推理代码、checkpoints 或数据；HF 检索无 Sage-DexMan 模型；weights 判 unknown（未见公开）。”
- **openness.code** — “The code is being prepared for release. We plan to open-source it at the end of January 2027.（来源：官方仓库，非论文正文）”
- **openness.code** — “「注」官方仓库当前只有 README.md 与 docs/media，未见代码文件；README 明确训练/推理/评测代码与 checkpoints 均计划 2027-01 底开源，code 判 unknown（未见公开）。”
- **openness.data** — “「注」正文与官方仓库均未给训练数据发布入口（Bench2Dex 为外部基准，真机数据为自采约 100 条/任务）；data 判 unknown（未见公开）。”
- **openness.license** — “License: arXiv.org perpetual non-exclusive license”
- **links.github** — “https://github.com/Sage-PhysicalAI/Sage-DexMan（来源：官方仓库，非论文正文）”
- **links.site** — “https://sage-physicalai.github.io/sage-dexman.github.io/（来源：官方项目页，非论文正文）”
- **decision** — “「注」收录：具名模型 Sage-DexMan，有完整架构（四模态共享生成专家 + 物理链一致性约束）、4B 主干与 Bench2Dex 53.2% SR / 真机 62.5% SR 成绩；非纯方法改进、非综述/benchmark/数据集。”

### SageVLA-A2（`sagevla-a2`）

- 论文：https://arxiv.org/abs/2612.06090
- 机构 / 发布：Physical Intelligence Team · Shanghai AI Laboratory · 2026-12
- 框架：Qwen3.5-4B 预训练 VLM，单一自回归主干统一建模长视觉历史、文本推理、未来图像与离散动作 token + 轻量流匹配动作专家（825M，MoT），读取 VLM 全注意力 K/V，50 步连续动作 chunk；FAST 离散 action token 为另一路输出
- 参数量：Qwen3.5-4B 主干 + 825M 动作专家　速度：未公开　训练数据：9 源 2.1M episodes / 约 18,000 小时 / 1.7B 帧机器人数据 + 约 3M 多模态 QA；机器人:多模态 7:1 混采
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 CC BY-NC-SA 4.0（官方仓库）
- 来源：<https://arxiv.org/abs/2612.06090> · <https://github.com/Sage-PhysicalAI/SageVLA-A-series>

正文核对：
- **released** — “arXiv:2612.06090v1 [cs.RO] 03 Dec 2026”
- **framework.backbone** — “We initialize the backbone from the pretrained Qwen3.5-4B and initialize the action expert at random.”
- **framework.actionHead** — “we attach a lightweight flow-matching decoder v_phi following InternVLA-A1.5 ( Ma et al., 2026 ) to output smooth, low-latency continuous actions on real robots”
- **framework.architecture** — “Within one autoregressive vision-language backbone, SageVLA-A2 models long visual history, multimodal embodied reasoning, and discrete actions in a shared token space”
- **framework.architecture** — “By mixing both orders under a single next-token objective, the VLM internalizes both inverse subgoal planning and forward consequence prediction”
- **framework.params** — “We initialize the backbone from the pretrained Qwen3.5-4B and initialize the action expert at random.”
- **framework.params** — “Action expert 825M”
- **training.data** — “Across nine sources, the robot corpus contains 2.1M episodes spanning approximately 18,000 hours and 1.7B frames.”
- **training.compute** — “Training steps 260,000”
- **perf.controlHz** — “「注」正文与官方仓库/项目页均未给闭环控制频率，仅给每 action chunk 延迟，controlHz 写未公开”
- **hzNote** — “Skipping text generation lets the policy output actions sooner, reducing latency from 764.5 ms to 128.6 ms per chunk.”
- **hzNote** — “「注」项目页 30 Hz 是 InternVLA-real 视频采集帧率，不是闭环控制频率”
- **benchmark** — “SageVLA-A2 68.82 / 77.66 52.33 / 59.16 76.67 / 87.67”
- **benchmark** — “SageVLA-A2 20.78 / 27.94 27.42 / 34.27 23.75 / 37.78 58.67 / 58.99 2.00 / 2.57 26.52 / 32.31”
- **benchmark** — “SageVLA-A2 36.6 / 66.6 2.5 / 22.8 26.4 / 53.5”
- **benchmark** — “Removing text reasoning hurts target picking (85.7% to 47.6%), cup stacking (85.0% to 68.3%), and especially sandwich assembly (70.0% to 10.0%)”
- **benchmark** — “Conversely, skipping text generation slightly improves pouring (82.2% to 91.1%)”
- **benchmark** — “The advantage is most evident in cable untangling , where SageVLA-A2 achieves a substantially higher success rate (80.0% vs. 46.7%) while solving the task markedly faster.”
- **benchmark** — “On MOF reaction setup , SageVLA-A2 similarly leads in both overall completion (70.0% vs. 60.0%) and stage progress”
- **weights** — “HF 模型页 InternRobotics/SageVLA-A2-base 公开 model.safetensors 权重（cc-by-nc-sa-4.0），官方集合 InternRobotics/sagevla-a2 含各微调 checkpoint（来源：官方仓库，非论文正文）”
- **code** — “官方仓库 Sage-PhysicalAI/SageVLA-A-series 公开预训练、微调、推理与真机部署代码；RoboDojo/X2Real/WET-OP 评测脚本仍标 coming soon，判 open（来源：官方仓库，非论文正文）”
- **data** — “「注」预训练沿用 InternData-A1/AgiBotWorld/DROID 等既有数据集并新增 InternVLA-real，未见发布新数据集，判 unknown”
- **released** — “「注」与库内 sagevla-d0 同为 Shanghai AI Laboratory Physical Intelligence Team 的 SageVLA 系列；D0（2612.02556）是双系统灵巧操作分支，A2 是统一自回归 A 系列后续，本条按新条目入库”
- **released** — “「注」用户给出的题名含 “Action Generation”，论文与官方仓库实际题名为 “Unified Autoregressive Reasoning””

### SageVLA-D0（`sagevla-d0`）

- 论文：https://arxiv.org/abs/2612.02556
- 机构 / 发布：Physical Intelligence Team · Shanghai AI Laboratory · 2026-12
- 框架：System 1 初始化自 InternVLA-A1.5（VLM 主干 + 动作专家，流匹配/token/潜在 foresight 多目标）；System 0 复用其动作专家主干与流时间投影 + System 1 输出 50 步 98 维手臂+手动作；System 0 以条件流匹配（2 步 Euler）预测 50 步末端位姿与 6D 腕力，位置控制器 120 Hz
- 参数量：未公开　速度：40 Hz　训练数据：System 1：19 个数据集约 1.19B 帧 / 12,016 小时 + 9.58M 视觉语言对话；System 0：RH20T/FMB/ManuFacet 位姿-力矩序列
- 开源：权重 partial / 代码 open / 数据 未公开 / 许可 CC BY-NC-SA 4.0（官方仓库）
- 来源：<https://arxiv.org/abs/2612.02556> · <https://github.com/Sage-PhysicalAI/SageVLA-D0>

正文核对：
- **framework.backbone** — “We initialize System 1 from InternVLA-A1.5 ( Ma et al., 2026 ) and continue pretraining it on human and robot manipulation data alongside vision–language examples.”
- **framework.actionHead** — “System 0 jointly models future end-effector poses and 6D wrist wrenches through conditional flow matching.”
- **framework.architecture** — “We adopt a two-stage pretraining paradigm: System 1 learns coordinated arm–hand planning from human and robot trajectories with vision–language data”
- **framework.params** — “「注」正文未给模型参数量，framework.params 写未公开”
- **perf.controlHz** — “At deployment, System 1 plans at 10 Hz, while System 0 refines arm motion at 40 Hz using fresh physical feedback without repeated VLM inference.”
- **hzNote** — “In independent benchmarks on an RTX 5090, these optimizations reduced System 1 latency from 213.95 to 49.85 ms ( 4.29x ) and System 0 latency from 37.44 to 6.68 ms ( 5.60x )”
- **benchmark** — “Its mean success of 85.71% exceeds pi_0.5 , the runner-up, by 32.38 percentage points.”
- **benchmark** — “In simulation, standalone System 1 achieves 66.18% on DexJoCo, leading evaluated policies without tactile input, 53.79% on the 19-task DexVerse benchmark”
- **benchmark** — “and 33.6% stable success on Bench2Dex.”
- **code** — “官方仓库 Sage-PhysicalAI/SageVLA-D0 公开训练、评估与真机部署代码，CC BY-NC-SA 4.0（来源：官方仓库，非论文正文）”
- **weights** — “官方仓库 Sage-PhysicalAI/SageVLA-D0 与 HF 集合 InternRobotics/sagevla-d0 放出 System 1 的 Base/DexJoCo/DexVerse checkpoint，System 0 见部署指南，判 partial（来源：官方仓库，非论文正文）”
- **data** — “「注」预训练 19 数据集/约 12,016 小时语料未见发布，判 unknown”

### SAM-WM（`sam-wm`）

- 论文：https://arxiv.org/abs/2612.01651
- 机构 / 发布：CNR-ISTI / University of Pisa · 2026-12
- 框架：冻结 SAM3 图像骨干（840.4M 参数、1024 维特征、224×224 输入），不微调 + 无端到端动作头；动作由 CEM MPC 轨迹优化给出，动作向量经 MLP + AdaLN 注入 transition Transformer
- 参数量：SAM3 骨干 840.4M；transition Transformer 约 10M（6 层、16 头）；动作注入 AdaLN　速度：未公开　训练数据：四个环境的无标注离线轨迹（Two-Room / Reacher / Push-T / OGBench-Cube），沿用 LeWM 专家数据集；掩码阈值按各环境 500 集验证集标定
- 开源：权重 未公开 / 代码 open / 数据 partial / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.01651> · <https://github.com/lorebianchi98/SAM-WM>

正文核对：
- **name** — “we introduce SAM-WM, an action-conditioned world model that replaces goal images with language-grounded destination masks.”
- **framework.backbone** — “For the visual encoder operatornameenc_phi , we use the frozen SAM3 image backbone to project raw observations o_t into dense spatial token grids”
- **framework.backbone** — “our framework builds on SAM 3, which features a substantially larger parameter count (840.4M vs. 22.1M)”
- **framework.actionHead** — “Robotic actions are mapped to the latent space via a Multi-Layer Perceptron (MLP) and integrated dynamically into the transformer blocks using Adaptive Layer Normalization (AdaLN)”
- **framework.architecture** — “uses an identical architecture: a standard Transformer network consisting of 6 layers and 16 attention heads, totaling approximately 10M parameters.”
- **framework.params** — “a standard Transformer network consisting of 6 layers and 16 attention heads, totaling approximately 10M parameters.”
- **perf.benchmark** — “Finally, powered by SAM3 representations, SAM-WM nearly matches the Oracle Planner across all benchmarks (within 1--2% ), reaching 74% on Two-Room and 83% on Push-T.”
- **perf.benchmark** — “SAM-WM (Ours) Masks 74 +- 2 61 +- 2 83 +- 2 64 +- 2（来源：官方仓库，非论文正文）”
- **hzNote** — “「注」正文没有闭环控制频率（Hz）；Appendix B 只给平均规划耗时并明确提到 substantial computational latency，controlHz 记为未公开”
- **openness.code** — “SAM-WM extends the stable-worldmodel project by adding action-conditioned transition-model training over frozen Segment Anything 3 (SAM3) features.（来源：官方仓库，非论文正文）”
- **openness.data** — “We use the same expert datasets as LeWorldModel. You can obtain them from the Hugging Face collection:（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方仓库与 Hugging Face 均未找到 SAM-WM 训练好的 checkpoint，仓库只给训练/评测脚本与配置，权重记为未见公开”
- **openness.license** — “「注」官方仓库无 LICENSE 文件（GitHub API license 为 null），论文为 CC BY 4.0，代码许可未公开”

### SANA-Robot（`sana-robot`）

- 论文：https://arxiv.org/abs/2611.28943
- 机构 / 发布：NVIDIA · 2026-11
- 框架：Sana-Video 2 混合线性扩散 Transformer（8 组 GDN 线性注意力 + softmax 交替） + 同一扩散 Transformer 联合生成未来视频与动作，按动作块自回归写入记忆
- 参数量：4.5B（SANA-Robot-AR）　速度：30 Hz　训练数据：23.8K 原始小时 → 19.4K 过滤小时、1.33 亿训练 chunk（真机遥操作 + 人类视频 + 仿真）
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 CC BY-NC-ND 4.0
- 来源：<https://arxiv.org/abs/2611.28943> · <https://github.com/NVlabs/Sana/tree/robot>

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
- **openness.code** — “「注」官方 SANA 仓库 README 记 [2026/11] SANA-Robot 4.5B World Action Model with Hybrid Memory is released... Finetuning and inference code and checkpoints are available，代码在 NVlabs/Sana 的 robot 分支（来源：官方仓库，非论文正文）”
- **links.hf** — “「注」权重发布在 HF collection Efficient-Large-Model/sana-robot（含 SANA-Robot-AR-Pretrain）（来源：官方仓库，非论文正文）”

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

### ScaleMore（`scalemore`）

- 论文：https://arxiv.org/abs/2612.22658
- 机构 / 发布：The Hong Kong Polytechnic University (vLAR Group) / Astribot · 2026-12
- 框架：冻结 3D 基础模型 DVLT（12 步 recurrent，768 维 patch 特征）；PaliGemma VLM（π0.5 初始化）提供视觉-语言上下文；运动/动作专家均为 18 层 Transformer，隐宽分别 2816（2.8B）与 1024 + 运动专家与动作专家共享 Transformer 架构、不同参数，以 flow matching 分别预测未来物体运动 token 与动作块；两专家经双向注意力交互；动作专家由 π0.5 初始化，RoboTwin 预测 50 步动作块并执行前 20 步后重规划，LIBERO 预测 10 步并执行整块
- 参数量：未公开　速度：未公开　训练数据：预训练语料 548.6K 条操作轨迹、14 个子集（EgoDex、Xperience、DROID、HD-EPIC、HOI4D、TACO、HOT3D、AgiBot、Bridge、RoboMIND、RoboTwin、LIBERO、RoboCasa 等）；下游 RoboTwin 50 任务×50 演示、LIBERO 1,693 演示、RoboCasa24 24 任务×50 演示、真机 4 任务×400 演示
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可（论文）；官方项目页未声明代码/权重许可
- 来源：<https://arxiv.org/abs/2612.22658>

正文核对：
- **released** — “arXiv:2612.22658v1 [cs.RO] 14 Dec 2026”
- **org** — “Affiliation: vLAR Group, The Hong Kong Polytechnic University”
- **org** — “Affiliation: Astribot”
- **family** — “「注」ScaleMore 以物体中心 3D 运动潜变量为未来预测目标并与动作专家联合建模，属 WAM；动作专家初始化自 π0.5。”
- **framework.backbone** — “Adopting the recurrent DVLT framework [ 10 ] , we freeze the pretrained backbone”
- **framework.backbone** — “the motion and action experts share the same Transformer architecture with different parameters and hidden widths of 2816 and 1024”
- **framework.backbone** — “conditioning on the flow timestep tau and the vision-language context boldsymbolc from the PaliGemma VLM backbone”
- **framework.actionHead** — “Following pi_0.5 [ 7 ] , both experts operate within a flow-matching framework”
- **framework.actionHead** — “the two experts interact across all 18 Transformer blocks via bidirectional attention over boldsymbolc and concatenated motion-action tokens”
- **framework.actionHead** — “At inference time, the policy predicts an action chunk of 50 steps and executes the first 20 steps before replanning.”
- **framework.architecture** — “Our ScaleMore comprises three learning stages.”
- **framework.architecture** — “we train a motion tokenizer to convert raw manipulation videos into spatiotemporal and object-centric motion representations”
- **framework.architecture** — “with this tokenizer frozen, we scale up a motion expert across multi-source videos to forecast future object motion latents from initial visual and language cues”
- **framework.architecture** — “Lastly, we jointly post-train the motion expert with an action expert, so they can inform each other and benefit downstream manipulation”
- **framework.params** — “we adopt the 2.8B version in main experiments.”
- **framework.params** — “2.8B 2848.6 2816 11264”
- **framework.params** — “「注」运动专家默认 2.8B（Table 18 记 2848.6M）；动作专家与 PaliGemma VLM 初始化自 π0.5，tokenizer 另计，总参数量正文未公开。”
- **training.data** — “we pretrain boldsymbolmathcalG_M on a curated dataset comprising over 548.6K manipulation trajectories from human demonstrations”
- **training.data** — “we post-train a single model on 1,693 filtered demonstrations pooled from all four suites”
- **training.data** — “We follow Cosmos Policy [ 30 ] to conduct post-training using our pretrained model on 50 demonstrations per task across 24 tasks”
- **training.data** — “For each task, we collect 400 demonstrations for post-training and conduct 24 evaluation trials covering multiple task variations.”
- **training.data** — “We post-train the model on 50 demonstrations per task and evaluate it across 100 trials per task under the standard clean environment configuration.”
- **training.data** — “Table 7 summarizes the 14 source subsets in our motion corpus, covering human demonstrations, real-world robot trajectories, and simulated rollouts.”
- **training.compute** — “「注」正文未报总训练算力或 GPU 型号；只报单张 A800 的推理延迟，training.compute 记未公开。”
- **perf.latencyMs** — “The 2.8B configuration generates a 50-step action chunk in 210.8 ms on average, compared with 86.7 ms for pi_0.5 .”
- **perf.hzNote** — “「注」正文未报闭环控制频率；单张 A800、batch=1、3 相机、10 步去噪下，2.8B 配置生成 50 步动作块平均 210.8 ms（π0.5 为 86.7 ms）；RoboTwin/RoboCasa/真机执行前 20 步后重规划，LIBERO 执行整块，均未给控制频率。”
- **perf.benchmark** — “For the in-domain evaluation, ScaleMore reaches 86.68%, outperforming the best baselines by around 2%.”
- **perf.benchmark** — “The advantage is more pronounced in the out-of-domain setting, where ScaleMore achieves 61.24% compared with 46.00% for pi_0.5 and 41.80% for 4D-WAM”
- **perf.benchmark** — “leading to a significant improvement in success rate from 61.65% to 73.96% on average.”
- **perf.benchmark** — “ScaleMore (Ours) 98.8 90.0”
- **perf.benchmark** — “where ScaleMore achieves a 90.0% success rate, surpassing the best baseline by a large margin.”
- **perf.benchmark** — “ScaleMore establishes a new state-of-the-art success rate of 70.7% on RoboCasa24, outperforming the best VLA baseline at 54.0% and the WAM baseline at 67.1% by clear margins.”
- **perf.benchmark** — “mean 11.46 45.83 62.50”
- **perf.benchmark** — “ScaleMore (2.8B) 0.0745 0.1153”
- **perf.benchmark** — “ScaleMore (2.8B) 0.0883 0.1164”
- **openness.code** — “Code (Coming Soon)（来源：官方项目页，非论文正文）”
- **openness.weights** — “「注」2026-12-18 检索：项目页标注 Code (Coming Soon)，vLAR-group GitHub 与 Hugging Face 均未见 ScaleMore 仓库/权重，weights 记 unknown。”
- **openness.data** — “「注」预训练语料来自 14 个公开/第三方数据集，下游为公开仿真基准与自采真机演示；作者未发布数据包，data 记 unknown。”
- **openness.license** — “「注」论文为 arXiv 永久非独占许可；官方项目页未声明代码/权重许可。”
- **links.site** — “https://vlar-group.github.io/ScaleMore.html（来源：官方项目页，非论文正文）”
- **decision** — “「注」收录：具名系统 ScaleMore，摘要 we introduce ScaleMore, a new framework 并描述自身三阶段架构（运动 tokenizer+运动专家+动作专家）与 RoboTwin/LIBERO/RoboCasa/真机成绩及缩放律；非纯加模块论文。”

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

### SeeBFM（`seebfm`）

- 论文：https://arxiv.org/abs/2612.20633
- 机构 / 发布：TU Darmstadt (IAS) / VinUni (CAIR) / UC San Diego 等 · 2026-12
- 框架：BFM-Zero 行为基座（前向-后向表示：actor π_z + 前向网络 F + 后向网络 B，嵌入 256 维）继续在配地形动作上训练；actor/F/运动判别器/critic 各加独立局部高度扫描编码器（每网格一个 CNN，输出 2×64→128 维），以零初始化投影 W 注入首 block 输出；任务编码器 B 只看本体状态 + actor π_z 输出 29 维关节角偏移（[-1,1]^29，相对默认姿态），评测时取无噪声均值 μ(o,σ,z)；深度学生用 512 单元 GRU + 卷积编码器从头/躯干深度图估计 598 点高度扫描，actor 保持冻结
- 参数量：未公开　速度：50 Hz　训练数据：G1 语料 379.2 h 动作（含 77.7 h 地形），训练用 375.4 h；从 BFM-Zero 训练 checkpoint 继续训练，3 个 seed 各 28.8M 环境步；深度扫描估计器用 20.5M 帧教师数据
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv perpetual non-exclusive license（论文）
- 来源：<https://arxiv.org/abs/2612.20633>

正文核对：
- **released** — “arXiv:2612.20633v1 [cs.RO] 13 Dec 2026”
- **framework.architecture** — “We introduce SeeBFM, a behavior foundation model for humanoid whole-body control. We fine-tune BFM-Zero on motions paired with terrain.”
- **framework.architecture** — “A local height scan lets the policy adjust its gait, while the task encoder uses only body states.”
- **framework.architecture** — “The teacher reads 598 simulator heights up to 1.6 m ahead, 0.8 m behind, and 0.6 m to either side.”
- **framework.architecture** — “We test both controllers on a simulated Unitree G1 with six reward prompts computed before fine-tuning.”
- **framework.backbone** — “In SeeBFM, the backward network embeds body states alone. The forward network uses a scan to predict which states the robot will visit after an action”
- **framework.backbone** — “Instead, we add the scan to the output of the first block phi .”
- **framework.backbone** — “The actor, F , the motion discriminator D , and the critics Q_D and Q_R each have a separate encoder.”
- **framework.backbone** — “Each encoder e uses one convolutional network per grid. We batch-normalize heights and map the two 64 -dimensional outputs to 128 features.”
- **framework.actionHead** — “Each component of ain[-1,1]^29 sets a joint-angle offset from the default pose. At evaluation we use the noise-free action mu(o,sigma,z) .”
- **framework.actionHead** — “The student uses the same actor with a recurrent estimate hatsigma=f(d,o) from head and torso depth images d and body observations.”
- **framework.actionHead** — “A 512 -unit gated recurrent unit combines image features, the partial scan, its mask, and proprioceptive history.”
- **framework.params** — “The forward and backward networks map their inputs to mathbbR^256 .”
- **framework.params** — “「注」正文未给总参数量（仅报 B/F 256 维嵌入、每网格扫描编码器 2×64→128 维、深度估计器 512 单元 GRU），params 写未公开”
- **perf.controlHz** — “We simulate at 200 Hz and act at 50 Hz with Gaussian noise (standard deviation 0.05 ) before clipping.”
- **hzNote** — “「注」50 Hz 为 Isaac Lab 训练与评测共用的动作频率；200 Hz 为仿真步长，正文未另给推理/闭环频率”
- **benchmark** — “With training perturbations enabled, SeeBFM completes 48.1% of stair ascents and BFM-Zero completes none.”
- **benchmark** — “SeeBFM completes 326 of 678 stair ascents ( 48.1% ) and crosses 190 of 720 box fields ( 26.4% ). BFM-Zero completes none of 226 ascents or 240 box fields.”
- **benchmark** — “Across seeds, crossing rates range from 47.3 to 60.6% on ascents, 32.9 to 49.6% on boxes, and 64.0 to 73.8% on descents.”
- **benchmark** — “substituting a level scan cuts the ascent rate from 54.4% to 4.0% . The robot falls in the remaining 96.0% of attempts.”
- **benchmark** — “None of the three policies trained on terrain without a scan completes an ascent (Table I , bottom).”
- **benchmark** — “With perturbations and six rewards pooled, the student completes 45% of ascents and its teacher completes 47% . On boxes, the rates are 32% and 40% .”
- **benchmark** — “On descents, similar crossing rates ( 70% and 74% ) conceal a large difference in falls ( 28% and 4% ).”
- **benchmark** — “The fast walk still completes all 114 ascents.”
- **benchmark** — “At the slower target of 0.3 m/s, SeeBFM completes 29 of 109 and stops short in the other 80 .”
- **benchmark** — “On ascending stairs, SeeBFM falls less often ( 30% versus 77% ) but ends farther from the target ( 115 versus 78 mm).”
- **benchmark** — “median pelvis-relative error on flat ground rises from 59 mm for BFM-Zero to 79 mm for SeeBFM”
- **benchmark** — “On flat ground, motion retrieval passes 7 of 11 commands, compared with 2 for a single prompt (Table VI ).”
- **benchmark** — “On the 125 requests used to tune retrieval, the system chooses and executes the correct response in 73% of flat-ground trials and 53% on both ascending stairs and boxes.”
- **trainingData** — “Our G1 corpus contains 379.2 h of motion, including 77.7 h on terrain. We use 375.4 h for training.”
- **trainingData** — “We collect 20.5 million frames from one teacher (seed 4728 , Fig. 6 ).”
- **compute** — “Each of three seeds takes 28.8 million environment steps, about 13 h on one H100.”
- **compute** — “Each Isaac Lab run uses 4,096 robots.”
- **weights** — “「注」论文正文与项目页均未见 SeeBFM 权重发布入口；论文仅加载 BFM-Zero 预训练 checkpoint，未见 SeeBFM 官方 HF/仓库，判 unknown”
- **code** — “「注」论文正文与项目页（capfab.github.io/seebfm-media）均未给出 SeeBFM 官方代码仓库；外部检索仅见项目媒体仓库 capfab/seebfm-media，判 unknown”
- **data** — “「注」正文训练语料由 LAFAN1/BONES-SEED/AMASS 等公开数据重定向组成，未见 SeeBFM 自有数据发布入口，判 unknown”

### SID-VLN（`sid-vln`）

- 论文：https://arxiv.org/abs/2509.24910
- 机构 / 发布：OpenGVLab（上海 AI Lab）等 · 2025-09
- 框架：导航 agent 用 DUET（LXMERT 初始化）；视觉编码器 DINOv2 + SigLIP（对齐 OpenVLA 的做法） + 输出离散动作/航点；迁移到连续环境时按 VLN-CE 把 DUET 的离散轨迹转成连续轨迹再训 StreamVLN
- 参数量：未公开　速度：未公开　训练数据：SID-46M：860 个场景、46,534,355 条语言-目标轨迹（约 20x 放大）；agent 从零预训练 124k 迭代、batch 1024、lr 1e-5
- 开源：权重 open / 代码 open / 数据 partial / 许可 未公开
- 来源：<https://arxiv.org/abs/2509.24910> · <https://github.com/OpenGVLab/SID-VLN>

正文核对：
- **backbone** — “We utilize the DUET [ 11 ] , a widely used navigation model as the agent, which is pretrained from scratch and finetuned on the d”
- **backbone** — “We utilize Dinov2 [ 40 ] and SigLIP [ 73 ] as vision encoders”
- **architecture** — “a simple but effective augmentation method that leverages Vision-Language Models (VLMs) to generate detailed captions as instructions, producing over 46M language-goal trajectories”
- **trainingData** — “We use the weights of LXMERT [ 49 ] to initialize DUET, pretrain the agent from scratch for 124k iterations with a batch size of 1024 at a learning rate of 1x 10^-5”
- **benchmark** — “It notably achieves a 50.9% success rate on the unseen validation splits of SOON, surpassing prior leading approaches by a margin of 13.9%”
- **benchmark** — “SID (Ours) 33.3 60.3 50.9 38.4 6.9 36.4 54.0 47.7 35.2 8.3”
- **benchmark** — “SID (Ours) 20.8 63.5 59.4 46.0 38.5 29.7 20.2 65.5 60.4 45.9 36.6”
- **benchmark** — “the navigation agent trained on SID-VLN data notably achieves a 76% success rate on the transferred objectnav validation unseen set”
- **weights** — “We release our final pretrained model and available data [here](https://huggingface.co/datasets/SongzeLi/SID-VLN/tree/main)（来源：官方仓库，非论文正文）”

### Σ-0（`sigma-0`）

- 论文：https://arxiv.org/abs/2612.18396
- 机构 / 发布：上海交通大学 / 北京航空航天大学 / 北京中关村学院 / 密歇根大学 · 2026-12
- 框架：冻结 V-JEPA 2.1 视觉编码器提取当前 RGB 特征 + ACT 式条件变分 Transformer 结合当前几何状态预测 chunk（推理时 latent 置零）；执行端为一次性微调的 ScaleBFM 全身控制器（四参考接口）+ 指尖手部 IK + 策略从当前 RGB 与 achieved geometry 状态预测 100 步几何 chunk（头/根/双腕位姿 + 双手十指尖腕局部坐标），在 30 Hz 下由固定 ScaleBFM 控制器跟踪体参考、手部 IK 跟踪指尖（Inspire 6 命令→12 关节；Dex3 三指）；进度感知连续 chunk 执行（延迟裁剪、跨块混合、进度不足时延长执行比例）
- 参数量：未公开　速度：30 Hz　训练数据：8 个真机 Unitree G1 全身灵巧任务、5 个示教源（SONIC、ScaleBridge、人类 Vision Pro 捕获、ω-HOME、Unitree G1 Dex3 Pouring）、2 种手型；本地每任务 D_0=50 SONIC、D_1=+100 人类、D_2=+50 ScaleBridge（200 episodes）；公开数据零样本任务 168–280 train episodes
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license（论文）
- 来源：<https://arxiv.org/abs/2612.18396> · <https://github.com/shengyin1224/sigma0-humanoid>

正文核对：
- **released** — “arXiv:2612.18396v1 [cs.RO] 11 Dec 2026”
- **org** — “Affiliation: Shanghai Jiao Tong University Beihang University”
- **org** — “Affiliation: Beijing Zhongguancun Academy University of Michigan”
- **family** — “「注」具名人形全身操作策略 Σ-0，从 RGB+几何状态预测全身几何 chunk 并闭环执行；按站内人形全身策略口径（SONIC/EgoHumanoid/WholeBodyVLA）归 VLA”
- **decision** — “「注」收录：具名策略系统 Σ-0，有自身架构（achieved geometry 共享动作空间、V-JEPA 2.1+ACT 策略、几何监督、固定控制器+手 IK、进度感知 chunk 执行）与多组真机成绩；非纯训练技巧”
- **framework.architecture** — “To address this limitation, we present Sigma -0, which learns from achieved geometry: head, root, and wrist poses and ten fingertip positions”
- **framework.architecture** — “Stage 2: an ACT-style policy with a frozen V-JEPA encoder predicts a 100-step geometric chunk from the current head image and geometric state.”
- **framework.architecture** — “Chunk replacement is deferred until played time reaches a minimum execution fraction”
- **framework.architecture** — “When replacement is permitted, we discard the new chunk’s stale prefix via observation timestamps”
- **framework.architecture** — “Geometry supervision affects only training, not outputs or deployment (ablated in Sec. 4.4 ).”
- **framework.backbone** — “a frozen V-JEPA 2.1 encoder [ 35 ] extracts features from the current RGB frame I_t , and an ACT-style conditional variational Transformer [ 36 ] combines them with r_t”
- **framework.backbone** — “We fine-tune it once on task-agnostic real-robot UnifoLM teleoperation data [ 6 ] (disjoint from our evaluation tasks) to obtain our deployment controller (fine-tuned ScaleBFM)”
- **framework.backbone** — “Policies predict 100-step chunks at 30 Hz; our fine-tuned ScaleBFM controller tracks the body references, and hand IK tracks the fingertips (Sec. 3.3 ).”
- **framework.actionHead** — “At deployment, a high-level policy (brain) pi predicts a chunk widehatr_t+1:t+H ( H=100 , ~ 3.3 s at 30 Hz) from I_t and r_t”
- **framework.actionHead** — “For the five-finger Inspire hands, six commands uin[0,1]^6 map through a coupling g to twelve joints and through forward kinematics F to five fingertips.”
- **framework.actionHead** — “For training-free, low-latency execution that directly matches the supervised fingertip geometry, we solve hand IK in actuator space.”
- **framework.actionHead** — “Chunk replacement is deferred until played time reaches a minimum execution fraction”
- **framework.params** — “「注」正文未报告策略/编码器/控制器参数量；策略为冻结 V-JEPA 2.1 编码器 + ACT 式 CVA Transformer，执行端为微调 ScaleBFM + 手 IK；params 记未公开”
- **training.data** — “We evaluate data pooling, zero-shot public-data transfer, and component ablations across 8 real-world whole-body dexterous tasks”
- **training.data** — “5 demonstration sources (SONIC, ScaleBridge, human capture, and two public datasets), and 2 hand morphologies on a Unitree G1”
- **training.data** — “For each local task, we start with 50 SONIC episodes ( D_0 , 50 total), add 100 human demonstrations ( D_1 , 150 total)”
- **training.data** — “and add 50 ScaleBridge episodes ( D_2 , 200 total; Table 2 ).”
- **training.data** — “Public sources are omega -HOME [ 5 ] and Unitree’s G1 Dex3 Pouring dataset [ 37 ].”
- **training.compute** — “「注」正文未报告训练 GPU 型号/数量与训练步数；ScaleBFM 在任务无关 UnifoLM 遥操作数据上微调一次”
- **training.compute** — “train/val episodes: 280/31 for Pour Water , 180/20 for Classify Staplers , 168/19 for Wipe Table , 184/20 for Grab Fruit Bucket , and 180/20 for Move Table”
- **perf.controlHz** — “Policies predict 100-step chunks at 30 Hz; our fine-tuned ScaleBFM controller tracks the body references, and hand IK tracks the fingertips (Sec. 3.3 ).”
- **perf.hzNote** — “「注」30 Hz 为动作块执行/策略预测频率（H=100 步 ≈ 3.3 s）；进度感知连续执行按时间戳裁前缀并跨块混合，进度不足时延长执行；正文未给推理延迟或固定重规划频率”
- **perf.hzNote** — “At deployment, a high-level policy (brain) pi predicts a chunk widehatr_t+1:t+H ( H=100 , ~ 3.3 s at 30 Hz)”
- **perf.benchmarks[0]** — “On three local G1 tasks, adding human demonstrations and a second teleoperation source raises mean success from 53.3% to 83.3% in distribution”
- **perf.benchmarks[0]** — “and from 8.3% to 61.7% on objects unseen in the initial teleoperation pool.”
- **perf.benchmarks[0]** — “Sigma -0 (ours) 30 45 90 90 90 100 40 50 60 53.3 61.7 83.3”
- **perf.benchmarks[0]** — “Sigma -0 (ours) 0 45 70 25 55 65 0 25 50 8.3 41.7 61.7”
- **perf.benchmarks[0]** — “Each entry uses 20 trials; Avg. is the unweighted mean over tasks.”
- **perf.benchmarks[1]** — “Policies trained entirely on public demonstrations achieve 65–100% success across five evaluated tasks, including the first stage of a longer sorting sequence.”
- **perf.benchmarks[1]** — “On Wipe Table , Grab Fruit Bucket , and Move Table , Sigma -0 reaches 100%, 65%, and 70% vs. 20%, 30%, and 40% for SONIC-native (mean: 76.3% vs. 22.5%).”
- **perf.benchmarks[1]** — “For Pour Water, we map the three Dex3 fingertips (thumb, index, middle) into the five-finger interface and execute with Dex3 hands, achieving 65% success on a second hand design.”
- **perf.benchmarks[1]** — “Sigma -0 reaches 70% vs. 0% for SONIC-native.”
- **perf.benchmarks[2]** — “Fine-tuned ScaleBFM (default) w/o chunk continuity 50 70 60.0 w/ chunk continuity ( Sigma -0) 90 100 95.0”
- **perf.benchmarks[2]** — “Same D_2 Sigma -0 policy and fixed chunk-continuity parameters executed without retraining on two ScaleBFM trackers with distinct fine-tuning recipes (20 trials/cell).”
- **perf.benchmarks[3]** — “tabletop bottle grasping drops from 90% to 70%, while whole-body basket and bag collapse to 10% and 0%.”
- **perf.benchmarks[3]** — “cutting success to 20%, 20%, and 0%”
- **perf.benchmarks[3]** — “cutting success to 50%, 40%, and 40%”
- **perf.benchmarks[3]** — “bottle drops from 90% to 50%, basket from 100% to 70%”
- **perf.benchmarks[3]** — “and bag from 60% to 50%.”
- **openness.weights** — “「注」项目页所链仓库 shengyin1224/sigma0-humanoid 仅含项目页文件，无权重；HF 无官方模型；weights 记 unknown（未见公开）”
- **openness.code** — “「注」官方仓库仅含 index.html/app.js/styles.css/assets 项目页文件，无训练/推理代码；code 记 unknown（未见公开）”
- **openness.data** — “「注」自采本地示教与人类捕获数据未发布；ω-HOME、Unitree G1 Dex3 Pouring 为第三方公开数据集；data 记 unknown（未见公开）”
- **openness.code** — “官方仓库 shengyin1224/sigma0-humanoid 仅项目页文件（index.html/app.js/styles.css/assets），无代码或权重（来源：官方仓库，非论文正文）”
- **openness.license** — “License: arXiv.org perpetual non-exclusive license”
- **links.site** — “Project page: https://shengyin1224.github.io/sigma0-humanoid/”

### Σ_0（`sigma-0-loco-manipulation`）

- 论文：https://arxiv.org/abs/2612.23701
- 机构 / 发布：哈尔滨工业大学（深圳） · 2026-12
- 框架：Interaction Expert 初始化自 Qwen3-VL-2B（在 EgoDex 上学 48 维手部动作的 FAST token 自回归预测）；Motion Expert 为 motion DiT（冻结 DINOv2 特征 + 指令条件，flow matching 联合重建 6 帧 + 预测 5 帧 119 维全身运动，一步 Euler 提特征）；DINOv2 冻结 + 双先验引导 Action Expert：6 层 Transformer，动作 token 与本体状态 token 先自注意力，再依次 cross-attend 交互表示 Z_V 与运动表示 Z_M（proprioception-conditioned serial cross-attention），AdaLN + 门控残差；conditional flow matching 预测 78 维动作块（64 维 SONIC 运动 latent + 14 维手关节，pad 到 80），推理时每块只提一次先验表示并复用
- 参数量：未公开　速度：未公开　训练数据：人类先验：Interaction 用 EgoDex（3D 腕/指尖轨迹 → 48 维手动作）；Motion 用 EgoSuite + Ego-Exo4D-HM（119 维 12 关节骨骼）；机器人：UnifoLM-WBT 遥操数据联合后训练，再每任务微调（SIMPLE 100 条/任务；真机 4 任务各 100 条；数据效率实验 10/25/50/100 条）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可（论文）
- 来源：<https://arxiv.org/abs/2612.23701>

正文核对：
- **released** — “arXiv:2612.23701v1 [cs.RO] 15 Dec 2026”
- **org** — “Harbin Institute of Technology, Shenzhen”
- **family** — “「注」Sigma_0 自述为 vision-language-action framework，三专家（Interaction/Motion/Action）输出机器人原生全身动作，归 VLA 而非 WAM（不预测视频）。”
- **framework.architecture** — “a vision-language-action framework that learns an interaction prior through hand-action prediction and a coordination prior by jointly reconstructing observed skeletal motion”
- **framework.architecture** — “the policy integrates both priors through proprioception-conditioned serial cross-attention, directly predicting robot-native body and hand actions”
- **framework.backbone** — “we use Qwen3-VL-2B [ 1 ] as the Interaction Expert and learn task-relevant visual-action representations from egocentric hand-manipulation data in EgoDex [ 21 ]”
- **framework.backbone** — “We pretrain a motion Transformer on EgoSuite [ 30 ] and Ego-Exo4D-HM [ 36 ] for whole-body coordination”
- **framework.backbone** — “it jointly denoises an 11-state motion window covering six observed and five future states.”
- **framework.actionHead** — “The Action Expert uses a six-layer Transformer.”
- **framework.actionHead** — “We formulate robot action-chunk prediction using conditional flow matching”
- **framework.actionHead** — “Following SONIC v1.1 [ 33 ] , each action comprises a 64-dimensional body-motion latent and 14 hand-joint targets”
- **framework.actionHead** — “The 78-dimensional actions are padded to 80 dimensions, with padding excluded from the loss.”
- **framework.params** — “Its enlarged Action Expert targets 880M parameters, the combined budget of Full’s Motion and Action Experts.”
- **framework.params** — “「注」正文只报 Interaction Expert 为 Qwen3-VL-2B、Motion + Action Experts 合计约 880M，未报含冻结 DINOv2 在内的总参数量；总参数记未公开。”
- **training.data** — “We pretrain a motion Transformer on EgoSuite [ 30 ] and Ego-Exo4D-HM [ 36 ] for whole-body coordination”
- **training.data** — “We post-train on UnifoLM-WBT teleoperation data [ 48 ] to jointly adapt”
- **training.data** — “We collect 100 teleoperated demonstrations per task and use the same data to fine-tune all methods.”
- **training.data** — “Each method is evaluated in 20 trials per task at each level, for a total of 360 trials.”
- **training.data** — “Each method is evaluated in 25 trials per task, totaling 100 trials.”
- **perf.controlHz** — “A pretrained whole-body controller executes 64-dimensional SONIC motion latents at 50 Hz; 14-dimensional hand-joint actions use a separate control interface.”
- **perf.benchmarks** — “Across six SIMPLE tasks, Sigma_0 achieves 92.8% success, surpassing the strongest baseline by 8.1 percentage points.”
- **perf.benchmarks** — “Sigma_0 achieves 92.8% overall success, exceeding the strongest baseline, OpenWAM- alpha (84.7%), by 8.1 percentage points.”
- **perf.benchmarks** — “Sigma_0 achieves the highest average success rate of 86.0%, exceeding the strongest baseline by 13.0 percentage points”
- **perf.benchmarks** — “Sigma_0 achieves 86.0% average success, exceeding the strongest baseline, Psi_0 (73.0%), by 13.0 percentage points and leading on all four tasks.”
- **perf.benchmarks** — “With ten demonstrations, Full achieves 83.3%, exceeding w/o both by 8.3 points and DreamZero (64.7%), both using 100”
- **perf.benchmarks** — “Sigma_0 achieves a mean success rate of 75.6% across the four conditions, compared with 60.0% without interaction pretraining”
- **openness.weights** — “「注」2026-12-18 检索论文正文、arXiv 页与 PDF、GitHub/HF：未见官方仓库、项目页或权重入口，正文未声明开源（仅引用 EgoDex/EgoSuite/Ego-Exo4D-HM/UnifoLM-WBT 等外部数据与 GR00T 仓库）；weights 判 unknown（未见公开）。”
- **openness.code** — “「注」正文与 arXiv 页均未给代码仓库链接，GitHub 检索 Sigma_0 / Sigma0 humanoid 未见官方仓库；code 判 unknown（未见公开）。”
- **openness.data** — “「注」正文未给数据发布入口；预训练用 EgoDex、EgoSuite、Ego-Exo4D-HM，机器人数据用 UnifoLM-WBT 与自采示范；data 判 unknown（未见公开）。”
- **openness.license** — “License: arXiv.org perpetual non-exclusive license”
- **decision** — “「注」收录：具名 VLA Sigma_0，有完整三专家架构（Qwen3-VL-2B 交互先验 + motion DiT 协调先验 + 6 层 Action Expert）、SIMPLE 92.8% / 真机 86.0% 等成绩；非纯方法改进。”
- **perf.benchmarks** — “55.6% without motion pretraining, and 48.1% without both.”

### SkilledVLA（`skilledvla`）

- 论文：https://arxiv.org/abs/2611.41634
- 机构 / 发布：Carnegie Mellon University / FieldAI / MIT · 2026-11
- 框架：预训练 GR00T VLA（VLM 主干 + 流匹配动作专家），用与 vanilla GR00T 相同的 checkpoint 微调 + 每臂两层 MLP 分类头（选经典技能或基础 VLA）+ 两层 MLP 目标头（9-D 目标：位置 + 两行旋转矩阵，masked L1）；基础 GR00T 头输出 16 步 delta 末端目标 chunk
- 参数量：未公开　速度：20 Hz　训练数据：每任务 50 条遥操作演示（45 条微调、5 条离线验证），仿真用 DexMimicGen 每任务 300 条生成演示；技能标签由人工借 VLM 辅助标注
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.41634>

正文核对：
- **name** — “We present SkilledVLA, a system that adds the ability to invoke classical skills directly into a VLA.”
- **framework.backbone** — “The first, vanilla GR00T, uses the same pretrained GR00T checkpoint used in SkilledVLA without the additional skill-related heads.”
- **framework.actionHead** — “adding two auxiliary outputs per arm: a classifier head, which selects which skill (if any) to invoke, and a target head to parameterize the classical skills.”
- **framework.actionHead** — “The classifier and target heads are two-layer MLPs that read the VLA backbone’s pooled vision–language and state features.”
- **framework.architecture** — “By directly incorporating skill use into the action-space of the VLA, we seamlessly integrate classical skills at the VLA’s native inference rate.”
- **framework.params** — “「注」论文只给 23-D 状态、20-D 动作与 16 步 chunk，未给出模型参数量，framework.params 记为未公开”
- **perf.controlHz** — “emits 20-D end-effector actions (a 9-D wrist pose and gripper command per arm) in 16-step chunks at 20 Hz”
- **perf.benchmark** — “SkilledVLA succeeds in 60% and 50% of trials compared to vanilla GR00T’s 5% and 20%”
- **perf.benchmark** — “53% → 74% 6 DexMimicGen sim tasks average, two embodiments（来源：官方仓库，非论文正文）”
- **openness.code** — “「注」官方项目页只给论文、视频与 BibTeX，无代码或权重链接；作者 GitHub 未发现 SkilledVLA 仓库”
- **hzNote** — “「注」20 Hz 为策略推理/技能调度频率（16 步 chunk），底层 IK/阻抗伺服频率未公开”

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

### SoLO（`solo-latent-controller`）

- 论文：https://arxiv.org/abs/2612.14127
- 机构 / 发布：University of Waterloo / Independent Researcher · 2026-12
- 框架：冻结的 PULSE latent skill prior（VAE 低频解码器 ~9.7M 参数，在大规模 mocap 上预训练一次且保持不变） + 可训练中层 MLP 策略输出 32 维 latent 残差，叠加到冻结 prior 均值后由冻结 PULSE VAE 解码为 69 维 PD 关节目标；中层策略 ~3.4M 参数
- 参数量：中层控制器 ~3.4M；冻结解码器 ~9.7M；critic ~3.37M（仅训练）　速度：30 Hz　训练数据：自生成运动状态参考库（非 mocap 帧）+ SMPL 人形在 IsaacGym 中 PPO 训练；未报数据小时数
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.14127>

正文核对：
- **name** — “We propose SoLO, a mid-level controller over a frozen latent skill prior whose entire command is a single lookahead target: one position state expressed relative to the humanoid.”
- **framework.architecture** — “inserts a mid-level controller between a high-level planner and a frozen latent skill prior”
- **framework.architecture** — “The trainable mid-level policy pi_SoLO takes proprioception O_t and P_goal and predicts a residual Delta z_t over the frozen PULSE latent mean”
- **framework.backbone** — “We build on a frozen latent skill prior ( Luo et al. 2024b ) , trained once on a large motion corpus ( Mahmood et al. 2019 ) and held fixed.”
- **framework.actionHead** — “decoded by the frozen PULSE VAE ( Luo et al. 2024b ) into PD targets”
- **framework.params** — “The learned controller is thus ~ 3.4 M parameters; the low-level decoder ( ~ 9.7 M parameters) is frozen and shared, never updated.”
- **perf.controlHz** — “The control loop runs at 30 Hz ( 33.3 ms budget)”
- **perf.latencyMs** — “the actor takes ~ 0.08 ms and the decoder ~ 0.09 ms, for ~ 0.17 ms per control step”
- **perf.benchmarks** — “SoLO achieves a mean CTE of 0.20m and a 90.6% completion rate, compared with 0.46m and 78.9%”
- **perf.benchmarks** — “Over all 1,300 trajectories SoLO is 96.1% clean, versus 60.0% and 19.3%”
- **released** — “arXiv:2612.14127v1 [cs.RO] 09 Dec 2026”
- **org** — “1 University of Waterloo”
- **family** — “「注」核心贡献是单目标接口，但 SoLO 是具名且新训练的中层控制器（~3.4M 独立权重），非纯接口/加模块；无语言输入，按人形运控归 MotionControl”
- **training.data** — “「注」正文只报自生成参考状态库与 PPO 设置，未报数据小时数”
- **training.compute** — “「注」正文只提 RTX 6000 Ada 与单 agent 推理，未报训练卡时”
- **openness** — “Code &amp; Weights<span class="soon">soon</span>（来源：官方仓库，非论文正文）”
- **openness** — “「注」论文正文与 arxiv 注释只给出项目页；官方项目页 Code & Weights 按钮仍为 soon，未见代码/权重实际发布”

### SomaWAM（`soma-wam`）

- 论文：https://arxiv.org/abs/2612.04358
- 机构 / 发布：北京大学（Peking University） · 2026-12
- 框架：Wan2.2-TI2V-5B 视频骨干；联合预测 RGB 与多视角 2D 骨架图（骨骼颜色编码关节力矩），再由 coding expert 抽 relation code + action expert 通过 cross-expert attention 读 world / code 两个专家，结合机器人状态去噪 16 步 action chunk
- 参数量：未公开　速度：50 Hz　训练数据：公开人形演示预训练 + 目标任务微调（每任务 40 epochs）；SIMPLE 仿真 6 任务 ×3 域随机化，Unitree G1 真机 6 任务
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可
- 来源：<https://arxiv.org/abs/2612.04358>

正文核对：
- **backbone** — “The world expert jointly models future scene dynamics and the robot’s whole-body kinematics and joint-torque magnitudes, using Wan2.2-TI2V-5B [ 46 ] as its backbone.”
- **actionHead** — “Through the attention mechanism, the action expert uses information from both experts to generate whole-body actions for control.”
- **benchmark** — “SomaWAM achieves a 96.7% average success rate on SIMPLE benchmark, surpassing the strongest learned baseline and GPT-6 Astra with access to demonstrations by 21.5 and 12.1 percentage points”
- **benchmark** — “SomaWAM achieves the highest progress score on all six tasks, averaging 76.3%, compared with 55.0% for the strongest baseline, Fast-WAM”
- **hz** — “The policy predicts chunks of 16 actions, which the robot executes at 50 Hz.”
- **latency** — “Removing redundant work, caching reusable results, fusing kernels, and parallelizing independent computation reduce this to 113.7 ms with identical outputs”
- **trainingData** — “We first pretrain on public humanoid demonstrations and then fine-tune on demonstrations of the target tasks”

### SONIC（`sonic`）

- 论文：https://arxiv.org/abs/2511.07820
- 机构 / 发布：NVIDIA · 2025-11
- 框架：通用人形运动跟踪策略：Isaac Lab 里 RL 训练，动作经 FSQ 量化成 64 维通用运动 token；另配生成式运动学规划器在 latent 空间做规划 + 输出关节目标（50 Hz 策略推理）；对上暴露 78 维动作接口（64 维通用运动 token + 14 维手部关节角）供 GR00T N1.5 这类 VLA 直接控制全身
- 参数量：最大 42M（缩放族 1.2M / 16M / 42M）　速度：50 Hz　训练数据：611 小时、1 亿+ 帧 50 Hz 运动捕捉（原始采集 700 小时），33 类动作；部分数据已公开
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache-2.0
- 来源：<https://arxiv.org/abs/2511.07820> · <https://github.com/NVlabs/GR00T-WholeBodyControl>

正文核对：
- **params** — “network size (1.2M to 42M parameters), dataset volume (100M+ frames from 700 hours of motion capture), and compute (21k GPU hours)”
- **trainingData** — “yielding 611 hours of training data (100+ million frames at 50 Hz)”
- **controlHz** — “policy inference at 50 Hz, command streaming at 500 Hz, operator input at 100 Hz, and kinematic planning at 10 Hz”
- **hzNote** — “with CUDA Graph acceleration, yielding 1–2 ms per policy forward pass and ~ 12 ms for motion generation”
- **actionHead** — “the VLA predicted a 78-dimensional action comprising a 64-dimensional universal motion token and 14-dimensional hand joint angles”
- **benchmark** — “The 97.2% success rate on PHUMA is particularly notable”
- **benchmark** — “SONIC achieved 23.7 mm MPJPE-L, a 42% reduction over BeyondMimic (40.9 mm)”
- **benchmark** — “The real-world policy achieved 99.2% success rate compared to 100% in simulation, with an overall MPJPE-L of 25.7 mm”
- **benchmark** — “Across all five tasks (10–20 trials each), the VLA achieved 75% average success using the universal token action space”
- **weights** — “Code is available at https://github.com/NVlabs/GR00T-WholeBodyControl”
- **data** — “A substantial portion of the motion-capture dataset has been publicly released”
- **license** — “仓库 NVlabs/GR00T-WholeBodyControl 采用 Apache-2.0，README 称其托管 SONIC 系列模型 checkpoint 并提供训练/评估/部署脚本（来源：官方仓库，非论文正文）”

### SoundMimic（`soundmimic`）

- 论文：https://arxiv.org/abs/2612.09444
- 机构 / 发布：RoMeLa, University of California, Los Angeles (UCLA) · 2026-12
- 框架：可微声学世界模型：每指共享权重的循环网络读取最近 8 帧接触描述 x_f,t + 物体频段签名嵌入，输出接触 embedding 与非负噪声谱；模态分解预测 40 频段对数功率；0.6M 权重，ObjectFolder 2.0 模拟敲击预训练后在 31min 真实录音上回归 + 反馈策略 π_θ 为三层 512 单元网络，读关节角/速度、上次命令、指尖符号距离与 0.2s 参考预览（关节角/录音/敲击表）及到下次敲击的时间，输出加到腕与手指参考命令上的修正；输出关节位置目标 c_t∈R^24；输出层零初始化，未训练时回放参考
- 参数量：未公开　速度：30 Hz　训练数据：Set A：8 物体、52min 可用录音、4577 声音，116 段 20s 演示（81 训练/35 留一）；Set B：6 个未见物体仅测声学模型；声学模型另在 ObjectFolder 2.0 约 2700 模拟物体预训练
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可（论文）
- 来源：<https://arxiv.org/abs/2612.09444>

正文核对：
- **released** — “arXiv:2612.09444v1 [cs.RO] 06 Dec 2026”
- **architecture** — “We propose SoundMimic, one feedback policy that tracks two references of a human demonstration it has never seen”
- **backbone** — “The model has 0.6 million weights.”
- **actionHead** — “The policy pi_theta is a network of three layers of 512 units.”
- **hz** — “The policy runs at the video rate of 30 Hz and commands joint position targets”
- **hz** — “One control step takes 3.5 ms in the median and 10 ms at most on one core of a laptop CPU, against a control period of 33 ms.”
- **hz** — “the physics runs at 500 Hz”
- **benchmark** — “the policy makes 83% of the demonstrated clicks and taps where open-loop replay makes 67% and a motion-only policy 55%”
- **benchmark** — “replaying the gradient-based plan without feedback makes 40 of the 48 clicks; SoundMimic makes 48”
- **params** — “「注」正文明确声学世界模型 0.6M 权重、策略网络三层 x 512 单元，未给策略与动力学网络的参数量；其余记未公开。”
- **openness** — “「注」2026-12-12 检索论文正文与 arXiv 页未见 SoundMimic 官方 GitHub / Hugging Face 入口；正文未声明放出代码/权重/数据，三项记 unknown（未见公开）。”
- **family** — “「注」SoundMimic 是可微声学世界模型驱动的反馈运动控制：靠解析梯度经可微链 BPTT 优化策略、按 30 Hz 出关节位置目标，区别于自回归出动作的 WAM 与纯策略 VLA，归 MotionControl。”
- **decision** — “「注」收录：具名系统 SoundMimic，有独立可微声学世界模型 + 反馈策略架构与仿真 83% / 真机 48/48 成绩，非纯方法改进、非分析论文；属 preliminary results，confidence 记 medium。”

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

### SparseVideoNav（`sparsevideonav`）

- 论文：https://arxiv.org/abs/2602.05827
- 机构 / 发布：The University of Hong Kong (OpenDriveLab) · 2026-02
- 框架：Wan 系列视频生成模型（I2V）+ Q-Former / Video-Former 压缩历史 + DiT 动作头；四阶段训练：I2V 预训练 → 注入历史 → 蒸馏到 4 步 → 学动作 + DiT 动作头：以生成的稀疏未来 latent 与语言指令为条件，预测连续动作（航点）
- 参数量：四阶段可训练参数分别 1.3B / 1.8B / 1.7B / 23.4M（Table A-I）　速度：未公开　训练数据：140 小时真实世界导航视频 → 约 13,000 条轨迹；评测为 6 个未见真实场景、每模型 240 trials
- 开源：权重 open / 代码 open / 数据 open / 许可 CC BY-NC-SA 4.0（代码与数据，来源：官方仓库）
- 来源：<https://arxiv.org/abs/2602.05827> · <https://github.com/OpenDriveLab/SparseVideoNav>

正文核对：
- **benchmark** — “SparseVideoNav 55 25 55 30 50 20 65 40 50 20 25 15 50.0 25.0”
- **hzNote** — “achieving sub-second trajectory inference guided by a generated sparse future spanning a 20-second horizon”
- **hzNote** — “This yields a remarkable 27 x speed-up compared to the unoptimized counterpart”
- **trainingData** — “We collect 140 hours of real-world navigation videos”
- **params** — “Stage 1 32 1x 10^-5 Constant 1.3B FM (Uniform) 1000”
- **actionHead** — “DiT-based action head then predicts continuous actions conditioned on generated sparse future and the language instruction”
- **weights** — “README 记录 2026-03-31 发布推理代码与模型 checkpoint、2026-07-10 发布数据集；HF 数据集 OpenDriveLab/SparseVideoNav，仓库 CC BY-NC-SA 4.0（来源：官方仓库/模型卡，非论文正文）”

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

### SpaVLA（`spavla`）

- 论文：https://arxiv.org/abs/2612.11628
- 机构 / 发布：上海人工智能实验室 / 复旦大学 / 上海交通大学 / 浙江大学 / 东南大学 / 香港科技大学 · 2026-12
- 框架：Qwen3-VL-4B VLM（36 层、宽 2,560）+ 冻结 VGGT-1B 提取多级 3D 几何先验 + DINOv2-L-reg + 基于 conditional flow（从高斯噪声出发）的流匹配动作专家；VLM 先产出目标 / 目的地级空间答案再条件化动作专家，逐层共享注意力融合 VLM 表征；10 flow steps 输出 16×7 动作块
- 参数量：未公开　速度：未公开　训练数据：ManiSpatial-565K：来自 54K 机器人示教的 565K 条细粒度空间 QA；配合通用视觉理解联合训练
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-SA 4.0（论文正文）；HF 页面标 cc-by-nc-4.0
- 来源：<https://arxiv.org/abs/2612.11628> · <https://github.com/blinleaf/SpaVLA>

正文核对：
- **architecture** — “SpaVLA fuses multi-level 3D geometric priors from RGB views into both its VLM backbone and action expert”
- **architecture** — “the VLM resolves spatial instructions into explicit target- or destination-level answers that directly condition the action expert”
- **params** — “SpaVLA uses Qwen3-VL-4B, VGGT-1B, and DINOv2-L-reg.”
- **backbone** — “SpaVLA uses Qwen3-VL-4B, VGGT-1B, and DINOv2-L-reg.”
- **actionHead** — “The action expert generates chunks through a conditional flow”
- **benchmark** — “A single SpaVLA checkpoint achieves 48.6% on MMSI-Bench and 95.1% on MindCube”
- **benchmark** — “manipulation success rates of 83.1% on Google Robot under SimplerEnv’s Visual Matching and 65.6% on SimplerEnv-Spatial”
- **benchmark** — “pairing SpaVLA as a System 1 executor with a System 2 planner reaches 69.0% success on multi-step manipulation”
- **latency** — “Reuse the first-frame answer; no further language decoding 96.8”
- **trainingData** — “565K fine-grained spatial QA pairs from 54K robot demonstrations”
- **released** — “arXiv:2612.11628v2 [cs.RO] 10 Dec 2026”
- **org** — “Affiliation: Shanghai Artificial Intelligence Laboratory”
- **weights** — “SpaVLA-6B Checkpoints & ManiSpatial-565K Dataset: Uploading to Hugging Face (SpaVLA-6B, ManiSpatial-565K) — coming soon.（来源：官方仓库，非论文正文）”
- **code** — “Training & Inference Code: Final code cleanup and documentation in progress — coming soon.（来源：官方仓库，非论文正文）”
- **hzNote** — “「注」正文未给闭环控制频率；只给 A100-80GB 上 image-to-action 延迟 211.0 / 96.8 / 96.2 ms（10 flow steps，16×7 动作块）”
- **params** — “「注」主干 Qwen3-VL-4B、VGGT-1B；新增几何融合与动作模块参数量正文未报”
- **data** — “「注」官方 HF 数据集页 binwang02/ManiSpatial-565K 已建但截至 2026-12-13 无数据文件，仅 README”
- **compute** — “「注」正文未报训练 GPU 型号、卡数或卡时”

### SpikeWAM（`spikewam`）

- 论文：https://arxiv.org/abs/2612.09558
- 机构 / 发布：University of Electronic Science and Technology of China (UESTC) · 2026-12
- 框架：共享脉冲主干 SpikingDiT：冻结视觉（DINOv3 ViT-B/16 等）与文本编码器提特征，Spiking Visual Adapter 做多层特征融合/压缩/脉冲适配，与本体感觉、指令、register token 拼成 context；主干 L 个 block、每次速度场评估跑 T 个脉冲时间步，FP-LIF 神经元按 flow-time 调制膜保持与发放阈值 + 流匹配动作头：噪声动作块投影为 action token，SpikingDiT 经双向脉冲自注意力做 action↔context 交互；连续 readout 按 K 个脉冲步归一化加权聚合再与末步平均，拆成 action/context 表示，h_a 预测动作速度场、D_f 用独立未来 query 预测视觉 latents；每步生成 8 步动作块，执行前几步后重规划
- 参数量：0.32B 总参数（其中 0.2B 可训练）　速度：50 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.09558>

正文核对：
- **released** — “arXiv:2612.09558v1 [cs.NE] 06 Dec 2026”
- **family** — “「注」判 WAM：具名模型，联合生成动作与预测未来视觉潜变量，有 LIBERO/RoboTwin2.0/Meta-World 闭环成绩；非纯方法改进。”
- **family** — “we propose SpikeWAM , the first SNN-based WAM, to our knowledge.”
- **framework.backbone** — “SpikeWAM jointly learns action generation and future visual prediction through a shared spiking backbone”
- **framework.backbone** — “Frozen visual and text encoders extract perceptual and semantic features. Multi-layer visual features are fused and processed by a Spiking Visual Adapter”
- **framework.backbone** — “SpikingDiT consists of L blocks and executes T spiking time-steps per velocity-field evaluation.”
- **framework.actionHead** — “Its continuous readouts are split into action and context representations, H^A_t,s and H^C_t,s , yielding”
- **framework.actionHead** — “where h_a predicts the action velocity field, while D_f uses independent learnable queries Q_f to predict future visual latents from the updated context”
- **framework.actionHead** — “During closed-loop execution, SpikeWAM generates an eight-step action chunk at each inference.”
- **framework.architecture** — “Its shared Spiking Diffusion Transformer (SpikingDiT) combines bidirectional spiking attention and continuous readouts to jointly generate continuous actions”
- **framework.architecture** — “We introduce Flow-Parametric LIF (FP-LIF) neurons that adapt membrane retention and firing thresholds to flow time.”
- **framework.params** — “0.32B denotes the total number of parameters, of which 0.2B are trainable.”
- **framework.params** — “SpikeWAM has 0.32B parameters, only 41.6% of the reported parameter count of Evo-1.”
- **perf.controlHz** — “Control actions are updated every four simulation steps, giving a control period of 0.02 s, or 50 Hz.”
- **hzNote** — “The simulation time step is 0.005 s, corresponding to 200 Hz.”
- **hzNote** — “「注」50 Hz 是人形仿真的闭环控制间隔（20 ms）；操作基准控制频率未公开，不混用。能耗/OPs 为理论估算，不作速度成绩。”
- **benchmark** — “SpikeWAM achieves an average success rate of 94.1% on LIBERO.”
- **benchmark** — “Its success rates on Spatial, Object, Goal, and Long are 97.5%, 96.4%, 96.8%, and 85.7%, respectively.”
- **benchmark** — “SpikeWAM achieves success rates of 79.68% and 78.94% under the Clean and Random settings of RoboTwin 2.0, respectively.”
- **benchmark** — “SpikeWAM achieves the highest average success rate of 82.8% among the compared methods.”
- **benchmark** — “SpikeWAM also leads on the Easy and Medium groups, reaching 93.7% and 80.6%, respectively.”
- **weights** — “「注」论文 OPEN 段落只出现参考文献与第三方模型（all-MiniLM-L6-v2），无本项目仓库；GitHub 搜 SpikeWAM 为 0 结果、HF 搜 SpikeWAM 为 0 模型、arXiv 页无项目/代码链接，weights/code/data 均判 unknown（未见公开）。”
- **code** — “「注」无官方代码仓库链接，code 判 unknown（未见公开），不编造。”
- **data** — “「注」训练数据未见发布入口，data 判 unknown（未见公开），不编造。”
- **license** — “「注」论文只写 arXiv.org perpetual non-exclusive license，无代码/权重许可证，license 写未公开。”
- **confidence** — “「注」参数、闭环频率、三项成绩均有正文逐字引文；开源情况为未见公开（unknown），confidence=high。”

### Spotlight-WAM（`spotlight-wam`）

- 论文：https://arxiv.org/abs/2612.22905
- 机构 / 发布：Goertek Alpha Labs · 2026-12
- 框架：Flex-π 多流 WAM（FastWAM/Flex-π 由 Wan-2.2-5B 视频预训练初始化；Spotlight-WAM 默认用 Flex-π†，另经 AGIBOT World-Beta 机器人预训练）；RGB + DINO + pointmap + 接地 SDF 流，冻结视频 VAE + 条件流匹配联合生成动作块与未来视觉流（RGB/DINO/pointmap/未来接地图）；动作 token 单向注意当前与未来接地 token，视觉 token 不反向注意动作 token
- 参数量：未公开　速度：未公开　训练数据：LIBERO 40 任务（1/5/full-shot，消融 one-shot）；RoboTwin 47 双臂任务（1/5-shot，clean ID 与 held-out）；真机 TRLC-DK1 20 个双臂两阶段任务，每任务 1 条演示
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可（论文）；官方仓库未声明 LICENSE
- 来源：<https://arxiv.org/abs/2612.22905> · <https://github.com/GTK-LAB-SW/SpotlightWAM>

正文核对：
- **released** — “arXiv:2612.22905v1 [cs.RO] 14 Dec 2026”
- **org** — “Goertek Alpha Labs”
- **family** — “「注」Spotlight-WAM 自述为 WAM，输入主动目标 SDF 接地图并联合预测动作块与未来视觉流（含未来接地图），故归 WAM。”
- **framework.backbone** — “Building on the multi-stream WAM Flex- pi [ 58 ] , we implement interaction grounding as an additional visual stream, temporally aligned with the RGB and the streams of V_t .”
- **framework.backbone** — “FastWAM and Flex- pi are initialized from video-pretrained weights (Wan-2.2-5B)”
- **framework.backbone** — “unless otherwise specified, Spotlight-WAM shares the initialization of Flex- pi^dagger .”
- **framework.actionHead** — “The future maps are denoised jointly with the actions and the other future streams.”
- **framework.actionHead** — “At each denoising step, action tokens attend to the grounding tokens of the current and future maps, in the same way as to the other visual streams.”
- **framework.architecture** — “The grounding map of each camera view is encoded by the frozen video VAE of the RGB stream and tokenized by a stream-specific patch embedding.”
- **framework.architecture** — “We use Qwen3.8-Flash-Next [ 43 ] as the VLM, Molmo2 [ 9 ] for pointing and SAM 2 [ 45 ] for segmentation.”
- **framework.params** — “「注」正文未报整体参数量；仅说明骨干初始化自 Wan-2.2-5B / Flex-π†，参数记未公开。”
- **training.data** — “with 40 single-arm tasks in four suites, we post-train with one demonstration per task (one-shot), five demonstrations per task (five-shot), and the full training set.”
- **training.data** — “All ablations are one-shot.”
- **training.data** — “On RoboTwin [ 8 ] with 47 bimanual tasks, we evaluate one-shot and five-shot policies in clean scenes, in-distribution and held-out set.”
- **training.data** — “We post-train each policy on 20 bimanual two-stage tasks with one demonstration per task, and evaluate a subset of them on the TRLC-DK1 robot”
- **training.compute** — “「注」正文未报训练算力、GPU 型号或训练时长，training.compute 记未公开。”
- **perf.hzNote** — “「注」正文未报闭环控制频率或单次推理延迟；仅说明接地估计器会引入运行时开销（主要耗时在 VLM 推理），未给具体数值，controlHz 记 null。”
- **perf.benchmark** — “Spotlight-WAM achieves the highest success in all three settings, with the largest margin in the one-shot setting (87.1% vs. 79.0% for the strongest baseline).”
- **perf.benchmark** — “Mask-WAM x 76.0 78.0 59.0 45.0 64.5 Spotlight-WAM x 83.0 92.0 79.0 45.0 74.8”
- **perf.benchmark** — “Spotlight-WAM ∗ ✓ 83.0 96.0 91.0 71.0 85.2”
- **perf.benchmark** — “Spotlight-WAM 86.8 41.4 92.6 79.3”
- **perf.benchmark** — “Spotlight-WAM improves the success rate (both stages completed) over Flex- pi^dagger from 33.3% to 56.7%, and the progress rate (fraction of stages completed) from 51.7% to 75.0%.”
- **perf.benchmark** — “Spotlight-WAM moves the red cube and completes all ten .”
- **openness.weights** — “「注」2026-12-18 检索：官方仓库 GTK-LAB-SW/SpotlightWAM 仅含 README 与图片，写明代码与预训练模型待论文接收后放出；HF 未见权重，weights 记 unknown。”
- **openness.code** — “The code and pretrained models will be released when the paper is accepted.（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」训练数据为 LIBERO / RoboTwin 公开基准与真机 TRLC-DK1 自采演示；作者未发布数据包，data 记 unknown。”
- **openness.license** — “「注」论文为 arXiv 永久非独占许可；官方仓库未声明 LICENSE，权重与代码尚未发布。”
- **links.github** — “https://github.com/GTK-LAB-SW/SpotlightWAM（来源：官方仓库，非论文正文）”
- **links.site** — “https://gtk-lab-sw.github.io/SpotlightWAM/（来源：官方仓库 README，非论文正文）”
- **decision** — “「注」收录：具名 WAM 策略 Spotlight-WAM，有架构（Flex-π 多流+接地 SDF 流+训练-free 估计器）与 LIBERO/RoboTwin/真机成绩；虽以接地先验为卖点，但作为具名策略发布，非纯加模块论文。”

### StateWAM（`statewam`）

- 论文：https://arxiv.org/abs/2612.11841
- 机构 / 发布：Institute of Automation, Chinese Academy of Sciences / University of Chinese Academy of Sciences · 2026-12
- 框架：基于 X-WAM 世界-动作骨干，由 Wan2.2-TI2V-5B 初始化；30 层 joint-attention DiT（hidden 3072、24 头、FFN 14336）；冻结 UMT5-XXL 文本编码器经交叉注意力注入指令，视频 VAE 全程冻结。 + 条件流匹配：未来视觉 latent、本体感觉与动作在共享 transformer 中联合去噪；动作编码器/解码器为两层 GELU MLP（14 维双臂动作 ↔ 3072 维），每步生成 H=32 动作块。
- 参数量：未公开　速度：24.52 Hz　训练数据：RoboTwin 2.0 共 50 任务 27,500 条演示（40k 步）；真机每任务 30 条演示；深度由微调 Depth Anything 3 估计
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv perpetual non-exclusive license（论文）；论文列出代码链接但仓库当前不可访问
- 来源：<https://arxiv.org/abs/2612.11841> · <https://github.com/guiyuzhao/StateWAM>

正文核对：
- **released** — “arXiv:2612.11841v1 [cs.RO] 06 Dec 2026”
- **family** — “「注」判 WAM：具名世界-动作模型，联合预测未来并输出动作，有架构和三项 benchmark；骨干承接 X-WAM 但为端到端训练的独立具名模型，非纯加模块方法。”
- **family** — “We introduce StateWAM, a framework for world-state-action modeling through complementary state evolution and state retention”
- **framework.backbone** — “StateWAM builds upon the X-WAM [ 18 ] world–action backbone initialized from Wan2.2-TI2V-5B.”
- **framework.backbone** — “Language instructions ell are encoded by a frozen UMT5-XXL text encoder and injected via cross-attention, while the video VAE ( E_VAE,D_VAE ) remains frozen throughout training.”
- **framework.actionHead** — “The action encoder E_act independently projects each step within the H=32 action chunk into the backbone dimension via a two-layer MLP with a GELU activation”
- **framework.actionHead** — “future visual latents, proprioceptive states, and actions follow the conditional flow-matching formulation.”
- **framework.architecture** — “Both state token streams condition joint video–action generation,”
- **framework.architecture** — “We develop a unified world-state-action architecture with a state-to-world prediction module that enforces foresight-guided multi-view latent alignment”
- **framework.params** — “StateWAM builds on Wan2.2-5B”
- **framework.params** — “「注」未公开独立总参数量：正文只说由 Wan2.2-TI2V-5B 初始化 / builds on Wan2.2-5B，不据此写成 StateWAM 自身参数。”
- **perf.controlHz** — “sustaining real-time execution at 24.52 Hz (vs. 27.37 Hz).”
- **hzNote** — “end-to-end per-decision latency increases by only 11.7% ( 1305.4 ms vs. 1169.1 ms )”
- **hzNote** — “still maintaining 20.73 Hz control”
- **benchmark** — “Overall, StateWAM achieves the highest average success rate under both protocols, reaching 93.62% ( Clean ) and 93.12% ( Random ).”
- **benchmark** — “On real-world long-horizon tasks, it achieves 68.5% average success, surpassing X-WAM by 42.5 percentage points.”
- **benchmark** — “It also achieves 74.1% success on the memory-dependent RMBench [ 11 ] , demonstrating effectiveness on tasks requiring historical context.”
- **benchmark** — “StateWAM attains 93.6% / 93.1% success under the Clean / Random settings of RoboTwin 2.0”
- **weights** — “https://github.com/guiyuzhao/StateWAM”
- **weights** — “「注」论文列出代码链接，但实测该 GitHub 仓库返回 404，未找到权重或 HF 模型卡；三项 openness 记 unknown（未见公开）。”
- **confidence** — “「注」闭环频率与三项成绩均有正文逐字引文；自身参数未公开、官方仓库不可访问，confidence=medium。”

### Steer-S1（`steer-s1`）

- 论文：https://arxiv.org/abs/2612.15277
- 机构 / 发布：香港科技大学 / 腾讯 Robotics X / 吉林大学 · 2026-12
- 框架：沿用 OpenWAM 的 Mixture-of-Transformers（MoT）架构，Wan2.2-TI2V-5B 视频骨干 + 专用动作专家，两分支参数分离、通过 mixed attention 交换信息 + 专用动作专家分支：视频分支在 latent 空间建模未来视觉状态，动作分支建模连续机器人动作，联合去噪输出 32 步 action chunk
- 参数量：未公开　速度：10 Hz　训练数据：SteerData 6,500 小时异构机器人示教，对齐子任务指令、目标框与 2D 末端执行器轨迹；后训练数据（RoboTwin 2.0 + RoboDojo guidance）在 ModelScope 公开
- 开源：权重 open / 代码 open / 数据 partial / 许可 MIT（官方仓库）
- 来源：<https://arxiv.org/abs/2612.15277> · <https://github.com/hanyangyu1021/Steer-S1>

正文核对：
- **backbone** — “coupling a Wan2.2-TI2V-5B video backbone ( Wan-AI, 2025 ) with a dedicated action expert.”
- **architecture** — “Steer-S1 adopts the Mixture-of-Transformers (MoT) architecture of OpenWAM ( Wang et al., 2026 )”
- **actionHead** — “The video branch models future visual states in latent space, while the action branch models continuous robot actions.”
- **params** — “Steer-S1 adopts the Mixture-of-Transformers (MoT) architecture of OpenWAM ( Wang et al., 2026 ) , coupling a Wan2.2-TI2V-5B video backbone”
- **architecture** — “Guidance Progress Modeling (GPM) , which jointly predicts actions and future visual states to capture scene dynamics and progress toward the guided objective”
- **architecture** — “We develop a two-system framework in which a frontier VLM specifies the next subtask, target, or motion and Steer-S1 generates the corresponding robot actions.”
- **trainingData** — “on our 6,500-hour SteerData corpus, which aligns heterogeneous robot demonstrations with subtask instructions, target boxes, and 2D end-effector trajectories”
- **benchmark** — “Steer-S1 achieves 80.1% overall success on RoboTwin 2.0”
- **benchmark** — “standalone Steer-S1 achieves 90.4% success in clean scenes, and adding VLM guidance raises success from 55.6% to 69.4% in randomized scenes”
- **benchmark** — “Steer-S1 achieves the highest average task-progress score (41.67) and success rate (34.24%) among the methods in Table 2”
- **benchmark** — “On Stack Bowls , it succeeds in all 20 clean trials and retains a success rate of 77.5% (31 of 40 trials) under perturbation”
- **benchmark** — “achieves over 85% success on complex reasoning and in-context learning tasks with VLM guidance”
- **controlHz** — “Actions within each segment are executed at 10 Hz, with a separate planning interval between segments.”
- **latency** — “a VLM call takes about 4 s, while Steer-S1 predicts an action chunk in about 150 ms”
- **released** — “arXiv:2612.15277v1 [cs.RO] 09 Dec 2026”
- **org** — “1]The Hong Kong University of Science and Technology 2]Tencent Robotics X 3]Jilin University”
- **links.github** — “[Code Page] https://github.com/hanyangyu1021/Steer-S1.git”
- **links.site** — “[Project Page] https://hanyangyu1021.github.io/Steer-S1/”
- **weights** — “all three checkpoints (Steer-S1-Pretrain, Steer-S1-RoboTwin-2.0, Steer-S1-RoboDojo) on Hugging Face (Hanyangyu/Steer-S1-ckpt)（来源：官方仓库，非论文正文）”
- **code** — “[2026.12.08] Steer-S1 Initial Release! Code, Project Page, YouTube Demo（来源：官方仓库，非论文正文）”
- **data** — “the RoboTwin 2.0 + RoboDojo spatial guidance datasets at hanyangyu1021/Steer-S1-data are now publicly available（来源：官方仓库，非论文正文）”
- **license** — “MIT License Copyright (c) 2026 Hanyang Yu（来源：官方仓库，非论文正文）”
- **params** — “「注」正文只给出视频骨干 Wan2.2-TI2V-5B（5B），未报动作专家参数量”
- **compute** — “「注」正文未报训练 GPU 型号、卡数或卡时”
- **hzNote** — “「注」10 Hz 为真机每段内的动作执行频率，段间另有 VLM 规划间隔；闭环重规划频率未单独给出”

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

### Super Visual Mimic（`super-visual-mimic`）

- 论文：https://arxiv.org/abs/2612.23596
- 机构 / 发布：Yale University / Massachusetts Institute of Technology / University of California San Diego · 2026-12
- 框架：地形感知可微世界模型：MLP 3×2048（输入状态、动作、仿真上下文与 48 个机体碰撞探针的 4 维地形特征）；视觉编码器 3 层 CNN(16/32/64)+128 维线性层；策略编码器与共享运动解码器 MLP 隐层 2048/1024/512/256，latent 32 维 + 视觉策略以 58×87 深度图、方向指令与 10 步本体历史为输入，经共享运动解码器输出 Unitree G1 29 关节位置目标；特权运动跟踪器以参考动作 g_t 为输入，两者共享解码器与特权 critic
- 参数量：未公开　速度：50 Hz　训练数据：主基准 16 类障碍跑酷：1,322 训练 clips（5.5 h）+296 留出 clips（1.3 h），其中 185 条含障碍；另用 PHP 五套公开动作数据做对照；每 clip 10 个地形变体（8 训练/2 测试）
- 开源：权重 未公开 / 代码 open / 数据 open / 许可 Apache-2.0（代码，官方仓库 LICENSE）；数据归档许可未单独声明
- 来源：<https://arxiv.org/abs/2612.23596> · <https://github.com/SuperVisualMimic/SuperVisualMimic>

正文核对：
- **released** — “arXiv:2612.23596v1 [cs.RO] 15 Dec 2026”
- **org** — “Affiliation: Yale University, New Haven, CT, USA”
- **org** — “Affiliation: Massachusetts Institute of Technology, Cambridge, MA, USA”
- **org** — “Affiliation: University of California San Diego, La Jolla, CA, USA”
- **family** — “「注」Super Visual Mimic 学习深度条件的人形全身跑酷控制器（可微世界模型+视觉策略），输出关节目标做闭环控制，归 MotionControl。”
- **framework.backbone** — “We extend the differentiable world model of SuperMimic with body-centric geometric features of the surrounding terrain, yielding a terrain-aware world model”
- **framework.backbone** — “we distribute P=48 probes at the centers of collision spheres and the endpoints of collision capsules.”
- **framework.backbone** — “Architecture MLP with three hidden layers of 2,048 units, layer normalization, GELU”
- **framework.backbone** — “Encoder and decoder MLPs hidden layers of 2,048, 1,024, 512, and 256 units”
- **framework.actionHead** — “The motion tracker encodes the upcoming reference motion g_t , whereas the visual policy encodes the depth image I_t , directional command c_t , and proprioceptive history h_t .”
- **framework.actionHead** — “we parameterize the privileged motion tracker and the visual policy with separate encoders and a shared motor decoder”
- **framework.actionHead** — “We control a Unitree G1 humanoid with 29 actuated joints at 50 Hz.”
- **framework.architecture** — “Rather than sequentially training and distilling privileged experts, we jointly learn a privileged motion tracker and a visual policy with a shared motor decoder.”
- **framework.architecture** — “We therefore treat rendered depth images as stop-gradient inputs”
- **framework.architecture** — “Following the latent alignment scheme in SuperMimic ( Liao et al., 2026b ) , we regularize the visual latent toward the corresponding motion latent”
- **framework.params** — “「注」正文只给世界模型 MLP 3×2048、编码器/解码器 MLP 2048/1024/512/256、深度编码器 3 层 CNN 与 32 维 latent，未报总参数量；params 记未公开。”
- **training.data** — “The dataset consists of 1,322 training clips (5.5 hours) and 296 held-out clips (1.3 hours), of which 185 involve obstacle traversal.”
- **training.data** — “We additionally use the five publicly available motion datasets from PHP ( Wu et al., 2026 ) for comparison with its training pipeline.”
- **training.data** — “Training draws from variants 0 to 7; variants 8 and 9 are never used in training and are what scores are reported on.（来源：官方仓库，非论文正文）”
- **training.compute** — “Unless otherwise specified, each training run uses 4,096 parallel environments on a single NVIDIA RTX PRO 6000 Blackwell GPU.”
- **training.compute** — “With 7 hours of training on a single GPU, Super Visual Mimic learns a generalist perceptive controller”
- **training.compute** — “Parkour16 | 90,000 | 6.9 h（来源：官方仓库，非论文正文）”
- **training.compute** — “PHP5 | 20,000 | 1.6 h（来源：官方仓库，非论文正文）”
- **perf.controlHz** — “Control frequency 50 Hz”
- **perf.controlHz** — “We control a Unitree G1 humanoid with 29 actuated joints at 50 Hz.”
- **perf.hzNote** — “「注」50 Hz 为 MuJoCo Warp 仿真闭环控制频率（物理步 5 ms，每步更新动作；Table 4 亦记 Control frequency 50 Hz）；真机尚未验证（官方仓库称结果 coming soon），不把 60 Hz 动作生成/重采样频率计入。”
- **perf.benchmark** — “It reaches a score of 166.7 out of 185 in 7.6 GPU-hours, whereas both two-stage approaches remain below 130 after more than 10 GPU-hours.”
- **perf.benchmark** — “As shown in Figure 4 , our method completes all 40 evaluation trials within 1.3–1.6 GPU-hours, matching the released PHP policy.”
- **perf.benchmark** — “MuJoCo C 165.7 80.3 85.3”
- **perf.benchmark** — “Genesis 157.3 80.0 77.3”
- **perf.benchmark** — “Isaac Sim 138.3 72.3 66.0”
- **openness.weights** — “No trained policy is distributed: uv run svm train makes one.（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」2026-12-18 检索：官方仓库 SuperVisualMimic/SuperVisualMimic 与项目页未附训练好的策略权重，docs/DATA.md 写明 No trained policy is distributed；HF 未见模型，weights 记 unknown。”
- **openness.code** — “Apache 2.0 · Third-party notices（来源：官方仓库，非论文正文）”
- **openness.data** — “fetches two archives of clips, checks each against its size and SHA-256, and unpacks them（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」官方仓库发布 parkour16（294 MB，1,322+296 clips）与 php5（42 MB，266+30 clips）数据归档供 svm download 下载；PHP 五套动作数据为第三方公开数据，data 记 open。”
- **openness.license** — “Apache 2.0 · Third-party notices（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/SuperVisualMimic/SuperVisualMimic（来源：官方仓库，非论文正文）”
- **links.site** — “https://supervisualmimic.github.io/（来源：官方项目页，非论文正文）”
- **decision** — “「注」收录：具名系统 Super Visual Mimic，摘要明确 we introduce Super Visual Mimic, an efficient model-based learning framework，有自身架构（地形感知可微世界模型+共享解码器策略）及 185/40 试验与跨仿真器成绩；交付具名控制器，非纯训练技巧。”

### SuperMimic（`supermimic`）

- 论文：https://arxiv.org/abs/2610.28480
- 机构 / 发布：UC Berkeley（加州大学伯克利分校） · 2026-10
- 框架：学习的可微世界模型：确定性 dynamics MLP(2048×3) + 奖励/观测/终止头（32 维 latent） + 确定性策略 π_θ(o,g) 输出归一化关节设定点；参考编码器 MLP(2048,1024,512,256) → 32 维 latent → 共享解码器 MLP(2048,1024,512,256)
- 参数量：未公开　速度：50 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2610.28480> · <https://github.com/HybridRobotics/supermimic>

正文核对：
- **framework.backbone** — “SuperMimic amortizes learning across all motions with one differentiable world model of their shared dynamics, fit from logged transitions of a standard rigid-body simulator.”
- **framework.architecture** — “The policy is improved by backpropagation-through-time through the frozen world model over H imagined steps”
- **framework.actionHead** — “The policy is deterministic, bma_t=pi_theta(bmo_t,bmg_t) , and bma_t parameterizes a normalized joint setpoint”
- **framework.params** — “「注」正文 Table A.4 给出网络隐宽与 32 维 latent，未报告总参数量。”
- **perf.controlHz** — “One step is one 50 Hz control step, which MuJoCo Warp computes as four 5 ms substeps”
- **perf.benchmarks[0]** — “On a shared benchmark of 129,514 motions, it also fails on fewer motions than SONIC: 25 after 3 h on one GPU and 0 after 9.8 h on two GPUs”
- **perf.benchmarks[1]** — “SuperMimic reaches a return of 0.82 in evaluation within 1.2 h on one GPU.”
- **openness.weights** — “「注」官方仓库 HybridRobotics/supermimic 仅含训练/回放脚本，未附 checkpoint；HF 搜索 supermimic 只命中第三方复现，无作者权重。”
- **openness.code** — “Released under the Apache License 2.0.（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」训练数据为 BONES-SEED 公开子集（264.56 h，第三方公开数据），官方未发布作者整理的数据包。”
- **released** — “「注」arXiv v1 提交于 2026-10-20（arXiv 摘要页），released 取 2026-10。”

### SuperNav-1.5（`supernav`）

- 论文：https://arxiv.org/abs/2611.29912
- 机构 / 发布：浙江大学 / 比亚迪新技术研究院 / 深圳大学 · 2026-11
- 框架：推理内核为 GPT-5.6-terra（agent 模型）；关键帧字幕用 Qwen3.5-2B 异步生成 + agent 通过工具调用给出目标区域/航点，几何执行器把占据图转成 cost-map、A* 求路并编译成底层动作，由移动底盘执行
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 PRL v1.0（Project Registration License，官方仓库 LICENSE）
- 来源：<https://arxiv.org/abs/2611.29912> · <https://github.com/zju3dv/SuperNav>

正文核对：
- **backbone** — “Following SuperNav, we use GPT-5.6-terra [ 17 ] as the agent model and the same geometry-based executor.”
- **backbone** — “We therefore record keyframe images and their poses during execution and asynchronously caption them with Qwen3.5-2B [ 18 ]”
- **actionHead** — “Our key insight is to use a geometric map as the spatial backbone while letting the agent decide where to retain useful memories.”
- **architecture** — “The memory consists of an area-segmented occupancy map annotated with agent-maintained, map-grounded memory nodes.”
- **benchmark** — “Ours 80.00 0.4317”
- **benchmark** — “Ours 78.33 0.4354”
- **benchmark** — “SuperNav [ 35 ] 78.00 0.4127 34.00 0.1388 Ours 79.33 0.4246 52.00 0.2494”
- **benchmark** — “SuperNav [ 35 ] 59.50 0.1801 Ours 61.00 0.3867”
- **benchmark** — “memory reuse raises SPL from 0.4364 to 0.5022 compared with the no-memory setting”
- **openness** — “This repository collects the SuperNav series. From navigation agent harness (v1) to structured spatial memory (v1.5).（来源：官方仓库 README，非论文正文）”
- **license** — “Project Registration License (PRL) v1.0（来源：官方仓库 LICENSE，非论文正文）”
- **released** — “Submitted on 23 Nov 2026”
- **links.github** — “https://github.com/zju3dv/SuperNav（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### SwiftVLA（`swiftvla`）

- 论文：https://arxiv.org/abs/2512.00903
- 机构 / 发布：GigaAI · 北京大学 · 清华大学 · 墨芯 · 2025-11
- 框架：SmolVLM（SigLIP 视觉编码，每帧 64 视觉 token，只用前 16 层）；训练期冻结的 StreamVGGT 式 4D 视觉几何 transformer + 时序 cache 提供 4D 特征，推理期移除 + 条件扩散模型动作专家（约 100M 参数）；Fusion Tokens 由末端执行器未来轨迹监督，训练期随机掩码 2D/4D 并重建，推理期只留 VLM + 动作专家
- 参数量：部署模型约 450M（主干约 350M + 动作专家约 100M）；带 4D 输入配置 1.65B　速度：未公开　训练数据：公开数据集两阶段预训练（10 万步 + 5 万步，global batch 256）；RoboTwin 2.0 每子任务 50 条演示微调
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-SA 4.0（论文）
- 来源：<https://arxiv.org/abs/2512.00903> · <https://github.com/GigaAI-research/SwiftVLA>

正文核对：
- **framework.backbone** — “We adopt SmolVLM [ 44 ] as the backbone. The complete model comprises approximately 450 million parameters, of which around 100 million are allocated to the action-expert module.”
- **framework.actionHead** — “The action expert is formulated as a conditional diffusion model.”
- **framework.architecture** — “The VLM processes the input to extract both 2D and 4D features with a pretrained 4D visual geometry transformer [ 86 ] .”
- **framework.architecture** — “To further reduce the overall parameter count and facilitate deployment on edge platforms, we retain only the 2D feature branch during inference.”
- **params** — “The complete model comprises approximately 450 million parameters, of which around 100 million are allocated to the action-expert module.”
- **benchmark** — “SwiftVLA 0.45B 97.0 96.4 96.8 88.4 94.7”
- **benchmark** — “SwiftVLA 0.86 1140 0.80 980 0.74 800 0.80 973”
- **benchmark** — “SwiftVLA 0.167 1398.4 0.76”
- **hzNote** — “The results show that SwiftVLA delivers an 18x speedup in inference compared to the larger VLA model pi_0 , while reducing memory consumption by 12x .”
- **code** — “官方仓库 GigaAI-research/SwiftVLA（GitHub）当前只有 README.md，未见代码文件（来源：官方仓库，非论文正文）”
- **weights** — “「注」项目页与官方仓库均未给出 checkpoint 或 HF 模型卡，判为未见公开”
- **data** — “「注」预训练用公开数据集，未发布自有数据集，正文未给数据集版本清单，判为未见公开”

### TeamEgoWAM（`teamegowam`）

- 论文：https://arxiv.org/abs/2612.08637
- 机构 / 发布：Peking University / University of Cambridge / Carnegie Mellon University / Joy Future Academy, JD.com / Zhejiang University / University College London · 2026-12
- 框架：冻结 V-JEPA 2.1-L 编码器 + 官方 V-JEPA 2.1-L ViT 预测器（所有视角共享权重）；场景参考由 Depth Anything 3 + SAM 3 构建 + 共享 Transformer 残差动作头：siMLPe 式 DCT–MLP 给初始估计，flow matching 预测 DCT 残差；逐人 path + 跨人 interaction block，并读取共享预测器的视觉特征
- 参数量：未公开　速度：未公开　训练数据：EgoHumans + Harmony4D：13 类活动、2–4 人同步第一视角，共 220 段录制，按录制划分保留官方测试集；重采样 20 fps，384×384
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可（论文）
- 来源：<https://arxiv.org/abs/2612.08637>

正文核对：
- **released** — “arXiv:2612.08637v1 [cs.CV] 05 Dec 2026”
- **architecture** — “we propose TeamEgoWAM, a multi-agent egocentric world action model which jointly forecasts the 3D action of a variable number of people”
- **backbone** — “A single predictor, initialized from V-JEPA 2.1 [ 34 ] , reads the agent’s own egocentric history together with the past actions of all agents”
- **backbone** — “Both steps share one transformer: the ViT predictor of V-JEPA 2.1, initialized from its official weights.”
- **actionHead** — “The head does not forecast from scratch. It predicts a correction to the initial estimate, the residual, in the DCT domain [ 33 ] :”
- **actionHead** — “The head is a transformer with one path per person and shared weights.”
- **architecture** — “The result is one shared representation with three readouts: the group’s 3D actions, future world states and future egocentric videos”
- **benchmark** — “TeamEgoWAM 135.4 87.3 159.6”
- **benchmark** — “TeamEgoWAM 89.91 93.48”
- **benchmark** — “TeamEgoWAM Wan2.1-1.3B 21.39 0.175 51.7 0.740 50.0”
- **benchmark** — “TeamEgoWAM 58.6 0.050 0.872 26.11 83.8”
- **trainingData** — “We train TeamEgoWAM on all recordings of EgoHumans [ 24 ] and Harmony4D [ 25 ] that provide synchronized egocentric videos of every participant”
- **params** — “「注」正文只给出 V-JEPA 2.1-L 预测器与 Wan2.1-VACE-1.3B 视频解码骨干，未报整体参数量；params 记未公开。”
- **hz** — “「注」正文未报闭环控制频率；20 fps 为序列/视频预测帧率（预测 15–20 帧），不是闭环控制频率，controlHz 记 null。”
- **openness** — “Code will be released upon publication.”
- **openness** — “「注」2026-12-10 检索未见 TeamEgoWAM 官方 GitHub / Hugging Face 入口；论文写明代码待发表后放出，权重/代码/数据三项记 unknown（未见公开）。”
- **family** — “「注」TeamEgoWAM 自述为 world action model，联合预测群体 3D 动作与未来世界状态，故归 WAM；其动作是人/多机器人 3D 关节，非单一机器人 VLA 策略。”
- **decision** — “「注」收录：具名模型 TeamEgoWAM，有完整架构（共享预测器+动作头+状态读出+视频解码）与 Harmony4D/EgoHumans/RoboFactory 成绩，非纯方法改进。”

### Terrain-Grounded Imagination (TGI)（`terrain-grounded-imagination`）

- 论文：https://arxiv.org/abs/2611.41771
- 机构 / 发布：ETH Zürich, Robotic Systems Lab · 2026-11
- 框架：策略 pi_phi / critic V_psi 为 MLP [512,256,128] / [512,256]（ELU）；可微世界模型 f_theta 为 MLP 3×1024（LN+SiLU）； foothold 预测模型 FPM [128,128]（LN+LeakyReLU） + 输出关节目标 q^* 给 50 Hz PD 控制器；世界模型在 20 ms 步上自回归想象 32 步，回报经世界模型/地形查询/reward 反传，支撑不足的触地cut梯度由 critic 接管
- 参数量：未公开　速度：50 Hz　训练数据：未公开
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 MIT
- 来源：<https://arxiv.org/abs/2611.41771> · <https://github.com/leggedrobotics/terrain-grounded-imagination>

正文核对：
- **framework.backbone** — “pi_phi / V_psi (ELU) [512, 256, 128] / [512, 256]”
- **framework.backbone** — “World model f_theta MLP 3x 1024 , LN, SiLU, Muon”
- **framework.actionHead** — “The action a sets joint targets q^* for proportional-derivative (PD) control at 50 Hz”
- **framework.architecture** — “Terrain-grounded imagination (TGI), a method for training perceptive legged locomotion entirely in a world model that learns only the robot”
- **framework.params** — “「注」正文 Table I 给出各网络隐层尺寸，但未汇总总参数量”
- **benchmark** — “91.8+- 1.2”
- **benchmark** — “91.0+- 2.1”
- **family** — “「注」正文称 a learned, differentiable transition function，回报经世界模型与地形查询反传（reparameterized actions），50 Hz 出 PD 关节目标，符合运控定义”
- **openness.code** — “Licensed under the MIT License (see LICENSE).（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方仓库只给训练与导出脚本，未见预训练权重或 HF 模型卡（来源：官方仓库，非论文正文）”

### TesserAct（`tesseract`）

- 论文：https://arxiv.org/abs/2504.20995
- 机构 / 发布：UMass Amherst / HKUST / Harvard University · 2025-04
- 框架：在 CogVideoX 上微调的潜空间视频扩散模型（沿用其 3D VAE，DiT 主干） + 世界模型不出动作；配套逆动力学模型（PointNet 编码 4D 点云 + 指令 embedding + MLP）输出 7-DoF 动作
- 参数量：未公开　速度：未公开　训练数据：自建 4D 具身视频数据集：RLBench 合成 80k、RT1 Fractal 80k、Bridge 25k、Something-Something V2 100k（真机数据用 Rolling Depth / Marigold 标注深度与法线）
- 开源：权重 open / 代码 open / 数据 partial / 许可 未公开
- 来源：<https://arxiv.org/abs/2504.20995> · <https://github.com/UMass-Embodied-AGI/TesserAct>

正文核对：
- **params** — “「注」正文只说在 CogVideoX 上修改并微调，未给模型参数量，判未公开。”
- **backbone** — “we modify and fine-tune CogVideoX[69]to serve as our RGB-DN prediction model, leveraging the pre-trained knowledge within it to effectively bootstrap our 4D model”
- **actionHead** — “we employ an inverse dynamics model built on the 4D point clouds, predicting the appropriate robot action a_i based on the current state s_i”
- **architecture** — “we utilize the 3D VAE[35 , 60]from CogVideoX to separately encode the RGB(v), depth(d), and normal(n)videos, without any additional fine-tuning of the VAE”
- **trainingData** — “our RGB-DN dataset, even with automatic annotation, comprises only about 200k data points, which is insufficient to train a world model from scratch”
- **benchmark** — “TesserAct(Ours)21.59 75.86 20.27 22.07 66.80 82.60 15.74 7.32 27.80 0.2030”
- **benchmark** — “4DWM(Ours)88 80 44 70 70 56 73 62 41”
- **controlHz** — “「注」全文 0 次出现 Hz 或控制频率；Table 4 只给新视角合成的 Time Costs（Ours ~1 mins）。”
- **github** — “https://github.com/UMass-Embodied-AGI/TesserAct”
- **site** — “https://TesserActWorld.github.io”
- **hf** — “https://huggingface.co/anyeZHY/tesseract”
- **openness.weights** — “We have released the inference code and TesserAct-v0.1 model weights!（来源：官方仓库，非论文正文）”
- **openness.code** — “We have released the training code and data generation scripts!（来源：官方仓库，非论文正文）”
- **openness.data** — “We don't have a clear plan for releasing the whole dataset yet, because depth data is usually stored as floats（来源：官方仓库，非论文正文）”

### Thinker-RSI（`thinker-rsi`）

- 论文：https://arxiv.org/abs/2612.18668
- 机构 / 发布：UBTECH（优必选）Thinker Team · 2026-12
- 框架：S2 推理内核 GPT-6-Astra（high reasoning effort）；S1 技能含 pi_0.5 VLA、Thinker-VLA、Thinker-WM（A2V 预测）、Whole-Body VLA（VLA+运动跟踪解码器共享潜动作）、ARDY 动作生成 + GMR 重定向 + SONIC 跟踪；感知几何工具含 SAM 3 与深度 + S2 选择候选与执行前缀，S1 技能落地：VLA 每候选 24 步动作、WAM 仅前向预测供复核、几何条件动作经 ARDY→GMR→臂 IK 生成任务条件参考；S0 实时控制器执行已批准前缀（SONIC 跟踪全身参考、臂/夹爪命令、双 bimanual IK 修正）
- 参数量：未公开　速度：未公开　训练数据：RoboDojo 10 任务 × 10 trials、RoboColiseum 5 任务 × 10 layouts、DexJoCo 6 任务 × 10 trials、SIMPLE 仿真，真机 UBTECH Walker C1 / Cruzr S2；另为不可靠子任务补采 rollout；双环 RSI 两任务的数据采集/验证/测试用不重叠布局
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY-NC-SA 4.0（论文）
- 来源：<https://arxiv.org/abs/2612.18668> · <https://github.com/UBTECH-Robot/Thinker-RSI>

正文核对：
- **released** — “arXiv:2612.18668v3 [cs.AI] 15 Dec 2026”
- **org** — “Thinker Team, UBTECH”
- **family** — “「注」具名 agent 系统：三系统 S2/S1/S0 + 双环 RSI，归 EmbodiedAgent；有自身架构与多基准/真机成绩，非纯 harness 封装”
- **decision** — “「注」收录：具名 agent 系统 Thinker-RSI，有自身三系统架构与双环 RSI，RoboDojo/RoboColiseum/DexJoCo/Walker C1/Cruzr S2 多组成绩；非纯训练技巧/综述/benchmark”
- **framework.architecture** — “Thinker-RSI adopts a three-system architecture, integrating a reasoning agent (S2), a heterogeneous skill library (S1), and a real-time control system (S0).”
- **framework.architecture** — “At its core is a dual-loop recursive self-improvement mechanism: Harness RSI refines task strategies, skill orchestration, and recovery behaviors through accumulated experience”
- **framework.architecture** — “Harness RSI uses Historical Memory Reuse (HMR) to retain relevant visual evidence and refine guidance for skill selection, progress verification, and failure recovery.”
- **framework.architecture** — “Policy RSI uses verified action segments to train the VLA and executed actions paired with subsequent observations to train the WAM.”
- **framework.architecture** — “In Action-to-Video (A2V) mode, Thinker-WM [ 21 ] predicts scene changes for each proposal so that S2 can decide which action sequence to execute and how far to proceed.”
- **framework.backbone** — “All configurations use S0 for low-level arm and gripper control. The pi_0.5 VLA [ 16 ] supplies commands in S1 + S0 , and GPT-6-Astra supplies commands in S2 + S0 .”
- **framework.backbone** — “All configurations use S0, and all S2 configurations use GPT-6-Astra with high reasoning effort.”
- **framework.backbone** — “Thinker-VLA (S1) provides arm actions, and S0 executes them while SONIC controls the waist and legs.”
- **framework.backbone** — “Whole-Body VLA adopts a VLA policy coupled with a motion tracking decoder through a shared latent action space.”
- **framework.backbone** — “ARDY [ 36 ] receives the language description, recent source-motion history, and sparse targets formed from scene constraints and retrieved poses.”
- **framework.actionHead** — “The real-time controller (S0) executes the approved output, and the agent verifies progress from new observations.”
- **framework.actionHead** — “S0 executes the approved prefix and returns measured observations.”
- **framework.actionHead** — “In both VLA review configurations, S2 reviews three 24-step VLA proposals alongside current observations, selects a proposal, and decides how many steps to execute.”
- **framework.actionHead** — “The motion decoder converts each latent action into whole-body joint references conditioned on the current robot state”
- **framework.actionHead** — “S2 can continue with S1 when these checks pass or direct S0 to correct the motion through bimanual inverse kinematics (IK).”
- **framework.params** — “「注」正文未披露 GPT-6-Astra、pi_0.5、Thinker-VLA/Thinker-WM、Whole-Body VLA 等参数量，params 记未公开”
- **training.data** — “We run ten trials per configuration on each of ten RoboDojo tasks and five RoboColiseum tasks.”
- **training.data** — “We assess Thinker-RSI on six DexJoCo tasks.”
- **training.data** — “For dual-loop RSI on bowl stacking and ball pouring, data collection, checkpoint validation, and final testing use disjoint layouts.”
- **training.compute** — “「注」正文未报告训练 GPU 型号/数量与步数；Policy RSI 用验证过的子任务段与动作-观测对更新 VLA/WAM，候选经组件分与闭环任务双重验证后采纳”
- **training.compute** — “Candidate VLA checkpoints are tested on subtask completion from matched starting states”
- **perf.controlHz** — “Here t indexes robot action steps; S2 is invoked at review points rather than at every control cycle.”
- **perf.hzNote** — “「注」无统一闭环控制频率：S2 在 review points 调用而非每个控制周期，S0 为实时控制器；RoboDojo 每 episode 上限 60 次 Astra 调用；controlHz 记 null”
- **perf.hzNote** — “RoboDojo uses high reasoning effort for S2 and limits each episode to 60 Astra calls and the benchmark’s task-specific execution budget.”
- **perf.benchmarks[0]** — “Table 1 shows that RGB-D review achieves 45% success across ten tasks, compared with 25% for standalone VLA execution and 13% for direct Astra control.”
- **perf.benchmarks[0]** — “Mean S2 calls 0.00 42.00 32.79 23.52 25.40”
- **perf.benchmarks[0]** — “Mean S2 tokens(M)0.00 0.69 1.18 1.15 1.38”
- **perf.benchmarks[1]** — “On stack_bowls and pour_balls_into_vase , Table 2 shows that Harness RSI raises success from 60% to 80% by refining HMR checks and recovery strategies.”
- **perf.benchmarks[1]** — “With both updates, Thinker-RSI achieves 90% success”
- **perf.benchmarks[1]** — “reduces mean S2 calls from 27.42 to 21.00 and token usage from 1.40 to 0.58 million per successful episode.”
- **perf.benchmarks[2]** — “Table 3 shows that +WAM (RGB) succeeds in 16/50 trials (32%), compared with 7/50 (14%) for trajectory review, 9/50 (18%) for standalone VLA, and 0/50 for direct S2 control.”
- **perf.benchmarks[2]** — “The mean process score rises from 28.0% to 44.13%.”
- **perf.benchmarks[2]** — “Table 4 shows that the mean score rises from 44.13% to 48.53%”
- **perf.benchmarks[3]** — “Table 5 shows that +WAM (RGB) achieves 65.0% mean task success, compared with 55.0% for VLA review, 50.0% for S1 + S0, and 38.3% for S2 + S0.”
- **perf.benchmarks[3]** — “Mean task success rate 50.0% 38.3% 55.0% 65.0%”
- **perf.benchmarks[4]** — “Table 9 reports 9/10 successes for tabletop P&P and 9/10 when the task also requires turning and approaching the basket.”
- **perf.benchmarks[4]** — “The robot succeeds in 7/10 trials when it must additionally squat, grasp the basket, and stand up.”
- **perf.benchmarks[4]** — “It completes the full sequence, including basket transport and sweeping, in 2/10 trials.”
- **perf.benchmarks[5]** — “With S2 coordination, success rises from 3/20 to 12/20 on T1, from 0/20 to 7/20 on T2, and from 0/10 to 3/10 on T3.”
- **perf.benchmarks[5]** — “S2 + S1 + S0 succeeds in 22 of 50 trials, with 10 successes involving recovery within the episode.”
- **perf.benchmarks[5]** — “S1 + S0 succeeds in 3 of 50 trials.”
- **perf.benchmarks[6]** — “S2 + S1 + S0 succeeds in 17 of 20 trials (85%), as reported in Table 14 .”
- **perf.benchmarks[6]** — “S2 tokens per task decrease from approximately 10M to 400k, S2 calls from 355 to 60, and completion time from approximately 60 to 7 minutes.”
- **perf.benchmarks[7]** — “Thinker-RSI (WBC) 10/10 6/10 6/10 73.3%”
- **perf.benchmarks[7]** — “Table 8 reports SIMPLE [ 28 ] simulation results under a different protocol from the five XMovePick trials above.”
- **perf.benchmarks[8]** — “Relative to Generation Only, our method reduces mean wrist reference error from 34.79 to 0.01 cm and executed wrist error from 36.33 to 3.41 cm.”
- **perf.benchmarks[8]** — “Executed wrist rotation error also decreases from 49.12 to 15.82 degrees.”
- **perf.benchmarks[8]** — “Our method instead achieves lower pelvis descent error (1.84 versus 7.71 cm) and lower mean hold drift (0.22 versus 0.30 cm).”
- **openness.weights** — “「注」官方仓库 UBTECH-Robot/Thinker-RSI 仅 README（内容 Coming soon），无权重；HF 搜索为空；weights 记 unknown（未见公开）”
- **openness.code** — “「注」官方仓库仅 README 占位（Coming soon），无代码；项目页无仓库链接；code 记 unknown（未见公开）”
- **openness.data** — “「注」论文未发布自建数据集（RoboDojo/RoboColiseum/DexJoCo 为第三方基准，真机数据自采未开源）；data 记 unknown（未见公开）”
- **openness.code** — “官方仓库 UBTECH-Robot/Thinker-RSI 仅 README，内容 Coming soon（来源：官方仓库，非论文正文）”
- **openness.license** — “License: CC BY-NC-SA 4.0”
- **links.site** — “Project Page: https://thinkercosmos.ubtrobot.com/thinker-rsi/”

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

### TraceGen（`tracegen`）

- 论文：https://arxiv.org/abs/2511.21690
- 机构 / 发布：马里兰大学 · CMU 等 · 2025-11
- 框架：CogVideoX 流匹配解码器 + Prismatic-VLM 多编码器融合；冻结的 DINOv2/SigLIP（RGB）、SigLIP+stem adapter（深度）、T5（文本），只训融合层与解码器 + 无独立动作头：输出未来 3D 场景轨迹（关键点增量），经逆运动学转成关节指令；细节操作需脚本化抓取配合
- 参数量：0.67B（正文 Fig.7 口径）　速度：未公开　训练数据：TraceForge 从人类与机器人视频构造 123K 条轨迹、1.8M 三元组；5 段机器人或手持手机人类视频做 warm-up 微调
- 开源：权重 open / 代码 open / 数据 partial / 许可 官方仓库已加 LICENSE（类型未逐字核对）
- 来源：<https://arxiv.org/abs/2511.21690> · <https://github.com/jayLEE0301/TraceGen>

正文核对：
- **framework.backbone** — “Our model builds on the CogVideoX [ 49 ] architecture and employs a Prismatic-VLM [ 20 ] multi-encoder fusion strategy to integrate heterogeneous visual and linguistic information.”
- **framework.backbone** — “To leverage pretrained representations efficiently, we keep all encoders (DINOv2, SigLIP, T5) frozen throughout training and train only the fusion layer and decoder.”
- **framework.actionHead** — “Given a single RGB-D frame and a language instruction, TraceGen predicts a 3D trace, which is converted to joint commands via inverse kinematics.”
- **framework.architecture** — “We propose TraceGen , a world model that predicts future motion directly in 3D trace-space rather than pixels.”
- **params** — “except TraceGen (0.67B) —fail to produce executable trajectories in the zero-shot setting”
- **benchmark** — “With five target-robot videos, the pretrained model achieves an overall success rate of 80% , whereas the scratch model attains 25% .”
- **benchmark** — “Increasing warmup to fifteen videos yields limited additional improvement for the pretrained model ( 82.5% ) and marginal change for the scratch variant ( 30% ).”
- **benchmark** — “TraceGen, finetuned on 5 in-the-wild handheld phone videos, successfully executes four manipulation tasks, with a success rate of 67.5%.”
- **hzNote** — “TraceGen runs 3.8x faster than trace-generation baselines and over 50x faster than large video-generation models.”
- **code** — “官方仓库 jayLEE0301/TraceGen 公开训练与评测代码并已加 LICENSE（来源：官方仓库，非论文正文）”
- **weights** — “HF 仓库 JayLee131/TraceGen 与 furonghuang-lab/tracegen 集合放出预训练 checkpoint（来源：官方仓库，非论文正文）”
- **data** — “「注」官方只发布五个数据集的训练/测试标签与 checkpoint，未打包完整 123K 视频语料，判为 partial”

### TSV（`tsv`）

- 论文：https://arxiv.org/abs/2612.24688
- 机构 / 发布：香港科技大学 / 香港大学 / 北京大学 / 腾讯 Robotics X / 福田实验室 · 2026-12
- 框架：冻结 DINOv2 ViT-B/14 + RoBERTa（SteerViT 可转向视觉编码器：focus 嵌入经 connector 作 gated cross-attention 的 K/V，适配后冻结）；Think 用外部 VLM（GPT 6.1-sol medium）规划；Verify 复用同一冻结 SteerViT + SteerACT：12 个可学习动作 query（H=12）经 3 层 pre-norm Transformer decoder（256-D、8 头）读 1,152 视觉 token + 动作文本 token + 2 个状态 token；4/8 个 cross-attention 头加空间 log-prior 偏置；锚点重采样（16 query/视图，4×4 正弦锚）+ 最多 3 条历史（0.2/0.4/0.6 s）经 1 层 4 头 temporal Transformer 融合，门控读出后共享 tanh MLP 输出 7-D 动作块
- 参数量：未公开　速度：30 Hz　训练数据：仿真：LIBERO 40 任务 2,000 条示范（约 337k 帧），10 epochs / 26.3k steps；SteerViT focus 适配约 2.4M 图像-掩膜对（130 标准 + 14 CF-OOD 任务，80/10/10）；CF verifier 约 3.9k 记录（105 task keys）；真机：6-DoF DOBOT 臂 450 条示范（150 红→篮、150 蓝→篮、150 红→蓝），8 个泛化探针 × 3 轮 × 20 trials = 480 trials
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文）
- 来源：<https://arxiv.org/abs/2612.24688>

正文核对：
- **released** — “arXiv:2612.24688v2 [cs.RO] 16 Dec 2026”
- **org** — “The Hong Kong University of Science and Technology”
- **org** — “University of Hong Kong”
- **org** — “Peking University”
- **org** — “Tencent Robotics X”
- **org** — “Futian Lab”
- **family** — “「注」TSV 是规划-执行-验证闭环的双时间尺度具身智能体系统：Think 为控制环外 VLM 规划器、SteerACT 为实时视运动策略（470M）、Verify 为共享特征监控器；按雷达 EmbodiedAgent（规划/记忆）归档，与 Hy-Embodied-Apexio/PAT 同类。”
- **framework.architecture** — “we present Think, SteerACT, and Verify (TSV), a lightweight dual-timescale framework that keeps pretrained backbones frozen.”
- **framework.architecture** — “Outside the control loop, Think plans instruction–focus subtasks and is invoked on demand only for goal review and replanning.”
- **framework.architecture** — “while Verify runs asynchronously on the same features to drive transitions and flush stale chunks.”
- **framework.backbone** — “SteerViT [ 18 ] grounds f_k in both 336x 336 views: normalized RoBERTa [ 14 ] focus embeddings pass through a connector to provide keys and values for gated cross-attention”
- **framework.backbone** — “Think uses GPT 6.1-sol (medium)”
- **framework.actionHead** — “twelve learned action queries ( H=12 ) pass through three pre-norm Transformer decoder layers (256-D, eight heads)”
- **framework.actionHead** — “a shared tanh MLP maps Z_t to 7-D action chunks”
- **framework.params** — “our 470M-parameter policy achieves 98.70% on LIBERO, 48.07% on LIBERO-CF ( > 2 x pi_0.5 ), and 52.28% on LIBERO-Dynamic.”
- **framework.params** — “E removes resampling and ~ 0.53M parameters.”
- **training.data** — “Policy training uses all 2,000 demonstrations across 40 LIBERO tasks”
- **training.data** — “SteerViT focus adaptation transfers object-level perception to control using ~ 2.4M image–mask pairs from 130 standard and 14 CF-OOD tasks”
- **training.data** — “The CF verifier learns failure recognition from standard supervision plus benchmark rollouts ( ~ 3.9k records across 105 task keys”
- **training.data** — “All methods train on 450 shared demonstrations (SAM focus masks) on a 6-DoF DOBOT arm”
- **training.data** — “Each method runs three 20-trial rounds across eight probes (480 trials”
- **training.compute** — “on a Hygon BW1000_H DCU, policy (36.08 ms) and verifier (29.20 ms) calls overlap rather than sum.”
- **perf.controlHz** — “Commands run at 30 Hz scheduled (28–30 Hz measured).”
- **perf.controlHz** — “evaluates 1,800 conditions (40 tasks x 3 motions x 5 trajectories x 3 speeds) at 20 Hz”
- **perf.latencyMs** — “SteerACT takes 16.6 ms per call”
- **perf.benchmarks** — “our 470M-parameter policy achieves 98.70% on LIBERO, 48.07% on LIBERO-CF ( > 2 x pi_0.5 ), and 52.28% on LIBERO-Dynamic.”
- **perf.benchmarks** — “LIBERO runs 2,000 trials (50/task) and our LIBERO-CF evaluation [ 6 ] runs 3,250 trials”
- **perf.benchmarks** — “Without VLA or video-generation pretraining, TSV reaches 71.7% overall and leads seven of eight probes (Table III )”
- **perf.benchmarks** — “TSV reaches 71.7% across eight generalization probes (480 trials)”
- **openness.weights** — “「注」2026-12-18 检索论文正文、arXiv 页与 PDF、GitHub/HF：未见官方仓库、项目页或权重入口，正文未声明开源；weights 判 unknown（未见公开）。”
- **openness.code** — “「注」正文、arXiv 页与 PDF 均未给代码仓库链接，GitHub 检索 TSV / Think SteerACT Verify 未见官方仓库；code 判 unknown（未见公开）。”
- **openness.data** — “「注」正文未给数据发布入口（仿真用 LIBERO 公开数据，真机 450 条自采示范未声明发布）；data 判 unknown（未见公开）。”
- **openness.license** — “License: CC BY 4.0”
- **decision** — “「注」收录：具名系统 TSV（含具名策略 SteerACT），有架构（Think/SteerACT/Verify 双时间尺度 + 空间偏置 + 锚定时间记忆）与 LIBERO 98.70% / LIBERO-CF 48.07% / LIBERO-Dynamic 52.28% / 真机 71.7% 成绩；不是纯训练技巧或加模块论文。”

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

### UA-WAM（`ua-wam`）

- 论文：https://arxiv.org/abs/2612.03374
- 机构 / 发布：复旦大学 · 2026-12
- 框架：OpenWAM-α 预训练视频生成骨干 + UniDexTok 统一手状态 tokenizer（把异构手状态编码成离散 code） + 沿用 OpenWAM-α 的 flow-matching 动作专家；统一动作表示让不同手型共享同一动作空间
- 参数量：未公开　速度：未公开　训练数据：UniDexTok 在 DexYCB / OakInk-v2 / EgoDex 人手数据、LET / Dexora / LinkerHand 真机数据与自采真机上预训练；下游三款灵巧手真机任务
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文）
- 来源：<https://arxiv.org/abs/2612.03374>

正文核对：
- **backbone** — “UA-WAM is built upon OpenWAM- alpha , retaining its pretrained video-generation backbone and flow-matching action expert.”
- **actionHead** — “Canonicalized hand states are encoded by the pretrained UniDexTok into a compact sequence of discrete codes.”
- **benchmark** — “UA-WAM achieves an overall success rate of 61.25% , compared with 53.33% for OpenWAM- alpha”
- **benchmark** — “UniDexTok reduces the average MPJAE from 15.63 degrees to 0.16 degrees and reduces the average MPJPE from 18.51 mm to 0.18 mm.”

### uni-robot-agent（`uni-robot-agent`）

- 论文：https://arxiv.org/abs/2611.01560
- 机构 / 发布：Tsinghua University / UC Berkeley · 2026-11
- 框架：模型无关 harness：主结果用 Qwen3.8-Flash-Next（125B）与 GPT-6 Astra，另测 DeepSeek-V4.1-Flash 等开源权重模型 + agent 通过共享工具集（motion / perception / skills / episode control）经环境 adapter 落地动作；支持 background 工具调用与资源感知调度，推理与执行两阶段流水线
- 参数量：未公开　速度：未公开　训练数据：无训练：零样本直接使用现成模型；在 RoboDojo 42 任务（3 seeds × 2 layouts，252 episodes）与自建 19 项真机任务上评测；交互记录可留存用于后续训练
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 MIT（GitHub 仓库，非论文正文）；论文 CC BY 4.0
- 来源：<https://arxiv.org/abs/2611.01560> · <https://github.com/Open-RUA/uni-robot-agent>

正文核对：
- **org** — “Affiliation: Tsinghua University UC Berkeley”
- **backbone** — “an out-of-the-box Qwen3.8-Flash-Next achieves a RoboDojo Score of 31.39, surpassing the published GPT-6 Astra–RoboProbe result of 28.97”
- **backbone** — “The proposed uni-robot-agent enables competitive manipulation performance with open-weight models, including Qwen and DeepSeek, in both simulation and physical environments.”
- **params** — “Within Qwen3.8, Flash-Next (125B) achieves higher SR and Score than the 27B model.”
- **actionHead** — “We give agents a shared set of tools for motion, perception, skills, and episode control, with common arguments, units, and feedback formats.”
- **architecture** — “A tool call passes through five layers with explicit interfaces (Figure 2).”
- **architecture** — “We combine background tool calls with resource-aware scheduling to satisfy both requirements, forming a pipeline between agent reasoning and tool execution.”
- **architecture** — “Our simulation uses the inputs of realistic robotics applications, providing only RGB images and camera calibration, robot proprioception and descriptions, and task instructions.”
- **trainingData** — “We evaluate 42 RoboDojo ( Chen et al., 2026a ) tasks spanning generalization, memory, precision, long-horizon execution, and open-vocabulary instruction following.”
- **trainingData** — “The resulting interaction records can also be combined for subsequent training.”
- **compute** — “Qwen offers a favorable trade-off between the performance and the cost, reaching 31.39 score at $1.09 per episode.”
- **benchmark** — “Qwen3.8-Flash-Next with uni-robot-agent achieves 25.00% SR and 31.39 Score”
- **benchmark** — “GPT-6 Astra uni-robot-agent 31.94/37.15 20.83/28.75 39.58/50.31 80.56/80.56 60.42/62.71 46.67/51.90”
- **benchmark** — “GPT-6 Astra uni-robot-agent + depth 43.06/47.85 29.17/36.04 52.08/60.31 75.00/75.42 62.50/64.17 52.36/56.76”
- **benchmark** — “Qwen3.8-Flash-Next with uni-robot-agent achieves a Score of 53.50”
- **benchmark** — “Total uparrow 47.75 43.50 80.50 53.50”
- **hzNote** — “it ranges from 84.5% to 93.8% in the pipelined episodes and is zero in all five serial episodes”
- **hzNote** — “the pipelined runs have shorter episode durations on all five tasks, with observed reductions ranging from 4.8% to 73.7% relative to serial execution”
- **openness.code** — “This project is licensed under the MIT License.（来源：官方仓库，非论文正文）”
- **links.github** — “A Unified Robot-Use Agent Harness Across Environments（来源：官方仓库，非论文正文）”
- **links.github** — “「注」https://github.com/Open-RUA/uni-robot-agent（可访问，MIT 许可；不在论文正文中，来自官方项目页）”
- **links.site** — “「注」https://openrua.ai/uni-robot-agent（官方项目页，可访问；不在论文正文中）”
- **openness.weights** — “「注」官方仓库仅含 harness 代码与文档（PyPI 包 uni-robot-agent），未发布自有权重/checkpoint；主结果使用外部开源权重 Qwen3.8-Flash-Next、DeepSeek-V4.1-Flash”
- **openness.data** — “「注」官方仓库与 README 未提供数据集下载，仅提供 RoboDojo 等环境集成；data 记 unknown”
- **license** — “License: CC BY 4.0”
- **family** — “「注」按任务性质归类：robot-use agent harness（工具调用型具身智能体系统），归入 EmbodiedAgent”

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

### Unified-RUA（Unified-RUA-4B）（`unified-rua`）

- 论文：https://arxiv.org/abs/2612.16356
- 机构 / 发布：South China University of Technology / The Chinese University of Hong Kong / Wuhan University · 2026-12
- 框架：RoboBrain2.5-4B（4B VLM；LM head 与输入嵌入 100% 冻结，LoRA 训练后合并；预留 256 个动作子词表 token） + 无独立动作头：在冻结 LM head 上经互补 logit mask + 并行动作查询（每臂 K=25，双臂 2K=50）单次前向解码 6-DoF 非周期 Legendre 轨迹块（0.40 s / 8 步 @20 Hz）；文本/工具调用时屏蔽动作 token（0.000% 泄漏）
- 参数量：4B（RoboBrain2.5-4B）　速度：20 Hz　训练数据：单阶段离线 SFT：LIBERO、RoboDojo、RoboTwin 2.0（干净 + 域随机化）、6 个真机 OXE 数据集、空间 VQA、通用 VQA、28 个函数调用 schema；混合比例为机器人轨迹 83.5% / 多模态 VQA 11.5% / 通用工具 schema 5.0%
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license
- 来源：<https://arxiv.org/abs/2612.16356>

正文核对：
- **framework.backbone** — “We instantiate Unified-RUA on RoboBrain2.5-4B ( Tan et al., 2026 ) with the LM head 100% frozen”
- **framework.params** — “A single 4B Unified-RUA model outperforms prior RUAs”
- **framework.actionHead** — “Its unified output interface decodes a trajectory chunk in one forward pass through a dedicated sub-vocabulary of the frozen language head.”
- **framework.actionHead** — “Unified-RUA keeps the tied input-embedding and LM head weights 100% frozen and reserves an ordered action sub-vocabulary”
- **framework.architecture** — “combines multimodal reasoning, tool use, and continuous trajectory generation without a separate action head or an external 3D perception or inverse kinematics pipeline”
- **framework.architecture** — “In the unified generation stream , greedy decoding of the first token determines whether the model acts immediately or deliberates.”
- **training.data** — “single-stage offline SFT ( 20,000 base steps plus 1,200 subgoal-alignment steps) on robot trajectories ( 83.5% ), multimodal VQA ( 11.5% ), and general tool schemas ( 5.0% )”
- **training.data** — “combines LIBERO ( Liu et al., 2023a ) , RoboDojo ( Chen et al., 2026a ) , RoboTwin 2.0 ( Chen et al., 2026b ) (clean and domain-randomized), six real-robot OXE datasets”
- **training.compute** — “Training runs on 4xNVIDIA B200 GPUs in bfloat16 (global batch size 168 )”
- **training.compute** — “Base co-training executes 20,000 steps ( ~11.4 wall-clock hours)”
- **perf.controlHz** — “Each action chunk spans T_w=0.40 s ( H=8 steps at 20 Hz) using K=25 parallel action queries per arm”
- **perf.hzNote** — “Unified-RUA averages 204.2 ms/chunk across full episodes—with the 88.3% smooth cruising chunks executing at a median of just 95.0 ms/chunk”
- **perf.hzNote** — “zero-pause real-time threshold <400 ms per 0.40 s chunk at 20 Hz”
- **perf.benchmarks** — “reaching 95.4% across 2,000 LIBERO episodes ( Spatial 97.8%, Object 97.4%, Goal 94.8%, LIBERO-10 91.6%)”
- **perf.benchmarks** — “single-pass 14-DoF bimanual control with 6.71 mm TCP MAE ( 1.80^circ rotation MAE, 98.7% gripper accuracy)”
- **perf.benchmarks** — “100.0% ( 100/100 ) stage-anomaly rollback across five dual-arm bodies in RoboTwin 2.0”
- **perf.benchmarks** — “Unified-RUA -4B pairs zero-leakage replies ( 0 leaked tokens) with 20 Hz trajectories to achieve 85.0% ( p_50=10.5 s) and 85.7% ( p_50=10.2 s) within 15 s”
- **perf.benchmarks** — “Unified-RUA -4B attains 96.7% ( 29/30 ) on unseen Tool-Eval-30 (base 93.3% ) and 92.0% ( +24.0 pp) on Spatial-VQA”
- **perf.benchmarks** — “preserving CV-Bench (87.3%), RealWorldQA (69.9%), Where2Place (66.0%), MMMU (49.7%), and ERQA (44.0%)”
- **perf.benchmarks** — “reduces action-token leakage to strictly zero ( 0 leaked tokens, 0.000% )”
- **openness** — “「注」论文正文与 arXiv 摘要页均未给出代码、权重或数据集发布入口；GitHub / Hugging Face 检索未见官方仓库或模型页，openness 三项均记 unknown（2026-12-15 核查）”
- **family** — “「注」判定：具名 RUA 模型/系统发布（Unified-RUA-4B，冻结 LM head 内原生连续轨迹解码 + 首 token 路由的 agent 架构，LIBERO/RoboTwin/零样本桌面/通用能力成绩），按 agent 系统收录，归入 EmbodiedAgent”
- **org** — “South China University of Technology, Guangzhou, China”
- **released** — “arXiv:2612.16356v1 [cs.RO] 10 Dec 2026”
- **license** — “License: arXiv.org perpetual non-exclusive license”

### UniTacHand（`unitachand`）

- 论文：https://arxiv.org/abs/2512.21233
- 机构 / 发布：北京大学 / BeingBeyond · 2025-12
- 框架：双流编码器：CNN 主干处理 MANO UV 图触觉（U_H / U_R），另一路 MLP 处理低维手部位姿；下游策略是 MLP（one-shot 任务再接 ResNet-18 视觉编码器） + 下游策略头为 MLP（SoftHardPickPlace 用 Gumbel Routing MLP，动作块 16 步）；不含视觉-语言主干，也没有语言指令输入
- 参数量：未公开　速度：未公开　训练数据：10 分钟配对（人-机）触觉数据训练对齐编码器；策略侧含人类演示与 1 条真机触觉演示的混合数据
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 README 标 MIT 徽章，但仓库暂未放 LICENSE 文件
- 来源：<https://arxiv.org/abs/2512.21233> · <https://github.com/BeingBeyond/UniTacHand>

正文核对：
- **backbone** — “Each encoder has a two-stream architecture: a CNN backbone processes the high-dimensional tactile UV map ( U_H or U_R ), while a separate MLP processes the low-dimensional pose information”
- **actionHead** — “Network Architecture MLP w/ Gumbel Routing Multi-Head MLP Tactile Encoder (MLP) + Policy (MLP)”
- **architecture** — “we introduce a contrastive learning method to align them into a unified latent space, trained on only 10 minutes of paired data from our data collection system.”
- **hz** — “688 trajectories of data (16k frames at 40 Hz).”
- **benchmark** — “SoftHardPickPlace 25.0 85.0 ObjectLocating 55.0 100.0”
- **benchmark** — “ObjectClassification Real Robot Test Set 15.7 18.9 38.6”
- **benchmark** — “UV-Direct 63.3 Human Data w/ One-Shot Robot Data UniTacHand (Ours) 73.3”
- **released** — “Submitted on 24 Dec 2025”
- **openness** — “仓库当前只有 README 与 docs，无训练/推理代码（来源：官方仓库，非论文正文）”
- **family** — “「注」触觉表征模块：输入是触觉信号/触觉图，输出给上层策略用，本身不产生动作，故归「感知」而非 VLA”
- **links.github** — “https://github.com/BeingBeyond/UniTacHand（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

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

### UniWAVE（`uniwave`）

- 论文：https://arxiv.org/abs/2612.11656
- 机构 / 发布：香港科技大学（HKUST）/ KlingAI Research · 2026-12
- 框架：Wan2.2-TI2V-5B 视频主干（冻结视频 VAE + diffusion transformer），从官方 Wan2.2-TI2V-5B checkpoint 初始化 + 无独立动作专家：末端位姿投影到固定正交平面编码为 Action Image 视频流，轻量 CNN 解码器恢复动作；10 步 flow matching 去噪，每个 32 步动作块执行前 24 步再重规划
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache 2.0（官方仓库；论文正文标 CC BY 4.0）
- 来源：<https://arxiv.org/abs/2612.11656> · <https://github.com/joshmiao/UniWAVE>

正文核对：
- **architecture** — “UniWAVE unifies robot observations and actions within a single video backbone without separate action experts, enabling efficient closed-loop control.”
- **backbone** — “UniWAVE builds on Wan2.2-TI2V-5B [ 38 ] and retains its pretrained video VAE and diffusion transformer backbone.”
- **params** — “UniWAVE builds on Wan2.2-TI2V-5B [ 38 ] and retains its pretrained video VAE and diffusion transformer backbone.”
- **actionHead** — “we employ a lightweight CNN [ 20 ] to assist action decoding with minimal computational overhead”
- **benchmark** — “Without specialized pretraining, UniWAVE achieves a success rate of 21.11% and a score of 27.29 on the RoboDojo benchmark.”
- **benchmark** — “With clean-only training, UniWAVE achieves the highest Clean success rate of 91.32% from 2,500”
- **benchmark** — “With full training, UniWAVE achieves 94.28% average success, and its no-PM variant reaches the best reported average of 95.23%”
- **latency** — “UniWAVE with visual memory and CNN decoding achieves an average latency of 803 ms, compared with 840 ms for FastWAM”
- **trainingData** — “On RoboDojo , we use the official 3,500 training demonstrations across 35 tasks.”
- **released** — “arXiv:2612.11656v1 [cs.RO] 07 Dec 2026”
- **org** — “The Hong Kong University of Science and Technology (HKUST)”
- **org** — “KlingAI Research”
- **weights** — “We release the paper, code and pretrained models.（来源：官方仓库，非论文正文）”
- **weights** — “Release the pretrained Policy, ACWM and IDM checkpoints.（来源：官方仓库，非论文正文）”
- **code** — “Release the inference code and evaluation adapters for RoboDojo and RoboTwin 2.0.（来源：官方仓库，非论文正文）”
- **license** — “UniWAVE code and checkpoints are released under Apache 2.0.（来源：官方仓库，非论文正文）”
- **hzNote** — “「注」正文未给闭环控制频率；只给 A800 上每 32 步动作块的端到端延迟 803 ms（10 去噪步）”
- **params** — “「注」主干 5B 来自 Wan2.2-TI2V-5B 名称；CNN 解码器等新增模块参数量正文未报”
- **data** — “「注」用公开 RoboDojo / RoboTwin 2.0 基准数据，真机数据未发布，无独立数据集”
- **compute** — “「注」正文未报训练 GPU 型号、卡数或卡时”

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

### UpMimic（`upmimic`）

- 论文：https://arxiv.org/abs/2612.17239
- 机构 / 发布：Max Planck Institute for Informatics / University of Illinois Urbana-Champaign / Impossible Inc. / University of Tübingen · 2026-12
- 框架：预训练形状条件身体控制器（PHC，AMASS 预训练），经交互特征注入与有界参考修正微调 + 动作指定身体与手指的关节 PD 目标；独立手部头从融合特征预测手指目标
- 参数量：未公开　速度：30 Hz　训练数据：InterAct 整合的 OMOMO/GRAB/BEHAVE/InterCap/NeuralDome/IMHD 加 HiPHI 共 13,549 训练、418 测试动作、157 物体；504 训练体形；另评 3,120 条 LIGHT 文本生成与 1,485 条 FORM-HOI 视频重建动作（零样本）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.17239>

正文核对：
- **released** — “arXiv:2612.17239v1 [cs.CV] 10 Dec 2026”
- **family** — “「注」收录判定：摘要「We present UpMimic, a unified physics-based framework that learns a single shape-conditioned policy」，正文给出策略架构与 90.1% 等成绩，为具名策略发布；虽适配预训练控制器但有独立架构/权重，非纯 reuse，按站点惯例归 VLA”
- **framework.architecture** — “a unified physics-based framework that learns a single shape-conditioned policy to execute heterogeneous interaction references while repairing these errors during simulation”
- **framework.architecture** — “UpMimic adapts a pretrained body controller through interaction features and bounded reference corrections”
- **framework.backbone** — “We therefore initialize a body controller [ 21 ] from a shape-conditioned motion imitator pretrained on AMASS [ 27 ]”
- **framework.backbone** — “During interaction training, we fine-tune its weights and adapt it through interaction-feature injection and bounded reference corrections.”
- **framework.architecture** — “Encoders process body/reference, object, and left- and right-hand observations. Their fused feature z_t conditions two adaptation paths.”
- **framework.architecture** — “For references that begin in contact, a learned pretrack phase prepares the interaction before tracking advances.”
- **framework.actionHead** — “Actions specify body and finger targets for joint PD controllers.”
- **framework.actionHead** — “Separate hand heads predict finger targets from z_t and their hand observations.”
- **framework.params** — “The interaction encoders have hidden sizes [512,512,256] for the body group and [256,256,128] for the object and hand groups; the fusion trunk has sizes [512,512,256]”
- **framework.params** — “Policy inputs (5,112 values).”
- **framework.params** — “「注」正文未给出策略总参数量（仅列编码器隐层与输入维度），params 中的总参数量记为未公开”
- **training.data** — “yielding 13,549 training and 418 held-out test motions over 157 objects.”
- **training.data** — “Training uses 504 adult body shapes from AMASS and the interaction datasets.”
- **training.data** — “3,120 text-generated LIGHT [ 46 ] motions using OMOMO objects, and 1,485 video-reconstructed FORM-HOI [ 28 ] motions involving unseen objects”
- **perf.controlHz** — “Policies run in Isaac Sim at 120 Hz simulation and 30 Hz control.”
- **hzNote** — “「注」论文仅在 Isaac Sim 报告 30 Hz 控制频率，无真机闭环频率；G1 实验为仿真，故 controlHz 取仿真闭环 30 Hz 并注明口径”
- **benchmark** — “one policy achieves success rates of 90.1% on held-out captured interactions”
- **benchmark** — “with strong zero-shot generalization at 89.7% on novel text-generated motions”
- **benchmark** — “and 70.0% on video-reconstructed interactions with unseen objects”
- **benchmark** — “Evaluated on five unseen body shapes, the policy achieves success rates of 90.1% on held-out captured interactions”
- **benchmark** — “70.0% on video-reconstructed interactions with unseen objects [ 28 ] , and 89.7% on text-generated motions [ 46 ]”
- **weights** — “「注」官方项目页 https://yuxuan-xue.com/upmimic/ 仅列方法/结果，未给代码或权重下载入口；arXiv 正文与外部检索亦未见官方仓库/HF 模型页，weights 判 unknown”
- **code** — “「注」论文正文与项目页均未给出代码仓库链接，外部检索亦未见官方发布，code 判 unknown”
- **data** — “「注」训练用 InterAct 整合的公开数据集及 FORM-HOI/LIGHT，但未见本项目数据发布入口，data 判 unknown”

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

### VAMOS（`vamos`）

- 论文：https://arxiv.org/abs/2510.20818
- 机构 / 发布：University of Washington / DEVCOM ARL · 2025-10
- 框架：PaliGemma 2 3B（224px，LoRA 监督微调）作高层通用 VLM 规划器；输入单目 RGB + 文本编码目标坐标，输出 2D 像素路径点序列 + 无独立动作头：高层给出 2D 候选路径；低层 affordance 函数（MLP，输出 [0,1] 可通行概率）按路径最小累计 affordance 重排/软采样，选出轨迹交给 Spot 内置低层控制器或 Hound 控制器跟踪航点
- 参数量：未公开　速度：未公开　训练数据：29.8 小时、4 个导航数据集、3 种机器人形态；10% 数据用 GPT-5-mini 标注增强，并与 COCO-QA / Localized Narratives 共训；affordance 数据在 Isaac Lab 程序化地形采集
- 开源：权重 open / 代码 open / 数据 open / 许可 CC BY 4.0（论文 arXiv HTML；官方推理仓库未另给 LICENSE）
- 来源：<https://arxiv.org/abs/2510.20818> · <https://github.com/vamos-vla/vamos>

正文核对：
- **family** — “To this end, we propose Vamos , a hierarchical vision-language-action (VLA) model.”
- **architecture** — “a high-level VLM planner with embodiment-specific, low-level locomotion affordance models, which re-rank the high-level predictions to align with robot capabilities at test time”
- **architecture** — “The interface between these models is a predicted 2D path.”
- **backbone** — “We perform supervised finetuning over a pre-trained PaliGemma 2 3B model”
- **actionHead** — “it provides waypoints for the low-level controller to track, while the low-level controller modulates the high-level predictions via its affordance function F_pi .”
- **actionHead** — “we train an affordance function F_pi , represented as an MLP by minimizing a standard binary cross-entropy loss”
- **params** — “We perform supervised finetuning over a pre-trained PaliGemma 2 3B model”
- **params** — “「注」正文只给高层主干 PaliGemma 2 3B + LoRA，低层 affordance MLP 的参数量全文未披露，故记未公开”
- **trainingData** — “a diverse navigation dataset mix that spans 29.8 hours and contains odometry-labeled data from 4 different robotic navigation datasets taken from 3 different embodiments”
- **compute** — “we train our model for 1 epoch using an Nvidia L40 node of 8 GPUs with a per-device batch size of 8 for about 5 hours.”
- **hzNote** — “High-level inference runs at 1 Hz when the laptop is connected to external power, and around 0.5 Hz otherwise.”
- **controlHz** — “「注」该 1 Hz / 0.5 Hz 是高层 VLM 规划器的推理频率，正文未给低层闭环控制频率，故 controlHz 留 null，频率写入 hzNote”
- **benchmark** — “resulting in a significantly higher overall average success rate (90%) compared to the baselines.”
- **benchmark** — “Affordance modulation maintains Spot’s perfect performance and improves Hound’s overall success rate from 60% to 90%, enabling cross-embodied navigation.”
- **weights** — “https://huggingface.co/mateoguaman/vamos（来源：官方模型卡，非论文正文）”
- **code** — “This is the inference and deployment repo for VAMOS - https://github.com/vamos-vla/vamos（来源：官方仓库，非论文正文）”
- **data** — “This collection contains VLM planner checkpoints, affordance module checkpoints for Spot and HOUND, training datasets, and a demo（来源：官方仓库，非论文正文）”
- **license** — “License: CC BY 4.0 arXiv:2510.20818v1”
- **links.github** — “https://github.com/vamos-vla/vamos（来源：官方仓库，非论文正文）”
- **links.site** — “Website: https://vamos-vla.github.io/”
- **released** — “「注」arXiv 2510.20818 首次提交于 2025-10，released 取 2025-10”

### VeBrain（`vebrain`）

- 论文：https://arxiv.org/abs/2506.00123
- 机构 / 发布：中国科学技术大学 / 上海交通大学 / 商汤科技 / 浙江大学 / 南京大学 / 清华大学 / 厦门大学 / 上海 AI Lab · 2025-05
- 框架：Qwen2.5-VL-7B 多模态大模型（ViT stride 14 + projector + LLM） + 把机器人控制重写成 2D 视觉空间的文本任务（关键点检测 + 具身技能识别），robotic adapter 把 MLLM 的文本控制信号转成底层运动策略：点跟踪模型（Jetson Orin，15 Hz）+ 低层控制器
- 参数量：7B（基于 Qwen2.5-VL-7B）　速度：未公开　训练数据：VeBrain-600k：数百小时采集/清洗/标注的指令数据，用多模态 chain-of-thought 把不同能力混进同一段对话
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 MIT（官方仓库 LICENSE）
- 来源：<https://arxiv.org/abs/2506.00123> · <https://github.com/OpenGVLab/VeBrain>

正文核对：
- **backbone** — “VeBrain is implemented based on Qwen2.5-VL-7B [ 8 ]”
- **backbone** — “While building upon Qwen2.5-VL as our pretrained backbone, we uniquely employ a keypoint-based control mechanism”
- **actionHead** — “a novel robotic adapter is proposed to convert textual control signals from MLLMs to motion policies of real robots.”
- **architecture** — “VeBrain reformulates robotic control into common text-based MLLM tasks in the 2D visual space, thus unifying the objectives and mapping spaces of different tasks.”
- **params** — “VeBrain is implemented based on Qwen2.5-VL-7B [ 8 ]”
- **hz** — “VeBrain is deployed to a Tesla A100 GPU in the cloud, running at 0.5Hz. The tracking model is deployed on the NVIDIA Jetson Orin with a 15Hz running frequency.”
- **benchmark** — “VeBrain (Ours) ✓ 100.0 100.0 90.0 80.0 85.0 90.0 60.0 86.4”
- **benchmark** — “VeBrain (Ours) 70.0 70.0 90.0 60.0 90.0 60.0 80.0 74.3”
- **benchmark** — “VeBrain (Ours) 83.7 72.7 56.6 2322 63.1 71.0 85.3 94.4 83.1 87.7 80.5 70.7 866 77.1”
- **compute** — “taking approximately 2 days on 32 NVIDIA A100 GPUs”
- **openness** — “[[🤗 Model]](https://huggingface.co/OpenGVLab/VeBrain)（来源：官方仓库 README，非论文正文）”
- **license** — “This project is released under the MIT License（来源：官方仓库 README，非论文正文）”
- **released** — “Submitted on 30 May 2025”
- **links.github** — “https://github.com/OpenGVLab/VeBrain（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “https://internvl.github.io/blog/2025-05-26-VeBrain/（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### VeloLoop（`veloloop`）

- 论文：https://arxiv.org/abs/2611.39287
- 机构 / 发布：未公开（单作者 A Adith，正文未标注机构） · 2026-11
- 框架：SigLIP-B/16 视觉塔 + 文本塔 + 状态 MLP；6 层权重共享 MoLA 循环编码器（循环 N 次，loop-KV 记忆），基于 Mixture-of-Loops Transformer + cross-only MoLT 解码器作流匹配动作专家，10 步 Euler，输出 48 步关节 chunk（1.6 s）；不回灌观察编码器
- 参数量：198.8M 参数（155.6M 可训练）　速度：30 Hz　训练数据：Tabletop-1.1k：1,116 条遥操作 pick-and-place 演示，6-DoF 桌面机械臂 + 平行夹爪
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.39287>

正文核对：
- **backbone** — “We present VeloLoop , a vision-language-action (VLA) policy whose observation encoder is a looped Transformer built on the Mixture-of-Loops Transformer (MoLT)”
- **actionHead** — “A cross-only decoder serves as a flow-matching action expert and never feeds back into the loop.”
- **architecture** — “VeloLoop , a looped MoLT encoder over the observation context with a non-looped MoLT decoder as the flow-matching action expert”
- **params** — “VeloLoop has 198.8M parameters, 155.6M trainable.”
- **hz** — “The 30 Hz control loop reads the joint state over CAN and both cameras directly, and executes each 48-step chunk receding-horizon”
- **benchmark** — “VeloLoop reaches an arm error of 3.24 ∘ over 1.6 s action chunks on 56 held-out episodes (holding the current pose: 4.90 ∘ )”
- **benchmark** — “VeloLoop ran an uninterrupted 11-minute session, holding the block in 17 of 25 grasp attempts and placing it at the box 14 times”
- **weights** — “「注」论文正文称 released checkpoint，但未给出官方仓库/HF 地址；GitHub 与 HF 检索未找到对应官方入口，权重/代码/数据均未见公开。”

### Vfly（`vfly`）

- 论文：https://arxiv.org/abs/2612.16377
- 机构 / 发布：Tianjin University（天津大学） · 2026-12
- 框架：冻结 LeVJEPA 视频编码器（FPV 帧→14×14=196 个 patch、每点 1024 维特征）；循环 world–action backbone 用历史 16 帧图像与已执行指令初始化 slot 预测状态 + 无动作头：未来飞行摇杆指令是条件输入，输出为稠密特征网格；由 recurrent command encoder、action-conditioned slot-dynamics network、query-based readout 与 temporal correction 组成
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.16377>

正文核对：
- **released** — “arXiv:2612.16377v1 [cs.RO] 10 Dec 2026”
- **framework.architecture** — “We propose Vfly, a visual world-action model that couples control-driven latent dynamics with spatial visual prediction.”
- **framework.actionHead** — “Vfly treats future flight controls as conditioning inputs and dense spatial visual features as the prediction target.”
- **framework.backbone** — “Vfly implements this formulation through a frozen video encoder and a recurrent world–action backbone.”
- **framework.backbone** — “A frozen LeVJEPA encoder [ 5 ] produces contextual patch features”
- **framework.backbone** — “Each X_j is a 14x 14 spatial grid with 1024 feature channels per location.”
- **framework.architecture** — “We use a common prediction interval delta t=1/60 s for state propagation, feature readout, and temporal correction.”
- **hzNote** — “Images and applied commands are recorded synchronously at 60 Hz over 420 control steps, corresponding to 7 s.”
- **hzNote** — “The subsequent H=240 commands drive a 4.0 s rollout.”
- **benchmark** — “The dataset comprises 7,776 trajectory segments for training and 300 for validation.”
- **benchmark** — “The resulting feature MSEs are 0.13030 for persistence, 0.11829 for mismatched commands, and 0.04672 for Vfly with the recorded commands.”
- **params** — “「注」论文只给出特征维度 14×14×1024 与 16 帧历史，未给出 Vfly 参数量，params 写未公开”
- **weights** — “「注」论文正文未给出官方仓库/HF 权重链接，外部检索亦未见 Vfly 官方发布入口，weights 判 unknown”
- **code** — “「注」论文正文未给出官方代码仓库，外部检索亦未见 Vfly 官方发布入口，code 判 unknown”
- **data** — “「注」论文称数据由 Unity 仿真手动摇杆采集，未给出数据发布入口，data 判 unknown”

### VGMP（`vgmp`）

- 论文：https://arxiv.org/abs/2612.21781
- 机构 / 发布：Shenzhen University · 2026-12
- 框架：未公开 + 不输出连续动作：LLM 输出结构化决策 ACT / OBSERVE / TASK_COMPLETE / ABSTAIN，指定源物体、操作技能与几何目标；确定性几何准入校验后，机器人技能生成笛卡尔运动目标与夹爪动作，由反馈控制器执行
- 参数量：未公开　速度：未公开　训练数据：无需 benchmark 特定演示训练；使用预训练感知与语言模型，评测覆盖 218 仿真条件、RealPack、PackLab-Bench 与 xArm7 真机
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 CC BY 4.0（论文）
- 来源：<https://arxiv.org/abs/2612.21781>

正文核对：
- **released** — “arXiv:2612.21781v1 [cs.RO] 14 Dec 2026”
- **org** — “Affiliation: College of Computer Science & Software Engineering, Shenzhen University (szu.edu.cn) - CN”
- **framework.architecture** — “VGMP ( Vision-Grounded Metric Primitives ), a framework for closed-loop manipulation that reconstructs object-centric geometry from calibrated multi-view RGB-D observations”
- **framework.architecture** — “using visual semantic priors and instance segmentation.”
- **framework.architecture** — “Each primitive records object geometry, supporting visual evidence, and associations across observations.”
- **framework.architecture** — “The planner receives a compact representation of the current metric scene, including object measurements, geometric qualifications, identity evidence, prior operation receipts”
- **framework.backbone** — “a DeepSeek-Flash language model translates task instructions into structured manipulation decisions.”
- **framework.backbone** — “A vision-language model first proposes a qualitative scene inventory of shape categories, counts, and visually supported structural assumptions.”
- **framework.backbone** — “Shape descriptions provide prompts for SAM 3 [ 4 ] , which generates masks independently in each view.”
- **framework.actionHead** — “one of four structured decisions: proposing an action ( ACT ), requesting a new observation ( OBSERVE ), declaring task completion ( TASK_COMPLETE ), or abstaining ( ABSTAIN ).”
- **framework.actionHead** — “Each proposed action is evaluated by a deterministic geometric admission module.”
- **framework.actionHead** — “The skill uses the admitted object and target geometry to generate Cartesian motion goals and gripper actions, executed by a feedback controller using robot proprioception.”
- **framework.params** — “「注」VGMP 不训练专用模型，使用预训练 DeepSeek-Flash、视觉语言模型与 SAM 3；正文未披露任何模型参数量，判未公开。”
- **training.data** — “Its perception and execution modules use robot proprioception, and no benchmark-specific demonstration training is required.”
- **perf.controlHz** — “The learned policies receive fixed-camera and wrist-camera RGB images with a task instruction. They predict ten 7D operational-space actions, execute the first five at 20 Hz”
- **perf.hzNote** — “It includes perception, inference waiting, control computation, and the 20 Hz control cadence.”
- **perf.hzNote** — “「注」20 Hz 为仿真/pi_0.5 基线口径；VGMP 的 LLM 按技能与再观测决策，正文未给自身决策频率或单步延迟，perf.controlHz 记 null。”
- **perf.benchmarks[0]** — “Strict physical success on MetricComp-Bench: successes/tasks (percentage) across 218 conditions and 146 physical initialization groups.”
- **perf.benchmarks[0]** — “Across 218 registered simulated task conditions, VGMP achieves 183/218 (83.9%) strict physical success”
- **perf.benchmarks[0]** — “compared with 111/218 (50.9%) for the strongest of four fully fine-tuned pi_0.5 variants”
- **perf.benchmarks[0]** — “It also achieves 177/218 (81.2%) complete-autonomy success, requiring a valid completion declaration and normal termination.”
- **perf.benchmarks[0]** — “VGMP remains strong across ID and the two distribution shifts, with success rates of 88.3–93.3%.”
- **perf.benchmarks[0]** — “VGMP (ours) 53/60 (88.3%) 53/60 (88.3%) 56/60 (93.3%) 21/38 (55.3%) 183/218 (83.9%) 177/218”
- **perf.benchmarks[1]** — “Executable Challenge is the most difficult setting for all systems: VGMP completes 21/38 tasks (55.3%), compared with 6/38 (15.8%) for the best pi_0.5 policy in this setting.”
- **perf.benchmarks[2]** — “Across 136 feasible orders, VGMP achieves complete autonomy in 86.8% of cases, compared with 63.2% for direct image planning (Table 8 ).”
- **perf.benchmarks[2]** — “VGMP achieves this on 16/24 orders, compared with 0/24 for direct images.”
- **perf.benchmarks[3]** — “With DeepSeek-Flash, VGMP outperforms the native interface in 46/60 cases (0.8450 vs. 0.6105 overall, Table 9 ).”
- **perf.benchmarks[3]** — “PackLab-VLM (9B) 0.922 0.665 0.394 0.660”
- **perf.benchmarks[4]** — “Placement (LG1) 10/10 10/10 10/10 Sorting (LG5) 10/10 8/10 4/10 Regrasping (LG6) 10/10 9/10 6/10”
- **perf.benchmarks[4]** — “Each task–margin configuration is evaluated in ten trials, with the initial object layout changed between trials.”
- **perf.benchmarks[4]** — “We further evaluate VGMP on a UFACTORY xArm7 robot with a parallel gripper and two fixed Intel RealSense D435i RGB-D cameras.”
- **openness.weights** — “「注」论文与外部检索均未找到 VGMP 官方权重或 HF 模型页（不使用自训练模型），判 unknown（未见公开）。”
- **openness.code** — “「注」正文无代码仓库/项目页链接，GitHub 检索未见官方 VGMP 仓库，判 unknown（未见公开）。”
- **openness.data** — “「注」MetricComp-Bench / RealPack 为论文自建评测，未发布数据集下载入口；训练用公开基准，判 unknown（未见公开）。”
- **license** — “License: CC BY 4.0”
- **判定** — “「注」判定：具名 VGMP 闭环操作框架/agent 系统（DeepSeek-Flash 规划 + 几何基元 + 约束准入 + 技能执行），有自身架构与 218 条件/真机成绩；按 EmbodiedAgent 收录。”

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

### Video2Act（`video2act`）

- 论文：https://arxiv.org/abs/2512.03044
- 机构 / 发布：北京大学 · AI2Robotics · 2025-12
- 框架：SigLIP-ViT-L/14 图像编码器 + T5 文本编码器；System 2 用 Hunyuan 视频扩散模型（60 个 transformer block，取前 25 个提特征） + 1B 参数扩散 Transformer（DiT）动作专家，图像/文本/VDM token 经 cross-attention 注入；action chunk H=64
- 参数量：System 1 动作 DiT 1B；System 2 为 Hunyuan VDM（正文未给其参数量）　速度：5.96 Hz　训练数据：RoboTwin 1.0 / 2.0 各 6 个仿真任务（每任务 100 条专家演示）+ Agilex Cobot Magic 6 个真机任务
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 MIT（官方仓库 LICENSE）
- 来源：<https://arxiv.org/abs/2512.03044> · <https://github.com/jiayueru/Video2Act>

正文核对：
- **framework.backbone** — “we employ SigLIP-ViT-L/14 [ 56 ] as the image encoder to extract visual tokens, and a text encoder [ 48 ] to produce instruction embeddings”
- **framework.backbone** — “we adopt the transformer-based Video Diffusion Model Hunyuan [ 31 ] , which includes a pretrained 3D VAE to encode images into latent space and consists of 60 transformer blocks”
- **framework.actionHead** — “For System 1, we employ a 1B-parameter diffusion transformer. The image tokens, text tokens, and VDM tokens are integrated into action DiT through cross-attention.”
- **params** — “For System 1, we employ a 1B-parameter diffusion transformer.”
- **framework.architecture** — “the VDM acts as a slow perceptual module (System 2) that extracts spatio-motional representations, while the DiT action expert serves as a fast execution module (System 1)”
- **hz** — “the model achieves the best trade-off between accuracy and inference efficiency when the ratio is set to 1:8, resulting in a model inference frequency of 5.96 Hz”
- **hzNote** — “Since we set the action chunk size to H=64 , the overall system achieves real-time, high-frequency control (approximately 380 Hz).”
- **benchmark** — “Video2Act achieves an average success rate of 54.6% and 54.1% across the manipulation tasks in RoboTwin 1.0 and RoboTwin 2.0, respectively.”
- **benchmark** — “Video2Act achieves superior real-world performance with an average success rate of 73.3% on the Agilex Robot, outperforming all baseline methods across six real-world tasks.”
- **code** — “「注」官方仓库 jiayueru/Video2Act 已公开 RoboTwin 2.0 策略实现（policy/video2act），MIT 许可”
- **weights** — “「注」官方仓库 README 写明不含 model checkpoints，TODO 仍挂着 Upload eval checkpoint，故权重判为未见公开”
- **data** — “「注」仓库 README 里 HF 数据集条目 jiayueru/Video2Act-RoboTwin-20Tasks-WAN22 只是 planned，尚未上传”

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

### VIPA-VLA（`vipa-vla`）

- 论文：https://arxiv.org/abs/2512.13080
- 机构 / 发布：北京大学 / 中国人民大学 / BeingBeyond · 2025-12
- 框架：InternVL3.5-2B 语义视觉-语言主干，外挂 Cut3R 3D 视觉编码器，构成双编码器（cross-attention 融合层 + 可学习缩放残差 α） + 后训练接 DiT 动作头，按 flow matching 从动作 query 的隐状态 + 机器人状态条件生成动作 chunk
- 参数量：约 2B（主干 InternVL3.5-2B）　速度：未公开　训练数据：自建 Hand3D：Hand3D-visual 300,368 条 3D 视觉 VQA（9 个人类视频源）+ Hand3D-action 1,030,850 条 3D 动作样本；预训练不用机器人数据
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 README 标 MIT 徽章，但仓库暂未放 LICENSE 文件
- 来源：<https://arxiv.org/abs/2512.13080> · <https://github.com/BeingBeyond/VIPA-VLA>

正文核对：
- **backbone** — “VIPA-VLA is initialized from InternVL3.5-2B [ 84 ] .”
- **backbone** — “we propose VIPA-VLA , a dual-encoder architecture that integrates both semantic and spatial visual representations”
- **actionHead** — “combined with the robot state and processed by a flow-matching action head to predict actions for robotic manipulation.”
- **architecture** — “During training, only the LLM backbone and the action head f_theta are updated to adapt the model to action execution.”
- **params** — “VIPA-VLA is initialized from InternVL3.5-2B [ 84 ] .”
- **benchmark** — “VIPA-VLA ✗ 96.6 98.6 97.0 95.0 96.8”
- **benchmark** — “VIPA-VLA ✗ 92.6 97.2 94.2 85.6 92.4”
- **benchmark** — “pi_0.5 21.5 57.8 44.9 41.4 VIPA-VLA 20.8 67.7 52.8 45.8”
- **benchmark** — “VIPA-VLA 52% / 10% 83% / 60% 57% / 50%”
- **benchmark** — “VIPA-VLA 44% / 20% 83% / 50%”
- **trainingData** — “Total 300,368 100%”
- **compute** — “We pretrain VIPA-VLA with Hand3D-visual for a single epoch in the first stage, cost around 6 hours on 8 NVIDIA A800 GPUs.”
- **released** — “Submitted on 15 Dec 2025”
- **openness** — “仓库当前只有 README 与 docs，README 写明 Code is coming soon（来源：官方仓库，非论文正文）”
- **links.github** — “https://github.com/BeingBeyond/VIPA-VLA（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### VLA-4D（`vla-4d`）

- 论文：https://arxiv.org/abs/2511.17199
- 机构 / 发布：新加坡国立大学（NUS）/ 华中科技大学（HUST） · 2025-11
- 框架：Qwen2.5-VL-7B（VLM：视觉编码器 + LLM）+ VGGT 几何编码器 + Transformer 交叉注意力融合模块 + LLM 后接 action head，输出时空动作 A=[X,T]（空间平移/旋转/夹爪 + 时间变量 Δt）
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2511.17199>

正文核对：
- **params** — “「注」正文只注明主干为 Qwen2.5-VL-7B 与 VGGT，未给 VLA-4D 总参数量，判未公开。”
- **backbone** — “Our VLA-4D model utilizes the pre-trained weights of Qwen2.5-VL-7B [ 35 ] as the VLM (vision encoder + LLM) backbone, and VGGT [ 31 ] as the geometry encoder.”
- **actionHead** — “We formulate the robotic action representation along the spatiotemporal dimension: A=[X,T] , where X , T denote spatiotemporal control variables.”
- **architecture** — “A cross-attention mechanism fuses 3D positions and 1D time into visual features for stronger fine-grained spatiotemporal reasoning of our model.”
- **benchmark** — “VLA-4D (Ours) 97.9 +- 0.2 4.1 98.6 +- 0.3 5.6 97.8 +- 0.3 4.6 94.8 +- 0.8 6.9 97.4 +- 0.3 5.8”
- **controlHz** — “「注」全文 0 次出现 Hz 或闭环控制频率；只给数据采集的固定采样频率与 Table 1 中各任务的平均完成时间（Ours Avg. 5.8 s）。”
- **openness** — “「注」论文正文与 arXiv HTML 页面均无代码/项目主页链接，GitHub/HF 也未找到官方仓库或模型页，三项均判 unknown。”

### VLAS（`vlas`）

- 论文：https://arxiv.org/abs/2502.13508
- 机构 / 发布：西湖大学（Westlake University） · 2025-02
- 框架：LLaVA（CLIP 视觉编码器 + Vicuna/LLaMA 基座），另接 Whisper 语音编码器与 MLP 投影 + 自回归离散动作 token（256 个均匀 bin），再由 detokenizer 转成连续动作值
- 参数量：未公开　速度：未公开　训练数据：SQA（185K 语音问答样本，1152+ 音色）、CSI（CALVIN 指令转语音，约 194K 条音频）、VQA 与 CALVIN 操作数据
- 开源：权重 未公开 / 代码 open / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2502.13508> · <https://github.com/whichwhichgone/VLAS>

正文核对：
- **params** — “VLAS-Base Vicuna-7B 78.7 51.1 72.2 58.1 85.5 62.0”
- **backbone** — “In particular, we use the CLIP (Radford et al., 2021) model as the visual encoder and Vicuna (Chiang et al., 2023), a fine-tuned variant of LLaMA, as the foundation model.”
- **actionHead** — “This concatenated embedding is then fed into the LLM backbone to produce the predicted actions in an autoregressive manner”
- **architecture** — “we propose a novel Voice RAG framework to bolster model performance on tasks that require extensive personal knowledge”
- **trainingData** — “In total, 185K SQA samples were generated, featuring over 1,152 different voices.”
- **trainingCompute** — “All models are trained using 8× A100 GPUs, except for the fine-tuning in Stage I.”
- **benchmark** — “VLAS ^textbf* ABCD/D 94.2% 84.0% 73.2% 64.3% 54.6% 3.70”
- **benchmark** — “VLAS ^textbf* 94.7% 84.6% 100.0% 100.0% 66.7% 86.5%”
- **controlHz** — “Models Actions / Sec (Hz) Len VLAS ^textbf* (r=1) 1.17 2.02 VLAS ^textbf* (r=5) 2.50 3.70 VLAS ^textbf* (r=12) 2.88”
- **github** — “https://github.com/whichwhichgone/VLAS”
- **openness.code** — “This document describes the complete three-stage training pipeline for the VLAS model, including data preparation and training procedures.（来源：官方仓库，非论文正文）”
- **openness.weights** — “「注」官方仓库只有三阶段训练流程与数据准备脚本，未见 checkpoint 链接；HF 上 author=whichwhichgone 无模型页。论文只写「model, data and code will be publicly available」，据此判 unknown。”
- **openness.data** — “「注」SQA / CSI 语料只有生成脚本（ESPnet TTS + LibriSpeech/CALVIN），仓库与 HF 均未见数据集本体，判 unknown。”

### Vlaser（`vlaser`）

- 论文：https://arxiv.org/abs/2510.11027
- 机构 / 发布：上海 AI Lab OpenGVLab / 上海交大 / 浙大 / 南大 / 复旦 / 中科大 / NUS / 深圳大学 · 2025-10
- 框架：InternVL3 主干：InternViT 视觉编码器 + Qwen2.5-1.5B（2B 档）/ Qwen2.5-7B（8B 档）LLM + flow matching 动作专家，与语言模型共享 self-attention；机器人状态编码成 state token、加噪动作编码成 action token 一起送入动作专家，推理 10 步、执行 chunk 大小 2
- 参数量：2B / 8B 两档（正文明确两个尺寸）　速度：未公开　训练数据：Vlaser-6M 具身推理数据集（含 150 万条高质量 grounding QA 对）+ SimplerEnv / RoboTwin 下游微调数据
- 开源：权重 open / 代码 open / 数据 open / 许可 未公开
- 来源：<https://arxiv.org/abs/2510.11027> · <https://github.com/OpenGVLab/Vlaser>

正文核对：
- **backbone** — “Vlaser , built on InternVL3 ( Zhu et al., 2025 ) , integrates embodied reasoning with robot control for embodied agents.”
- **backbone** — “These models utilize InternViT ( Chen et al., 2024 ) as the vision encoder, paired with Qwen2.5-1.5B and Qwen2.5-7B LLMs”
- **actionHead** — “we utilize the flow matching ( Lipman et al., 2023a ) for action prediction based on the llava-like vision-language structure, while sharing the self-attention among the language model and action expert module”
- **params** — “Vlaser focuses on two sizes—2B and 8B—optimized for the computational constraints of robots”
- **benchmark** — “Vlaser-All (2B) 52.5% 87.9% 76.6% 43.3% 65.1%”
- **benchmark** — “Vlaser-All (2B) 91.0% 85.4% 52.1% 76.2% 80.5% 77.7% 18.8% 59.0%”
- **benchmark** — “Avg. 36.8% 55.8% 54.5% 60.7% 61.2% 60.7% 67.5%”
- **openness** — “The code, model and data are available at https://github.com/OpenGVLab/Vlaser/ .”
- **released** — “Submitted on 13 Oct 2025（来源：arXiv 摘要页，非论文正文）”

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

### VPP（`vpp`）

- 论文：https://arxiv.org/abs/2412.14803
- 机构 / 发布：清华大学 IIIS / 上海期智研究院 / 上海 AI Lab / UC Berkeley / 星动纪元（RobotEra） · 2024-12
- 框架：Stable Video Diffusion（SVD）1.5B 视频扩散模型，微调成文本引导视频预测（TVP）模型；文本侧用冻结的 CLIP ViT-B/32 + Video Former 把上采样层的预测表征聚合成定长 token，再由 DiT 扩散策略（沿用 MDT 结构）经 cross-attention 生成 10 步 action chunk
- 参数量：未公开　速度：10 Hz　训练数据：193,690 条人类操作轨迹 + 179,074 条机器人操作轨迹，加上 Calvin ABC / MetaWorld / 真机下游视频；真机另采 2,000 条 Panda（30+ 任务）与 4,000 条 12-DoF 灵巧手（100+ 任务）
- 开源：权重 open / 代码 open / 数据 partial / 许可 MIT（官方仓库 LICENSE，代码）
- 来源：<https://arxiv.org/abs/2412.14803> · <https://github.com/roboterax/video-prediction-policy>

正文核对：
- **backbone** — “We chose the open-sourced Stable Video Diffusion (SVD) model ( Blattmann et al., 2023a ) with 1.5 billion parameters as our foundation.”
- **actionHead** — “a diffusion policy is employed as the action head to generate the action sequence a_0in A based on Q^primeprime .”
- **architecture** — “subsequently, we design networks to aggregate predictive visual representations inside the TVP model and output final robot actions.”
- **hz** — “This modification allows us to achieve a significantly higher frequency of 7-10 Hz with consumer-level NVIDIA RTX 4090 GPU.”
- **latency** — “our approach uses the TVP model as an encoder rather than a denoiser, ensuring that each observation is processed through the TVP model only once, which takes less than 160 ms”
- **benchmark** — “Our proposed Video Prediction Policy significantly improved the previous state-of-the-art result from an average task completion length of 3.35 to 4.33.”
- **benchmark** — “the Video Prediction Policy also achieved the best performance in the MetaWorld benchmark with 50 tasks, outperforming the strongest GR-1 baseline by 10.8% in average success rate.”
- **benchmark** — “Franka Panda DP Susie GR-1 VPP(ours) Seen Tasks 0.42 0.56 0.52 0.85 Unseen Tasks 0.25 0.46 0.38 0.73”
- **benchmark** — “Dexterous Hand DP Susie GR-1 VPP(ours) Seen Tasks 0.28 0.45 0.32 0.75 Unseen Tasks 0.11 0.28 0.15 0.60 Tool-use Tasks 0.05 0.23 0.15 0.68”
- **trainingData** — “The videos used in this stage include 193,690 human manipulation trajectories ( Goyal et al., 2017 ) and 179,074 robotic manipulation trajectories ( O’Neill et al., 2023 )”
- **compute** — “Fine-tuning the video model takes 2-3 days on eight NVIDIA A100 GPUs.”
- **openness** — “This repo is the official PyTorch implementation for ICML Spotlight paper Video Prediction Policy.（来源：官方仓库，非论文正文）”
- **openness** — “svd-robot-calvin | SVD video model finetuned on sthv2, openx and calvin abc video | ~8G（来源：官方仓库，非论文正文）”
- **license** — “MIT License Copyright (c) 2025 Tsinghua University（来源：官方仓库，非论文正文）”
- **released** — “Submitted on 19 Dec 2024（来源：arXiv 摘要页，非论文正文）”
- **benchmark** — “Even with only 10% of the annotated Calvin ABC data used for training, our method still achieved a length of 3.25”
- **benchmark** — “GR-1 0.725 0.327 0.451 0.574 VPP (ours) 0.818 0.493 0.526 0.682”
- **links.github** — “https://github.com/roboterax/video-prediction-policy（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### VPP 2（`vpp-2`）

- 论文：https://arxiv.org/abs/2610.10270
- 机构 / 发布：星动纪元 Robotera / 清华大学 / 香港科技大学（广州）/ UC Berkeley / 上海交通大学 · 2026-10
- 框架：Wan2.1-I2V-14B-480p 视频底座：先在自建操作视频上继续预训练，再后训练 + 一致性蒸馏成单步视觉规划器；底座用 LoRA 适配，文本侧 Wan 系 UMT5/CLIP + 0.9B DiT 动作专家经 MoT 接入，5 步去噪，在预测出的未来潜变量上做隐式逆动力学，一次前向出整个 action chunk
- 参数量：14B 视频底座 + 0.9B 动作专家（合计未在正文给出）　速度：未公开　训练数据：自建大规模操作视频语料：机器人操作数据、人类活动数据、通用视频三类，覆盖 20+ 机器人本体，每段配细粒度 caption 与 event-level 切分
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 MIT（官方仓库 LICENSE，代码；权重/数据各自条款）
- 来源：<https://arxiv.org/abs/2610.10270> · <https://github.com/roboterax/video-prediction-policy-2>

正文核对：
- **backbone** — “VPP2 builds upon the pretrained Wan2.1-I2V-14B model ( Wan et al., 2025 ) and introduces an action expert via a mixture-of-transformers (MoT) architecture ( Liang et al., 2025 ) .”
- **params** — “The action expert is a 0.9B-parameter diffusion transformer (DiT) ( Peebles and Xie, 2023 ) with a standard MoT architecture.”
- **actionHead** — “we introduce an action expert through a mixture-of-transformers (MoT) architecture ( Liang et al., 2025 ) to learn an implicit inverse dynamics model”
- **architecture** — “we post-train and distill the video model into a single-step visual planner with a fixed prediction horizon.”
- **hz** — “The total latency per action chunk is therefore approximately 0.22 seconds.”
- **trainingData** — “Trained on data spanning more than 20 robot embodiments, VPP2 also generalizes to unseen embodiments and tasks, as shown in Figure 5 .”
- **benchmark** — “VPP2 (Ours) 99.2 99.8 98.2 98.0 98.8”
- **benchmark** — “On LIBERO-Pro, VLA baselines drop to at most 11.0% overall, whereas VPP2 reaches 45.0%, with the largest gain on the Task perturbation (47.8% vs. 6.8%)”
- **benchmark** — “On LIBERO-OOD, video-based policies such as Cosmos-Policy, Fast-WAM, and DiT4DiT reach at most 10.5%, while VPP2 achieves 63.9%”
- **benchmark** — “As shown in Table 3 , VPP2 achieves an average score of 39.26 and a success rate of 32.26%, achieving state-of-the-art performance.”
- **benchmark** — “achieving an average success rate of 58.5% across 10 task categories, compared with 40.0% for pi_0.5 ( Intelligence et al., 2025 ) and 20.5% for Fast-WAM ( Yuan et al., 2026 )”
- **openness** — “Code Page: https://github.com/roboterax/video-prediction-policy-2”
- **openness** — “The code is released under the MIT License. Third-party components retain their original licenses（来源：官方仓库，非论文正文）”
- **openness** — “Weights are available on Hugging Face and ModelScope. The Hugging Face repository is public; ModelScope requires an account with access.（来源：官方仓库，非论文正文）”
- **released** — “Submitted on 7 Oct 2026（来源：arXiv 摘要页，非论文正文）”
- **benchmark** — “DiT4DiT ( Ma et al., 2026 ) 98.4 99.6 98.6 97.6 98.6”
- **family** — “「注」论文开篇即写 "World action models (WAMs) have emerged as an important class of generalist robot policies"，且同时生成视频与动作，故归 WAM 而非 VLA”

### VTA（`vta`）

- 论文：https://arxiv.org/abs/2612.19032
- 机构 / 发布：字节跳动 Seed / 清华大学 / 北京大学 / 香港中文大学 · 2026-12
- 框架：MiniMax H3 FL2VA 视频生成骨干（50 层，width 5376，56 heads，~33B，冻结）+ rank-256 LoRA（0.525B，适配 50 主块 + 2 token-refiner 块）；IDM 专家（50 层，width 1024，8 heads，0.682B）；VLA 专家（50 层，width 2048，8 heads，~2B）；三专家以层对齐注意力交换信息；视觉编码器处理 ego+双腕三路观测 + VLA 专家以并行 learned action queries 预测动作 chunk（每行对应一个动作步，双臂世界系目标位置+6D 旋转+夹爪命令），仅执行前 p_n 步后重观测；动作条件化于只读 plan memory 与实时观测；IDM 同时解码动作序列用于逆动力学监督与合成示教
- 参数量：MiniMax H3 FL2VA 视频骨干 ~33B（冻结）+ 可训练 LoRA 0.525B；IDM 0.682B；VLA 专家 ~2B（机器人侧专家合计约 2.7B）；正文未汇总单一总参数量　速度：15 Hz　训练数据：RoboDojo-Open 约 20 h 官方仿真示教；真机 AgileX NERO 自采 13,000 条轨迹 / 约 20 h（三视角，30 Hz 动作）；下游合成示教 1,000 候选经 VLM 过滤保留 760 条 video-action 轨迹
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license（论文）
- 来源：<https://arxiv.org/abs/2612.19032>

正文核对：
- **released** — “arXiv:2612.19032v1 [cs.RO] 11 Dec 2026”
- **org** — “1 ByteDance Seed 2 Tsinghua University 3 Peking University 4 The Chinese University of Hong Kong”
- **family** — “「注」具名视频先验动作模型 VTA：MiniMax H3 视频专家做事件级视觉规划、IDM 编译动作记忆、VLA 专家闭环出动作；按站内「视频/世界模型输出动作」口径归 WAM”
- **decision** — “「注」收录：具名模型/框架 VTA，有自身架构（planner+H3 视频专家+IDM+VLA+动作接地 plan memory 联合训练）与 RoboDojo-Open/RoboTwin/真机成绩；非纯训练技巧/综述/benchmark”
- **framework.architecture** — “We introduce Visual Thought Action (VTA), an agentic framework that grounds pretrained video priors in robot manipulation through visual thought”
- **framework.architecture** — “An inverse dynamics model compiles each visual plan into compact, action-grounded memory, which a vision-language-action expert reuses for high-frequency feedback control.”
- **framework.architecture** — “An agentic planner decomposes complex instructions into semantic subtasks and invokes a video expert to imagine each subtask as a complete visual event.”
- **framework.architecture** — “The experts maintain separate hidden states and exchange information through layer-aligned attention.”
- **framework.architecture** — “During execution within an event, the complete feedback loop, including observation encoding, runs at 15 Hz”
- **framework.backbone** — “VTA adopts the MiniMax H3 FL2VA checkpoint as its video backbone [ 56 ] .”
- **framework.backbone** — “H3-FL2VA video generator 50 5376 56 ~ 33B”
- **framework.backbone** — “Video LoRA (rank 256) [ 29 ] 52 – – 0.525B”
- **framework.backbone** — “IDM 50 1024 8 0.682B”
- **framework.backbone** — “VLA expert (2B) 50 2048 8 ~ 2B”
- **framework.backbone** — “The IDM and VLA use feed-forward dimensions of 3072 and 5120, respectively, with an attention head dimension of 128.”
- **framework.actionHead** — “For each arm, the IDM predicts a world-frame target position, a 6D rotation representation, and a gripper command.”
- **framework.actionHead** — “The VLA predicts action chunks using parallel learned action queries, each responsible for one action row.”
- **framework.actionHead** — “The robot executes the first p_nleq m_n actions, then acquires new observations and predicts another chunk using the same plan memory M_k .”
- **framework.actionHead** — “At each feedback decision, only a prefix of the predicted chunk is executed before incorporating new observations and generating the next chunk.”
- **framework.params** — “「注」正文未汇总单一总参数量；Table IX 给 H3-FL2VA ~33B（冻结）+LoRA 0.525B、IDM 0.682B、VLA 专家 ~2B（机器人侧专家合计约 2.7B）”
- **training.data** — “For RoboDojo-Open, we use approximately 20 hours of official simulation demonstrations.”
- **training.data** — “For real-world experiments, we collect a separate dataset comprising 13,000 trajectories recorded from three camera views, totaling approximately 20 hours.”
- **training.data** — “We evaluate on the AgileX NERO platform [ 1 ] , using three camera views and robot actions at 30 Hz.”
- **training.compute** — “「注」正文未报告训练 GPU 型号/数量与总步数；Stage I rank-256 LoRA（50 主块+2 token-refiner 块）；PPO 100 迭代 × 256 并行仿真环境；IDM 评测取 step 6,600”
- **training.compute** — “Stage I adapts the video expert using rank-256 LoRA applied to the fused QKV and output projections of the 50 main video blocks and two token-refiner blocks.”
- **training.compute** — “We train the VLA executor for 100 PPO iterations using 256 parallel simulation environments and an actor learning rate of 10^-6 .”
- **perf.controlHz** — “Between planning boundaries, the feedback loop operates at 15 Hz, including observation encoding and VLA action prediction.”
- **perf.hzNote** — “「注」15 Hz 为闭环反馈频率（含观测编码与 VLA 动作预测）；真机协议记录动作 30 Hz；视频生成 ~6 s、IDM 编译 ~200 ms 仅在语义边界；VLA 前向 27.0 ms（37 Hz，不含观测编码）”
- **perf.hzNote** — “the complete feedback loop, including observation encoding, operates at 15 Hz”
- **perf.hzNote** — “video generation ( ~ 6 s) and IDM compilation ( ~ 200 ms) are performed only at semantic boundaries”
- **perf.hzNote** — “VLA forward latency (excluding observation encoding) from 105.0 to 27.0 ms ( 3.89x speedup)”
- **perf.benchmarks[0]** — “Mean task success increases to 31.50%, with Stack Blocks by Language and Classify Objects by Language improving from zero to 23% and 31%, respectively.”
- **perf.benchmarks[0]** — “On RoboDojo-Open, a VLA-only policy achieves 0.88% mean success.”
- **perf.benchmarks[0]** — “VTA substantially outperforms InternW0- Delta [ 55 ] , a strong public baseline achieving 10.17% success ( Table I ) .”
- **perf.benchmarks[0]** — “VTA 0 67.00 54.00 23.00 77.00 31.00 0.00 0.00 0.00 31.50”
- **perf.benchmarks[1]** — “VTA video instruction following 0 100.00 97.00 100.00 93.00 96.00 87.00 32.00 100.00 88.13”
- **perf.benchmarks[1]** — “H3 achieves 88.13% under the same target-embodiment adaptation protocol, without additional embodied pretraining”
- **perf.benchmarks[1]** — “Continued embodied pretraining improves BAGEL’s mean video IF rate from 0.75% to 5.38%.”
- **perf.benchmarks[2]** — “On RoboTwin 2.0, VTA is trained on clean scenes and achieves 83.80% success across 50 tasks under the Clean-to-Random (C2R) protocol”
- **perf.benchmarks[2]** — “VTA (ours) 85.08 86.36 83.80 2.56”
- **perf.benchmarks[3]** — “VTA achieves a mean success rate of 81% across the five unseen tasks, substantially outperforming pi_0.5 (14%) and Fast-WAM (4%) ( Table III ).”
- **perf.benchmarks[3]** — “Astra direct control achieves a slightly higher success rate of 84%, but requires approximately 15 minutes per task.”
- **perf.benchmarks[3]** — “VTA achieves comparable success with an average completion time of only 25 seconds, yielding a ~ 36 x speedup.”
- **perf.benchmarks[3]** — “VTA (ours) 90 60 65 95 95 81 ~ 25 s”
- **perf.benchmarks[4]** — “fine-tuning with synthetic demonstrations raises the downstream policy’s mean success from 8.0% to 76.0% across five tasks, with 25 trials per task.”
- **perf.benchmarks[4]** — “Five-task mean 8.0 76.0 +68.0”
- **openness.weights** — “「注」项目页仅 arXiv/PDF 链接，无代码/权重入口；GitHub 搜索无官方仓库，HF 无 VTA 模型；weights 记 unknown（未见公开）”
- **openness.code** — “「注」项目页仅 arXiv/Paper 链接，未见 Code/Weights 入口；GitHub/HF 搜索无官方发布；code 记 unknown（未见公开）”
- **openness.data** — “「注」训练用约 20 h RoboDojo 官方仿真示教与自采真机 13,000 条轨迹均未发布；data 记 unknown（未见公开）”
- **openness.code** — “项目页仅提供 arXiv/Paper 链接，未见 Code/Weights 入口（来源：官方项目页，非论文正文）”
- **openness.license** — “License: arXiv.org perpetual non-exclusive license”
- **links.site** — “Project page: https://visual-thought-action-model.github.io/”

### VTLA（`vtla`）

- 论文：https://arxiv.org/abs/2505.09577
- 机构 / 发布：中科院自动化所 / 三星北京研究院 / 北京智源研究院 · 2025-05
- 框架：Qwen2-VL 7B（LlamaFactory 做 SFT，再做 DPO） + Next Token Prediction：触觉与视觉 token + 文本指令一起自回归出动作 token（x / y / rz 等方向）
- 参数量：未公开　速度：未公开　训练数据：自建仿真视-触-动作-指令数据集：28000 条装配样本（5 种销孔形状，间隙 0.6–2.0 mm，域随机化）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2505.09577>

正文核对：
- **params** — “During the SFT stage, we used the Qwen2-VL 7B model as the base model, with a learning rate of 5x 10^-4 , a batch size of 64, and 10 epochs.”
- **backbone** — “During the SFT stage, we used the Qwen2-VL 7B model as the base model, with a learning rate of 5x 10^-4 , a batch size of 64, and 10 epochs.”
- **actionHead** — “we formulate VTLA as a Next Token Prediction(NTP)task as shown in Fig. 3”
- **architecture** — “we design Vision-Guided Temporally Enhanced Tokens(VGTE)based on the VLM capabilities and the characteristics of vision-tactile manipulation tasks”
- **trainingData** — “The VTLA dataset comprises 28,000 assembly samples, each containing left/right tactile image sequences, a visual image, and an action label.”
- **benchmark** — “VTLA(Ours)100 2.12 98 2.87 96 4.64 90 5.91”
- **benchmark** — “VTLA(Ours)90 5.91 88 4.53 90 4.68 92 3.97 92 4.74”
- **benchmark** — “VTLA 100 1.60 100 1.95 95 4.31”
- **controlHz** — “「注」全文 0 次出现 Hz 或控制频率；Table 2/3/5 只给成功率（Suc）与平均尝试步数（Step）。”
- **site** — “https://sites.google.com/view/vtla”
- **openness** — “「注」官方项目页（Google Sites）只有论文与演示视频的 Google Drive 链接，未见代码、权重或数据集入口；GitHub/HF 上也无官方仓库（同名 VTLA 仓库均为第三方），三项均判 unknown。”

### WAIM（`waim`）

- 论文：https://arxiv.org/abs/2612.26898
- 机构 / 发布：国防科技大学 / 武汉大学 / 北京人形机器人创新中心 / 北京大学 / 深圳大学 / 中国科学院工业人工智能研究所 · 2026-12
- 框架：PAIWorld 预训练视频扩散骨干（共享视频分支，MoT 联合注意力）；Gemma 3 作 VLM 条件通路，Reason1 编码语言特征；共享冻结 VAE 编码未来 RGB 与动作图 + 每个本体一个轻量动作解码器，以 flow matching 预测动作 token 速度场并输出数值动作 chunk；解码器块含 joint attention + 两层 cross-attention + MLP
- 参数量：未公开　速度：未公开　训练数据：约 7,000 小时跨本体仿真与真机演示：AgiBot World、RoboCasa、RoboCasa365、RoboTwin 2.0、Genie Sim 3.0、LIBERO；真机 Franka 与 AgiBot G2 三任务各 20 trials
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv 永久非独占许可
- 来源：<https://arxiv.org/abs/2612.26898>

正文核对：
- **released** — “arXiv:2612.26898v1 [cs.RO] 16 Dec 2026”
- **family** — “「注」具名 WAM，输出动作且联合预测未来 RGB 与 action image，归 WAM”
- **framework.architecture** — “WAIM renders end-effector pose sequences and gripper states using a common convention across robots, with action-image frames temporally matched to future RGB observations.”
- **framework.architecture** — “Within a jointly trained Mixture-of-Transformers architecture, lightweight embodiment-specific decoders read shared visual features to generate numerical actions.”
- **framework.backbone** — “We initialize the shared video diffusion branch from PAIWorld [ 19 ] , whose 3D-consistent visual representations motivate its use for multi-view prediction.”
- **framework.backbone** — “Gemma 3 [ 13 ] serves as the vision-language model (VLM) in the conditioning pathway.”
- **framework.actionHead** — “Each decoder learns a velocity field over noised action tokens with a flow-matching objective, conditioned on shared visual features, language features, and proprioceptive states.”
- **framework.params** — “「注」正文与附录均未报告模型总参数量；仅说明共享视频分支初始化自 PAIWorld 预训练骨干，params 写未公开”
- **perf.benchmarks[0]** — “WAIM (ours) 99.6 100.0 99.8 97.4 99.2 83.9 85.6 79.6 95.2 91.0 91.9 84.1 86.86”
- **perf.benchmarks[2]** — “WAIM (ours) 89.6 73.4 81.5”
- **perf.benchmarks[3]** — “WAIM (ours) 90.43 88.09”
- **perf.benchmarks[4]** — “WAIM (ours) 90 75 60 40 90 75 71.67”
- **perf.benchmarks[4]** — “WAIM outperforms pi_0.5 in four of the six task–embodiment pairs and FastWAM in all six.”
- **perf.benchmarks[5]** — “Avg. 26.2 60.8”
- **training.data** — “We jointly train WAIM on around 7,000 hours of simulation and real-robot demonstrations.”
- **training.data** — “The data sources include AgiBot World [ 1 ] , RoboCasa [ 34 ] , RoboCasa365 [ 35 ] , RoboTwin 2.0 [ 8 ] , Genie Sim 3.0 [ 52 ] , and LIBERO [ 28 ]”
- **training.compute** — “Approx. 20,000 NVIDIA H200 GPU-hours”
- **perf.hzNote** — “「注」正文与附录未报告闭环控制频率或单次推理延迟（未公开），不拿视频帧率或训练步频冒充”
- **openness.weights** — “「注」正文与 arXiv 页面无权重/HF 入口；官方项目页与 GitHub 仓库 SparKgod1/waim 仅含网页与展示素材，未见 checkpoint，weights 判 unknown（来源：官方仓库，非论文正文）”
- **openness.code** — “「注」官方仓库 SparKgod1/waim 仅托管项目网页（assets/paper 等），未见训练/推理代码，code 判 unknown（来源：官方仓库，非论文正文）”
- **openness.data** — “「注」正文所列 AgiBot World、RoboCasa、RoboTwin 2.0、LIBERO 等为第三方公开数据集，项目未另发数据包，data 判 unknown”
- **links.site** — “Homepage of “WAIM: Scaling Cross-Embodiment Manipulation with World Action Image Models”（来源：官方仓库，非论文正文）”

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

### WAX（`wax`）

- 论文：https://arxiv.org/abs/2612.06185
- 机构 / 发布：复旦大学可信具身智能研究院 / 上海交通大学 / 华中科技大学 / 地平线机器人 · 2026-12
- 框架：视频分支初始化自 Wan2.2；冻结因果视频自编码器，FramePack 式多尺度上下文打包（N=4L+1 帧→L+1 latent） + 跨本体共享动作分支：共享 EEF 编码器/解码器 + 本体特定关节与夹爪映射；流匹配预测 action chunk，视频→动作有向注意力
- 参数量：未公开　速度：未公开　训练数据：约 10,000 小时人类操作视频 + 250 小时机器人数据（EgoSuite Alpha / ABC130K 等）；适配 Mind2Act、RoboDojo、DexJoCo、HandsOn
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 论文 arXiv.org perpetual non-exclusive license；项目页未给代码/权重
- 来源：<https://arxiv.org/abs/2612.06185>

正文核对：
- **framework.backbone** — “WAX consists of a video branch initialized from Wan2.2 [ 25 ] and an action branch shared across embodiments, as shown in Figure 2 .”
- **framework.actionHead** — “Shared end-effector encoders and decoders provide a common parameterization for task-space motion, while embodiment-specific mappings support arm joint commands”
- **framework.architecture** — “The branches have separate parameters and are connected through directed video-to-action attention.”
- **framework.params** — “「注」正文未给出 WAX 总参数量；只说明视频分支初始化自 Wan2.2、动作分支共享，无可引用的参数数字，故写未公开。”
- **training.data** — “We train WAX on about 10,000 hours of human data and only 250 hours of robot data.”
- **perf.benchmark** — “WAX achieves 71.7% average SR, compared with 65.3% for ME-Dex, a gain of 6.4 percentage points.”
- **perf.benchmark** — “WAX achieves a task-macro average of 40.56%, compared with 29.06% for OpenWAM, the strongest baseline in this comparison.”
- **perf.benchmark** — “WAX achieves an average Score of 28.22 and SR of 22.06%, compared with 17.18 and 11.92% for OpenWAM- alpha , and 20.29 and 14.35% for Ego4WAM.”
- **perf.controlHz** — “「注」正文未报告闭环控制频率或单步推理延迟，controlHz 写未公开。”
- **openness.code** — “「注」论文给项目页 https://sunzhihao18.github.io/WAX ，核对时页面 404；作者 GitHub 未见 WAX 代码/权重仓库，三项判 unknown。”
- **released** — “「注」arXiv:2612.06185 首次提交 2026-12-03，取 2026-12。”

### WE-Dream（`we-dream`）

- 论文：https://arxiv.org/abs/2612.10741
- 机构 / 发布：WorldEngine AI / University of Southern California · 2026-12
- 框架：从 Wan2.1-I2V-14B 初始化的共享世界-动作骨干：冻结 VAE 把视频帧编成 token，动作/状态用独立可训练编码器映射同一隐维；UMT5-XXL 与 CLIP 分别编码指令与参考图做交叉注意力条件；共享 DiT 后接视频头与动作解码器预测各自流速度 + 流匹配动作解码器：每个 temporal block 预测动作流速度，输出全身动作块 a_t:t+H；训练走共享 DiT 的 joint/action-only 混合路由，部署走 action-only 路径只出动作不生成未来视频；RTC 下 H=24、每 S=12 步重规划
- 参数量：16B　速度：30 Hz　训练数据：人类第一视角视频：原始 829.4 小时、处理后 latent 821.6 小时（EgoDex / EgoVerse / EgoWE），预训练规模扩到 2k/5k/10k 小时；机器人演示 5.07 小时、9 个任务族、53 个指令定义子任务
- 开源：权重 open / 代码 open / 数据 open / 许可 代码仓库 MIT；论文 CC BY 4.0
- 来源：<https://arxiv.org/abs/2612.10741> · <https://github.com/YueWangWE/WE-Dream>

正文核对：
- **released** — “arXiv:2612.10741v1 [cs.RO] 07 Dec 2026”
- **family** — “「注」判 WAM：具名世界-动作基础模型，联合预测未来并输出全身动作，有真机闭环成绩；非 harness/框架/加模块/训练技巧。”
- **family** — “We introduce WE-Dream , a 16B-parameter humanoid world-action foundation model that transfers experience from up to 10k hours of human egocentric video to whole-body control”
- **framework.backbone** — “Initialized from Wan2.1-I2V-14B [ 21 ] , the model shares a world–action backbone across both stages.”
- **framework.backbone** — “video frames are encoded by a frozen VAE [ 21 ] and embedded into tokens, while action and state vectors use separate trainable input encoders”
- **framework.backbone** — “Frozen UMT5-XXL [ 22 ] and CLIP [ 23 ] encode the instruction ell and reference image I_ref , respectively, for cross-attention conditioning.”
- **framework.actionHead** — “After the shared blocks, a video head and an action decoder predict the respective flow velocities.”
- **framework.actionHead** — “We use flow matching for video and action prediction in both training stages [ 24 ] .”
- **framework.actionHead** — “We use real-time chunking (RTC) [ 17 ] to overlap prediction and execution, generating H=24 actions and replanning every S=12 actions.”
- **framework.architecture** — “We equip WE-Dream with routed attention to enable efficient action-only inference without generating future video.”
- **framework.architecture** — “Our routed attention mixes joint and action-only routes during training, with action-only inference used for deployment.”
- **framework.architecture** — “Given a language instruction ell , an observation history o_leq t comprising the current and retained past head-camera observations, and proprioceptive state s_t”
- **framework.params** — “We introduce WE-Dream , a 16B-parameter humanoid world-action foundation model”
- **training.data** — “Raw – 338,234 89,580,126 829.4 Processed Hand pose 325,778 89,062,283 824.7 Processed Latent 325,778 88,736,505 821.6”
- **training.data** — “Scaling latent-action pretraining from 2k to 10k hours improves downstream performance.”
- **training.compute** — “With FP8 quantization and real-time chunking, action-only inference enables the 16B-parameter policy to run on a single RTX 5090 with ~ 260 ms latency”
- **perf.controlHz** — “with otherwise identical settings, while maintaining a continuous 30 Hz whole-body action stream.”
- **hzNote** — “We use real-time chunking (RTC) [ 17 ] to overlap prediction and execution, generating H=24 actions and replanning every S=12 actions.”
- **hzNote** — “「注」正文 SONIC 50 Hz 是底层反馈环频率，本模型的闭环频率是 30 Hz 全身动作命令流；260 ms 为单卡推理延迟，均按原口径记录。”
- **benchmark** — “Scaling latent-action pretraining to 2k, 5k, and 10k hours yields ID success rates of 81.1%, 86.7%, and 90.0%, respectively.”
- **benchmark** — “WE-Dream -10k achieves the highest SR on all nine tasks”
- **benchmark** — “Ours WE-Dream -10k 100 90 90 90 100 90 80 90 80 90.0 96.0”
- **benchmark** — “WE-Dream -10k achieves the highest overall L1 SR and task progress among the evaluated models, at 86.7% and 93.9%, respectively”
- **benchmark** — “WE-Dream -10k achieves the highest L2 SR and task progress, at 72.5%”
- **weights** — “Code, model weights, pretraining data, and real-robot data are available for research purposes at https://yuewangwe.github.io/WE-Dream/ .”
- **weights** — “官方 HF 集合：Pretraining and G1 post-training checkpoints for WE-Dream.（来源：官方仓库，非论文正文）”
- **weights** — “官方 HF 集合 WE-Dream Post-training Models 含 we-dream/posttrain-g1-latent-10kh（来源：官方仓库，非论文正文）”
- **code** — “官方仓库：https://github.com/YueWangWE/WE-Dream，README 含 Installation / Inference / Pretraining / Post-training（来源：官方仓库，非论文正文）”
- **data** — “官方 HF 集合 WE-Dream Datasets（来源：官方仓库，非论文正文）”
- **license** — “官方仓库 license: MIT（来源：官方仓库，非论文正文）”
- **confidence** — “「注」参数、闭环频率、三项成绩均有正文逐字引文；权重/代码/数据均查到官方 HF 与 GitHub 入口，confidence=high。”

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

### WholeBodyVLA（`wholebodyvla`）

- 论文：https://arxiv.org/abs/2512.11047
- 机构 / 发布：复旦大学 / 上海 AI Lab OpenDriveLab & 港大 MMLab / 智元 AgiBot / 上海创智学院 SII · 2025-12
- 框架：未公开 + VLM 直接预测两路统一 latent action token（操作 LAM / 移动 LAM 各自的码本），再由轻量执行解码器 f 映射成双臂关节角 + 给 LMO 的离散移动指令
- 参数量：未公开　速度：10 Hz　训练数据：无动作人类第一视角操作视频 + 自采 manipulation-aware locomotion 视频（单人戴相机即可采）+ 遥操作真机数据做微调
- 开源：权重 closed / 代码 closed / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2512.11047> · <https://github.com/OpenDriveLab/WholebodyVLA>

正文核对：
- **backbone** — “egocentric images and language instructions are encoded by the VLM into latent action tokens, which are decoded ( ~ 10 Hz)”
- **actionHead** — “For deployment, we use a lightweight execution decoder f to map latent actions into robot-specific control commands”
- **architecture** — “we train two LAMs separately: a manipulation LAM on the manipulation data and a locomotion LAM on the locomotion data”
- **architecture** — “we adopt a VQ-VAE architecture ( Van Den Oord et al., 2017 ) and build the encoder on top of DINOv2 ( Oquab et al., 2024 ) features”
- **hz** — “The LMO policy runs at 50 Hz on proprioceptive inputs, while the VLA backbone operates at ~ 10 Hz for perception and reasoning.”
- **benchmark** — “Across these tasks, WholeBodyVLA achieves consistently higher success rates than modular and end-to-end baselines”
- **benchmark** — “WholeBodyVLA (ours) 23/25 13/25 19/25 17/25 23/25 22/25 78.0%”
- **benchmark** — “outperforming prior baseline by 21.3%”
- **openness** — “We currently have no concrete timeline for open-sourcing the codebase. This repository now serves as a collection of resources and references（来源：官方仓库 README，非论文正文）”
- **released** — “Submitted on 11 Dec 2025（来源：arXiv 摘要页，非论文正文）”
- **links.github** — “https://github.com/OpenDriveLab/WholebodyVLA（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### WindowWorld0（`windowworld0`）

- 论文：https://arxiv.org/abs/2612.22650
- 机构 / 发布：QYRO Team · 2026-12
- 框架：未公开 + 与视频共享同一去噪器与 flow time τ 的动作头：每一步同时回归 2 个未来视频 latent/视角与 32 步双臂末端位姿动作块（相对当前法兰，3 平移 + 6D 旋转 + 绝对夹爪，共 20 维/步）；10 步 Euler 采样（shift 5，无 CFG）；后训练映射到 24 状态/27 动作关节空间接口并保留主干
- 参数量：未公开　速度：30 Hz　训练数据：31 个开源视频语料（25.75 TB，281,524 episodes）+ 约 7,000 小时双臂遥操作；20,000 步共 225.3M windows，其中 112.6M 为机器人 windows
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license（论文）
- 来源：<https://arxiv.org/abs/2612.22650>

正文核对：
- **released** — “arXiv:2612.22650v1 [cs.RO] 14 Dec 2026”
- **org** — “QYRO Team”
- **family** — “「注」WindowWorld0 在同一去噪器内联合预测未来视频 latent 与 32 步动作并用于真机闭环控制，按站内口径归 WAM（输出动作的世界模型），非仅预测未来的 WorldModel。”
- **name** — “We present WindowWorld0, a robot foundation model that denoises, with one transformer, two future video latents per camera and a 32-step action chunk under a shared flow time.”
- **framework.architecture** — “WindowWorld0 is a multimodal diffusion transformer trained with flow matching [ 13 ] .”
- **framework.architecture** — “the network has modality-specific input and output projections and a shared trunk with full self-attention.”
- **framework.backbone** — “Each camera is encoded by its own pass through a shared frozen autoencoder, so a missing view contributes no tokens instead of padding”
- **framework.backbone** — “WindowWorld0 runs the autoencoder three times, once per camera, with shared frozen weights, and concatenates the latent grids along width”
- **framework.backbone** — “the model is initialized from the native weights of an open video diffusion model, with new action and state projections and zero-initialized output layers.”
- **framework.actionHead** — “The model emits the next 32 actions for both arms.”
- **framework.actionHead** — “Actions are end-effector poses relative to the current flange, encoded as three translations, a 6-D rotation, and an absolute gripper opening per arm (20 numbers)”
- **framework.actionHead** — “Two heads regress flow-matching velocities at one shared time tau : two future latents per view, and 32 end-effector poses”
- **framework.actionHead** — “Sampling uses 10 Euler steps on a shifted schedule (shift 5, no guidance).”
- **framework.architecture** — “The 2+2 window spends its budget where each signal needs it: four latents per view spanning 1.6 s, 17 measured states in, and 32 actions out at the full control rate.”
- **framework.architecture** — “Conditioning on dense state is what turns a predictor into a controller”
- **framework.params** — “Widths and depths are omitted.”
- **framework.params** — “「注」正文明确省略宽度与深度，未报告总参数量；主干从开源视频扩散模型原生权重初始化，动作/状态投影与输出层为新增，params 如实写未公开。”
- **perf.controlHz** — “state and action remain dense at the 30 Hz control rate, which makes the model a closed-loop feedback law rather than an open-loop visual predictor”
- **perf.hzNote** — “State enters as 17 consecutive measurements and the target as 32 consecutive poses, both at 30 Hz.”
- **perf.hzNote** — “「注」30 Hz 为状态/动作控制率（32 步动作块约 1.07 s）；正文未报推理单步延迟、闭环重规划间隔或推理硬件；46.9 ms/window/GPU 是训练吞吐而非推理延迟。”
- **benchmark** — “With per-task post-training WindowWorld0 reaches 65.1% mean success over seven tasks, against 56.6% for pi_0.5 with 2,100 h of in-domain pretraining”
- **benchmark** — “With per-task post-training WindowWorld0 averages 65.1% and outperforms the strongest baseline on four of seven tasks.”
- **benchmark** — “pi_0.5 with in-domain pretraining averages 56.6% and the public pi_0.5 base 40.6%.”
- **benchmark** — “WindowWorld0 68.5 (37/54) 87.6 (148/169) 16.7 (9/54) 80.0 (52/65) 86.5 (64/74) 73.3 (44/60) 42.9 (24/56) 65.1”
- **benchmark** — “The single multi-task checkpoint WindowWorld0-MT reaches 63.5%, so one model covers all seven tasks at a cost of 1.6 points.”
- **benchmark** — “the layout alone moves real-robot success from 39.7% to 62.7%, while robot pretraining adds 2.4 points on top of it.”
- **benchmark** — “the same V1 checkpoint with tri-view reaches 62.7%; robot pretraining on top of tri-view adds 2.4 points”
- **benchmark** — “The same video backbone without robot pretraining reaches 36.1%”
- **benchmark** — “Over 32 steps the mean position error is 17.5 mm, against 32.2 mm for holding the pose and 35.7 mm for constant velocity.”
- **benchmark** — “At step 32 the values are 33.1, 59.2 and 79.5 mm; the error grows sub-linearly”
- **benchmark** — “Rotation error is 3.80^circ against 5.99^circ for hold, and gripper error 4.05% against 7.09%; the model beats hold on 63.1% of windows.”
- **benchmark** — “WindowWorld0’s held-out error is 4.2 mm lower (95% CI 2.8–5.7 mm) and lower on 24 of 25 task x split groups.”
- **benchmark** — “Every method stays at or below 26% on sorting.”
- **training.data** — “Pretraining mixes 31 open video corpora (25.75 TB, 281,524 episodes) one-to-one with about 7,000 h of dual-arm teleoperation across 225.3 M windows on 88 B300 GPUs.”
- **training.compute** — “Hardware is 88 B300 GPUs (11 nodes x 8) with fully sharded data parallel and a ZeRO-2-style schedule [ 18 ] .”
- **training.compute** — “We run 20,000 steps: 225.3 million windows, of which 112.6 million are robot windows.”
- **training.compute** — “A step takes 6.0 s at the median, the run costs 2,933 GPU-hours, and peak memory is 119.6 GB per GPU.”
- **training.compute** — “Training uses 8 GPUs, a global batch of 256 windows, peak learning rate 5x 10^-5 , 1,000-step warmup, and the epoch-10 checkpoint.”
- **openness.weights** — “「注」论文正文与 arXiv 页面均未给出官方 GitHub / HF / 项目页链接；检索 GitHub、Hugging Face 及 QyroTech 组织仓库未见 WindowWorld0 权重入口，weights 判 unknown（未见公开）。”
- **openness.code** — “「注」论文未给代码仓库链接，GitHub 搜索 WindowWorld0 无结果，QyroTech 组织下仅有机器人 SDK / URDF / 仿真仓库；code 判 unknown（未见公开）。”
- **openness.data** — “「注」论文称使用 31 个公开视频语料与约 7,000 小时自采双臂遥操作；自采遥操作数据与混合采样清单未见发布入口，data 判 unknown（未见公开）。”
- **license** — “arXiv.org perpetual non-exclusive license”
- **links.paper** — “https://arxiv.org/abs/2612.22650”
- **decision** — “「注」收录判定：WindowWorld0 是具名机器人基础模型（单一 transformer 联合出未来视频 latent 与 32 步动作），有自身架构、训练数据与 7 任务真机 65.1% 成绩，属模型发布，归 WAM；非纯方法改进、benchmark 或数据论文。”
- **evidence** — “「注」arXiv HTML 正文完整抓取（58,615 字符），所有数字均可在 data/cache/2612.22650.full.txt 逐字复核；参数宽度/深度与推理延迟正文未报，confidence 记 medium。”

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

### WorldBind（`worldbind`）

- 论文：https://arxiv.org/abs/2612.10297
- 机构 / 发布：南京农业大学 · Johns Hopkins University · MBZUAI · 2026-12
- 框架：SmolVLM-500M-Instruct VLM 规划器（0.5B，前 1000 步冻结后解冻）+ 冻结 V-JEPA2.1 ViT-B/16 世界编码器（80M） + 随机初始化的 BindFlow 生成器（12 blocks / hidden 512 / 8 heads / 111M 头）：三流联合注意力出动作 chunk，RAMP 用可靠性过滤的动作记忆+高斯噪声初始化 Action 流，6 步生成
- 参数量：0.5B 规划器 + 111M BindFlow 动作头 + 80M 冻结世界编码器；动作/后果时域各 10 步　速度：未公开　训练数据：未公开
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 未公开
- 来源：<https://arxiv.org/abs/2612.10297>

正文核对：
- **released** — “arXiv:2612.10297v1 [cs.RO] 07 Dec 2026”
- **framework.architecture** — “We present WorldBind, a VLA control framework that binds intent and consequence inside the action generation process.”
- **framework.backbone** — “We initialize the planner from SmolVLM-500M-Instruct and randomly initialize the WorldBind head.”
- **framework.backbone** — “We use a frozen V-JEPA2.1 ViT-B/16 world encoder with 80M parameters and 384x 384 input resolution.”
- **framework.actionHead** — “BindFlow has 12 blocks, hidden size 512, and 8 attention heads.”
- **framework.architecture** — “WorldBind trains BindFlow with a dual-flow objective. The Action flow transports the RAMP source toward the demonstration action chunk”
- **framework.actionHead** — “WorldBind therefore introduces RAMP (Reliability-Aware Motion Prior), an observation-conditioned source that keeps the reliable part of motion memory”
- **framework.params** — “With a compact 0.5B-scale planner, WorldBind achieves 96.3 Avg”
- **framework.params** — “WorldBind reaches 96.3 with a 111M head”
- **perf.controlHz** — “「注」正文未给闭环控制频率，只说执行 5 步后重规划，且自述未报告 wall-clock latency，controlHz 写未公开，细节写入 hzNote”
- **hzNote** — “At inference, each policy predicts a 10-step action chunk and executes 5 steps before replanning.”
- **benchmark** — “WorldBind 0.5 97.4 98.8 96.6 92.4 96.3”
- **benchmark** — “WorldBind achieves the lowest trace error, with 0.037 N-DTW and 0.85 cm Mean Drift.”
- **weights** — “「注」论文正文与 arXiv 页面均无官方仓库/HF 权重链接，外部检索亦未找到官方发布，weights 写 unknown”
- **code** — “「注」论文正文与 arXiv 页面均无官方代码仓库链接，外部检索亦未找到官方发布，code 写 unknown”
- **data** — “「注」训练使用 LIBERO 与自建 UR5e 绘制演示，未见数据集发布入口，data 写 unknown”

### WorldEdit（`worldedit`）

- 论文：https://arxiv.org/abs/2612.21440
- 机构 / 发布：University of California, Berkeley / ShanghaiTech University · 2026-12
- 框架：Claude Sonnet 5.5（claude-sonnet-5-5）驱动全部四个智能体；源策略为 3 层 MLP（256–256，ELU），世界模型为 3 层 512 单元 MLP，critic 256–128 + 不输出连续动作：智能体写 JSON 编辑程序（≤12 个操作：permute_actions/flip_actions/scale/shift_bias/grad_step 等）改写源策略权重；grad_step 沿目标世界模型想象回报梯度更新指定层与动作通道；轮间另有带守护的梯度循环更新权重
- 参数量：未公开　速度：未公开　训练数据：源策略在 Unitree Go2 上训练（MuJoCo，1 m/s 行走）；目标侧仅 1024 条探测转移（20 s，50 Hz）+ 512 条留出转移；梯度循环每迭代收 1024 条 on-policy 转移（每 chunk 2 次迭代）；另测 Unitree G1 人形 6 目标、Sharpa Wave 手 7 目标及 4 个非机器人系统
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 arXiv.org perpetual non-exclusive license（论文）
- 来源：<https://arxiv.org/abs/2612.21440>

正文核对：
- **released** — “arXiv:2612.21440v1 [cs.AI] 14 Dec 2026”
- **architecture** — “This paper treats them as two halves of one procedure”
- **architecture** — “One round consists of four LLM calls with fixed roles”
- **architecture** — “The world model does three things for the agents.”
- **architecture** — “Every candidate is scored in the target world model”
- **architecture** — “At most m=3 candidates are then tested in the simulator.”
- **architecture** — “The world model is a reliable judge of interface hypotheses, and the return is not.”
- **backbone** — “Claude Sonnet 5.5 (claude-sonnet-5-5) for all four agents”
- **actionHead** — “Agents do not write weights. They write short programs in a JSON language that the system validates and executes.”
- **params** — “Policy: 256–256, ELU. Critic: 256–128.”
- **params** — “World model: MLP with three hidden layers of 512 units”
- **params** — “The policy is an MLP a=tanh(W_3 elu(W_2 elu(W_1z))) on the normalised observation”
- **params** — “「注」正文给出源策略/世界模型/critic 的层宽但总参数量未公开；源策略 256–256 ELU 三层 MLP，世界模型 3 层 512 单元 MLP，critic 256–128。params 记上述规模，不估算总参。”
- **training.data** — “20 seconds of robot time at 50 Hz”
- **training.data** — “The source policy is the same in all runs.”
- **training.compute** — “Each method gets 30,000 simulator steps, ten minutes of robot time.”
- **training.compute** — “A chunk is two iterations; each collects 1024 on-policy transitions”
- **hz** — “A run of WorldEdit makes between 4 and 12 LLM calls, with 19k to 68k input tokens and 4k to 19k output tokens in total”
- **hz** — “the policy acts every fifth step (50 Hz)”
- **hz** — “「注」无闭环控制频率：WorldEdit 是策略修复系统，底层源策略以 50 Hz 动作（每 5 个 4 ms 物理步）；单次运行 4–12 次 LLM 调用、3–6 分钟（LLM 调用占 30–149 s）。controlHz 记 null。”
- **benchmark** — “After 10,000 steps the deployed policy of WorldEdit averages 70% of the source return over the eight targets; agents alone reach 45%”
- **benchmark** — “Given the whole budget, training from scratch catches up: 90% against 85%.”
- **benchmark** — “WorldEdit matches the better of its two halves on every target, within the spread over seeds, and ends between 81% and 100% of the source return on seven of the eight”
- **benchmark** — “the source policy scores 1429 on the source robot”
- **benchmark** — “Unchanged on a humanoid, a Unitree G1 with six targets, WorldEdit reaches 61% after a third of the budget and 87% at its end (other methods: at most 33% and 35%)”
- **benchmark** — “After 30k steps WorldEdit reaches 87%, the highest of the seven methods (next: Agents + simulator, 35%).”
- **benchmark** — “the six targets in % of the source return (2060)”
- **benchmark** — “On a third robot, a Sharpa Wave dexterous hand with 22 joints that turns an object in its fingers (seven targets), WorldEdit reaches 62% and 79%”
- **benchmark** — “After 30k steps WorldEdit stands at 79% of the source return, mean over the seven targets; the next method is agents with the simulator alone with 62%.”
- **benchmark** — “the source policy’s return (1245)”
- **benchmark** — “The interface check adopted exactly the true mapping, in the first round, in all 15 runs with an interface change”
- **openness** — “Code, prompts, the log of every LLM call and every edit, and videos accompany the paper.”
- **openness** — “「注」论文称代码/提示词/LLM 调用日志随论文提供，但 2026-12-18 检索 arXiv 正文、arXiv 源文件（仅 tex/fig，无代码）与公开网页/仓库搜索未见可访问 GitHub/HF 入口；权重/代码/数据记 unknown（未见公开）。”
- **family** — “「注」WorldEdit 是具名 LLM 智能体系统（四智能体 + 编辑语言 + 世界模型校验 + 守护梯度循环），用工具改写机器人策略权重，属具身智能体（EmbodiedAgent），不是单一策略/世界模型。”
- **decision** — “「注」收录：具名 agent 系统 WorldEdit，有自身架构（四智能体分工、JSON 编辑语言、接口假设免仿真器校验、想象筛选、guarded gradient loop）与多组正文成绩（四足 10k 步 70%、30k 步 85%；人形 G1 61%→87%；灵巧手 62%→79%）；不是纯训练技巧/加模块/综述/benchmark。”

### WorldMemory（`worldmemory`）

- 论文：https://arxiv.org/abs/2612.18403
- 机构 / 发布：未公开（正文标注 Anonymous Authors；arXiv 页列 Jiahao Liu 等） · 2026-12
- 框架：World DiT（视觉扩散 Transformer，30 层/宽 3072/FFN 14336/24 头×128）；Wan VAE + Phoenix CS-VAE 视觉编码，冻结 UMT5-XXL 语言编码（4096 维） + Action DiT（30 层/宽 1024）读取 World DiT 记忆与视觉特征生成动作 chunk；80 维动作坐标中 14 维受监督（RMBench/真机）
- 参数量：未公开　速度：未公开　训练数据：未公开
- 开源：权重 open / 代码 open / 数据 未公开 / 许可 Apache 2.0
- 来源：<https://arxiv.org/abs/2612.18403> · <https://github.com/liujiahao2077/WorldMemory>

正文核对：
- **name** — “we introduce WorldMemory , an efficient WAM with native memory, in which a single visual diffusion transformer (World DiT) unifies historical recall and future prediction.”
- **framework.backbone** — “WorldMemory’s native memory is written by the same visual diffusion transformer (World DiT) that models both past and future scenes.”
- **framework.backbone.lang** — “Frozen UMT5-XXL supplies up to 128 instruction tokens.”
- **framework.architecture** — “At inference, the model reads a fixed number of memory tokens to predict future scenes and generate actions without recall queries”
- **framework.architecture.memory** — “We initialize each episode with 128 learned memory tokens and 64 anchor tokens from the first main-camera image.”
- **framework.actionHead** — “The Action DiT generates an action sequence over the same time horizon as the World DiT’s visual predictions.”
- **framework.actionHead.dim** — “We supervise 14 of 80 action coordinates on RMBench and the real robot (z-score normalization)”
- **framework.params** — “「注」正文 B.1 只给 World DiT 30 层/3072 宽、Action DiT 30 层/1024 宽等结构，未报告总参数量。”
- **perf.controlHz** — “「注」未公开闭环控制频率；正文仅给推理去噪步数（仿真 10 步、真机 4 步）以降延迟。”
- **perf.hzNote** — “We use ten Euler steps in simulation and four on the real robot to reduce latency.”
- **perf.benchmarks[0]** — “WorldMemory achieves a success rate of 86.67% on RMBench , surpassing MemoryWAM, the strongest baseline, by 3.67 percentage points (Table 1 ).”
- **perf.benchmarks[1]** — “On RoboMemArena, WorldMemory achieves 82.46% full-task success and 90.83% stage completion (Table 2 ).”
- **perf.benchmarks[2]** — “Across four real-world manipulation tasks, it achieves a mean success rate of 70.83% , outperforming the strongest baseline by 30 percentage points .”
- **openness.weights** — “Each file contains the complete BF16 model. The two benchmark checkpoints include their normalization statistics.（来源：官方模型卡，非论文正文）”
- **openness.code** — “[Code](https://github.com/liujiahao2077/WorldMemory)（来源：官方模型卡，非论文正文）”
- **openness.data** — “「注」预训练 InternData-A1、RMBench、RoboMemArena 均为第三方数据；官方仓库/模型卡未发布作者自采数据集。”
- **openness.license** — “license: apache-2.0（来源：官方模型卡，非论文正文）”
- **released** — “arXiv:2612.18403v1 [cs.RO] 11 Dec 2026”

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

### WrenchVLA（`wrenchvla`）

- 论文：https://arxiv.org/abs/2612.12116
- 机构 / 发布：University of Technology Nuremberg · 2026-12
- 框架：两种变体：Adapter 以预训练位置动作 VLA（SmolVLA / pi_0.5）为位姿规划器；Wrench-native 冻结 VLA 视觉语言骨干、复用其 action expert，仅微调 transformer 层与对视觉语言 token 的注意力。 + Adapter：wrench head 三层 256 单元隐层，输出 K×6 力矩块，输入参考位姿、速度、F/T 历史、任务空间惯量 Λ(q) 与 12 维语言向量 z（两层 512 宽 MLP 从指令映射）；Native：机器人 token 编码速度/F-T 历史/Λ(q)，加 K 个可学习 query token 经专家输出每步 wrench 与夹爪命令，单次前向回归、默认不用 flow matching。
- 参数量：未公开　速度：未公开　训练数据：LIBERO（40 任务）、自建 Press Plate（30/15/5 N）、Faucet Turn（ForceBench）、真机 Gear Insertion（200 条演示，Franka FR3）
- 开源：权重 未公开 / 代码 未公开 / 数据 未公开 / 许可 论文 CC BY 4.0；论文称录用后开源实现
- 来源：<https://arxiv.org/abs/2612.12116>

正文核对：
- **released** — “arXiv:2612.12116v1 [cs.RO] 07 Dec 2026”
- **family** — “「注」判 VLA：具名多任务 VLA，末端 wrench 为唯一动作空间，有架构与仿真/真机成绩；训练方案服务于 WrenchVLA 本体，非纯方法论文。”
- **family** — “we present WrenchVLA, the first multi-task VLA that uses an end-effector wrench as its sole action space”
- **framework.backbone** — “We propose two WrenchVLA architectures: an adapter that converts the plan of a pretrained position-action VLA into wrench commands”
- **framework.backbone** — “The wrench-native architecture keeps the VLA’s vision-language backbone frozen and repurposes its action expert.”
- **framework.actionHead** — “The expert’s transformer layers and their attention to the vision-language tokens are fine-tuned”
- **framework.actionHead** — “The expert processes all tokens and outputs a wrench and gripper command at each query token.”
- **framework.actionHead** — “The robot token encodes the end-effector velocity, force/torque histories and Lambda(q) .”
- **framework.actionHead** — “The head uses z to adapt its commands to the instruction, for example to distinguish a gentle press from a hard one.”
- **framework.architecture** — “WrenchVLA predicts chunks of end-effector wrench commands.”
- **framework.params** — “「注」未公开总参数量：正文只给出 wrench head 三层 256 单元与语言 MLP 两层 512 宽，未报模型总参数。”
- **perf.controlHz** — “「注」正文未给闭环控制频率，controlHz 置 null；只给出单次前向推理延迟与每 4 控制步重规划，不换算成 Hz。”
- **hzNote** — “Regression ( 52 ms ) Flow matching ( 215 ms )”
- **hzNote** — “It predicts 50 relative world-frame pose transformations and gripper commands every four control steps.”
- **benchmark** — “WrenchVLA-N 90.5 96.7 22.0 90.0”
- **benchmark** — “WrenchVLA-N 64.1 99.2 62.5 100”
- **benchmark** — “WrenchVLA-N performs on par with position-action baselines, achieving 100% and 90.0% with SmolVLA and pi_0.5 , respectively, versus 90.0% and 85.0% for the baselines.”
- **weights** — “We will open-source our implementation upon acceptance of our work.”
- **weights** — “「注」未找到官方仓库或 HF 模型卡；论文仅称录用后开源，三项 openness 均记 unknown（未见公开）。”
- **confidence** — “「注」成绩有正文表格逐字引文；参数未公开、无闭环频率、未找到官方开源入口，confidence=medium。”

### WristWorld（`wristworld`）

- 论文：https://arxiv.org/abs/2510.07313
- 机构 / 发布：北京大学 / 香港科技大学 / 新加坡国立大学 / 北京人形机器人创新中心 · 2025-10
- 框架：重建阶段 VGGT-1B 主干（点 / 深度 / 相机头冻结，新训 wrist head）；生成阶段视频 DiT（VAE 压缩 + 时空注意力） + 无动作输出。生成几何一致的腕部视角视频序列，作为下游 VLA 的训练数据
- 参数量：未公开　速度：未公开　训练数据：Droid 10k 子集预训练、Calvin D split 10%、自采 Franka Panda 1700 条演示
- 开源：权重 open / 代码 partial / 数据 partial / 许可 MIT
- 来源：<https://arxiv.org/abs/2510.07313> · <https://github.com/XuWuLingYu/WristWorld>

正文核对：
- **backbone** — “We adopt VGGT-1B with point, depth, and camera heads (frozen) and train a new wrist head.”
- **actionHead** — “The generated wrist observations effectively expanding training data to novel view and lead to significant performance improvements for downstream VLA models”
- **architecture** — “WristWorld operates in two stages: (i) Reconstruction , which extends VGGT and incorporates our Spatial Projection Consistency (SPC) Loss”
- **params** — “「注」重建阶段主干为 VGGT-1B（正文明确）；生成阶段视频 DiT 的参数量全文未给，故 params 只写已公开部分”
- **trainingData** — “Beyond simulation, we collect 1700 demonstrations on a real Franka Panda manipulator.”
- **compute** — “the reconstruction stage is optimized on 8 x A800 GPUs for 12 hours with a batch size of 4 and resolution of 640 x 480”
- **hzNote** — “Videos are captured at 30 fps and downsampled temporally by a factor of three.”
- **benchmark** — “Ours x 421.10 0.39 0.64 14.78 231.43 0.33 0.78 17.84”
- **benchmark** — “VPP + Ours Static RGB 92.9% uparrow 1.7 84.2% uparrow 2.0 75.4% uparrow 2.2 67.6% uparrow 2.4 60.4% uparrow 5.0 3.81 uparrow 0.14”
- **benchmark** — “Anchor + Ours Gen Wrist 73.3% uparrow 13.3 53.3% uparrow 13.3 33.3% uparrow 20.0 53.3% uparrow 15.5”
- **weights** — “https://huggingface.co/XuWuLingYu/WristWorld（含 VGGT/checkpoint.pt 与 VideoModel/video_dit_lora.safetensors，license: mit）（来源：官方模型卡，非论文正文）”
- **code** — “- [x] Open-sourced inference code - [x] Released weights - [ ] Open-sourced training code（来源：官方仓库，非论文正文）”
- **data** — “「注」训练用的 Droid 与 Calvin 为公开数据集，自采 1700 条 Franka Panda 演示未发布，官方仓库无数据入口 → 判 partial”
- **license** — “license: mit（来源：官方模型卡，非论文正文）”
- **links.github** — “https://github.com/XuWuLingYu/WristWorld（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **links.site** — “https://wrist-world.github.io（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”
- **released** — “「注」arXiv 2510.07313 首次提交于 2025-10，released 取 2025-10”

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

### Xiaomi-Robotics-1（`xiaomi-robotics-1`）

- 论文：https://arxiv.org/abs/2607.15330
- 机构 / 发布：小米机器人（Xiaomi Robotics） · 2026-07
- 框架：Qwen3-VL 预训练 VLM（MoT 双塔之一，28/36 层，hidden 2048/2560/4096） + DiT 动作专家以 flow matching 生成 action chunk，推理用 5 步 Euler 积分（Δτ=0.2）；动作相关 token 不参与 DiT 注意力
- 参数量：三档总参数 2.6B / 5.1B / 10.5B（2B 档 = VLM 2.1B + DiT 470M；10B 档 = VLM 8.8B + DiT 1.5B）　速度：未公开　训练数据：超过 10 万小时真机 UMI 操作轨迹（用 VLM 自动标注状态转移语言）+ 1k+ 小时带指令 UMI 数据 + Bridge V2 / RT-1 / DROID 等开源机器人数据集
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache-2.0（HF 模型页标注）
- 来源：<https://arxiv.org/abs/2607.15330> · <https://github.com/XiaomiRobotics/Xiaomi-Robotics-1>

正文核对：
- **backbone** — “Xiaomi-Robotics-1 adopts a Mixture-of-Transformers (MoT) [ 44 ] architecture consisting of a pre-trained vision-language model (VLM) ( i.e. , Qwen3-VL [ 3 ] )”
- **actionHead** — “Conditioned on the robot proprioceptive state s_t and the KV cache produced by the VLM, the DiT generates the action chunk via flow-matching [ 49 ]”
- **architecture** — “The DiT matches the VLM in the number of layers but employs a smaller hidden size for faster inference speed.”
- **params** — “Xiaomi-Robotics-1 -2B 28 2048 2.1B 1024 470M 2.6B”
- **params** — “Xiaomi-Robotics-1 -10B 36 4096 8.8B 2048 1.5B 10.5B”
- **trainingData** — “we imbue the model with broad and generalizable action-generation capabilities by training on over 100k hours of real-world manipulation trajectories, collected via UMI devices”
- **benchmark** — “it establishes a new state-of-the-art with a 57.4% success rate on RoboCasa365, surpassing the previous best of 46.6%”
- **benchmark** — “It achieves an average success rate of 74.5% in RoboCasa.”
- **benchmark** — “it achieves an average score of 20.07 on RoboDojo, significantly outperforming the prior state-of-the-art (13.07)”
- **benchmark** — “Xiaomi-Robotics-1 (Ours) 55.8 66.8 70.2 62.6 74.9 74.8 59.1 70.3 69.9”
- **benchmark** — “Xiaomi-Robotics-1 achieves an average success rate of 75% across four challenging tasks given less than 10 hours of data per task on average, outperforming pi_0.5 [ 5 ] which obtains 40%”
- **openness** — “「注」论文正文写 “Code and model checkpoints will be released.”（将来时），但官方项目页已给出 github.com/XiaomiRobotics/Xiaomi-Robotics-1 与 HF 集合 huggingface.co/collections/XiaomiRobotics/xiaomi-robotics-1（来源：官方项目页，非论文正文）”
- **license** — “license:apache-2.0（来源：Hugging Face 模型页，非论文正文）”
- **released** — “Submitted on 16 Jul 2026（来源：arXiv 摘要页，非论文正文）”
- **links.github** — “https://github.com/XiaomiRobotics/Xiaomi-Robotics-1（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### Xiaomi-Robotics-U0（`xiaomi-robotics-u0`）

- 论文：https://arxiv.org/abs/2607.11643
- 机构 / 发布：小米机器人（Xiaomi Robotics） · 2026-07
- 框架：以开源 EMU3.5 初始化（Qwen-3-32B decoder-only Transformer），IBQ Tokenizer 以 16×16 空间压缩把图像转成离散 token + 无动作头、不输出动作：任务全部表述为单一自回归序列建模（图像生成、具身场景合成、场景迁移、子任务序列预测、视频生成）
- 参数量：38B（正文明确 “38-billion-parameter”）　速度：未公开　训练数据：9.5M 单步生成样本（约 56.4B token）+ 2.6M 视频片段（约 49.6B token），含通用域与具身域；标注由 Qwen3-VL-235B 自动生成
- 开源：权重 open / 代码 open / 数据 partial / 许可 Apache-2.0（HF 模型页标注）
- 来源：<https://arxiv.org/abs/2607.11643> · <https://github.com/XiaomiRobotics/Xiaomi-Robotics-U0>

正文核对：
- **params** — “We present Xiaomi-Robotics-U0 , a 38-billion-parameter multimodal autoregressive model for unified embodied synthesis.”
- **backbone** — “We adopt the open-sourced EMU3.5 [ 16 ] as the initialization model, which is built upon the Qwen-3-32B decoder-only Transformer”
- **architecture** — “Xiaomi-Robotics-U0 formulates all generation tasks—including image generation, embodied scene synthesis, scene transfer, sequential subtask prediction, and video generation—as a single autoregressive sequence modeling problem.”
- **actionHead** — “These results show that foundation world models can serve both as embodied world models and scalable data engines for embodied intelligence.”
- **family** — “「注」正文把 U0 定位为 world foundation model / 数据引擎：输出图像与视频帧，不输出动作、不做闭环控制，按 skill 的 family 口径记 WorldModel 而非 VLA（与派单表的 VLA 不一致，此处以正文为准）”
- **benchmark** — “improving the out-of-distribution success rate of pi_0.5 from 36.9% to 63.2% on challenging real-world manipulation tasks”
- **benchmark** — “Xiaomi-Robotics-U0 achieves the best overall EWMScore (73.64), ranking first among over 100 submitted models.”
- **latency** — “At 1 Hz, the robot transmits the current arm state and the three RGB views to the server, which returns an action chunk”
- **openness** — “Code and checkpoints are available at https://robotics.xiaomi.com/xiaomi-robotics-u0.html .”
- **license** — “license:apache-2.0（来源：Hugging Face 模型页，非论文正文）”
- **released** — “Submitted on 13 Jul 2026（来源：arXiv 摘要页，非论文正文）”
- **links.github** — “https://github.com/XiaomiRobotics/Xiaomi-Robotics-U0（可访问；不在论文正文中，来自项目页或 arXiv HTML 页面）”

### XMimic and XSoma（`xmimic-xsoma`）

- 论文：https://arxiv.org/abs/2611.20452
- 机构 / 发布：Technical University of Darmstadt（达姆施塔特工业大学） · 2026-11
- 框架：学习的机器人动力学世界模型 f(s,a,ξ)：预测含 Domain Randomization 参数的一步状态转移；XSoma 只把动力学交给世界模型，地形高度用精确高度图查询 + 策略 πθ 在世界模型想象轨迹中按解析梯度更新；XMimic 保留 critic（H=32），XSoma 无 critic（H=48≈1s），用直通估计器给终止梯度
- 参数量：未公开　速度：50 Hz　训练数据：未公开
- 开源：权重 partial / 代码 open / 数据 partial / 许可 未公开
- 来源：<https://arxiv.org/abs/2611.20452> · <https://github.com/nico-bohlinger/xmimic>

正文核对：
- **family** — “「注」论文明确用可微世界模型想象 rollout 的解析梯度优化策略（backpropagation through the H imagined steps gives the analytic gradient），不是 PPO/SAC 那类似然比梯度，符合运控定义。”
- **framework.backbone** — “the world model f learns to predict the next state from the current state, the action, and the Domain Randomization (DR) parameters xi of the environment”
- **framework.backbone.locomotion** — “XSoma therefore computes everything that Holosoma’s task defines exactly on the imagined states and leaves only the dynamics of the robot to the world model.”
- **framework.actionHead** — “In the policy update, the policy pi_theta is rolled out in the world model from states of the replay buffer and maximizes the return of these imagined rollouts”
- **framework.architecture** — “As the world model, the policy, and the reward and termination functions are differentiable, backpropagation through the H imagined steps gives the analytic gradient nabla_thetaJ .”
- **framework.architecture.compile** — “We compile the complete training loop with JAX, including the MuJoCo Warp simulator.”
- **framework.params** — “「注」论文写 “The policy has the observations, actions, and network size of Holosoma’s PPO policy.”，未给具体层数/参数量。”
- **perf.controlHz** — “a horizon of H=48 steps, about one second at the control rate of 50 Hz, is enough to learn the task without a critic”
- **perf.benchmarks[0]** — “On four H100 GPUs, XMimic learns to track all 40 LAFAN1 clips with the Unitree G1 in 0.86 minutes, 3.7 times faster than BlinkMimic on one GPU.”
- **perf.benchmarks[1]** — “With four GPUs, XSoma reaches the target after 0.77 minutes, 12.3 times faster than FastSAC on one GPU”
- **openness.weights** — “The GIF and trained checkpoints derive from LAFAN1: non-commercial use only.（来源：官方仓库，非论文正文）”
- **openness.code** — “XMimic is released under the [MIT License](LICENSE).（来源：官方仓库，非论文正文）”
- **openness.data** — “bash tools/download_data.sh # 40 G1 LAFAN1 clips and the G1 meshes, checked against tools/data_sha256.txt（来源：官方仓库，非论文正文）”
- **released** — “arXiv:2611.20452v1 [cs.RO] 16 Nov 2026”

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

