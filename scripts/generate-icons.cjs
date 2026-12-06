'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

async function main() {
  const outputDir = path.resolve(process.argv[2] || 'www');
  const source = await fs.readFile(path.resolve('icon.svg'), 'utf8');
  const fullBleed = source.replace('rx="104"', 'rx="0"');
  if (fullBleed === source) throw new Error('Could not prepare the full-bleed maskable icon.');

  const targets = [
    { name: 'icon-192.png', size: 192, svg: source },
    { name: 'icon-512.png', size: 512, svg: source },
    { name: 'icon-maskable-512.png', size: 512, svg: fullBleed },
    { name: 'apple-touch-icon.png', size: 180, svg: source }
  ];

  await fs.mkdir(outputDir, { recursive: true });
  for (const target of targets) {
    await sharp(Buffer.from(target.svg))
      .resize(target.size, target.size, { fit: 'contain' })
      .png()
      .toFile(path.join(outputDir, target.name));
  }
  console.log('Generated PWA/iOS icons:', targets.map(x => x.name).join(', '));
}

main().catch(error => {
  console.error('Icon generation failed:', error);
  process.exitCode = 1;
});
