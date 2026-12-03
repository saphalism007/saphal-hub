// Seals the owner's private details (identity numbers, family names, date of birth) into the app as
// encrypted text. AES-GCM with a key from PBKDF2 (SHA-256). Only someone with the passcode can read it.
// Usage: node scripts/seal-private.mjs "<passcode>"   (reads the gitignored profile file in the firm folder)
import fs from 'node:fs';
import { webcrypto as crypto } from 'node:crypto';

const SRC = 'Saphal & Associates, Chartered Accountants/saphal-private-profile.json';
const OUT = 'src/config/private-sealed.js';
const ITER = 310000;
const pass = process.argv[2];
if (!pass || pass.length < 10) { console.error('Give a passcode of at least 10 characters.'); process.exit(1); }
const json = JSON.parse(fs.readFileSync(SRC, 'utf8'));
const plain = new TextEncoder().encode(JSON.stringify(json.private));
const salt = crypto.getRandomValues(new Uint8Array(16));
const iv = crypto.getRandomValues(new Uint8Array(12));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(pass.normalize('NFKC').trim()), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);
const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, plain));
const b64 = (u) => Buffer.from(u).toString('base64');
fs.writeFileSync(OUT, `// Owner's private details, encrypted (AES-GCM, PBKDF2 SHA-256). Written by scripts/seal-private.mjs.\n// Unreadable without the owner's passcode. Do not edit by hand.\nexport default ${JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), data: b64(data), sealed: new Date().toISOString().slice(0, 10) })};\n`);
console.log('Sealed', plain.length, 'bytes into', OUT);
