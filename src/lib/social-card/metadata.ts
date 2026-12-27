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

export function feedMetadata(xml: string, id: string) {
  const { getElementsByTagName, textContent } = DomUtils;
  const feed = parseDocument(xml, { xmlMode: true });
  for (const item of getElementsByTagName("item", feed.children)) {
    const field = (name: string) =>
      textContent(getElementsByTagName(name, item.children, false, 1));
    if (field("guid").split("/").pop() !== id) continue;
    const body = parseDocument(
      field("content:encoded") || field("description"),
    );
    const intro = getElementsByTagName("p", body.children, true, 1);
    const cover = getElementsByTagName("img", body.children).find(
      ({ attribs }) =>
        attribs.src &&
        !attribs.src.includes("/_/stat?") &&
        attribs.width !== "1",
    );
    return {
      title: clean(field("title"), 160),
      subtitle: clean(textContent(intro)),
      image: cover?.attribs.src || "",
      author: clean(field("dc:creator"), 70),
    };
  }
}
