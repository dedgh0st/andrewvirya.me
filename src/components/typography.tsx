import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function H1({ className, ...props }: ComponentProps<"h1">) {
  return <h1 className={cn("page-title", className)} {...props} />;
}

export function H2({ children, className, ...props }: ComponentProps<"h2">) {
  return (
    <h2 className={cn("section-title", className)} {...props}>
      <span aria-hidden="true">#</span>
      {children}
    </h2>
  );
}

export function P({ className, ...props }: ComponentProps<"p">) {
  return <p className={cn("text-sm leading-relaxed", className)} {...props} />;
}
