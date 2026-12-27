import { HeartIcon, PlaneTakeoffIcon, UsersRoundIcon } from "lucide-react";
import DirectoryLink from "@/components/directory-link";
import SiteShell from "@/components/layout/site-shell";
import { H1, P } from "@/components/typography";

const bookingOptions = [
  {
    title: "Long vacations",
    description:
      "Dream up a longer escape and find a time to plan it together.",
    href: "https://cal.com/avv210/long-vacations",
    Icon: PlaneTakeoffIcon,
  },
  {
    title: "Hangout with friends or family",
    description:
      "Set aside some time to catch up and enjoy each other's company.",
    href: "https://cal.com/avv210/hangout-with-friends-or-family",
    Icon: UsersRoundIcon,
  },
  {
    title: "Date night",
    description: "Make an evening for us and choose a date that works.",
    href: "https://cal.com/avv210/date-night",
    Icon: HeartIcon,
  },
];

export default function ScheduleWithMeContent() {
  return (
    <SiteShell>
      <section className="space-y-4">
        <header className="space-y-1">
          <H1>Let&apos;s make some time.</H1>
          <P className="text-muted-foreground">
            Choose an occasion, then pick a time that works for you on Cal.com.
          </P>
        </header>
        <ul className="grid gap-4">
          {bookingOptions.map(({ title, description, href, Icon }) => (
            <li key={href}>
              <DirectoryLink
                href={href}
                title={title}
                icon={Icon}
                description={description}
                external
              />
            </li>
          ))}
        </ul>
      </section>
    </SiteShell>
  );
}
