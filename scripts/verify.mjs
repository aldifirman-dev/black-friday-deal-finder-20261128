import assert from 'node:assert/strict';
import { deals } from '../app/data.js';

const domains = new Map([
  ['Amazon', 'www.amazon.com'],
  ['Walmart', 'www.walmart.com'],
  ['Best Buy', 'www.bestbuy.com'],
  ['Target', 'www.target.com'],
  ['Google Store', 'store.google.com'],
]);
const required = ['id', 'title', 'store', 'category', 'price', 'was', 'url', 'checked', 'source', 'signal', 'signalNote'];
const ids = new Set();

for (const deal of deals) {
  for (const field of required) assert.ok(deal[field] !== undefined && deal[field] !== '', `${deal.id}: missing ${field}`);
  assert.ok(!ids.has(deal.id), `duplicate id: ${deal.id}`);
  ids.add(deal.id);
  assert.equal(deal.discount, Math.round((1 - deal.price / deal.was) * 100), `${deal.id}: discount mismatch`);
  assert.ok(['new-low', 'strong', 'routine'].includes(deal.signal), `${deal.id}: invalid signal`);
  assert.match(deal.checked, /^2026-11-28T.*Z$/);
  assert.ok(Number.isFinite(Date.parse(deal.checked)), `${deal.id}: invalid timestamp`);
  assert.equal(new Date(deal.checked).toISOString().slice(0, 10), '2026-11-28');
  const url = new URL(deal.url);
  assert.equal(url.protocol, 'https:');
  assert.equal(url.hostname, domains.get(deal.store), `${deal.id}: URL/store mismatch`);
}

console.log(`Validated ${deals.length} deals, required fields, IDs, discounts, timestamps, and store URLs.`);
