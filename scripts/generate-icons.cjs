'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');

async function main() {
  const outputDir = path.resolve(process.argv[2] || 'www');
  const source = await fs.readFile(path.resolve('icon.svg'), 'utf8');
  const background = source.replace('rx="104"', 'rx="0"');
  if (background === source) throw new Error('Could not prepare the full-bleed icon background.');
  const fullBleed = background.replace('<circle cx="256"', '<g transform="translate(46.08 46.08) scale(0.82)"><circle cx="256"').replace('</svg>', '</g></svg>');

  const targets = [
    { name: 'icon-192.png', size: 192, svg: source },
    { name: 'icon-512.png', size: 512, svg: source },
    { name: 'icon-maskable-512.png', size: 512, svg: fullBleed },
    { name: 'apple-touch-icon.png', size: 180, svg: background }
  ];

  await fs.mkdir(outputDir, { recursive: true });
  for (const target of targets) {
    await sharp(Buffer.from(target.svg))
      .resize(target.size, target.size, { fit: 'contain' })
      .png()
      .toFile(path.join(outputDir, target.name));
  }

  const nativeDir = path.resolve('assets');
  await fs.mkdir(nativeDir, { recursive: true });
  await sharp(Buffer.from(source)).resize(1024, 1024, { fit: 'contain' }).png()
    .toFile(path.join(nativeDir, 'icon-only.png'));
  await sharp(Buffer.from(source)).resize(2732, 2732, { fit: 'contain', background: '#082b4c' }).png()
    .toFile(path.join(nativeDir, 'splash.png'));
  console.log('Generated web and native icon source assets.');
}

main().catch(error => {
  console.error('Icon generation failed:', error);
  process.exitCode = 1;
});
