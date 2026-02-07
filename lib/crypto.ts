/**
 * Client-side PIN hashing using Web Crypto API (SHA-256).
 * Not a substitute for server-side hashing with bcrypt/argon2,
 * but prevents plain-text PIN storage in localStorage.
 */

const SALT = 'ibadah-checklist-pin-salt-v1';

async function sha256(message: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

/** Hash a PIN with a fixed salt for storage */
export async function hashPin(pin: string): Promise<string> {
  return sha256(`${SALT}:${pin}`);
}

/** Verify a PIN against a stored hash */
export async function verifyPinHash(pin: string, storedHash: string): Promise<boolean> {
  const hash = await sha256(`${SALT}:${pin}`);
  return hash === storedHash;
}
