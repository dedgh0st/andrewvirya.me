import Link from "next/link";
import { H1 } from "@/components/typography";

export default function ToolHeading({ title }: { title: string }) {
  return (
    <header className="space-y-4">
      <Link
        href="/#tools"
        aria-label="Back to Tools"
        className="text-[13px] text-muted-foreground hover:text-highlight"
      >
        ← Tools
      </Link>
      <H1>{title}</H1>
    </header>
  );
}
