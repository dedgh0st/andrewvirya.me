import { DomUtils, Parser, parseDocument } from "htmlparser2";

function clean(text = "", limit = 300) {
  const normalized = text.replace(/\s+/g, " ").trim();
  return normalized.length > limit
    ? `${normalized.slice(0, limit - 1).trimEnd()}…`
    : normalized;
}

export function pageMetadata(html: string) {
  const meta = new Map<string, string>();
  const text = { title: "", h1: "" };
  let current: keyof typeof text | undefined;
  let image = "";
  new Parser({
    onopentag(tag, attributes) {
      if (tag === "meta") {
        const key = (
          attributes.property ||
          attributes.name ||
          ""
        ).toLowerCase();
        if (key && attributes.content && !meta.has(key))
          meta.set(key, attributes.content.trim());
      } else if ((tag === "title" || tag === "h1") && !text[tag]) {
        current = tag;
      } else if (tag === "link" && attributes.rel === "image_src") {
        image ||= attributes.href;
      }
    },
    ontext(value) {
      if (current) text[current] += value;
    },
    onclosetag(tag) {
      if (current === tag) current = undefined;
    },
  }).end(html);
  const title = clean(
    meta.get("og:title") || meta.get("twitter:title") || text.title || text.h1,
    160,
  );
  const subtitle = clean(
    meta.get("og:description") ||
      meta.get("twitter:description") ||
      meta.get("description"),
  );
  return {
    title,
    subtitle: subtitle === title ? "" : subtitle,
    image:
      meta.get("og:image:secure_url") ||
      meta.get("og:image") ||
      meta.get("og:image:url") ||
      meta.get("twitter:image") ||
      meta.get("twitter:image:src") ||
      image,
    author: clean(meta.get("author") || meta.get("twitter:creator"), 70),
  };
}

// Public author and publication feeds can supply recent articles when the page has no preview.
export function mediumFeed(url: URL) {
  const id = url.pathname.match(/[-/]([a-f0-9]{10,16})\/?$/i)?.[1];
  const subdomain = url.hostname.match(/^([a-z0-9-]+)\.medium\.com$/i)?.[1];
  if (!id || (!subdomain && url.hostname !== "medium.com")) return;
  const path =
    subdomain && subdomain !== "www"
      ? `@${subdomain}`
      : url.pathname.split("/")[1];
  if (!/^@?[\w.-]+$/.test(path) || ["p", "s", "r", "..", "."].includes(path))
    return;
  return { url: new URL(`https://medium.com/feed/${path}`), id };
}

const { getElementsByTagName, textContent } = DomUtils;

function feedItems(xml: string) {
  const feed = parseDocument(xml, { xmlMode: true });
  return getElementsByTagName("item", feed.children).map((item) => {
    const field = (name: string) =>
      textContent(getElementsByTagName(name, item.children, false, 1)).trim();
    return { id: field("guid").split("/").pop(), field };
  });
}

function readPost({ field }: ReturnType<typeof feedItems>[number]) {
  const body = parseDocument(field("content:encoded") || field("description"));
  // Publication feeds often put a cover-only paragraph before the snippet.
  const intro = getElementsByTagName("p", body.children)
    .filter((p) => p.attribs.class !== "medium-feed-link")
    .map((p) => clean(textContent(p)))
    .find(Boolean);
  const cover = getElementsByTagName("img", body.children).find(
    ({ attribs }) =>
      attribs.src && !attribs.src.includes("/_/stat?") && attribs.width !== "1",
  );
  const title = clean(field("title"), 160);
  return {
    title,
    subtitle: intro && intro !== title ? intro : "",
    image: cover?.attribs.src || "",
    author: clean(field("dc:creator"), 70),
  };
}

export function feedMetadata(xml: string, id: string) {
  const item = feedItems(xml).find((entry) => entry.id === id);
  return item && readPost(item);
}

export type MediumArticle = {
  url: string;
  title: string;
  subtitle: string;
  image: string;
  published: string;
};

function secureURL(value: string) {
  if (!URL.canParse(value)) return;
  const url = new URL(value);
  if (url.protocol === "https:" && !url.username && !url.password && !url.port)
    return url;
}

export function recentArticles(xml: string): MediumArticle[] {
  const articles = new Map<string, MediumArticle>();
  for (const item of feedItems(xml)) {
    const url = secureURL(item.field("link"));
    const timestamp = Date.parse(item.field("pubDate"));
    if (!url || !Number.isFinite(timestamp)) continue;
    url.searchParams.delete("source");
    url.hash = "";
    const key = item.id || url.href;
    if (articles.has(key)) continue;
    const { title, subtitle, image } = readPost(item);
    if (!title) continue;
    const cover = secureURL(image);
    articles.set(key, {
      title,
      subtitle,
      url: url.href,
      image:
        cover &&
        ["cdn-images-1.medium.com", "miro.medium.com"].includes(cover.hostname)
          ? cover.href
          : "",
      published: new Date(timestamp).toISOString(),
    });
  }
  return [...articles.values()]
    .sort((a, b) => b.published.localeCompare(a.published))
    .slice(0, 3);
}
