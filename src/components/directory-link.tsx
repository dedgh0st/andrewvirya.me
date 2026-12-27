import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { P } from "@/components/typography";
import { Card, CardContent } from "@/components/ui/card";

type Props = {
  href: string;
  title: string;
  description: string;
  icon: LucideIcon;
  category?: string;
  external?: boolean;
};
export default function DirectoryLink({
  href,
  title,
  description,
  icon: Icon,
  category,
  external = false,
}: Props) {
  const Arrow = external ? ArrowUpRightIcon : ArrowRightIcon;
  const Heading = category || external ? "h2" : "h3";
  return (
    <Link
      href={href}
      aria-label={title}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
    >
      <Card className="py-0 group-hover:ring-foreground/30">
        <CardContent className="space-y-2 p-4">
          <div className="flex items-start justify-between gap-3">
            <Heading className="flex items-start gap-2 font-heading text-sm font-semibold underline underline-offset-4">
              <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {title}
            </Heading>
            <Arrow aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          </div>
          {category && (
            <p className="font-mono text-xs text-muted-foreground">
              {category}
            </p>
          )}
          <P className="text-muted-foreground">{description}</P>
        </CardContent>
      </Card>
    </Link>
  );
}
