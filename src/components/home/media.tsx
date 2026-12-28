import { ArrowUpRightIcon, CalendarIcon } from "lucide-react";
import ExternalLink from "@/components/external-link";
import { H2 } from "@/components/typography";
import { MEDIA } from "@/data/socials";
import { getLatestArticles } from "@/lib/medium";
import ArticleCover from "./article-cover";

const shortDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default async function Media() {
  const articles = await getLatestArticles();
  return (
    <section id="writing">
      <div className="section-heading" id="articles-media">
        <H2>Writing &amp; Media</H2>
        <div className="media-links">
          <ExternalLink href={MEDIA.medium}>Medium</ExternalLink>
          <ExternalLink href={MEDIA.youtube}>YouTube</ExternalLink>
          <ExternalLink href={MEDIA.tiktok}>TikTok</ExternalLink>
        </div>
      </div>
      {articles.map(({ title, subtitle, image, url, published }) => (
        <a
          key={url}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="post"
        >
          <ArticleCover src={image} />
          <div className="post-content">
            <h3>{title}</h3>
            {subtitle && <p>{subtitle}</p>}
            <time dateTime={published}>
              <CalendarIcon aria-hidden="true" size={13} />
              {shortDate.format(new Date(published))}
            </time>
          </div>
          <ArrowUpRightIcon size={17} aria-hidden="true" />
        </a>
      ))}
      {!articles.length && (
        <p className="text-muted-foreground">
          Read my latest security research and CTF write-ups on{" "}
          <ExternalLink href={MEDIA.medium}>Medium</ExternalLink>
        </p>
      )}
    </section>
  );
}
