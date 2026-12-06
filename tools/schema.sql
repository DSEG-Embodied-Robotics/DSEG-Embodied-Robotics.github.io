-- 具身雷达 · SQLite schema（radar.db 的结构）
-- 设计目标：把现在靠脚本保证的东西，变成数据库不接受的约束。

PRAGMA foreign_keys = ON;

-- ---------- 家族（唯一数据源，对应 data/families.json）----------
CREATE TABLE families (
  key    TEXT PRIMARY KEY,
  sort   INTEGER NOT NULL,
  tag    TEXT NOT NULL,
  label  TEXT NOT NULL,
  cls    TEXT NOT NULL,
  color  TEXT NOT NULL CHECK (color GLOB '#[0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F][0-9a-fA-F]'),
  full   TEXT NOT NULL
);

-- ---------- 论文正文（gzip 压缩，供引文闸门在库内复核）----------
CREATE TABLE papers (
  arxiv_id   TEXT PRIMARY KEY,
  full_text  BLOB NOT NULL,          -- gzip 后的归一化正文
  chars      INTEGER NOT NULL,
  fetched_at TEXT
);

-- ---------- 条目 ----------
CREATE TABLE entries (
  id            TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  family        TEXT NOT NULL REFERENCES families(key),
  org           TEXT NOT NULL,
  released      TEXT NOT NULL,   -- 正常是 YYYY-MM；少数闭源条目写「未公开」，由 validate.mjs 警告
  venue         TEXT,
  summary       TEXT NOT NULL CHECK (length(summary) <= 80),   -- 60 会挡 4 条（61–71 字），见报告
  confidence    TEXT NOT NULL CHECK (confidence IN ('high','medium','unverified')),

  backbone      TEXT NOT NULL,
  action_head   TEXT NOT NULL,
  architecture  TEXT,
  params        TEXT,

  training_data    TEXT,
  training_compute TEXT,

  control_hz    REAL,
  latency_ms    REAL,
  hz_note       TEXT,
  no_benchmark_note TEXT,

  weights       TEXT NOT NULL CHECK (weights IN ('open','partial','closed','unknown')),
  code          TEXT NOT NULL CHECK (code    IN ('open','partial','closed','unknown')),
  data_open     TEXT NOT NULL CHECK (data_open IN ('open','partial','closed','unknown')),
  license       TEXT,

  paper         TEXT,
  github        TEXT,
  site          TEXT,
  aliases       TEXT NOT NULL DEFAULT '[]',   -- JSON 数组
  hf            TEXT NOT NULL DEFAULT '[]',   -- JSON 数组
  sources       TEXT NOT NULL DEFAULT '[]',
  popularity    TEXT,                          -- JSON 对象（采样数据，暂留 JSON）
  -- 官方口径冲突：同一指标在不同官方页面给了不同数字。JSON 数组，元素
  -- { field, note, values:[{ v, src }] }。罕见字段（目前 1 条），不做成表。
  conflicts     TEXT NOT NULL DEFAULT '[]',
  -- 论文原图（从 arxiv HTML / ar5iv 提取，非 AI 绘制）：[{fig, file, caption, source}]
  diagrams      TEXT NOT NULL DEFAULT '[]'
  -- 「有 benchmark 或写明为何没有」这条规则 SQLite 的 CHECK 不支持子查询，
  -- 改由 entries_require_benchmarks 触发器保证（见文件末尾）
);

-- ---------- 成绩 ----------
CREATE TABLE benchmarks (
  id        INTEGER PRIMARY KEY,
  entry_id  TEXT NOT NULL REFERENCES entries(id) ON DELETE CASCADE,
  ord       INTEGER NOT NULL,
  name      TEXT NOT NULL,
  metric    TEXT NOT NULL,     -- 如实写：成功率 / SR / SPL / RMSE / F1 …
  value     TEXT NOT NULL,
  note      TEXT,
  UNIQUE (entry_id, ord)
);

-- ---------- 引文 ----------
CREATE TABLE evidence (
  id          INTEGER PRIMARY KEY,
  entry_id    TEXT NOT NULL REFERENCES entries(id) ON DELETE CASCADE,
  ord         INTEGER NOT NULL,
  field       TEXT NOT NULL,
  -- 180 是 UI 可读性 guideline（validate.mjs 只警告）；这里设 240 硬顶，
  -- 防止误把整段正文塞进来。真要卡 180 会逼人缩短 17 条有价值的长描述。
  quote       TEXT NOT NULL CHECK (length(quote) <= 240),
  is_note     INTEGER NOT NULL DEFAULT 0,  -- 「注」开头：判定说明，不参与逐字校验
  is_external INTEGER NOT NULL DEFAULT 0,  -- 论文外来源（官方仓库/模型卡）
  from_html   INTEGER NOT NULL DEFAULT 0,  -- 引文来自 arXiv HTML 而非 PDF 抽取
  UNIQUE (entry_id, ord)
);

-- ---------- 审计日志（补偿 git blame 的损失）----------
CREATE TABLE changes (
  id         INTEGER PRIMARY KEY,
  entry_id   TEXT NOT NULL,
  field      TEXT NOT NULL,
  old_value  TEXT,
  new_value  TEXT,
  changed_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- ---------- 触发器 ----------

-- 1) 没有 benchmark 就必须写明原因（对应 validate.mjs 里的 noBenchmarkNote 规则）
CREATE TRIGGER entries_require_benchmarks
AFTER INSERT ON entries
WHEN NOT EXISTS (SELECT 1 FROM benchmarks WHERE entry_id = NEW.id)
 AND NEW.no_benchmark_note IS NULL
BEGIN
  SELECT RAISE(ABORT, '条目没有任何 benchmark，且未写 no_benchmark_note 说明原因');
END;

-- 2) 删除最后一条 benchmark 时同样要留说明
-- 注意：必须加 EXISTS 守卫。否则删条目时 ON DELETE CASCADE 会连带删 benchmark，
-- 触发器看到「没有 benchmark 且没说明」就 ABORT —— 结果条目永远删不掉。
CREATE TRIGGER benchmarks_last_delete_guard
AFTER DELETE ON benchmarks
WHEN EXISTS (SELECT 1 FROM entries WHERE id = OLD.entry_id)   -- 父条目还在才算
 AND NOT EXISTS (SELECT 1 FROM benchmarks WHERE entry_id = OLD.entry_id)
 AND (SELECT no_benchmark_note FROM entries WHERE id = OLD.entry_id) IS NULL
BEGIN
  SELECT RAISE(ABORT, '删掉最后一条 benchmark 后必须补 no_benchmark_note');
END;

-- 3) 审计日志：entries 关键字段变更自动记录（补偿 git blame）
CREATE TRIGGER entries_audit_update
AFTER UPDATE ON entries
WHEN OLD.backbone IS NOT NEW.backbone OR OLD.action_head IS NOT NEW.action_head
  OR OLD.params IS NOT NEW.params OR OLD.control_hz IS NOT NEW.control_hz
  OR OLD.weights IS NOT NEW.weights OR OLD.code IS NOT NEW.code
  OR OLD.released IS NOT NEW.released OR OLD.summary IS NOT NEW.summary
BEGIN
  INSERT INTO changes(entry_id, field, old_value, new_value) VALUES
    (NEW.id, 'framework', OLD.backbone || ' | ' || OLD.action_head || ' | ' || COALESCE(OLD.params,''),
                      NEW.backbone || ' | ' || NEW.action_head || ' | ' || COALESCE(NEW.params,''));
  INSERT INTO changes(entry_id, field, old_value, new_value) VALUES
    (NEW.id, 'openness', OLD.weights || '/' || OLD.code, NEW.weights || '/' || NEW.code);
  INSERT INTO changes(entry_id, field, old_value, new_value) VALUES
    (NEW.id, 'controlHz', CAST(OLD.control_hz AS TEXT), CAST(NEW.control_hz AS TEXT));
END;

-- 4) 引文闸门：正文引文必须能在论文正文里逐字命中
-- 依赖自定义函数 quote_in_paper(arxiv_id, quote)，由 tools/lib/db.mjs 的 openDb() 注册。
-- 未注册该函数的客户端写入会报 `no such function` —— 失败即拒绝（fail-closed）。
--
-- fail-closed 语义：条目声明了 arXiv 却没有 papers 正文时，quote_in_paper 返回 NULL，
-- 这里用 COALESCE(..., 0) 把它当「未命中」处理 —— 必须先抓正文才能写正文引文。
-- （早期版本写成 `= 0`，正文缺失时条件不成立，伪造引文能直接入库。）
--
-- 豁免三类：①「注」开头的判定说明 ② 论文外来源（is_external） ③ released 字段（arXiv 摘要页元数据）
-- 没有 arXiv 的条目（paper IS NULL）不在此列：它们的引文必须全部标成「注」或论文外来源，
-- 由 tools/validate.mjs 检查。
CREATE TRIGGER evidence_quote_gate
BEFORE INSERT ON evidence
WHEN NEW.is_note = 0 AND NEW.is_external = 0
 AND NEW.field <> 'released'
 AND (SELECT paper FROM entries WHERE id = NEW.entry_id) IS NOT NULL
 AND COALESCE(quote_in_paper((SELECT paper FROM entries WHERE id = NEW.entry_id), NEW.quote), 0) = 0
BEGIN
  SELECT RAISE(ABORT, '引文闸门：quote 在论文正文里找不到原句，或该论文正文尚未入库（'
    || NEW.entry_id || ' · ' || NEW.field || '）。先跑 node tools/extract.mjs <arxiv-id>');
END;

CREATE INDEX idx_entries_family ON entries(family);
CREATE INDEX idx_entries_released ON entries(released);
CREATE INDEX idx_bench_entry ON benchmarks(entry_id);
CREATE INDEX idx_ev_entry ON evidence(entry_id);
CREATE INDEX idx_ev_field ON evidence(field);

-- ---------- 元数据（对应旧 radar.json 的顶层非条目字段）----------
CREATE TABLE meta (
  key   TEXT PRIMARY KEY,
  value TEXT NOT NULL          -- JSON
);

-- ---------- 热度采样（从 entries.popularity 拆出来，便于 refresh 只更新这张表）----------
CREATE TABLE popularity (
  entry_id   TEXT PRIMARY KEY REFERENCES entries(id) ON DELETE CASCADE,
  score      REAL,
  stars      INTEGER,
  stars_delta INTEGER,
  forks      INTEGER,
  downloads  INTEGER,
  likes      INTEGER,
  citations  INTEGER,
  sampled_at TEXT,
  history    TEXT NOT NULL DEFAULT '[]'   -- JSON 数组
);

CREATE INDEX idx_pop_score ON popularity(score);
