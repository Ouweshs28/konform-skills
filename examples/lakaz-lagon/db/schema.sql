CREATE TABLE booking (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  public_token UUID NOT NULL DEFAULT gen_random_uuid(),
  room TEXT NOT NULL,
  arrival DATE NOT NULL,
  departure DATE NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'requested',
  newsletter BOOLEAN NOT NULL DEFAULT FALSE,
  newsletter_wording TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE consent (
  consent_id UUID NOT NULL,
  categories TEXT[] NOT NULL,
  policy_version TEXT NOT NULL,
  given_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- rate_limit_hit(key, window) counts requests per address and forgets them after the window
