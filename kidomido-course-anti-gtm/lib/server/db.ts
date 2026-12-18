import "server-only";
import { Pool, type PoolClient, type QueryResult, type QueryResultRow } from "pg";
import { getServerConfig } from "./env";

const globalForDb = globalThis as unknown as {
  __kmPool?: Pool;
  __kmSchemaReady?: Promise<void>;
};

export function isDatabaseConfigured(): boolean {
  return Boolean(getServerConfig().databaseUrl);
}

export function getPool(): Pool {
  if (!globalForDb.__kmPool) {
    const { databaseUrl } = getServerConfig();
    if (!databaseUrl) {
      throw new Error("DATABASE_URL is not configured.");
    }
    globalForDb.__kmPool = new Pool({
      connectionString: databaseUrl,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    });
  }
  return globalForDb.__kmPool;
}

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  password_hash TEXT NOT NULL,
  must_set_password BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS entitlements (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_slug TEXT NOT NULL,
  plan_tier TEXT NOT NULL DEFAULT 'basic',
  extra_tools BOOLEAN NOT NULL DEFAULT FALSE,
  order_id TEXT,
  granted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  revoked_at TIMESTAMPTZ,
  UNIQUE(user_id, course_slug)
);

CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  ip TEXT NOT NULL DEFAULT '',
  user_agent TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS password_reset_tokens (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reset_tokens_user_id ON password_reset_tokens(user_id);

CREATE TABLE IF NOT EXISTS orders (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  course_slug TEXT NOT NULL,
  plan_tier TEXT NOT NULL DEFAULT 'basic',
  extra_tools BOOLEAN NOT NULL DEFAULT FALSE,
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'IDR',
  status TEXT NOT NULL DEFAULT 'pending',
  midtrans_transaction_id TEXT NOT NULL DEFAULT '',
  midtrans_payment_type TEXT NOT NULL DEFAULT '',
  snap_token TEXT NOT NULL DEFAULT '',
  snap_redirect_url TEXT NOT NULL DEFAULT '',
  attribution JSONB NOT NULL DEFAULT '{}'::jsonb,
  meta_purchase_sent BOOLEAN NOT NULL DEFAULT FALSE,
  welcome_email_sent BOOLEAN NOT NULL DEFAULT FALSE,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_email ON orders(email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

ALTER TABLE users ADD COLUMN IF NOT EXISTS phone_normalized TEXT NOT NULL DEFAULT '';
ALTER TABLE users ADD COLUMN IF NOT EXISTS email_verified_at TIMESTAMPTZ;
CREATE INDEX IF NOT EXISTS idx_users_phone_normalized
  ON users(phone_normalized) WHERE phone_normalized <> '';

CREATE TABLE IF NOT EXISTS email_verification_tokens (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  token_hash TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_email_verify_tokens_user_id
  ON email_verification_tokens(user_id);

ALTER TABLE orders ADD COLUMN IF NOT EXISTS phone_normalized TEXT NOT NULL DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS access_token TEXT NOT NULL DEFAULT '';
ALTER TABLE orders ADD COLUMN IF NOT EXISTS expires_at TIMESTAMPTZ;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS invoice_email_sent BOOLEAN NOT NULL DEFAULT FALSE;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS invoice_email_sent_at TIMESTAMPTZ;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS receipt_email_sent_at TIMESTAMPTZ;
ALTER TABLE orders ADD COLUMN IF NOT EXISTS midtrans_env TEXT NOT NULL DEFAULT 'production';

-- Expire any legacy pending orders older than 24h before adding partial unique indexes
UPDATE orders
SET status = 'expire', updated_at = NOW()
WHERE status = 'pending'
  AND (
    (expires_at IS NOT NULL AND expires_at < NOW())
    OR (expires_at IS NULL AND created_at < NOW() - INTERVAL '24 hours')
  );

-- Deduplicate any legacy concurrent pending rows per email/course/env (keep latest only)
WITH ranked AS (
  SELECT id,
         ROW_NUMBER() OVER (
           PARTITION BY email, course_slug, midtrans_env
           ORDER BY created_at DESC, id DESC
         ) AS rn
  FROM orders
  WHERE status = 'pending'
)
UPDATE orders
SET status = 'cancel', updated_at = NOW()
WHERE id IN (SELECT id FROM ranked WHERE rn > 1);

WITH ranked_phone AS (
  SELECT id,
         ROW_NUMBER() OVER (
           PARTITION BY phone_normalized, course_slug, midtrans_env
           ORDER BY created_at DESC, id DESC
         ) AS rn
  FROM orders
  WHERE status = 'pending' AND phone_normalized <> ''
)
UPDATE orders
SET status = 'cancel', updated_at = NOW()
WHERE id IN (SELECT id FROM ranked_phone WHERE rn > 1);

CREATE INDEX IF NOT EXISTS idx_orders_phone_normalized
  ON orders(phone_normalized) WHERE phone_normalized <> '';

CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_one_pending_email_course
  ON orders (email, course_slug, midtrans_env)
  WHERE status = 'pending';

CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_one_pending_phone_course
  ON orders (phone_normalized, course_slug, midtrans_env)
  WHERE status = 'pending' AND phone_normalized <> '';

CREATE TABLE IF NOT EXISTS user_course_state (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  state JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS waitlist_leads (
  id SERIAL PRIMARY KEY,
  course_slug TEXT NOT NULL,
  contact TEXT NOT NULL,
  name TEXT NOT NULL DEFAULT '',
  attribution JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS webhook_events (
  id SERIAL PRIMARY KEY,
  provider TEXT NOT NULL,
  event_key TEXT UNIQUE NOT NULL,
  payload JSONB NOT NULL,
  processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS rate_limits (
  key TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 1,
  reset_at TIMESTAMPTZ NOT NULL
);
`;

export async function ensureSchema(): Promise<void> {
  if (!globalForDb.__kmSchemaReady) {
    globalForDb.__kmSchemaReady = (async () => {
      const pool = getPool();
      await pool.query(SCHEMA_SQL);
    })().catch((err) => {
      globalForDb.__kmSchemaReady = undefined;
      throw err;
    });
  }
  await globalForDb.__kmSchemaReady;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  sql: string,
  params?: unknown[]
): Promise<QueryResult<T>> {
  await ensureSchema();
  return getPool().query<T>(sql, params);
}

export async function withTransaction<T>(
  fn: (client: PoolClient) => Promise<T>
): Promise<T> {
  await ensureSchema();
  const client = await getPool().connect();
  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}
