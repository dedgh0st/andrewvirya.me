import {
  feedMetadata,
  mediumFeed,
  pageMetadata,
} from "@/lib/social-card/metadata";
import { publicUrl, readResource } from "@/lib/social-card/public-resource";

const headers = { "Cache-Control": "no-store" };
const clients = new Map<string, number>();
let resetAt = 0;

// Best-effort burst limit per instance. Keep the map bounded on long-lived servers.
function limited(request: Request) {
  const now = Date.now();
  if (now >= resetAt) {
    clients.clear();
    resetAt = now + 60_000;
  }
  const ip =
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0] ||
    request.headers.get("x-forwarded-for")?.split(",")[0] ||
    "local";
  const count = clients.get(ip) ?? 0;
  if (count >= 20 || (!count && clients.size >= 5000)) return true;
  clients.set(ip, count + 1);
  return false;
}

function error(status: number, message: string) {
  return Response.json({ error: message }, { status, headers });
}

export async function POST(request: Request) {
  if (
    request.headers.get("sec-fetch-site") === "cross-site" ||
    request.headers.get("content-type")?.split(";")[0] !== "application/json"
  ) {
    return error(400, "Use the link field to fetch a public article.");
  }
  if (limited(request))
    return error(429, "Too many links. Try again in a minute.");
  let url: URL;
  try {
    if (Number(request.headers.get("content-length")) > 8192) throw new Error();
    const { url: value } = await request.json();
    if (typeof value !== "string") throw new Error();
    url = publicUrl(value);
  } catch {
    return error(400, "Enter a public http or https link.");
  }

  const timeout = (ms: number) =>
    AbortSignal.any([request.signal, AbortSignal.timeout(ms)]);
  const page = await readResource(url, "page", timeout(6000)).catch(() => null);
  const source = page?.url ?? url;
  let info = page && pageMetadata(page.data.toString("utf8"));
  const medium = mediumFeed(source) ?? mediumFeed(url);
  if (medium && !info?.title) {
    const feed = await readResource(medium.url, "feed", timeout(4500)).catch(
      () => null,
    );
    if (feed)
      info = feedMetadata(feed.data.toString("utf8"), medium.id) ?? null;
  }
  if (!info || (!info.title && !info.image && !info.subtitle)) {
    return error(
      422,
      "This page didn’t share a preview. Add the text and cover manually.",
    );
  }

  let cover = "";
  if (info.image) {
    try {
      const image = await readResource(
        publicUrl(info.image, source),
        "cover",
        timeout(6000),
      );
      cover = `data:${image.type};base64,${image.data.toString("base64")}`;
    } catch {
      // Text is still usable when a cover is missing, oversized or blocked.
    }
  }

  const domain = source.hostname.replace(/^www\./, "");
  const isMedium = domain === "medium.com" || domain.endsWith(".medium.com");
  return Response.json(
    {
      title: info.title,
      subtitle: info.subtitle,
      cover,
      source: isMedium ? "Medium" : domain,
      author: info.author,
    },
    { headers },
  );
}
