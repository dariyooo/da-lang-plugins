// The app counts a selection's end in UTF-16 units; Yomitan's setEndOffset
// seeks code points.
export function codePointLength(text, end) {
  return Array.from(text.slice(0, end)).length;
}
