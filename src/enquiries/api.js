import keys from './keys.js';
import { encryptEnquiry } from './crypto.js';
import { ENQUIRY_ENDPOINT, isConfigured } from './config.js';

export const LIMITS = { name: 120, email: 200, message: 5000 };

async function call(init) {
  if (!isConfigured()) throw new Error('The enquiry service is not configured yet.');
  // text/plain keeps this a "simple" CORS request, which Apps Script web apps accept without a preflight.
  const res = await fetch(ENQUIRY_ENDPOINT, { redirect: 'follow', cache: 'no-store', ...init });
  if (!res.ok) throw new Error(`Request failed (${res.status})`);
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || 'Request was rejected');
  return json;
}

/** Encrypts the enquiry in the browser, then stores only the ciphertext. */
export async function submitEnquiry({ name, email, message }) {
  const payload = await encryptEnquiry(keys.publicKey, {
    name: name.trim().slice(0, LIMITS.name),
    email: email.trim().slice(0, LIMITS.email),
    message: message.trim().slice(0, LIMITS.message),
    submittedAt: new Date().toISOString()
  });
  await call({ method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ payload }) });
}

/** Returns [{ id, receivedAt, payload }] — still encrypted. */
export async function fetchEnquiries() {
  const { rows } = await call({ method: 'GET' });
  return Array.isArray(rows) ? rows : [];
}
