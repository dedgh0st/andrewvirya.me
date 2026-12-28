import { HeartIcon, PlaneIcon, UsersIcon } from "lucide-react";
import DirectoryLink from "@/components/directory-link";
import SiteShell from "@/components/layout/site-shell";
import { H1, P } from "@/components/typography";

const bookingOptions = [
  {
    title: "Long vacations",
    icon: PlaneIcon,
    description:
      "Dream up a longer escape and find a time to plan it together.",
    href: "https://cal.com/avv210/long-vacations",
  },
  {
    title: "Hangout with friends or family",
    icon: UsersIcon,
    description:
      "Set aside some time to catch up and enjoy each other's company.",
    href: "https://cal.com/avv210/hangout-with-friends-or-family",
  },
  {
    title: "Date night",
    icon: HeartIcon,
    description: "Make an evening for us and choose a date that works.",
    href: "https://cal.com/avv210/date-night",
  },
];

export default function ScheduleWithMeContent() {
  return (
    <SiteShell>
      <section className="space-y-4">
        <header className="space-y-4">
          <H1>Let&apos;s make some time.</H1>
          <P className="text-muted-foreground">
            Choose an occasion, then pick a time that works for you on Cal.com.
          </P>
        </header>
        <div>
          {bookingOptions.map(({ title, description, href, icon }) => (
            <DirectoryLink
              icon={icon}
              href={href}
              title={title}
              key={href}
              description={description}
              external
            />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
