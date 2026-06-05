function bytesToBase64(bytes) {
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToBytes(value) {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

export async function deriveKey(passphrase, saltBase64) {
  if (!passphrase || String(passphrase).length < 8) {
    throw new Error('Kunci enkripsi minimal 8 karakter.');
  }
  const enc = new TextEncoder();
  const salt = saltBase64 ? base64ToBytes(saltBase64) : crypto.getRandomValues(new Uint8Array(16));
  const baseKey = await crypto.subtle.importKey('raw', enc.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: 210000, hash: 'SHA-256' },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
  return { key, saltBase64: bytesToBase64(salt) };
}

export async function encryptJson(data, passphrase) {
  const enc = new TextEncoder();
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const { key, saltBase64 } = await deriveKey(passphrase);
  const plaintext = enc.encode(JSON.stringify(data));
  const cipher = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plaintext);
  return {
    payload_ciphertext: bytesToBase64(new Uint8Array(cipher)),
    payload_iv: bytesToBase64(iv),
    payload_salt: saltBase64,
    payload_version: 'AU_STREAM_V12_5_FORMAT_AES_GCM'
  };
}

export async function decryptJson(row, passphrase) {
  const dec = new TextDecoder();
  const iv = base64ToBytes(row.payload_iv);
  const cipher = base64ToBytes(row.payload_ciphertext);
  const { key } = await deriveKey(passphrase, row.payload_salt);
  const plaintext = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
  return JSON.parse(dec.decode(plaintext));
}
