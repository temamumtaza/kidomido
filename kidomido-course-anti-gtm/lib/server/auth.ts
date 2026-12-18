import "server-only";
import crypto from "crypto";
import { cookies } from "next/headers";
import type { NextResponse } from "next/server";
import { getServerConfig } from "./env";
import { isDatabaseConfigured, query } from "./db";

export const SESSION_COOKIE_NAME = "km_session";
const SESSION_TTL_DAYS = 30;
const RESET_TOKEN_TTL_MINUTES = 30;
const VERIFY_TOKEN_TTL_HOURS = 24;

export interface AuthenticatedUser {
  id: number;
  email: string;
  name: string;
  phone: string;
  mustSetPassword: boolean;
  emailVerified: boolean;
  ownedCourses: string[];
  extraToolsCourses: string[];
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function sha256Hex(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function hmacSessionToken(rawToken: string): string {
  const { sessionSecret } = getServerConfig();
  return crypto.createHmac("sha256", sessionSecret).update(rawToken).digest("hex");
}

/**
 * Node native scrypt password hashing (ARM64-safe, zero C++ addons).
 */
export async function hashPassword(plain: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(plain, salt, 64, { N: 16384, r: 8, p: 1 }, (err, key) => {
      if (err) reject(err);
      else resolve(key);
    });
  });
  return `scrypt$${salt}$${derived.toString("hex")}`;
}

export async function verifyPassword(plain: string, stored: string): Promise<boolean> {
  const parts = stored.split("$");
  if (parts.length !== 3 || parts[0] !== "scrypt") return false;
  const [, salt, hexKey] = parts;
  const derived = await new Promise<Buffer>((resolve, reject) => {
    crypto.scrypt(plain, salt, 64, { N: 16384, r: 8, p: 1 }, (err, key) => {
      if (err) reject(err);
      else resolve(key);
    });
  });
  const expected = Buffer.from(hexKey, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

/**
 * Generate a human-readable temporary password sent after purchase.
 * Excludes ambiguous glyphs (0, O, 1, I, l) so it is easy to type on mobile.
 */
export function generateTempPassword(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(8);
  let raw = "";
  for (let i = 0; i < 8; i++) {
    raw += chars[bytes[i] % chars.length];
  }
  return `KDM-${raw.slice(0, 4)}-${raw.slice(4, 8)}`;
}

export async function createSession(
  userId: number,
  meta?: { ip?: string; userAgent?: string }
): Promise<string> {
  const sessionId = crypto.randomBytes(16).toString("hex");
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = hmacSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 86_400_000);

  await query(
    `INSERT INTO sessions (id, user_id, token_hash, expires_at, ip, user_agent)
     VALUES ($1, $2, $3, $4, $5, $6)`,
    [
      sessionId,
      userId,
      tokenHash,
      expiresAt.toISOString(),
      (meta?.ip ?? "").slice(0, 128),
      (meta?.userAgent ?? "").slice(0, 512),
    ]
  );

  return rawToken;
}

export function attachSessionCookie(res: NextResponse, rawToken: string): void {
  const { isProd, cookieDomain } = getServerConfig();
  res.cookies.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_DAYS * 86_400,
    ...(cookieDomain ? { domain: cookieDomain } : {}),
  });
}

export function clearSessionCookie(res: NextResponse): void {
  const { isProd, cookieDomain } = getServerConfig();
  res.cookies.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    ...(cookieDomain ? { domain: cookieDomain } : {}),
  });
}

export async function deleteCurrentSession(): Promise<void> {
  if (!isDatabaseConfigured()) return;
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return;
  const tokenHash = hmacSessionToken(rawToken);
  await query("DELETE FROM sessions WHERE token_hash = $1", [tokenHash]);
}

export async function revokeAllUserSessions(userId: number): Promise<void> {
  if (!isDatabaseConfigured()) return;
  await query("DELETE FROM sessions WHERE user_id = $1", [userId]);
}

export async function getSessionUser(): Promise<AuthenticatedUser | null> {
  if (!isDatabaseConfigured()) return null;
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const tokenHash = hmacSessionToken(rawToken);
  const res = await query<{
    id: number;
    email: string;
    name: string;
    phone: string;
    must_set_password: boolean;
    email_verified_at: string | null;
  }>(
    `SELECT u.id, u.email, u.name, u.phone, u.must_set_password, u.email_verified_at
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = $1 AND s.expires_at > NOW()
     LIMIT 1`,
    [tokenHash]
  );

  if (res.rows.length === 0) return null;
  const user = res.rows[0];

  const entRes = await query<{ course_slug: string; extra_tools: boolean }>(
    `SELECT course_slug, extra_tools
     FROM entitlements
     WHERE user_id = $1 AND revoked_at IS NULL`,
    [user.id]
  );

  const ownedCourses = entRes.rows.map((r) => r.course_slug);
  const extraToolsCourses = entRes.rows
    .filter((r) => r.extra_tools)
    .map((r) => r.course_slug);

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    phone: user.phone,
    mustSetPassword: user.must_set_password,
    emailVerified: Boolean(user.email_verified_at),
    ownedCourses,
    extraToolsCourses,
  };
}

export async function createPasswordResetToken(userId: number): Promise<string> {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = sha256Hex(rawToken);
  const expiresAt = new Date(Date.now() + RESET_TOKEN_TTL_MINUTES * 60_000);

  // Invalidate any prior unused tokens for this user
  await query(
    `UPDATE password_reset_tokens SET used_at = NOW()
     WHERE user_id = $1 AND used_at IS NULL`,
    [userId]
  );

  await query(
    `INSERT INTO password_reset_tokens (user_id, token_hash, expires_at)
     VALUES ($1, $2, $3)`,
    [userId, tokenHash, expiresAt.toISOString()]
  );

  return rawToken;
}

export async function consumePasswordResetToken(
  rawToken: string,
  newPassword: string
): Promise<{ ok: true; userId: number; email: string } | { ok: false; error: string }> {
  const tokenHash = sha256Hex(rawToken);
  const res = await query<{ id: number; user_id: number; email: string }>(
    `SELECT t.id, t.user_id, u.email
     FROM password_reset_tokens t
     JOIN users u ON u.id = t.user_id
     WHERE t.token_hash = $1 AND t.used_at IS NULL AND t.expires_at > NOW()
     LIMIT 1`,
    [tokenHash]
  );

  if (res.rows.length === 0) {
    return {
      ok: false,
      error: "Tautan atur ulang password sudah kedaluwarsa atau pernah digunakan. Silakan minta tautan baru.",
    };
  }

  const row = res.rows[0];
  const passwordHash = await hashPassword(newPassword);

  await query(
    `UPDATE users SET password_hash = $1, must_set_password = FALSE, updated_at = NOW()
     WHERE id = $2`,
    [passwordHash, row.user_id]
  );
  await query(
    `UPDATE password_reset_tokens SET used_at = NOW() WHERE id = $1`,
    [row.id]
  );
  await revokeAllUserSessions(row.user_id);

  return { ok: true, userId: row.user_id, email: row.email };
}

export async function createEmailVerificationToken(userId: number): Promise<string> {
  const rawToken = crypto.randomBytes(32).toString("hex");
  const tokenHash = sha256Hex(rawToken);
  const expiresAt = new Date(Date.now() + VERIFY_TOKEN_TTL_HOURS * 3_600_000);

  await query(
    `UPDATE email_verification_tokens SET used_at = NOW()
     WHERE user_id = $1 AND used_at IS NULL`,
    [userId]
  );

  await query(
    `INSERT INTO email_verification_tokens (user_id, token_hash, expires_at)
     VALUES ($1, $2, $3)`,
    [userId, tokenHash, expiresAt.toISOString()]
  );

  return rawToken;
}

export async function consumeEmailVerificationToken(
  rawToken: string
): Promise<{ ok: true; userId: number; email: string; name: string } | { ok: false; error: string }> {
  const tokenHash = sha256Hex(rawToken);
  const res = await query<{ id: number; user_id: number; email: string; name: string }>(
    `SELECT t.id, t.user_id, u.email, u.name
     FROM email_verification_tokens t
     JOIN users u ON u.id = t.user_id
     WHERE t.token_hash = $1 AND t.used_at IS NULL AND t.expires_at > NOW()
     LIMIT 1`,
    [tokenHash]
  );

  if (res.rows.length === 0) {
    return {
      ok: false,
      error: "Tautan verifikasi email sudah kedaluwarsa atau pernah digunakan. Bunda dapat meminta tautan verifikasi baru.",
    };
  }

  const row = res.rows[0];
  await query(
    `UPDATE users
     SET email_verified_at = COALESCE(email_verified_at, NOW()),
         updated_at = NOW()
     WHERE id = $1`,
    [row.user_id]
  );
  await query(
    `UPDATE email_verification_tokens SET used_at = NOW() WHERE id = $1`,
    [row.id]
  );

  return { ok: true, userId: row.user_id, email: row.email, name: row.name };
}

/**
 * Simple PostgreSQL-backed fixed-window rate limiter.
 */
export async function checkRateLimit(
  key: string,
  maxHits: number,
  windowSeconds: number
): Promise<{ allowed: boolean; remaining: number }> {
  if (!isDatabaseConfigured()) return { allowed: true, remaining: maxHits };

  const res = await query<{ count: number }>(
    `INSERT INTO rate_limits (key, count, reset_at)
     VALUES ($1, 1, NOW() + ($2 || ' seconds')::interval)
     ON CONFLICT (key) DO UPDATE
     SET count = CASE
           WHEN rate_limits.reset_at <= NOW() THEN 1
           ELSE rate_limits.count + 1
         END,
         reset_at = CASE
           WHEN rate_limits.reset_at <= NOW() THEN NOW() + ($2 || ' seconds')::interval
           ELSE rate_limits.reset_at
         END
     RETURNING count`,
    [key, String(windowSeconds)]
  );

  const count = res.rows[0]?.count ?? 1;
  return {
    allowed: count <= maxHits,
    remaining: Math.max(0, maxHits - count),
  };
}
