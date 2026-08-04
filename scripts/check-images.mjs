/**
 * TravelReady — Image Inventory Check
 * Run: node scripts/check-images.mjs
 */
import { existsSync } from 'fs';
import { join } from 'path';

const PUBLIC_DIR = join(process.cwd(), 'public');
const required = [
  'images/hero/ai-packing-studio.jpg',
  'images/features/smart-lists.jpg',
  'images/features/weather-aware.jpg',
  'images/features/docs-reminders.jpg',
  'images/features/share-lists.jpg',
  'images/features/templates.jpg',
  'images/features/offline-pdf.jpg',
];

console.log('Checking TravelReady local images...');
let missing = 0;
for (const rel of required) {
  const filepath = join(PUBLIC_DIR, rel);
  if (existsSync(filepath)) console.log(`  ✓ ${rel}`);
  else {
    console.error(`  ✗ missing: ${rel}`);
    missing += 1;
  }
}
if (missing) {
  console.error(`\n${missing} image(s) missing. See IMAGE-GUIDE.md.`);
  process.exit(1);
}
console.log('\nAll local images present.');
