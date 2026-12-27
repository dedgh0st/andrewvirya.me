"use client";
import { AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface CompanyLogoProps {
  domain: string;
  name: string;
  className?: string;
}

export default function CompanyLogo({
  domain,
  name,
  className,
}: CompanyLogoProps) {
  const initials =
    name
      .match(/[A-Z0-9]/g)
      ?.slice(0, 3)
      .join("") || name.slice(0, 2);

  return (
    <>
      <AvatarImage
        src={`https://cdn.brandfetch.io/${domain}?c=1idRChWX_B1V_1cXxVw`}
        alt={`${name} logo`}
        className={className}
      />
      <AvatarFallback className="font-mono text-xs">{initials}</AvatarFallback>
    </>
  );
}
