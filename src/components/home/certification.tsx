import { ChevronDownIcon } from "lucide-react";
import ExternalLink from "@/components/external-link";
import { CERTIFICATIONS } from "@/data/certifications";
export default function Certifications() {
  return (
    <div className="cert-list">
      {CERTIFICATIONS.map(
        ({ name, href, issuedBy, issuedDate, credentialId }) => (
          <details key={href}>
            <summary>
              <span>{name}</span>
              <span className="issued">{issuedDate}</span>
              <ChevronDownIcon size={16} aria-hidden="true" />
            </summary>
            <div className="pb-3 text-[13px] text-muted-foreground">
              <p>{issuedBy}</p>
              {credentialId && (
                <p>
                  Credential ID{" "}
                  <code className="select-all break-all">{credentialId}</code>
                </p>
              )}
              <ExternalLink href={href}>View certificate</ExternalLink>
            </div>
          </details>
        ),
      )}
    </div>
  );
}
