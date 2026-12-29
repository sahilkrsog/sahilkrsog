import { documents, readers } from './fixtures.mjs';
import { bestPage } from './search.mjs';

const [reader, ...terms] = process.argv.slice(2);
const query = terms.length ? terms.join(' ') : 'balance due';
const filename = 'INV-104.pdf';

if (reader !== undefined && !readers.has(reader)) {
  console.error('Usage: node demo/run.mjs [cedar|maple|reviewer] [search terms]');
  process.exitCode = 1;
} else {
  const names = reader === undefined ? readers.keys() : [reader];
  for (const name of names) {
    const hit = bestPage(readers.get(name), documents, filename, query);
    const result = hit ? `${hit.filename} · p. ${hit.page} · ${hit.passage}` : 'No matching passage.';
    console.log(`${name} → ${result}`);
  }
}
