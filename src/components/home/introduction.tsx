import {
  ArrowRightIcon,
  BugIcon,
  CrosshairIcon,
  RadarIcon,
} from "lucide-react";
import Link from "next/link";
import InteractiveMotion from "@/components/interactive-motion";
import { P } from "@/components/typography";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
export default function Introduction() {
  return (
    <>
      <div className="flex flex-col gap-1 items-start">
        <P>I break systems legally for a living.</P>
        <P>An offensive security practitioner with a defensive mindset.</P>
        <P>
          Outside of work, I sharpen my skills through CTF challenges, security
          research, and professional certifications.
        </P>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge variant="outline">
          <BugIcon aria-hidden="true" />
          Web App Security
        </Badge>
        <Badge variant="outline">
          <RadarIcon aria-hidden="true" />
          Vulnerability Assessment
        </Badge>
        <Badge variant="outline">
          <CrosshairIcon aria-hidden="true" />
          Penetration Testing
        </Badge>
      </div>
      <div className="flex w-full flex-col items-stretch gap-4 sm:w-auto sm:flex-row sm:items-center sm:justify-center">
        <InteractiveMotion className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto" variant="outline" asChild>
            <Link href="/who-am-i">
              More About Me
              <ArrowRightIcon />
            </Link>
          </Button>
        </InteractiveMotion>
      </div>
    </>
  );
}
