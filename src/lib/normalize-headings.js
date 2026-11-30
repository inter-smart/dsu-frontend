// Rich text from the CMS can start at any heading level. Re-level its headings so they continue the page outline:
// the first heading is at most `from`, none skips a level going down, and none is above `from`.
// Closing tags are matched with a stack, so nested markup stays well formed.
const TAG = /<(\/?)h([1-6])(?=[\s>])([^>]*)>/gi;

export function normalizeHeadings(html, from = 3) {
  if (!html || typeof html !== "string" || !/<h[1-6][\s>]/i.test(html)) return html;
  let prev = from - 1;
  const stack = [];
  return html.replace(TAG, (m, close, level, rest) => {
    if (close) {
      const lvl = stack.pop() ?? level;
      return `</h${lvl}>`;
    }
    const lvl = Math.max(from, Math.min(Number(level), prev + 1));
    prev = lvl;
    stack.push(lvl);
    return `<h${lvl}${rest}>`;
  });
}
