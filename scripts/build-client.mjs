/** Build client.js by embedding the cleaned wallpaper as a data: URL. */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const templatePath = path.join(root, 'src', 'client.template.js');
const imagePath = path.join(root, 'assets', 'background.webp');
const outputPath = path.join(root, 'client.js');
const placeholder = '__BACKGROUND_DATA_URI__';

const template = await readFile(templatePath, 'utf8');
if (!template.includes(placeholder)) {
  throw new Error(`Template is missing ${placeholder}`);
}
const image = await readFile(imagePath);
const dataUri = `data:image/webp;base64,${image.toString('base64')}`;
const source = template.replace(placeholder, dataUri);
await writeFile(outputPath, source, 'utf8');
console.log(`built ${outputPath} (${Buffer.byteLength(source)} bytes, image ${image.length} bytes)`);
