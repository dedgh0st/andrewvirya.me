import Link from "next/link";
import { H1 } from "@/components/typography";

export default function ToolHeading({ title }: { title: string }) {
  return (
    <header className="space-y-2">
      <Link
        href="/#tools"
        aria-label="Back to Tools"
        className="text-sm text-primary underline underline-offset-4 dark:text-primary-foreground"
      >
        ← Tools
      </Link>
      <H1>{title}</H1>
    </header>
  );
}
