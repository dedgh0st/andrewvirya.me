import { cacheLife } from "next/cache";
import { cache } from "react";
import { recentArticles } from "./social-card/metadata";
import { readResource } from "./social-card/public-resource";

async function fetchLatestArticles() {
  "use cache";
  cacheLife("hours");
  try {
    const { data } = await readResource(
      new URL("https://medium.com/feed/@dedgh0st"),
      "feed",
      AbortSignal.timeout(5000),
    );
    const articles = recentArticles(data.toString("utf8"));
    if (articles.length) return articles;
  } catch {
    // Medium can be unavailable. Keep the profile links and retry sooner.
  }
  cacheLife({ stale: 60, revalidate: 180, expire: 600 });
  return [];
}

// Share a single result across the article list and quick navigation.
export const getLatestArticles = cache(fetchLatestArticles);
