// End-to-end encryption for contact-form enquiries (Web Crypto only, no dependencies).
//
//  Visitor's browser                         Admin page
//  ─────────────────                         ──────────
//  random AES-256-GCM key  ──encrypts──▶ enquiry JSON
//  RSA-OAEP public key     ──wraps────▶ that AES key      private key (unlocked with
//                                                          username + password) unwraps it
//
// Only the public key ships in plain form, so the site can encrypt but never decrypt.
// The private key ships encrypted with a key derived (PBKDF2) from the admin credentials;
// "logging in" means successfully unlocking it. See scripts/generate-admin-keys.mjs.

const subtle = globalThis.crypto.subtle;
const enc = new TextEncoder();
const dec = new TextDecoder();

export const b64 = {
  from: (buf) => {
    const bytes = new Uint8Array(buf);
    let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(s);
  },
  to: (str) => Uint8Array.from(atob(str), (c) => c.charCodeAt(0))
};

export const RSA = { name: 'RSA-OAEP', hash: 'SHA-256' };
export const PBKDF2_ITERATIONS = 600_000;

/** Derives the AES key that wraps the private key. Username is part of the secret. */
export async function deriveUnlockKey(username, password, salt, iterations = PBKDF2_ITERATIONS) {
  const material = await subtle.importKey('raw', enc.encode(`${username}\u0000${password}`), 'PBKDF2', false, ['deriveKey']);
  return subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, material, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

/** Encrypts an object for the admin. Returns a compact JSON string safe to store anywhere. */
export async function encryptEnquiry(publicKeySpki, data) {
  const pub = await subtle.importKey('spki', b64.to(publicKeySpki), RSA, false, ['encrypt']);
  const aes = await subtle.generateKey({ name: 'AES-GCM', length: 256 }, true, ['encrypt']);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const c = await subtle.encrypt({ name: 'AES-GCM', iv }, aes, enc.encode(JSON.stringify(data)));
  const k = await subtle.encrypt(RSA, pub, await subtle.exportKey('raw', aes));
  return JSON.stringify({ v: 1, k: b64.from(k), iv: b64.from(iv), c: b64.from(c) });
}

/**
 * Unlocks the private key with the admin credentials.
 * Throws if the username/password is wrong (AES-GCM authentication fails).
 */
export async function unlockPrivateKey(keys, username, password) {
  const wrapKey = await deriveUnlockKey(username, password, b64.to(keys.salt), keys.iterations);
  const pkcs8 = await subtle.decrypt({ name: 'AES-GCM', iv: b64.to(keys.iv) }, wrapKey, b64.to(keys.wrappedPrivateKey));
  return subtle.importKey('pkcs8', pkcs8, RSA, false, ['decrypt']);
}

/** Decrypts one stored payload. Throws on tampered / foreign data. */
export async function decryptEnquiry(privateKey, payload) {
  const { v, k, iv, c } = typeof payload === 'string' ? JSON.parse(payload) : payload;
  if (v !== 1) throw new Error('Unsupported payload version');
  const raw = await subtle.decrypt(RSA, privateKey, b64.to(k));
  const aes = await subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  const plain = await subtle.decrypt({ name: 'AES-GCM', iv: b64.to(iv) }, aes, b64.to(c));
  return JSON.parse(dec.decode(plain));
}
