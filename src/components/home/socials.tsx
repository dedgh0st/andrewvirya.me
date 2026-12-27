import Link from "next/link";
import InteractiveMotion from "@/components/interactive-motion";
import { P } from "@/components/typography";
import { Button } from "@/components/ui/button";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { SOCIALS } from "@/data/socials";

function SocialLink({ name, label, href }: (typeof SOCIALS)[number]) {
  return (
    <InteractiveMotion className="inline-flex">
      <HoverCard>
        <HoverCardTrigger asChild>
          <Button
            asChild
            variant="outline"
            className="flex size-9 items-center p-0"
          >
            <Link
              href={href}
              aria-label={label}
              target="_blank"
              rel="noopener noreferrer"
            >
              {name}
            </Link>
          </Button>
        </HoverCardTrigger>
        <HoverCardContent className="w-fit">
          <P>{label}</P>
        </HoverCardContent>
      </HoverCard>
    </InteractiveMotion>
  );
}

export default function Socials() {
  return (
    <div className="flex w-full flex-wrap gap-2">
      {SOCIALS.map((social) => (
        <SocialLink key={social.name} {...social} />
      ))}
    </div>
  );
}
