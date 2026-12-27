// Run with node --test tests/social-card.test.mjs (Node 22.18+).
import assert from "node:assert/strict";
import test from "node:test";
import {
  feedMetadata,
  mediumFeed,
  pageMetadata,
} from "../src/lib/social-card/metadata.ts";
import {
  isPublicAddress,
  publicUrl,
} from "../src/lib/social-card/public-resource.ts";

test("Open Graph takes priority, decodes HTML entities and resolves relative cover paths", () => {
  const article = pageMetadata(`<title>Fallback</title>
    <meta name="twitter:title" content="Second choice">
    <meta content="Fish &amp; chips" property="og:title">
    <meta name="description" content="A   recipe">
    <meta property="og:image" content="../images/cover.jpg">
    <meta property="og:image" content="second.jpg">
    <meta name="author" content="Andrew">`);
  assert.deepEqual(article, {
    title: "Fish & chips",
    subtitle: "A recipe",
    image: "../images/cover.jpg",
    author: "Andrew",
  });
  assert.equal(
    publicUrl(article.image, new URL("https://example.com/recipes/one")).href,
    "https://example.com/images/cover.jpg",
  );
});
test("an absent subtitle, author or cover stays empty", () => {
  assert.deepEqual(pageMetadata("<h1>Just <b>a title</b></h1>"), {
    title: "Just a title",
    subtitle: "",
    image: "",
    author: "",
  });
  assert.equal(
    pageMetadata('<meta name="twitter:image" content="/photo.png">').image,
    "/photo.png",
  );
});
test("Medium resolves only the requested post in the matching feed", () => {
  const post = "ab0123456789";
  for (const base of [
    "https://medium.com/@writer",
    "https://writer.medium.com",
  ]) {
    const feed = mediumFeed(new URL(`${base}/story-${post}?source=rss`));
    assert.equal(feed.url.href, "https://medium.com/feed/@writer");
    assert.equal(feed.id, post);
  }
  assert.equal(
    mediumFeed(new URL(`https://example.com/story-${post}`)),
    undefined,
  );
  const rss = `<rss><channel>
    <item><guid>https://medium.com/p/111111111111</guid><title>Other</title></item>
    <item><guid>https://medium.com/p/${post}</guid><title><![CDATA[Article]]></title>
      <dc:creator>Writer</dc:creator>
      <content:encoded><![CDATA[<p><em>Intro &amp; details</em></p><img width="1" src="/pixel"><img src="/image"><p>Next</p>]]></content:encoded>
    </item></channel></rss>`;
  assert.deepEqual(feedMetadata(rss, post), {
    title: "Article",
    subtitle: "Intro & details",
    image: "/image",
    author: "Writer",
  });
  assert.equal(feedMetadata(rss, "abcdef123456"), undefined);
});
test("only public web links and unicast addresses can be fetched", () => {
  for (const input of [
    "file:///tmp/example",
    "http://localhost",
    "https://user:pass@example.com",
    "https://example.com:1234",
    "http://127.0.0.1",
    "http://[::1]",
    "//service.internal/path",
  ]) {
    assert.throws(() => publicUrl(input, new URL("https://example.com/")));
  }
  for (const ip of [
    "10.0.0.1",
    "127.0.0.1",
    "169.254.169.254",
    "100.64.0.1",
    "192.168.1.1",
    "::1",
    "fc00::1",
    "fe80::1",
    "::ffff:127.0.0.1",
    "2001:db8::1",
  ]) {
    assert.equal(isPublicAddress(ip), false, ip);
  }
  assert.equal(isPublicAddress("1.1.1.1"), true);
  assert.equal(isPublicAddress("2606:4700:4700::1111"), true);
});
