import test from 'node:test';
import assert from 'node:assert/strict';

import { codePointLength } from '../scripts/text-selection-offsets.mjs';

const cases = [
  { description: 'a surrogate pair counts once', text: '𠮷野家', end: 4, expected: 3 },
  { description: 'BMP text is unchanged', text: '写真', end: 2, expected: 2 },
  { description: 'only the part before end counts', text: '𠮷野家', end: 3, expected: 2 },
  { description: 'end past the text counts all of it', text: '写真', end: 10, expected: 2 },
];

for (const c of cases) {
  test(`codePointLength: ${c.description}`, () => {
    assert.equal(codePointLength(c.text, c.end), c.expected);
  });
}
