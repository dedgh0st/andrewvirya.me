import { ArrowLeftIcon } from "lucide-react";
import Link from "next/link";
import { H1 } from "@/components/typography";

export default function ToolHeading({ title }: { title: string }) {
  return (
    <header className="space-y-4">
      <Link
        href="/#tools"
        aria-label="Back to Tools"
        className="back-link text-[13px] text-muted-foreground"
      >
        <ArrowLeftIcon size={15} aria-hidden="true" /> Tools
      </Link>
      <H1>{title}</H1>
    </header>
  );
}
