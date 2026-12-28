/**
 * Rehype plugin that makes every link in post content open in a new tab.
 *
 * In-page anchors (`#...`, e.g. footnotes and heading links) are left alone so
 * they still jump within the current page. `rel="noopener noreferrer"` stops
 * the new page from reaching back to this one through `window.opener`.
 */
export const rehypeLinksNewTab = () => tree => {
  const visit = node => {
    if (
      node.type === "element" &&
      node.tagName === "a" &&
      typeof node.properties?.href === "string" &&
      !node.properties.href.startsWith("#")
    ) {
      node.properties.target = "_blank";
      node.properties.rel = ["noopener", "noreferrer"];
    }
    node.children?.forEach(visit);
  };

  visit(tree);
};
