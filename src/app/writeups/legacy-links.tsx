"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { getWriteup } from "@/data/writeups";

// Earlier versions linked to each article with a hash on the index.
export default function LegacyLinks() {
  const router = useRouter();
  useEffect(() => {
    function openArticle() {
      const entry = getWriteup(window.location.hash.slice(1));
      if (entry) router.replace(`/writeups/${entry.slug}`);
    }
    openArticle();
    window.addEventListener("hashchange", openArticle);
    return () => window.removeEventListener("hashchange", openArticle);
  }, [router]);
  return null;
}
