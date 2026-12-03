const test = require('node:test');
const assert = require('node:assert');
const items = require('../util/import-mongo/secondChance_items.json');

test('seed data has 16 items', () => {
  assert.strictEqual(items.length, 16);
});

test('every item has required fields', () => {
  for (const i of items) {
    for (const k of ['id', 'name', 'category', 'condition', 'age_years', 'description']) {
      assert.ok(i[k] !== undefined, `item ${i.id} missing ${k}`);
    }
  }
});
