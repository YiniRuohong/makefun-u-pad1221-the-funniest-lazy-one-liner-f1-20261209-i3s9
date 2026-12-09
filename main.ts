import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const joke = "I'm so lazy I listed my couch for free just so someone would lift it while I grabbed the remote.";
const characterCount = Array.from(joke).length;

if (characterCount < 1 || characterCount > 199) {
  throw new Error(`Expected 1-199 characters, received ${characterCount}.`);
}
if (/[^\x20-\x7E]/.test(joke)) {
  throw new Error('The joke must be a single line of printable ASCII.');
}

const outputPath = process.env.MAKEFUN_OUTPUT ?? '/output/entry.txt';
await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, joke, 'utf8');
console.log(characterCount);
