import {
  CalendarDaysIcon,
  CrosshairIcon,
  FlagIcon,
  ScanSearchIcon,
} from "lucide-react";
import ResumeDownloadForm from "@/components/resume-download-form";
import { H1 } from "@/components/typography";
import { Button } from "@/components/ui/button";
import WhoamiPrompt from "@/components/whoami-prompt";
import { QUICK_CALL } from "@/data/navigations";

export default function Profile() {
  return (
    <header id="whoami" className="profile">
      <WhoamiPrompt />
      <H1>Andrew Virya Victorio</H1>
      <p className="roles">
        <span>
          <ScanSearchIcon size={15} aria-hidden="true" />
          Offensive Security Researcher
        </span>
        <b aria-hidden="true">/</b>
        <span>
          <CrosshairIcon size={15} aria-hidden="true" />
          Penetration Tester
        </span>
        <b aria-hidden="true">/</b>
        <span>
          <FlagIcon size={15} aria-hidden="true" />
          CTF Player
        </span>
      </p>
      <div className="profile-actions">
        <ResumeDownloadForm />
        <Button asChild variant="outline">
          <a
            href={QUICK_CALL}
            target="_blank"
            rel="noopener noreferrer"
            data-cal-namespace="quick-call"
            data-cal-link="avv210/quick-call"
            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
          >
            <CalendarDaysIcon aria-hidden="true" />
            Book a call
          </a>
        </Button>
      </div>
    </header>
  );
}
