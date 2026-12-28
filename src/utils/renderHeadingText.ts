import katex from "katex";

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const escapeHtml = (s: string) =>
  s.replace(/\\\$/g, "$").replace(/[&<>"']/g, c => HTML_ESCAPES[c]);

/**
 * Turns a heading's TOC text into HTML, rendering `$…$` segments with KaTeX.
 * The `$` delimiters are added by `rehypeHeadingMath`; a literal dollar sign
 * arrives escaped as `\$`. Text without math is returned HTML-escaped.
 */
export function renderHeadingText(text: string): string {
  const parts = text.split(/(?<!\\)\$/);
  // An even number of parts means an unmatched `$`: show it as plain text.
  if (parts.length < 3 || parts.length % 2 === 0) return escapeHtml(text);

  return parts
    .map((part, i) =>
      i % 2 === 1
        ? katex.renderToString(part, { throwOnError: false })
        : escapeHtml(part)
    )
    .join("");
}
