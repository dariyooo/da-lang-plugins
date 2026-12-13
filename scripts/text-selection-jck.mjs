const jckLanguages = ['ja', 'zh', 'yue', 'ko'];

// Yomitan's translator cuts the text of a Japanese, Chinese, Cantonese or
// Korean search at the first character that is none of them.
export function jckOnlyText(text, language, isJck) {
  if (!jckLanguages.includes(language)) return text;
  let length = 0;
  for (const c of text) {
    if (!isJck(c.codePointAt(0))) return text.substring(0, length);
    length += c.length;
  }
  return text;
}
