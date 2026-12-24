// Membuat ikon web/PWA (www/icons/) dari assets/icon-only.png, tanpa transparansi (syarat ikon iPhone).
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'www', 'icons');
mkdirSync(out, { recursive: true });
for (const [name, size] of [['apple-touch-icon', 180], ['icon-192', 192], ['icon-512', 512]]) {
  await sharp(join(root, 'assets', 'icon-only.png'))
    .resize(size, size)
    .flatten({ background: '#06281f' })
    .png()
    .toFile(join(out, name + '.png'));
  console.log(`www/icons/${name}.png ${size}x${size}`);
}
