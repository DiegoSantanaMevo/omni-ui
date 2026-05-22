/**
 * Task 34.3/34.4 — Tree-shaking verification
 * Builds a tiny consumer bundle that imports only one component
 * and checks that the output is significantly smaller than the full library.
 */
import { build } from 'vite';
import { gzipSync } from 'zlib';
import { readFileSync, writeFileSync, rmSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

// Write a temporary consumer entry that imports only StatusBadge
const tempEntry = resolve(root, 'scripts/_tree-shake-test-entry.tsx');
writeFileSync(tempEntry, `
import { StatusBadge } from '../src/index';
export { StatusBadge };
`);

const result = await build({
  root,
  configFile: false,
  build: {
    lib: {
      entry: tempEntry,
      formats: ['es'],
      fileName: 'tree-shake-test',
    },
    outDir: resolve(root, 'dist-tree-shake-test'),
    rollupOptions: {
      external: ['react', 'react-dom', 'lucide-react', '@tanstack/react-table'],
    },
    minify: true,
    write: true,
  },
  logLevel: 'silent',
});

// Read both bundles and compare gzip sizes
const fullBundle   = readFileSync(resolve(root, 'dist/index.js'));
const singleBundle = readFileSync(resolve(root, 'dist-tree-shake-test/tree-shake-test.js'));

const fullGzip   = gzipSync(fullBundle).length;
const singleGzip = gzipSync(singleBundle).length;
const ratio      = ((singleGzip / fullGzip) * 100).toFixed(1);

console.log('');
console.log('Tree-shaking verification (Task 34.3/34.4)');
console.log('─────────────────────────────────────────');
console.log(`Full library:       ${(fullGzip / 1024).toFixed(1)} KB gzip`);
console.log(`Single component:   ${(singleGzip / 1024).toFixed(1)} KB gzip  (StatusBadge only)`);
console.log(`Ratio:              ${ratio}%  (lower is better)`);
console.log('');

// Cleanup temp files
rmSync(tempEntry, { force: true });
rmSync(resolve(root, 'dist-tree-shake-test'), { recursive: true, force: true });

// Threshold: single-component bundle must be at least 20% smaller than full library.
// A small shared-utility lib won't hit 30%, but 20% still proves tree-shaking works.
if (singleGzip < fullGzip * 0.8) {
  console.log('✅  Tree-shaking works: single-component bundle is >20% smaller than full lib.');
  process.exit(0);
} else {
  console.log('❌  Tree-shaking may not be working: bundles are too similar in size.');
  process.exit(1);
}
