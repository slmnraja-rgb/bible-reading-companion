import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

await mkdir('public', { recursive: true });
await sharp('public/icon.svg').resize(192, 192).png().toFile('public/icon-192.png');
await sharp('public/icon.svg').resize(512, 512).png().toFile('public/icon-512.png');
console.log('Generated 192px and 512px PWA icons.');
