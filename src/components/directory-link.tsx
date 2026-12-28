import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

type Props = {
  icon: LucideIcon;
  href: string;
  title: string;
  description: string;
  category?: string;
  external?: boolean;
};
export default function DirectoryLink({
  icon: Icon,
  href,
  title,
  description,
  category,
  external = false,
}: Props) {
  const Arrow = external ? ArrowUpRightIcon : ArrowRightIcon;
  const Heading = category || external ? "h2" : "h3";
  return (
    <Link
      className="directory-link"
      href={href}
      aria-label={title}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
    >
      <Icon className="directory-icon" size={18} aria-hidden="true" />
      <div>
        <Heading>
          {title}
          <Arrow size={18} aria-hidden="true" />
        </Heading>
        {category && <p className="text-xs">{category}</p>}
        <p>{description}</p>
      </div>
    </Link>
  );
}
