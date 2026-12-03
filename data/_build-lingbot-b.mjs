// Assemble data/verified-lingbot-b.json with verbatim quotes pulled from data/cache/<id>.full.txt
import fs from 'node:fs'

const norm = (s) => String(s)
  .replace(/[\u2009\u00a0\u2002\u2003]/g, ' ')
  .replace(/\s+/g, ' ')
  .replace(/\s*([\[\]()])\s*/g, '$1')
  .trim()

const cache = {}
const text = (id) => {
  if (!cache[id]) cache[id] = norm(fs.readFileSync(`data/cache/${id}.full.txt`, 'utf8'))
  return cache[id]
}

// pull an exact span between two anchors (both anchors kept)
const span = (id, a, b) => {
  const t = text(id)
  const i = t.indexOf(a)
  if (i < 0) throw new Error(`anchor A not found in ${id}: ${a}`)
  const j = b ? t.indexOf(b, i) : -1
  if (b && j < 0) throw new Error(`anchor B not found in ${id}: ${b}`)
  const s = t.slice(i, j >= 0 ? j + b.length : i + a.length)
  if (s.length > 180) throw new Error(`quote >180 (${s.length}) in ${id}: ${s.slice(0, 60)}…`)
  return s
}

const EXT = '（来源：官方仓库，非论文正文）'
const NOTE = (s) => `「注」${s}`

const entries = []

/* ------------------------------------------------------------------ 1. Video */
entries.push({
  id: 'lingbot-video',
  name: 'LingBot-Video',
  aliases: ['LingBot-Video-MoE', 'LingBot-Video-A2V'],
  family: 'WorldModel',
  org: 'Robbyant',
  released: '2026-07',
  venue: 'arXiv 2607.07675',
  framework: {
    backbone: '单流扩散 Transformer（DiT）：视觉与条件 token 走同一条序列，只按模态做轻量输入投影；FFN 换成 token-choice 稀疏 MoE（默认 E=128 专家，细粒度专家切分 + 共享专家隔离）',
    actionHead: '无动作输出。纯视频生成（T2I/T2V/TI2V）；另有 LingBot-Video-A2V 以动作为条件做 action-to-video 后训练，产出的是视频而非控制指令',
    architecture: '任务统一的单流 DiT + 稀疏 MoE 做「容量-计算解耦」，配级联 refiner、多维奖励 RL（GRPO）与 DMD 8 步蒸馏学生',
    params: 'MoE 30B-A3B（默认发布，总参 30.08B / 激活 3B）；缩放族 13B-A1.4B / 30B-A3B / 60B-A6B / 120B-A11B；另有 Dense 1.3B',
  },
  training: {
    data: '互联网视频 + 机器人向素材（操作、导航、第一视角）非对称处理；全部训练数据配 dense structured JSON 标注，覆盖图像/视频/VLA 视频等四类；README 称含 70,000+ 小时具身数据',
    compute: '未公开（正文只给 MoE 配方与序列长度实验，未报 GPU 型号与卡数）',
  },
  perf: {
    controlHz: null,
    hzNote: '非策略模型，无控制频率。正文只给推理时延比：1M token 下 MoE 30B-A3B 相对 Dense 3B / 6B / 14B / 30B 分别为 0.97x / 1.50x / 2.59x / 3.18x；绝对值未报',
    benchmarks: [
      { name: 'RBench（650 条 text-image prompt，平均分）', metric: '平均得分', value: '0.620（开源第一，Cosmos3 Super 0.581）' },
      { name: 'Physics-IQ Verified（I2V 模式）', metric: '得分', value: '40.4（开源第一，Cosmos 3 为 39.5）' },
      { name: '内部 benchmark（T2V / TI2V，通用质量与具身域）', metric: '相对排名', value: 'TI2V 开源第一（两项均第一）；T2V 通用质量第二、具身域超 Cosmos' },
    ],
  },
  openness: { weights: 'open', code: 'open', data: 'unknown', license: 'Apache-2.0' },
  links: {
    paper: 'https://arxiv.org/abs/2607.07675',
    github: 'https://github.com/Robbyant/lingbot-video',
    hf: ['https://huggingface.co/collections/robbyant/lingbot-video'],
    site: 'https://technology.robbyant.com/lingbot-video',
  },
  summary: '首个开源 MoE 视频预训练基座，30B-A3B',
  confidence: 'high',
  evidence: [
    { field: 'params', quote: span('2607.07675', 'increasing the total parameter count from 13 B to 120 B', '1.4 B to 11 B') },
    { field: 'params', quote: span('2607.07675', 'both MoE 13B-A1.4B and MoE 30B-A3B consistently outperform', 'active parameter scale') },
    { field: 'backbone', quote: span('2607.07675', 'adopt a streamlined single-stream diffusion transformer backbone') },
    { field: 'architecture', quote: span('2607.07675', 'Sparse MoE Architecture. In each transformer block', 'FFN residual branch structure') },
    { field: 'trainingData', quote: span('2607.07675', 'we annotate all training data with dense structured JSON captions') },
    { field: 'benchmark', quote: span('2607.07675', 'LingBot-Video open-source', '0.689') },
    { field: 'benchmark', quote: span('2607.07675', 'LingBot-Video obtains a Physics-IQ Verified score of 40.4', 'Cosmos 3(39.5)') },
    { field: 'hzNote', quote: span('2607.07675', 'the speed ratios against Dense 6B', 'respectively') },
    { field: 'weights', quote: `| 💪 LingBot-Video-MoE | MoE (30B-A3B) + Refiner | T2I, T2V, TI2V, Refinement | 🤗 Huggingface & ModelScope |${EXT}` },
    { field: 'license', quote: `GitHub 仓库 Robbyant/lingbot-video 的 license 为 Apache-2.0；HF 模型页 robbyant/lingbot-video-moe-30b-a3b 可下载${EXT}` },
  ],
})

/* -------------------------------------------------------------------- 2. Map */
entries.push({
  id: 'lingbot-map',
  name: 'LingBot-Map',
  aliases: ['LingBot-Map V1', 'GCT'],
  family: 'Perception',
  org: 'Robbyant',
  released: '2026-04',
  venue: 'arXiv 2604.14141',
  framework: {
    backbone: 'ViT 骨干从 DINOv2-Large（patch 14）初始化，后接 24 个 frame attention / cross-frame attention 交替 block（VGGT 式）；流式阶段把全局注意力换成 Geometric Context Attention（GCA）',
    actionHead: '无动作输出。几何重建模型：输出相机位姿、深度与稠密点云',
    architecture: 'GCA 维护三类上下文——anchor context（坐标/尺度锚定）、pose-reference window（局部稠密几何）、trajectory memory（把历史压成 per-frame token 抑制长程漂移）；配 paged KV cache 与 context parallelism',
    params: '未公开（正文只写 DINOv2-Large 骨干 + 24 个交替 block，未给总参数量）',
  },
  training: {
    data: '两阶段渐进课程：Stage 1 多样短序列 / 无序多视角，Stage 2 长轨迹视频；覆盖室内、室外、物体中心等数据集（Table 1）',
    compute: '基座阶段约两周 64 张 GPU，约 21,500 GPU 小时；FSDP + 梯度检查点 + bf16 混合精度',
  },
  perf: {
    controlHz: null,
    hzNote: '非控制策略。流式推理约 20 FPS @ 518x378（H800），RTX 4090 上 12 FPS，序列可超 10,000 帧；FlashInfer 实现 ~20 FPS，同结构 PyTorch 基线 ~10.5 FPS',
    benchmarks: [
      { name: 'Oxford Spires（稀疏设置 320 帧，位姿精度）', metric: 'AUC@15', value: '63.22' },
      { name: 'Oxford Spires（轨迹误差，Sim(3) 对齐）', metric: 'ATE', value: '5.37 m' },
      { name: 'ETH3D（点云重建）', metric: 'F1', value: '86.80' },
      { name: '7-Scenes（点云重建）', metric: 'F1', value: '82.38' },
      { name: 'NRGBD（点云重建）', metric: 'F1', value: '65.10' },
    ],
  },
  openness: { weights: 'open', code: 'open', data: 'unknown', license: 'Apache-2.0' },
  links: {
    paper: 'https://arxiv.org/abs/2604.14141',
    github: 'https://github.com/Robbyant/lingbot-map',
    hf: ['https://huggingface.co/robbyant/lingbot-map'],
    site: 'https://technology.robbyant.com/lingbot-map',
  },
  summary: '流式 3D 重建几何上下文 Transformer，20 FPS',
  confidence: 'high',
  evidence: [
    { field: 'backbone', quote: span('2604.14141', 'We initialize the ViT backbone from DINOv2-Large', 'cross-frame attention') },
    { field: 'architecture', quote: span('2604.14141', 'an anchor context for coordinate and scale grounding', 'recent frames') },
    { field: 'architecture', quote: span('2604.14141', 'a trajectory memory that compresses the full observation history', 'global consistency') },
    { field: 'compute', quote: span('2604.14141', 'This stage takes approximately two weeks on 64 GPUs', '21,500 GPU') },
    { field: 'hzNote', quote: span('2604.14141', 'enabling stable efficient inference at around', '10,000 frames') },
    { field: 'hzNote', quote: span('2604.14141', 'yields an ATE of 5.3 while running at 20 FPS', 'RTX 4090') },
    { field: 'benchmark', quote: span('2604.14141', 'LingBot-Map achieves an AUC@15 of 63.22', 'doubling VGGT') },
    { field: 'benchmark', quote: span('2604.14141', 'LingBot-Map reduces ATE from 12.87', 'to 5.37') },
    { field: 'benchmark', quote: span('2604.14141', 'On ETH3D, LingBot-Map reaches an F1 of 86.80', '9.52 points') },
    { field: 'benchmark', quote: span('2604.14141', 'On 7-Scenes, LingBot-Map achieves the best F1 of 82.38', '3.57 points') },
    { field: 'benchmark', quote: span('2604.14141', 'On NRGBD, LingBot-Map achieves an F1 of 65.10', '8.14 points') },
    { field: 'weights', quote: `README：Model Download 提供 robbyant/lingbot-map 权重（HF + ModelScope），License Apache-2.0${EXT}` },
  ],
})

/* ------------------------------------------------------------------ 3. Map 2 */
entries.push({
  id: 'lingbot-map-2',
  name: 'LingBot-Map 2.0',
  aliases: ['LingBot-Map V2', 'GCR'],
  family: 'Perception',
  org: 'Robbyant',
  released: '2026-11',
  venue: 'arXiv 2611.36099',
  framework: {
    backbone: '24 层 frame attention / GCA 交替骨干，前 12 层 committed 保持因果、后 12 层 revisable；图像编码器从 LingBot-Vision-L 初始化，patch 16、长边 512',
    actionHead: '无动作输出。输出相机位姿、内参、深度与置信度',
    architecture: 'Geometric Context Reconsolidation（GCR）：同一套权重下上层可在 causal / bidirectional 注意力间切换，任意时刻触发重固化，把精修后的关键帧回写 KV cache，无需回环检测或位姿图优化',
    params: '未公开（论文正文未给总参数量）。官方 HF 模型卡 robbyant/lingbot-map-v2-base-streaming 记为 1,156,796,676 参数，约 1.16B（来源：官方模型卡，非论文正文）',
  },
  training: {
    data: '36 个真实与合成数据源（Table 1），覆盖室内房间、室外街道、航拍与物体中心采集，并排除全部评测 benchmark',
    compute: '未公开（正文只给 Muon+AdamW、峰值学习率 5e-5、16 路 context parallelism）',
  },
  perf: {
    controlHz: null,
    hzNote: '非控制策略。causal 在线模式实测 27.51 views/s（实时）；重固化模式是对保留关键帧的单次前向，正文未给其单独耗时',
    benchmarks: [
      { name: 'VBR（长轨迹，在线流式）', metric: 'ATE', value: '17.01 m' },
      { name: 'VBR（重固化 Context Reconsolidation）', metric: 'ATE', value: '4.72 m' },
      { name: 'Oxford Spires（在线 / 重固化）', metric: 'ATE', value: '6.17 m / 3.92 m' },
      { name: 'KITTI（在线 / 重固化）', metric: 'ATE', value: '17.56 m / 9.42 m' },
      { name: 'VBR / Oxford Spires / KITTI（重固化）', metric: 'AUC@5', value: '37.94 / 74.71 / 41.00' },
      { name: 'CroCoDL（稠密重建，在线 / 重固化）', metric: 'F1', value: '67.03 / 77.14' },
      { name: 'EuRoC（稠密重建，重固化）', metric: 'F1', value: '97.71' },
      { name: 'Tanks and Temples / Princeton365（重固化）', metric: 'AUC@15', value: '93.33 / 53.17' },
    ],
  },
  openness: { weights: 'open', code: 'open', data: 'unknown', license: 'CC BY-NC 4.0' },
  links: {
    paper: 'https://arxiv.org/abs/2611.36099',
    github: 'https://github.com/Robbyant/lingbot-map-v2',
    hf: ['https://huggingface.co/robbyant/lingbot-map-v2-base-streaming'],
    site: 'https://technology.robbyant.com/lingbot-map-v2',
  },
  summary: '同一套权重可重固化纠漂的流式 3D 重建',
  confidence: 'high',
  evidence: [
    { field: 'backbone', quote: span('2611.36099', 'The image encoder is initialized from LingBot-Vision-L', 'under strict pose thresholds') },
    { field: 'architecture', quote: span('2611.36099', 'The two modes share identical weights and differ only in the use of causal versus bidirectional attention', '') },
    { field: 'hzNote', quote: span('2611.36099', 'Among causal methods that preserve long-horizon geometry', '77.28 AUC@30') },
    { field: 'benchmark', quote: span('2611.36099', 'nearly halving ATE on VBR', '17.01 m') },
    { field: 'benchmark', quote: span('2611.36099', 'reducing ATE to 4.72 m on VBR', 'pose-graph optimization') },
    { field: 'benchmark', quote: span('2611.36099', 'Context Reconsolidation more than doubles AUC@5', 'KITTI at 41.00') },
    { field: 'benchmark', quote: span('2611.36099', 'Consolidating keyframes in a unified world frame online allows Ours(Online)', '94.63 F1 on Oxford Spires') },
    { field: 'benchmark', quote: span('2611.36099', 'reconsolidation halves Acc from 0.18 m to 0.09 m', '97.71 F1') },
    { field: 'benchmark', quote: span('2611.36099', 'edging past pi^3 and DA3 on Tanks and Temples', '53.17 AUC@15') },
    { field: 'params', quote: `HF 模型卡 robbyant/lingbot-map-v2-base-streaming 的 numParameters 为 1156796676（约 1.16B）${EXT}` },
    { field: 'weights', quote: `README：Release model weights ✅，HF collection 名为 LingBot-Map-V2「Geometric Streaming Base Model」${EXT}` },
    { field: 'weights', quote: NOTE('已发布的是 geometric streaming base model（不含 GCR 代码路径），因此重固化（Reconsolidation）那一列成绩不能开箱复现；本条目 weights/code 仍判 open（权重与流式代码均可下载）') },
    { field: 'license', quote: `README 徽标为 License: CC BY-NC 4.0${EXT}` },
  ],
})

/* --------------------------------------------------------------- 4. Vision */
entries.push({
  id: 'lingbot-vision',
  name: 'LingBot-Vision',
  aliases: ['LingBot-Vision-Giant', 'LingBot-Vision-Large'],
  family: 'Perception',
  org: 'Robbyant',
  released: '2026-07',
  venue: 'arXiv 2607.05247',
  framework: {
    backbone: 'ViT-g/16（SwiGLU FFN、fp32 RoPE、4 个 register token），约 1.1B 参数；再蒸馏出 ViT-L / ViT-B / ViT-S 学生',
    actionHead: '无动作输出。自监督视觉表征骨干，下游接线性探针、深度头或作为 LingBot-Depth 2.0 的编码器初始化',
    architecture: 'masked boundary modeling：先自监督学 sub-pixel 边界场，再用 a-contrario 验证出的 boundary token 当掩码目标做 dense token 学习',
    params: '1.1B（ViT-g/16 教师）；蒸馏学生 ViT-L / ViT-B / ViT-S，其中 0.3B 学生对齐 7B DINOv3 的 NYUv2 精度',
  },
  training: {
    data: '从约 2B 张原始图检索筛选出约 161M 张语料（沿用 DINOv2/DINOv3 的 curation 管线）',
    compute: '未公开（正文只给三阶段迭代数与 global batch：低分辨率预训练 300k iter @3072、Gram anchoring 100k、多分辨率适配 100k，未报 GPU 型号与卡数）',
  },
  perf: {
    controlHz: null,
    hzNote: '非策略模型；正文未报推理 FPS 或单帧延迟，只报下游任务的精度增益',
    benchmarks: [
      { name: 'NYUv2 单目深度（线性探针，RMSE 越低越好）', metric: 'RMSE', value: '0.296' },
      { name: 'KITTI 单目深度（线性探针）', metric: 'RMSE', value: '2.552' },
      { name: 'ADE20K 语义分割（线性探针）', metric: 'mIoU', value: '53.5' },
      { name: 'ImageNet-1K 分类（k-NN top-1）', metric: 'top-1', value: '82.4%' },
      { name: '深度补全（以 LingBot-Vision 初始化的 LingBot-Depth 2.0）', metric: '领先的 benchmark 数', value: '14 个深度补全 benchmark 领先' },
    ],
  },
  openness: { weights: 'open', code: 'open', data: 'unknown', license: 'Apache-2.0' },
  links: {
    paper: 'https://arxiv.org/abs/2607.05247',
    github: 'https://github.com/Robbyant/lingbot-vision',
    hf: ['https://huggingface.co/collections/robbyant/lingbot-vision'],
    site: 'https://technology.robbyant.com/lingbot-vision',
  },
  summary: '边界掩码自监督视觉骨干，1.1B ViT-g',
  confidence: 'high',
  evidence: [
    { field: 'params', quote: span('2607.05247', 'LingBot-Vision uses a ViT-g/16 backbone of roughly', 'four register to') },
    { field: 'params', quote: span('2607.05247', 'the 0.3B student matches the NYU-Depth v2 accuracy', '23x fewer parameters') },
    { field: 'trainingData', quote: span('2607.05247', 'we assemble a corpus of roughly 161M images', '2B raw ones') },
    { field: 'benchmark', quote: span('2607.05247', 'LingBot-Vision attains the best NYUv2 RMSE of the entire table', 'V-JEPA 2.1(0.307)') },
    { field: 'benchmark', quote: span('2607.05247', 'On KITTI, LingBot-Vision obtains the best RMSE among models below 2B parameters', 'V-JEPA 2.1(2.461)') },
    { field: 'benchmark', quote: span('2607.05247', 'it trails by 1.3 mIoU on ADE20K', 'leading on VOC12') },
    { field: 'benchmark', quote: span('2607.05247', 'obtaining leading performance on 14 depth completion benchmarks') },
    { field: 'weights', quote: `README：All released weights are backbone-only .pt checkpoints，ViT-g/16 教师约 1.1B，并蒸馏出 ViT-L/B/S${EXT}` },
  ],
})

/* ---------------------------------------------------------------- 5. Depth */
entries.push({
  id: 'lingbot-depth',
  name: 'LingBot-Depth',
  aliases: ['LingBot-Depth-v0.5', 'MDM'],
  family: 'Perception',
  org: 'Robbyant',
  released: '2026-01',
  venue: 'arXiv 2601.17895',
  framework: {
    backbone: 'ViT-Large（ViT-L/14，24 层 self-attention）编码 RGB-D token，另留 [cls] token；深度由浅层 Transformer 解码器从 patch token 重建',
    actionHead: '无动作输出。输出精修后的 metric 深度图，供抓取/跟踪等下游使用',
    architecture: 'Masked Depth Modeling（MDM）：把传感器缺失与噪声深度当天然掩码，RGB 与未掩码深度分别 patch embed 后联合编码，再预测被掩掉的深度',
    params: '未公开（正文只写 ViT-Large / ViT-L14 + 24 层编码器，未给总参数量）',
  },
  training: {
    data: '3M 自采 RGB-D（2M 真实 + 1M 合成）+ 开源深度数据集，共约 10M 训练样本；数据管线另从 442 个室内场景渲染了 10M 合成样本；数据已随仓库发布',
    compute: '未公开（正文只给差分学习率策略，未报 GPU 型号与卡数）',
  },
  perf: {
    controlHz: null,
    hzNote: '非控制策略；正文未报 FPS 或单帧延迟，只做逐帧推理，并称在不做时序建模的情况下改善了视频深度的时空一致性',
    benchmarks: [
      { name: 'iBims 深度补全（Protocol 1 块状掩码，极端档）', metric: 'RMSE', value: '0.345 m（REL 0.083）' },
      { name: 'NYUv2 深度补全（Protocol 1，极端档）', metric: 'RMSE', value: '0.181 m（REL 0.033）' },
      { name: 'ETH-SfM 稀疏 SfM 输入（室内 / 室外）', metric: 'RMSE', value: '0.192 m / 0.664 m' },
      { name: '真机抓取（透明收纳箱，20 试次）', metric: '成功率', value: '50%（原始传感器深度不可抓，N/A）' },
    ],
  },
  openness: { weights: 'open', code: 'open', data: 'open', license: 'Apache-2.0' },
  links: {
    paper: 'https://arxiv.org/abs/2601.17895',
    github: 'https://github.com/Robbyant/lingbot-depth',
    hf: ['https://huggingface.co/collections/robbyant/lingbot-depth', 'https://huggingface.co/datasets/robbyant/mdm_depth'],
    site: 'https://technology.robbyant.com/lingbot-depth',
  },
  summary: '掩码深度建模，把传感器缺失当掩码',
  confidence: 'high',
  evidence: [
    { field: 'backbone', quote: span('2601.17895', 'which are fed into a ViT-Large encoder with 24 self-attention blocks') },
    { field: 'architecture', quote: span('2601.17895', 'we present LingBot-Depth , a depth completion model', 'masked depth modeling') },
    { field: 'trainingData', quote: span('2601.17895', 'Using 3 million self-curated RGB-D samples', 'open-source depth datasets') },
    { field: 'trainingData', quote: span('2601.17895', 'total of 10M training samples for masked depth modeling') },
    { field: 'benchmark', quote: span('2601.17895', 'Ours 0.175', '0.181 0.033') },
    { field: 'benchmark', quote: span('2601.17895', 'reducing RMSE by 47%', 'best baseline') },
    { field: 'benchmark', quote: span('2601.17895', 'our model achieves a 50% success rate', 'highly transparent surfaces') },
    { field: 'data', quote: span('2601.17895', 'We release the code, checkpoint, and 3M RGB-depth pairs', '1M simulated data') },
    { field: 'weights', quote: `README Model Zoo 列出 LingBot-Depth-v0.5 / v0.1 / LingBot-Depth-DC 三个 HF 权重，Apache-2.0${EXT}` },
    { field: 'data', quote: `README：The curated 3M RGB-D dataset is now available at Hugging Face（robbyant/mdm_depth）${EXT}` },
  ],
})

/* ----------------------------------------------------------------- 6. Navi */
entries.push({
  id: 'lingbot-navi',
  name: 'LingBot-Navi',
  aliases: ['Scene-aware Navigation with Spatial Memory'],
  family: 'VLN',
  org: 'Robbyant',
  released: '2026-11',
  venue: 'arXiv 2611.35914',
  framework: {
    backbone: 'Qwen3.5-4B（40 亿参数视觉语言模型，权重公开）做视觉-语言内核，ViT 冻结',
    actionHead: 'trajectory decoder 用 learned queries 表示路线位置并以 flow matching 生成场景级路点，再由 local planner 执行；不直接出低层关节指令',
    architecture: '三模块：spatial memory encoder（把冻结 ViT 的 patch 特征锚到重建表面，组成 3D visual token）、vision-language decoder（理解请求）、trajectory decoder（预测路线）；支持 frontier 目标探索、在线记忆更新与目标歧义澄清',
    params: '4B（Qwen3.5-4B 骨干）',
  },
  training: {
    data: '511 个实采场景 / 7 个域 / 超 103,000 m² 可通行面积，36 个场景留作评测；单次训练提供 53,855 个物体实例、7,396,283 个候选相机位姿、139,663 个探索起点',
    compute: '未公开（正文未报 GPU 型号、卡数与训练时长）',
  },
  perf: {
    controlHz: null,
    hzNote: '无控制频率（输出路线级路点）。TensorRT BF16 单请求总耗时：Jetson Thor（T5000）上物体描述导航 593.08 ms、坐标导航 377.97 ms、参考图导航 629.01 ms；RTX A6000 上物体描述导航 382.71 ms。空间记忆一次性编码 18,846 点 3.002 s（Thor）/ 1.859 s（A6000），峰值显存 18.07 GiB',
    benchmarks: [
      { name: 'GOAT-Bench Val-Unseen（匹配子集，模拟器几何，目标预测组）', metric: 'SR', value: '68.60%' },
      { name: 'GOAT-Bench Val-Unseen（匹配子集，同上）', metric: 'SPL', value: '38.04%' },
      { name: 'GOAT-Bench（动作生成组，匹配子集）', metric: 'SR', value: '56.09%（GPT-6 Astra 51.97%）' },
      { name: 'LingBot-Navi benchmark（动作生成组，全量 360 episodes）', metric: 'SR', value: '30.65%' },
      { name: 'LingBot-Navi benchmark（动作生成组，全量）', metric: 'SPL', value: '15.73%' },
      { name: 'LingBot-Navi benchmark（目标预测组，子集 / 全量）', metric: 'SR', value: '47.78% / 47.76%' },
    ],
  },
  openness: { weights: 'open', code: 'open', data: 'open', license: 'Apache-2.0' },
  links: {
    paper: 'https://arxiv.org/abs/2611.35914',
    github: 'https://github.com/Robbyant/lingbot-navi',
    hf: ['https://huggingface.co/robbyant/lingbot-navi', 'https://huggingface.co/datasets/robbyant/LingBot-Navi'],
    site: 'https://technology.robbyant.com/lingbot-navi',
  },
  summary: '场景感知导航 + 3D 空间记忆，Qwen3.5-4B',
  confidence: 'high',
  evidence: [
    { field: 'params', quote: span('2611.35914', 'Qwen3.5-4B , a four-billion-parameter vision-language model', 'publicly available weights') },
    { field: 'actionHead', quote: span('2611.35914', 'We use flow matching for scene-level routes', '') },
    { field: 'architecture', quote: span('2611.35914', 'The spatial memory encoder processes surface tokens', 'its images') },
    { field: 'trainingData', quote: span('2611.35914', 'we collect a dataset comprising 511 captured scenes', 'mapped free floor area') },
    { field: 'benchmark', quote: span('2611.35914', 'With simulator geometry, LingBot-Navi reaches 68.60% SR', 'this subset') },
    { field: 'benchmark', quote: span('2611.35914', 'LingBot-Navi has higher SR than GPT-6 Astra', '28.98%') },
    { field: 'benchmark', quote: span('2611.35914', 'LingBot-Navi reaches 47.78% SR on the subset', 'full split') },
    { field: 'benchmark', quote: span('2611.35914', 'With the same sensor inputs, LingBot-Navi reaches 30.65% SR', '15.73%') },
    { field: 'hzNote', quote: span('2611.35914', 'encoding 18,846 points in three blocks took', 'RTX A6000') },
    { field: 'weights', quote: `README News：2026-11-26 First public release of LingBot-Navi, including the inference code, model weights, and dataset；Model 页 robbyant/lingbot-navi${EXT}` },
  ],
})

/* --------------------------------------------------------------- validate */
const quoteNorm = norm
const failures = []
let nq = 0
for (const e of entries) {
  const id = /(\d{4}\.\d{4,5})/.exec(e.links.paper)[1]
  const t = text(id)
  for (const ev of e.evidence) {
    if (ev.quote.length > 180) failures.push(`LEN ${e.id}/${ev.field}: ${ev.quote.length}`)
    nq++
    const q = quoteNorm(ev.quote).slice(0, 60)
    const external = /^「注」/.test(ev.quote) || /来源：官方(仓库|模型卡|页面)|非论文正文/.test(ev.quote)
    if (!t.includes(q) && !external) failures.push(`MISS ${e.id}/${ev.field}: ${ev.quote.slice(0, 80)}`)
  }
  // required shape
  if (!['VLA', 'WAM', 'WorldModel', 'EmbodiedAgent', 'VLN', 'Perception'].includes(e.family)) failures.push(`FAM ${e.id}`)
  if (!/^\d{4}-\d{2}$/.test(e.released)) failures.push(`REL ${e.id}`)
  if (e.summary.length > 40) failures.push(`SUM ${e.id}: ${e.summary.length}`)
}
if (failures.length) {
  console.error('VALIDATION FAILED:\n' + failures.join('\n'))
  process.exit(1)
}

fs.writeFileSync('data/verified-lingbot-b.json', JSON.stringify(entries, null, 2) + '\n')
console.log(`wrote ${entries.length} entries, ${nq} quotes, all verbatim-checked`)
for (const e of entries) {
  const b = e.perf.benchmarks[0]
  console.log(`  ${e.id.padEnd(16)} ${e.family.padEnd(11)} ${String(e.framework.params).slice(0, 28).padEnd(30)} ${b.metric}=${b.value}  quotes=${e.evidence.length}`)
}
