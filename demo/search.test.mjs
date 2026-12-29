import assert from 'node:assert/strict';
import test from 'node:test';
import { documents, readers } from './fixtures.mjs';
import { bestPage } from './search.mjs';

const lookup = (reader, query = 'balance due', docs = documents) =>
  bestPage(readers.get(reader), docs, 'INV-104.pdf', query);

test('the page with both terms wins over a partial match', () => {
  assert.deepEqual(lookup('cedar'), {
    documentId: '104', filename: 'INV-104.pdf', page: 2,
    passage: 'Advance received ₹5,600. Balance due ₹18,400.',
  });
});

test('identical local IDs and filenames cannot cross firm boundaries', () => {
  for (const order of [documents, [...documents].reverse()]) {
    assert.equal(lookup('maple', 'balance due', order).passage, 'Hosting fee ₹7,250. Balance due ₹7,250.');
    assert.equal(lookup('cedar', 'hosting', order), null);
    assert.equal(lookup('maple', 'advance', order), null);
  }
});

test('a same-firm reader without a grant gets the same response as a missing file', () => {
  assert.equal(lookup('reviewer'), null);
  assert.equal(lookup('reviewer', 'balance due', []), null);
  assert.equal(lookup('unknown'), null);
  assert.equal(bestPage({ firm: 'cedar' }, documents, 'INV-104.pdf', 'balance'), null);
});

test('unauthorised text never reaches the scorer', () => {
  const restricted = { ...documents[0], get pages() { throw new Error('Forbidden read'); } };
  assert.equal(lookup('maple', 'balance', [restricted, documents[1]]).page, 1);
  assert.equal(lookup('reviewer', 'balance', [restricted]), null);
});

test('the search stays inside the requested file', () => {
  assert.equal(bestPage(readers.get('cedar'), documents, 'INV-105.pdf', 'due'), null);
});

test('blank queries, punctuation and absent terms return no passage', () => {
  for (const query of ['', '  ', '?!', 'refund']) assert.equal(lookup('cedar', query), null);
});

test('case and punctuation are ignored, ties go to the earlier page', () => {
  assert.equal(lookup('cedar', 'BALANCE, due?').page, 2);
  assert.equal(lookup('cedar', 'due').page, 1);
  assert.equal(lookup('cedar', 'advance advance payment').page, 1);
});
