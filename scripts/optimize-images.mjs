/**
 * One-off image pipeline: creates WebP siblings for every PNG/JPEG in
 * public/assets. Originals are kept, so a missing WebP simply falls back.
 *
 * Usage: npm run optimize:images
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve('public/assets');
const EXTS = new Set(['.png', '.jpg', '.jpeg']);

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...await walk(full));
    else if (EXTS.has(path.extname(entry.name).toLowerCase())) files.push(full);
  }
  return files;
}

const files = await walk(ROOT);
let saved = 0;
let skipped = 0;

for (const file of files) {
  const target = file.replace(/\.(png|jpe?g)$/i, '.webp');
  try {
    await fs.access(target);
    skipped += 1;
    continue;
  } catch {
    // not generated yet
  }

  try {
    const info = await sharp(file).rotate().webp({ quality: 82, effort: 4 }).toFile(target);
    const original = (await fs.stat(file)).size;
    saved += original - info.size;
    console.log(`${path.relative(ROOT, file)} -> ${(info.size / 1024).toFixed(0)} KB`);
  } catch (error) {
    console.warn(`SKIP ${path.relative(ROOT, file)}: ${error.message}`);
  }
}

console.log(`\nGenerated WebP for ${files.length - skipped} images. Approx. ${(saved / 1024 / 1024).toFixed(1)} MB saved.`);
