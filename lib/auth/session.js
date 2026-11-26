import "server-only";

const COOKIE_NAME = "occ_demo_session";
const MAX_AGE_SECONDS = 60 * 60 * 8;

function encoder() {
  return new TextEncoder();
}

function base64UrlEncode(value) {
  const bytes = typeof value === "string" ? encoder().encode(value) : value;
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function base64UrlDecode(value) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/") + "=".repeat((4 - value.length % 4) % 4);
  const binary = atob(normalized);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function signPayload(payload, secret) {
  const key = await crypto.subtle.importKey("raw", encoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, encoder().encode(payload));
  return base64UrlEncode(new Uint8Array(signature));
}

export async function createSessionToken(session) {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error("SESSION_SECRET must be at least 32 characters.");
  const payload = base64UrlEncode(JSON.stringify({ ...session, exp: Date.now() + MAX_AGE_SECONDS * 1000 }));
  const signature = await signPayload(payload, secret);
  return `${payload}.${signature}`;
}

export async function verifySessionToken(token) {
  if (!token) return null;
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const expected = await signPayload(parts[0], secret);
  if (expected !== parts[1]) return null;

  try {
    const bytes = base64UrlDecode(parts[0]);
    const decoded = JSON.parse(new TextDecoder().decode(bytes));
    if (!decoded.exp || decoded.exp < Date.now()) return null;
    if (decoded.role !== "employee" && decoded.role !== "manager") return null;
    return decoded;
  } catch {
    return null;
  }
}

export function getSessionCookieName() {
  return COOKIE_NAME;
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  };
}

export async function getSessionFromCookies(cookieStore) {
  const token = cookieStore.get(COOKIE_NAME)?.value;
  return verifySessionToken(token);
}
