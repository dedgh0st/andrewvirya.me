import { ImagesIcon, KeyRoundIcon } from "lucide-react";
import DirectoryLink from "@/components/directory-link";

const tools = [
  {
    href: "/social-cards",
    name: "Social Card Generator",
    icon: ImagesIcon,
    description:
      "Turn an article link or your own cover into an Instagram Story or post. No account or credit card needed.",
  },
  {
    href: "/password-tools",
    name: "Password Tools",
    icon: KeyRoundIcon,
    description:
      "Check for known password breaches or generate a password or passphrase in your browser.",
  },
];

export default function Tools() {
  return (
    <ul className="grid w-full gap-4">
      {tools.map(({ href, name, icon, description }) => (
        <li key={href}>
          <DirectoryLink
            href={href}
            title={name}
            icon={icon}
            description={description}
          />
        </li>
      ))}
    </ul>
  );
}
