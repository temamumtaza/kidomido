CREATE TABLE IF NOT EXISTS users(id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,phone text UNIQUE,email text);
-- Preserve legacy identities. A previously entered email is not proof of ownership.
ALTER TABLE users ALTER COLUMN phone DROP NOT NULL;
ALTER TABLE users ADD COLUMN IF NOT EXISTS email_verified boolean NOT NULL DEFAULT false;
CREATE UNIQUE INDEX IF NOT EXISTS verified_email ON users(email) WHERE email_verified;
CREATE TABLE IF NOT EXISTS courses(slug text PRIMARY KEY,title text NOT NULL);
INSERT INTO courses VALUES ('anti-gtm','Anti-GTM') ON CONFLICT DO NOTHING;
CREATE TABLE IF NOT EXISTS sessions(token text PRIMARY KEY,uid bigint REFERENCES users NOT NULL,expires timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS email_challenges(email text PRIMARY KEY,digest text NOT NULL, expires timestamptz NOT NULL,tries int NOT NULL DEFAULT 0);
CREATE TABLE IF NOT EXISTS limits(k text PRIMARY KEY,n int NOT NULL,expires timestamptz NOT NULL);
CREATE TABLE IF NOT EXISTS orders(id text PRIMARY KEY,uid bigint NOT NULL REFERENCES users,course text NOT NULL REFERENCES courses,extra boolean NOT NULL,amount bigint NOT NULL CHECK(amount>0),created timestamptz DEFAULT now(),paid timestamptz, attribution jsonb);
CREATE TABLE IF NOT EXISTS payments(order_id text PRIMARY KEY REFERENCES orders,transaction_id text UNIQUE NOT NULL,settled timestamptz DEFAULT now());
CREATE TABLE IF NOT EXISTS entitlements(uid bigint REFERENCES users,course text REFERENCES courses,extra boolean NOT NULL,PRIMARY KEY(uid,course));
CREATE TABLE IF NOT EXISTS progress(uid bigint,course text,lesson text,completed timestamptz DEFAULT now(),PRIMARY KEY(uid,course,lesson),FOREIGN KEY(uid,course) REFERENCES entitlements ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS events(order_id text PRIMARY KEY REFERENCES orders,attempts int DEFAULT 0,retry timestamptz DEFAULT now(),sent timestamptz);
