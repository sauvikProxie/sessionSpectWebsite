/**
 * SessionSpect enquiry store — Google Apps Script web app.
 *
 * Stores encrypted contact-form payloads in the "Enquiries" sheet and lists them back.
 * The script never sees plaintext: payloads are encrypted in the visitor's browser and can
 * only be decrypted on the admin page with the admin credentials.
 *
 * Setup: see README.md in this folder.
 */

const SHEET_NAME = 'Enquiries';
const MAX_PAYLOAD_CHARS = 20000; // ~5,000-character message once encrypted + base64
const MAX_POSTS_PER_MINUTE = 30; // crude flood protection across all visitors

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    const payload = body.payload;
    if (!isValidPayload_(payload)) return json_({ ok: false, error: 'Invalid payload' });
    if (!underRateLimit_()) return json_({ ok: false, error: 'Too many requests, please try again shortly' });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      sheet_().appendRow([Utilities.getUuid(), new Date().toISOString(), payload]);
    } finally {
      lock.releaseLock();
    }
    return json_({ ok: true });
  } catch (err) {
    return json_({ ok: false, error: 'Could not save enquiry' });
  }
}

function doGet() {
  const values = sheet_().getDataRange().getValues().slice(1);
  const rows = values
    .filter((r) => r[0] && r[2])
    .map((r) => ({
      id: String(r[0]),
      receivedAt: r[1] instanceof Date ? r[1].toISOString() : String(r[1]),
      payload: String(r[2])
    }));
  return json_({ ok: true, rows: rows });
}

// Only accept the exact shape produced by src/enquiries/crypto.js (RSA-3072 wrapped key, 96-bit IV).
function isValidPayload_(payload) {
  if (typeof payload !== 'string' || payload.length > MAX_PAYLOAD_CHARS) return false;
  try {
    const p = JSON.parse(payload);
    const b64 = /^[A-Za-z0-9+/]+={0,2}$/;
    return p && p.v === 1 &&
      typeof p.k === 'string' && p.k.length === 512 && b64.test(p.k) &&
      typeof p.iv === 'string' && p.iv.length === 16 && b64.test(p.iv) &&
      typeof p.c === 'string' && p.c.length > 0 && b64.test(p.c);
  } catch (err) {
    return false;
  }
}

function underRateLimit_() {
  const cache = CacheService.getScriptCache();
  const key = 'posts-' + Math.floor(Date.now() / 60000);
  const count = Number(cache.get(key) || 0) + 1;
  cache.put(key, String(count), 120);
  return count <= MAX_POSTS_PER_MINUTE;
}

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.insertSheet(SHEET_NAME);
    sh.appendRow(['ID', 'Received (UTC)', 'Encrypted payload']);
    sh.setFrozenRows(1);
    sh.getRange('C:C').setNumberFormat('@'); // keep payloads as plain text
  }
  return sh;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
