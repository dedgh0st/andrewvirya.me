"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAVIGATION, TOOLS } from "@/data/navigations";

export default function Navigation() {
  const pathname = usePathname();
  const [hash, setHash] = useState("");
  useEffect(() => {
    function update() {
      setHash(window.location.hash);
    }
    update();
    window.addEventListener("hashchange", update);
    window.addEventListener("popstate", update);
    return () => {
      window.removeEventListener("hashchange", update);
      window.removeEventListener("popstate", update);
    };
  }, []);
  let active = pathname;
  if (
    pathname === "/" &&
    ["#tools", "#writing", "#articles-media"].includes(hash)
  )
    active = hash === "#tools" ? "/#tools" : "/#writing";
  else if (pathname.startsWith("/labs/")) active = "/labs";
  else if (pathname.startsWith("/writeups/")) active = "/writeups";
  else if (TOOLS.some((tool) => tool.href === pathname)) active = "/#tools";

  return (
    <nav aria-label="Main navigation" className="site-nav">
      {NAVIGATION.map(({ name, href }) => (
        <Link
          href={href}
          key={href}
          aria-current={active === href ? "page" : undefined}
          onNavigate={() => setHash(href.slice(1))}
        >
          {name}
        </Link>
      ))}
    </nav>
  );
}
