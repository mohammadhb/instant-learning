import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '..', 'public', 'previews');
fs.mkdirSync(outDir, { recursive: true });

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const TARGETS = [
  // Well-Kept Secrets
  { file: 'well-kept-secrets-1.png', url: 'https://well-kept-secrets.vercel.app/' },
  { file: 'well-kept-secrets-2.png', url: 'https://well-kept-secrets.vercel.app/#/tls-handshake/1' },
  { file: 'well-kept-secrets-3.png', url: 'https://well-kept-secrets.vercel.app/#/rsa/1' },
  { file: 'well-kept-secrets-4.png', url: 'https://well-kept-secrets.vercel.app/#/passkeys/1' },
  // Designed to Scale
  { file: 'designed-to-scale-1.png', url: 'https://designed-to-scale.vercel.app/' },
  { file: 'designed-to-scale-2.png', url: 'https://designed-to-scale.vercel.app/#/load-balancing/1' },
  { file: 'designed-to-scale-3.png', url: 'https://designed-to-scale.vercel.app/#/caching/1' },
  { file: 'designed-to-scale-4.png', url: 'https://designed-to-scale.vercel.app/#/sharding/1' },
];

for (const target of TARGETS) {
  const outPath = path.join(outDir, target.file);
  console.log(`Capturing ${target.url} -> ${target.file}`);
  execFileSync(
    CHROME,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--window-size=1280,800',
      '--force-device-scale-factor=2',
      '--virtual-time-budget=6000',
      `--screenshot=${outPath}`,
      target.url,
    ],
    { stdio: 'ignore', timeout: 30000 }
  );
}

console.log(`Captured ${TARGETS.length} live screenshots in ${outDir}`);
