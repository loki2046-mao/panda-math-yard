-- Day labels use Beijing dates. The Worker checks allowed origins.
CREATE TABLE IF NOT EXISTS panda_math_totals (
  site TEXT PRIMARY KEY,
  uv INTEGER NOT NULL DEFAULT 0, pv INTEGER NOT NULL DEFAULT 0
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS panda_math_daily (
  site TEXT NOT NULL, day TEXT NOT NULL, uv INTEGER NOT NULL, pv INTEGER NOT NULL,
  PRIMARY KEY (site, day)
) WITHOUT ROWID;
-- Visitors and events are separate namespaces, salted by site before SHA-256.
CREATE TABLE IF NOT EXISTS panda_math_visitors (visitor TEXT PRIMARY KEY) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS panda_math_today (
  day TEXT NOT NULL, visitor TEXT NOT NULL, PRIMARY KEY (day,visitor)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS panda_math_events (
  event TEXT PRIMARY KEY, site TEXT NOT NULL,
  visitor TEXT NOT NULL, day TEXT NOT NULL
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS panda_math_events_day ON panda_math_events(day);

-- D1 atomically counts a page load only if its event is new.
CREATE TRIGGER IF NOT EXISTS panda_math_record AFTER INSERT ON panda_math_events BEGIN
  INSERT INTO panda_math_totals(site) VALUES(NEW.site) ON CONFLICT DO NOTHING;
  INSERT INTO panda_math_visitors(visitor) VALUES(NEW.visitor) ON CONFLICT DO NOTHING;
  UPDATE panda_math_totals SET uv=uv+changes(), pv=pv+1 WHERE site=NEW.site;
  INSERT INTO panda_math_today(day,visitor) VALUES (NEW.day,NEW.visitor) ON CONFLICT DO NOTHING;
  INSERT INTO panda_math_daily(site,day,uv,pv) VALUES (NEW.site,NEW.day,changes(),1)
    ON CONFLICT(site,day) DO UPDATE SET uv=uv+excluded.uv,pv=pv+1;
  -- Bounded cleanup. The browser retries for seconds. Keep three prior days for retries at midnight.
  DELETE FROM panda_math_events WHERE event IN (
    SELECT event FROM panda_math_events WHERE day<date(NEW.day,'-3 days') LIMIT 4
  );
  DELETE FROM panda_math_today WHERE (day,visitor) IN (
    SELECT day,visitor FROM panda_math_today WHERE day<date(NEW.day,'-3 days') LIMIT 4
  );
END;
