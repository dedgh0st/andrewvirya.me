import { ArrowLeftIcon, ShieldCheckIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function SafetyNote({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <aside
      aria-label="Lab safety disclaimer"
      className="flex items-start gap-2 border-l-2 border-primary bg-primary/5 p-4 text-sm"
    >
      <ShieldCheckIcon
        className="mt-0.5 size-4 shrink-0 text-primary dark:text-red-300"
        aria-hidden="true"
      />
      <div>
        <h2 className="font-heading font-semibold">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          {children}
        </p>
      </div>
    </aside>
  );
}

export function SimulationHeader({
  href,
  children,
  description,
}: {
  href: string;
  children?: ReactNode;
  description: string;
}) {
  return (
    <header className="relative z-10 flex min-h-[60px] flex-wrap items-center gap-x-6 gap-y-1 border-b bg-background px-4 py-2 font-sans text-sm text-foreground sm:px-6">
      <Link
        href={href}
        className="inline-flex min-h-11 items-center gap-2 text-primary underline underline-offset-4 dark:text-primary-foreground"
      >
        <ArrowLeftIcon size={16} aria-hidden="true" />
        Back to lab
      </Link>
      <div className="flex flex-wrap items-center gap-x-3 text-muted-foreground max-[700px]:order-last max-[700px]:basis-full max-[700px]:text-xs">
        <strong className="font-heading text-foreground">
          Educational simulation
        </strong>
        <span>{description}</span>
      </div>
      {children}
    </header>
  );
}
