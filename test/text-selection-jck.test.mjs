import test from 'node:test';
import assert from 'node:assert/strict';

// Yomitan's own predicates, read from the vendored copy next to this repo.
import { isCodePointJapanese } from '../../../vendor/yomitan/ext/js/language/ja/japanese.js';
import { isCodePointChinese } from '../../../vendor/yomitan/ext/js/language/zh/chinese.js';
import { isCodePointKorean } from '../../../vendor/yomitan/ext/js/language/ko/korean.js';
import { jckOnlyText } from '../scripts/text-selection-jck.mjs';

const isJck = (codePoint) =>
  isCodePointJapanese(codePoint) || isCodePointChinese(codePoint) || isCodePointKorean(codePoint);

const cases = [
  { description: 'text starting outside JCK reports nothing', text: 'Hello 日本', language: 'ja', expected: '' },
  { description: 'text is cut at the first non-JCK character', text: '日本Hello', language: 'ja', expected: '日本' },
  { description: 'half-width katakana is kept', text: 'ﾃｽﾄ', language: 'ja', expected: 'ﾃｽﾄ' },
  { description: 'Korean is kept', text: '한국어', language: 'ko', expected: '한국어' },
  { description: 'a CJK Extension C ideograph is kept', text: '𪜀字', language: 'zh', expected: '𪜀字' },
  { description: 'Cantonese is filtered', text: '你好abc', language: 'yue', expected: '你好' },
  { description: 'another language is not filtered', text: 'Hello', language: 'en', expected: 'Hello' },
];

for (const c of cases) {
  test(`jckOnlyText: ${c.description}`, () => {
    assert.equal(jckOnlyText(c.text, c.language, isJck), c.expected);
  });
}
