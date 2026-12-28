import assert from "node:assert/strict";
import test from "node:test";
import {
  feedMetadata,
  recentArticles,
} from "../src/lib/social-card/metadata.ts";

const post = (
  id,
  day,
  body = "",
  url = `https://publication.example/${id}?source=rss`,
) => `<item>
<title>Test &amp; ${id}</title><link>${url}</link><guid>https://medium.com/p/${id}</guid>
<pubDate>${day} Mar 2025 01:00:00 GMT</pubDate>${body}</item>`;

test("publication snippets skip image-only paragraphs, tracking links and pixels", () => {
  const xml = post(
    "one",
    2,
    `<description><![CDATA[<div><p><img width="1" src="pixel"><img src="https://cdn-images-1.medium.com/max/1024/cover.png"></p>
 <p class="medium-feed-snippet">News &amp; <em>notes</em></p><p class="medium-feed-link">Read more</p></div>]]></description>`,
  );
  assert.deepEqual(recentArticles(xml), [
    {
      title: "Test & one",
      subtitle: "News & notes",
      image: "https://cdn-images-1.medium.com/max/1024/cover.png",
      url: "https://publication.example/one",
      published: "2025-03-02T01:00:00.000Z",
    },
  ]);
  assert.equal(feedMetadata(xml, "one").subtitle, "News & notes");
});

test("only the three latest distinct entries are listed, even out of order", () => {
  const xml = [
    post("a", 1),
    post("b", 3),
    post("b", 3),
    post("c", 4),
    post("d", 2),
  ].join("");
  assert.deepEqual(
    recentArticles(xml).map((p) => p.title),
    ["Test & c", "Test & b", "Test & d"],
  );
});

test("unsupported URLs, invalid data and missing covers do not break the feed", () => {
  assert.deepEqual(recentArticles("<html>offline</html>"), []);
  const xml =
    post("unsafe", 3, "", "javascript:alert(1)") +
    post("bad", 6).replace("6 Mar 2025 01:00:00 GMT", "no date") +
    post(
      "valid",
      5,
      `<content:encoded><![CDATA[<img src="https://other.example/image"><p>Opening paragraph.</p>]]></content:encoded>`,
    );
  const posts = recentArticles(xml);
  assert.equal(posts.length, 1);
  assert.equal(posts[0].subtitle, "Opening paragraph.");
  assert.equal(posts[0].image, "");
});
