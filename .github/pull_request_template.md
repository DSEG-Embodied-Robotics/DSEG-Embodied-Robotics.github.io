## 改了什么

<!-- 一句话说明 -->

## 自检（本地跑）

- [ ] `node tools/db.mjs import <批次.json>` 成功（引文闸门是数据库触发器，不通过会整批回滚）
- [ ] `node tools/validate.mjs` 通过
- [ ] `node tools/db.mjs dump && node tools/db.mjs manifest && node tools/db.mjs verify` 通过
- [ ] `node tools/smoke.mjs` 全绿（23 项）
- [ ] `node --test tools/db.test.mjs` 全绿（16 项）
- [ ] 新条目的每个数字字段都有 `evidence.quote`，且是论文里**逐字**的句子
- [ ] `openness` 查过官方仓库或 HF 模型卡，不是只看论文正文
- [ ] **没有提交** `data/radar.json` / `index.html` / `dist/`（生成产物）

## 提交内容

- [ ] `radar.db`
- [ ] `radar.sql`
- [ ] `radar.manifest.json`
- [ ] `data/verified-<批次>.json`

CI 会自动跑引文闸门（论文正文 gzip 存在 `papers` 表，随 `radar.db` 提交），并在 PR 摘要里贴出数据变更。
