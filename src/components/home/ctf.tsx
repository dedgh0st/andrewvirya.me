import { ArrowUpRightIcon } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { CTF_PLATFORMS } from "@/data/ctfPlatforms";
import CompanyLogo from "./company-logo";

export default function Ctf() {
  return (
    <div className="profile-links">
      {CTF_PLATFORMS.map(({ href, name, domain }) => (
        <HoverCard key={href} openDelay={350}>
          <HoverCardTrigger asChild>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="outbound"
            >
              {name}
              <ArrowUpRightIcon size={16} aria-hidden="true" />
            </a>
          </HoverCardTrigger>
          <HoverCardContent
            align="start"
            className="flex w-fit items-center gap-2"
          >
            <Avatar>
              <CompanyLogo name={name} domain={domain} />
            </Avatar>
            {domain}
          </HoverCardContent>
        </HoverCard>
      ))}
    </div>
  );
}
