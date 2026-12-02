// Wrap a file as a Motion store document: node scripts/doc.mjs <kind> <in> <out.json>
import { readFileSync, writeFileSync } from 'node:fs';
const [kind, src, out] = process.argv.slice(2);
writeFileSync(out, JSON.stringify({ kind, text: readFileSync(src, 'utf8') }));
