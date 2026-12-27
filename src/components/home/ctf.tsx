import Link from "next/link";
import CompanyLogo from "@/components/home/company-logo";
import InteractiveMotion from "@/components/interactive-motion";
import { P } from "@/components/typography";
import { Avatar } from "@/components/ui/avatar";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { CTF_PLATFORMS } from "@/data/ctfPlatforms";
export default function Ctf() {
  return (
    <>
      <P>
        Sharpening my cyber security skills in safe and controlled environments.
      </P>
      <div className="flex flex-wrap gap-3 sm:gap-4">
        {CTF_PLATFORMS.map((platform) => (
          <InteractiveMotion key={platform.href}>
            <HoverCard>
              <HoverCardTrigger asChild>
                <Link
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${platform.name}`}
                  className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <Avatar className="size-12">
                    <CompanyLogo
                      domain={platform.domain}
                      name={platform.name}
                      className="size-full rounded-full object-contain p-1"
                    />
                  </Avatar>
                </Link>
              </HoverCardTrigger>
              <HoverCardContent className="w-fit">
                <P>{platform.name}</P>
              </HoverCardContent>
            </HoverCard>
          </InteractiveMotion>
        ))}
      </div>
    </>
  );
}
