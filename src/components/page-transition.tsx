"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function PageTransition({ children }: { children: ReactNode }) {
  // Remount on route changes so cached pages don't retain tool inputs or IDs.
  // The entry animation itself runs in CSS, including on first paint.
  const pathname = usePathname();
  return (
    <div key={pathname} className="min-h-full flex-1">
      {children}
    </div>
  );
}
