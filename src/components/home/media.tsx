import { P } from "@/components/typography";
import { MEDIA } from "@/data/socials";

function Channel({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 underline underline-offset-4 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      {children}
    </a>
  );
}
export default function Media() {
  return (
    <P className="max-w-prose">
      I publish CTF write-ups and security breakdowns on{" "}
      <Channel href={MEDIA.medium}>Medium</Channel> and share short videos on{" "}
      <Channel href={MEDIA.tiktok}>TikTok</Channel> and{" "}
      <Channel href={MEDIA.youtube}>YouTube</Channel>.
    </P>
  );
}
