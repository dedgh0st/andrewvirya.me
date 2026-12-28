import ExternalLink from "@/components/external-link";
import { SOCIALS } from "@/data/socials";

export default function Socials() {
  return (
    <div className="social-links" id="socials">
      {SOCIALS.map(({ href, label }) => (
        <ExternalLink key={href} href={href}>
          {label}
        </ExternalLink>
      ))}
    </div>
  );
}
