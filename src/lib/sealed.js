// Opens the owner's private details sealed into the app (see scripts/seal-private.mjs). Runs on the device only.
const bytes = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));

export async function unseal(passcode) {
  const { default: box } = await import('../config/private-sealed.js');
  const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(passcode).normalize('NFKC').trim()), 'PBKDF2', false, ['deriveKey']);
  const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: bytes(box.salt), iterations: box.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
  try {
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(box.iv) }, key, bytes(box.data));
    return JSON.parse(new TextDecoder().decode(plain));
  } catch { throw new Error('Wrong passcode'); }
}
