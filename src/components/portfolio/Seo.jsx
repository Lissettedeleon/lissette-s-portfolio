import { useEffect } from "react";

const DEFAULT_TITLE = "Lissette De Leon | Portfolio";
const DEFAULT_DESCRIPTION =
  "Lissette De Leon — a personal portfolio of projects, from a live commercial site to a cloud storage app and a security audit.";

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  const previous = el.getAttribute("content");
  el.setAttribute("content", content);
  return () => el.setAttribute("content", previous ?? "");
}

// Page level title and description for project pages
export default function Seo({ title, description }) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title;
    const restores = [
      setMeta("name", "description", description),
      setMeta("property", "og:title", title),
      setMeta("property", "og:description", description),
    ];
    return () => {
      document.title = previousTitle || DEFAULT_TITLE;
      restores.forEach((restore) => restore());
    };
  }, [title, description]);

  return null;
}

export { DEFAULT_TITLE, DEFAULT_DESCRIPTION };