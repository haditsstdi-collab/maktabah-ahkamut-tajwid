// Menyalin supabase-js (build UMD resmi dari npm) ke www/vendor/ agar tidak bergantung CDN.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = join(root, 'node_modules', '@supabase', 'supabase-js');
mkdirSync(join(root, 'www', 'vendor'), { recursive: true });
copyFileSync(join(pkg, 'dist', 'umd', 'supabase.js'), join(root, 'www', 'vendor', 'supabase.js'));
copyFileSync(join(pkg, 'LICENSE'), join(root, 'www', 'vendor', 'LICENSE-supabase-js.txt'));
console.log('supabase-js', JSON.parse(readFileSync(join(pkg, 'package.json'))).version, '→ www/vendor/');
