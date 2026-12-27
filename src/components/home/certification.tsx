import { ArrowUpRightIcon } from "lucide-react";
import { CERTIFICATIONS } from "@/data/certifications";

export default function Certifications() {
  return (
    <ul className="grid w-full gap-4 text-sm">
      {CERTIFICATIONS.map(
        ({ name, href, issuedBy, issuedDate, credentialId }) => (
          <li
            key={href}
            className="border-l-2 border-muted-foreground pl-4 space-y-1"
          >
            <a
              className="inline-flex items-center gap-2 underline underline-offset-4"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {name}{" "}
              <ArrowUpRightIcon
                aria-hidden="true"
                className="size-3.5 shrink-0"
              />
            </a>
            <p className="text-muted-foreground">
              {issuedBy} · {issuedDate}
            </p>
            {credentialId && (
              <details className="text-xs text-muted-foreground">
                <summary className="w-fit cursor-pointer py-1 hover:text-foreground">
                  Credential ID<span className="sr-only"> for {name}</span>
                </summary>
                <code className="select-all break-all text-foreground">
                  {credentialId}
                </code>
              </details>
            )}
          </li>
        ),
      )}
    </ul>
  );
}
