type SeoOptions = {
    title: string;
    description: string;
    path?: string;
    keywords?: string;
    type?: "website" | "article";
    robots?: string;
};

const BASE_URL = "https://www.sgengineered.in";

const setMetaByName = (name: string, content: string) => {
    let tag = document.querySelector(`meta[name="${name}"]`);
    if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
};

const setMetaByProperty = (property: string, content: string) => {
    let tag = document.querySelector(`meta[property="${property}"]`);
    if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("property", property);
        document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
};

const setCanonical = (url: string) => {
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
};

export const applySeo = ({
    title,
    description,
    path = "/",
    keywords,
    type = "website",
    robots = "index, follow",
}: SeoOptions) => {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const fullUrl = `${BASE_URL}${normalizedPath}`;

    document.title = title;

    setMetaByName("description", description);
    setMetaByName("robots", robots);
    setMetaByName("twitter:card", "summary");
    setMetaByName("twitter:title", title);
    setMetaByName("twitter:description", description);

    if (keywords) {
        setMetaByName("keywords", keywords);
    }

    setMetaByProperty("og:site_name", "SG Engineered");
    setMetaByProperty("og:title", title);
    setMetaByProperty("og:description", description);
    setMetaByProperty("og:type", type);
    setMetaByProperty("og:url", fullUrl);

    setCanonical(fullUrl);
};
