"use client";

import { CheckIcon, LinkIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function CopyLink() {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(
        window.location.origin + window.location.pathname,
      );
      setCopied(true);
    } catch {
      toast.error(
        "Couldn’t copy the link. Copy the URL from your address bar.",
      );
    }
  }
  const Icon = copied ? CheckIcon : LinkIcon;
  return (
    <button type="button" onClick={copy} aria-live="polite">
      <Icon size={15} aria-hidden="true" />
      {copied ? "Copied" : "Copy link"}
    </button>
  );
}
