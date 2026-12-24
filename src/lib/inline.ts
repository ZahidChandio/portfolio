// Turns article text into safe HTML. Everything is escaped, then one bit of markup is allowed:
// [link text](/internal/path/) becomes a link. Only site-relative paths are accepted, so copy in
// src/data cannot link off-site by accident. Used for article paragraphs and list items.
const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function inline(text: string): string {
  return escape(text).replace(
    /\[([^\]]+)\]\((\/[a-z0-9\-/#]*)\)/g,
    (_m, label: string, href: string) => `<a href="${href}" class="inline">${label}</a>`,
  );
}

/** The same text with link markup removed, for meta tags, JSON-LD and llms.txt. */
export function plain(text: string): string {
  return text.replace(/\[([^\]]+)\]\((\/[a-z0-9\-/#]*)\)/g, '$1');
}
