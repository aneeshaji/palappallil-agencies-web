/**
 * Generates optimised WebP renditions for the bundled furniture photography.
 *
 * Usage: npm run images
 *
 * Source JPGs stay in `src/assets` as originals; the site imports the WebP
 * files emitted next to them.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ASSET_DIR = path.resolve('src/assets');
const NAMES = [
  'hero-living',
  'kitchen',
  'hospitality',
  'studio-materials',
  'commercial',
  'bedroom-suite',
  'stair-feature',
  'partition-divider',
];

const TARGETS = [{ suffix: '', width: 1600, quality: 78 }];

async function run() {
  for (const name of NAMES) {
    const input = path.join(ASSET_DIR, `${name}.jpg`);
    try {
      await fs.access(input);
    } catch {
      console.warn(`skip ${name}: source JPG not found`);
      continue;
    }

    const meta = await sharp(input).metadata();
    for (const target of TARGETS) {
      const output = path.join(ASSET_DIR, `${name}${target.suffix}.webp`);
      const width = Math.min(target.width, meta.width || target.width);
      await sharp(input)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: target.quality, effort: 5 })
        .toFile(output);

      const { size } = await fs.stat(output);
      console.log(
        `${path.basename(output)} — ${width}px · ${Math.round(size / 1024)} KB (source ${meta.width}×${meta.height})`
      );
    }
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
