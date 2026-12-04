# verified-*.json 批次索引

> 由 `node tools/index-batches.mjs` 生成，勿手改。

共 **28** 个批次、**191** 条记录。

新增批次：文件名用 `verified-<主题>-<字母>.json`（如 `verified-gr00t-a.json`），
一个批次建议 8–12 条。合并时用 `node tools/merge-verified.mjs --all` 自动收集全部批次。

| 批次 | 条数 | released 跨度 | 家族分布 |
| --- | --- | --- | --- |
| `verified-2026-a.json` | 8 | 2026-02 → 2026-09 | VLA 6 · WAM 2 |
| `verified-2026-b.json` | 8 | 2026-01 → 2026-10 | WAM 3 · VLA 5 |
| `verified-2026-c.json` | 8 | 2026-02 → 2026-11 | VLA 4 · WorldModel 1 · WAM 3 |
| `verified-2026-d.json` | 8 | 2026-01 → 2026-11 | WAM 4 · VLA 3 · WorldModel 1 |
| `verified-2026-e.json` | 8 | 2026-01 → 2026-10 | WAM 3 · VLA 4 · WorldModel 1 |
| `verified-2026-f.json` | 5 | 2026-11 → 2026-11 | WAM 5 |
| `verified-2026-g.json` | 4 | 2026-12 → 2026-12 | WAM 4 |
| `verified-2026-h.json` | 5 | 2026-12 → 2026-12 | WAM 4 · VLA 1 |
| `verified-a.json` | 5 | 2026-10 → 2026-11 | VLA 3 · WAM 2 |
| `verified-agent-a.json` | 9 | 2022-04 → 2024-10 | EmbodiedAgent 8 · VLN 1 |
| `verified-agent-b.json` | 8 | 2026-11 → 2026-12 | EmbodiedAgent 8 |
| `verified-agent-c.json` | 8 | 2026-11 → 2026-12 | EmbodiedAgent 6 · VLN 2 |
| `verified-b.json` | 5 | 2026-10 → 2026-11 | VLA 5 |
| `verified-c.json` | 5 | 2026-11 → 2026-11 | VLA 1 · WAM 4 |
| `verified-classic-a.json` | 8 | 2023-07 → 2025-04 | VLA 8 |
| `verified-classic-b.json` | 8 | 2024-09 → 2026-02 | VLA 8 |
| `verified-classic-c.json` | 8 | 2025-01 → 2025-10 | VLA 6 · WAM 2 |
| `verified-classic-d.json` | 6 | 2024-10 → 2025-08 | WAM 4 · WorldModel 2 |
| `verified-classic-e.json` | 3 | 2025-02 → 2025-08 | VLA 2 · WorldModel 1 |
| `verified-d.json` | 5 | 2026-10 → 2026-11 | WAM 2 · VLA 3 |
| `verified-fill-a.json` | 7 | 2025-03 → 2026-07 | VLA 5 · WorldModel 1 · EmbodiedAgent 1 |
| `verified-fill-b.json` | 8 | 2024-10 → 2026-11 | VLA 5 · Perception 1 · EmbodiedAgent 2 |
| `verified-fill-c.json` | 9 | 2025-06 → 2026-07 | WorldModel 3 · VLA 4 · VLN 1 · Perception 1 |
| `verified-fill-d.json` | 12 | 2023-05 → 2026-09 | VLA 7 · EmbodiedAgent 3 · Perception 2 |
| `verified-fill-e.json` | 8 | 2023-01 → 2026-11 | EmbodiedAgent 1 · VLA 4 · VLN 2 · Perception 1 |
| `verified-gap-a.json` | 3 | 2024-12 → 2026-10 | VLA 1 · WAM 2 |
| `verified-lingbot-a.json` | 6 | 2026-01 → 2026-11 | VLA 2 · WAM 1 · Perception 1 · WorldModel 2 |
| `verified-lingbot-b.json` | 6 | 2026-01 → 2026-11 | WorldModel 1 · Perception 4 · VLN 1 |

## 各批次 id 清单

**verified-2026-a.json**（8）

`rynnbrain` `rynnbrain-1-1` `cosmos-3` `pokevla` `guava` `galaxea-g0-5` `motus2` `rho`

**verified-2026-b.json**（8）

`worldbagel` `being-h05` `being-h07` `being-m07` `qwen-vla` `xiaomi-robotics-0` `dm0` `psi-0`

**verified-2026-c.json**（8）

`abot-n0` `abot-physworld` `hy-embodied-0.5` `joyai-ra-0.1` `xembodied` `e0.5` `greenwam` `last-0.5`

**verified-2026-d.json**（8）

`motubrain` `ironmind` `pointworld` `stemvla` `turbovla` `gigaworld-policy-0-6` `awam-0` `uniwalm`

**verified-2026-e.json**（8）

`law` `kairos` `motionwam` `wh0` `paiworld` `demavla` `unidex-vla` `internvla-a1`

**verified-2026-f.json**（5）

`parvulus` `m-wam` `bfa-wam` `dino-wam` `gravis`

**verified-2026-g.json**（4）

`contact-wam` `biwam` `gswam` `dexlawam`

**verified-2026-h.json**（5）

`praxis-1` `soma-wam` `meme-wam` `ua-wam` `longcontextvla`

**verified-a.json**（5）

`scalevla` `g0-7` `zeta0` `cogact2` `smolvla-moe`

**verified-agent-a.json**（9）

`saycan` `inner-monologue` `code-as-policies` `palm-e` `voxposer` `voyager` `ok-robot` `navid` `embodied-agent-interface`

**verified-agent-b.json**（8）

`gigaevo-robotics` `touchmem` `unmake` `ra-rt` `demo2skill` `string` `atlas` `onque`

**verified-agent-c.json**（8）

`robonoid` `roboverify` `vimrobo` `frontier-as-token` `bioavnav` `mobilecopilot` `agentassemble` `kard`

**verified-b.json**（5）

`rynnvla-latent` `nestedvla` `concertina` `spark-0` `haf-vla`

**verified-c.json**（5）

`dash` `sana-robot` `leanwam` `turbowam` `dfm-wam`

**verified-classic-a.json**（8）

`pi0` `pi0-fast` `pi05` `openvla` `openvla-oft` `rt-2` `open-x-embodiment` `octo`

**verified-classic-b.json**（8）

`rdt-1b` `rdt2` `groot-n1` `gemini-robotics-1-5` `smolvla` `tinyvla` `cogact` `dexvla`

**verified-classic-c.json**（8）

`univla` `spatialvla` `wall-oss` `gr-3` `x-vla` `being-h0` `worldvla` `uwm`

**verified-classic-d.json**（6）

`gr-2` `video-policy` `dreamgen` `genie-envisioner` `nvidia-cosmos` `v-jepa-2`

**verified-classic-e.json**（3）

`groot-n15` `figure-helix` `genie-3`

**verified-d.json**（5）

`wevo` `la-jepa` `roma` `codex` `movens-zero`

**verified-fill-a.json**（7）

`xiaomi-robotics-1` `xiaomi-robotics-u0` `wholebodyvla` `hy-embodied-0-5-vla` `being-0` `vlaser` `chain-of-action`

**verified-fill-b.json**（8）

`robodual` `rise` `egohumanoid-v2` `vipa-vla` `unitachand` `jala` `supernav` `vebrain`

**verified-fill-c.json**（9）

`dreamdojo` `hy-world-2` `hy-worldplay` `rxbrain` `sonic` `bumblebee` `sid-vln` `depth-anything-3` `groot-n17`

**verified-fill-d.json**（12）

`fast-humanoid-wbc` `rlpf` `egohumanoid` `nativemem` `robo-naldo` `p2p-t` `graspgen` `graspgen-x` `ams` `mpi` `instruct2act` `embodiedgpt`

**verified-fill-e.json**（8）

`aspire` `compass` `sparsevideonav` `compass-1` `ptr` `haco` `clover` `ppgeo`

**verified-gap-a.json**（3）

`vpp` `vpp-2` `dreamzero`

**verified-lingbot-a.json**（6）

`lingbot-vla` `lingbot-vla-2` `lingbot-va` `lingbot-touch` `lingbot-world` `lingbot-world-2`

**verified-lingbot-b.json**（6）

`lingbot-video` `lingbot-map` `lingbot-map-2` `lingbot-vision` `lingbot-depth` `lingbot-navi`

## 重复检查

✓ 全部批次无重复 id。
