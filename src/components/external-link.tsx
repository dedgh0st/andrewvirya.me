import { ArrowUpRightIcon } from "lucide-react";
import type { ReactNode } from "react";

export default function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a
      className="outbound"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRightIcon size={14} aria-hidden="true" />
    </a>
  );
}
