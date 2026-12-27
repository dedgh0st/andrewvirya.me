import { CalendarDaysIcon } from "lucide-react";
import InteractiveMotion from "@/components/interactive-motion";
import ResumeDownloadForm from "@/components/resume-download-form";
import { H1, P } from "@/components/typography";
import { Button } from "@/components/ui/button";
export default function Profile() {
  return (
    <div className="flex w-full flex-col items-stretch gap-4 sm:w-auto sm:items-start">
      <div className="flex flex-col items-start gap-1">
        <div className="flex flex-col items-start sm:flex-row sm:items-center sm:justify-center">
          <H1>Andrew Virya Victorio</H1>
          <span className="mx-2 hidden text-muted-foreground sm:inline">|</span>
          <P className="font-mono text-lg">dedgh0st</P>
        </div>
        <P className="font-inter text-muted-foreground text-sm">
          Offensive Security Researcher | Penetration Tester | CTF Player
        </P>
      </div>
      <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
        <InteractiveMotion className="w-full sm:w-auto">
          <Button
            className="w-full sm:w-auto"
            variant="outline"
            data-cal-namespace="quick-call"
            data-cal-link="avv210/quick-call"
            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
          >
            <CalendarDaysIcon aria-hidden="true" />
            Have a Quick Call
          </Button>
        </InteractiveMotion>
        <InteractiveMotion className="w-full sm:w-auto">
          <ResumeDownloadForm />
        </InteractiveMotion>
      </div>
    </div>
  );
}
