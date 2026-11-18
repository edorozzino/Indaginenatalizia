/*
  STRUMENTO PER TE (non per lei) — cifra video, PDF e pagine del PDF.

  Uso (serve Node.js 20+):
    node strumenti/cifra.mjs "<parola>" <video.mp4> <regalo.pdf> [pagina1.jpg pagina2.jpg ...]

  Crea i file cifrati nella cartella regalo/ e stampa la riga
  `segreto: {...},` da incollare in index.html → CONFIG.lucchetto.
  Stesso algoritmo di index.html: PBKDF2-SHA256 + AES-256-GCM.
  Formato di ogni file .bin: 12 byte di IV + dati cifrati.
*/
import { readFile, writeFile, mkdir } from 'node:fs/promises';

const ITER = 600000;
const [pass, video, pdf, ...pagine] = process.argv.slice(2);
if (!pass || !video) {
  console.error('Uso: node strumenti/cifra.mjs "<parola>" <video.mp4> <regalo.pdf> [pagine.jpg...]');
  process.exit(1);
}

// Deve restare identica a normalizeAnswer() in index.html
const normalizeAnswer = (s) => s.normalize('NFC').toLowerCase().replace(/\s+/g, '');
const b64 = (u) => Buffer.from(u).toString('base64');

const salt = crypto.getRandomValues(new Uint8Array(16));
const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(normalizeAnswer(pass)), 'PBKDF2', false, ['deriveKey']);
const key = await crypto.subtle.deriveKey(
  { name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' },
  base, { name: 'AES-GCM', length: 256 }, false, ['encrypt']);

async function seal(bytes) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, bytes));
  return { iv, data };
}
async function sealFile(src, out) {
  const { iv, data } = await seal(await readFile(src));
  await writeFile(out, Buffer.concat([iv, data]));
  return out;
}

await mkdir('regalo', { recursive: true });
const payload = { video: { file: await sealFile(video, 'regalo/a.bin'), type: 'video/mp4' } };
if (pdf) {
  payload.pdf = {
    file: await sealFile(pdf, 'regalo/b.bin'),
    type: 'application/pdf',
    nome: 'Regalo.pdf',
    pagine: [],
  };
  for (let i = 0; i < pagine.length; i++) {
    payload.pdf.pagine.push(await sealFile(pagine[i], `regalo/c${i + 1}.bin`));
  }
}

const { iv, data } = await seal(new TextEncoder().encode(JSON.stringify(payload)));
console.log('segreto: ' + JSON.stringify({ iter: ITER, salt: b64(salt), iv: b64(iv), data: b64(data) }) + ',');
