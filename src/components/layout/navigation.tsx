import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { NavigationProps } from "@/type/navigationProps";

const Navigation = ({ name, href }: NavigationProps) => {
  return (
    <Button
      asChild
      variant="link"
      className="m-0 justify-start p-0 text-left text-sm text-primary underline dark:text-primary-foreground"
    >
      <Link href={href || "/"}>{name || "Home"}</Link>
    </Button>
  );
};

export default Navigation;
