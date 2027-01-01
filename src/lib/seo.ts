import { useEffect } from "react";
import { canonicalPath, type Page, siteUrl } from "@/data/pages";

type Metadata = Omit<Page, "environment">;

export function pageTags({ title, description, path, keywords, type, robots }: Metadata) {
  const canonical = siteUrl + canonicalPath(path);
  return {
    title,
    canonical,
    names: {
      description,
      keywords: keywords ?? `${title}, Java, Spring Boot, React, PostgreSQL, Pappu Kumar`,
      robots: robots ?? "index, follow",
      "twitter:card": "summary",
      "twitter:title": title,
      "twitter:description": description,
    },
    properties: {
      "og:site_name": "SG Engineered",
      "og:title": title,
      "og:description": description,
      "og:type": type ?? "website",
      "og:url": canonical,
    },
  };
}

function setMeta(attribute: "name" | "property", tags: Record<string, string>) {
  for (const [name, content] of Object.entries(tags)) {
    let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(attribute, name);
      document.head.appendChild(tag);
    }
    tag.content = content;
  }
}

export function applySeo(page: Metadata) {
  const { title, canonical, names, properties } = pageTags(page);
  document.title = title;
  setMeta("name", names);
  setMeta("property", properties);
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.rel = "canonical";
    document.head.appendChild(link);
  }
  link.href = canonical;
}

export function usePageSeo(page: Page) {
  useEffect(() => applySeo(page), [page]);
}
