import { lookup } from "node:dns/promises";
import { get as getHttp, type IncomingMessage } from "node:http";
import { get as getHttps } from "node:https";
import { isIP } from "node:net";
import ipaddr from "ipaddr.js";

const resources = {
  page: { accept: "text/html, application/xhtml+xml", limit: 512 * 1024 },
  feed: {
    accept: "application/rss+xml, application/xml, text/xml",
    limit: 2_000_000,
  },
  // Leave space for base64 and the rest of the JSON in a serverless response.
  cover: {
    accept: "image/jpeg, image/png, image/webp, image/avif, image/gif",
    limit: 3_000_000,
  },
};

export function publicUrl(value: string, base?: URL) {
  const url = new URL(value, base);
  if (
    !["http:", "https:"].includes(url.protocol) ||
    url.username ||
    url.password ||
    url.port ||
    url.href.length > 4096 ||
    !url.hostname.includes(".") ||
    isIP(url.hostname) ||
    /\.(localhost|local|internal|home|test|invalid)\.?$/i.test(url.hostname)
  ) {
    throw new Error("Expected a public web address");
  }
  url.hash = "";
  return url;
}

export function isPublicAddress(address: string) {
  const ip = ipaddr.parse(address);
  return (
    ip.range() === "unicast" &&
    address !== "168.63.129.16" &&
    (ip.kind() === "ipv4" || ip.match(ipaddr.parse("2000::"), 3))
  );
}

async function request(url: URL, accept: string, signal: AbortSignal) {
  const addresses = await lookup(url.hostname, { all: true, verbatim: false });
  if (
    !addresses.length ||
    !addresses.every(({ address }) => isPublicAddress(address))
  ) {
    throw new Error("Unavailable host");
  }
  const { address, family } = addresses[0];
  // Pin this connection to the checked address, keeping the URL's Host and TLS name.
  const get = url.protocol === "https:" ? getHttps : getHttp;
  return new Promise<IncomingMessage>((resolve, reject) => {
    get(
      url,
      {
        signal,
        agent: false,
        family,
        lookup: (_host, _options, callback) => callback(null, address, family),
        headers: {
          Accept: accept,
          "Accept-Encoding": "identity",
          "User-Agent":
            "SocialCardPreview/1.0 (+https://andrewvirya.me/social-cards)",
        },
      },
      resolve,
    ).on("error", reject);
  });
}

export async function readResource(
  input: URL,
  kind: keyof typeof resources,
  signal: AbortSignal,
) {
  const { accept, limit } = resources[kind];
  let url = publicUrl(input.href);
  for (let hop = 0; hop <= 4; hop++) {
    signal.throwIfAborted();
    const response = await request(url, accept, signal);
    try {
      const { statusCode, headers } = response;
      if (
        statusCode &&
        [301, 302, 303, 307, 308].includes(statusCode) &&
        headers.location
      ) {
        url = publicUrl(headers.location, url);
        continue;
      }
      const type = headers["content-type"]?.split(";")[0].trim().toLowerCase();
      if (
        statusCode !== 200 ||
        !type ||
        !accept.split(", ").includes(type) ||
        (headers["content-encoding"] &&
          headers["content-encoding"] !== "identity")
      ) {
        throw new Error("Resource unavailable");
      }
      const chunks: Buffer[] = [];
      let size = 0;
      for await (const chunk of response) {
        size += chunk.length;
        if (size > limit) {
          if (kind !== "page") throw new Error("Resource too large");
          chunks.push(chunk.subarray(0, limit - (size - chunk.length)));
          break;
        }
        chunks.push(chunk);
      }
      return { url, type, data: Buffer.concat(chunks) };
    } finally {
      response.destroy();
    }
  }
  throw new Error("Too many redirects");
}
