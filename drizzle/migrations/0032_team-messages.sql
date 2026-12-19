-- Contact form messages and in-app feedback for the team (lib/team-messages.ts). Every message
-- is stored here first and mailed to CONTACT_EMAIL afterwards, with retries until it is sent.
-- /admin/stats lists the rows that are still unsent.
--
-- Name and reply address are needed to answer. Rows are deleted 30 days after they were sent
-- and when the account they belong to is deleted. Idempotent.

CREATE TABLE IF NOT EXISTS team_messages (
  id              UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  kind            TEXT        NOT NULL CHECK (kind IN ('contact', 'feedback')),
  name            TEXT,                                 -- contact form only
  reply_to        TEXT,                                 -- contact form only
  subject         TEXT,                                 -- contact form only
  rating          SMALLINT,                             -- feedback only, 1–5
  body            TEXT        NOT NULL,
  meta            TEXT,                                 -- feedback: platform, version, language, country
  user_id         TEXT,
  install_id      TEXT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  attempts        INTEGER     NOT NULL DEFAULT 0,
  next_attempt_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_error      TEXT,
  sent_at         TIMESTAMPTZ
);
CREATE INDEX IF NOT EXISTS team_messages_unsent_idx
  ON team_messages (next_attempt_at) WHERE sent_at IS NULL;
