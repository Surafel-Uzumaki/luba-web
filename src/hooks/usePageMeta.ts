import { useEffect } from "react";

function ensureMeta(selector: string, attr: string, value: string): void {
  let node = document.querySelector(selector) as HTMLMetaElement | null;
  if (!node) {
    node = document.createElement("meta");
    const [attrName, attrValue] = attr.split("=");
    node.setAttribute(attrName, attrValue ?? attr);
    document.head.appendChild(node);
  }
  node.setAttribute("content", value);
}

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const fullTitle = `${title} | Luba Technologies Group`;
    document.title = fullTitle;
    ensureMeta('meta[name="description"]',       'name=description',       description);
    ensureMeta('meta[property="og:title"]',      'property=og:title',      fullTitle);
    ensureMeta('meta[property="og:description"]', 'property=og:description', description);
  }, [title, description]);
}
