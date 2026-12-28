/**
 * Rehype plugin that keeps inline math in the collected `headings` list.
 *
 * Astro's `rehypeHeadingIds` records each heading's plain text, so a heading
 * like `### Solve for $\mu_k$` reaches the TOC as `Solve for \mu_k`, with its
 * `$` delimiters gone and KaTeX not yet run. This plugin rewrites the text of
 * those headings with the math wrapped in `$…$` again (literal `$` escaped
 * as `\$`), so `renderHeadingText()` can render it with KaTeX in the TOC.
 *
 * Must run after `rehypeHeadingIds` and before `rehypeKatex`, which replaces
 * the `code.math-inline` nodes this plugin looks for.
 */
export const rehypeHeadingMath = () => (tree, file) => {
  const headings = file.data.astro?.headings;
  if (!headings?.length) return;

  const bySlug = new Map(headings.map(h => [h.slug, h]));

  const walk = node => {
    if (node.type === "element" && HEADING_TAG.test(node.tagName)) {
      const heading = bySlug.get(node.properties?.id);
      if (heading) {
        const state = { math: false, dollar: false };
        const text = textWithMath(node, state);
        if (state.math || state.dollar) heading.text = text;
      }
      return;
    }
    node.children?.forEach(walk);
  };
  walk(tree);
};

const HEADING_TAG = /^h[1-6]$/;

const isInlineMath = node =>
  node.type === "element" &&
  node.tagName === "code" &&
  [node.properties?.className].flat().includes("math-inline");

function textWithMath(node, state) {
  if (node.type === "text") {
    if (node.value.includes("$")) state.dollar = true;
    return node.value.replaceAll("$", "\\$");
  }
  if (isInlineMath(node)) {
    state.math = true;
    return `$${plainText(node)}$`;
  }
  return (node.children ?? [])
    .map(child => textWithMath(child, state))
    .join("");
}

function plainText(node) {
  if (node.type === "text") return node.value;
  return (node.children ?? []).map(plainText).join("");
}
