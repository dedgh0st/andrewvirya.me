"use client";
import Image from "next/image";
import { useState } from "react";

export default function ArticleCover({ src }: { src: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) return null;
  return (
    <span className="post-cover">
      <Image
        alt=""
        loading="eager"
        width={142}
        height={80}
        sizes="(max-width: 615px) 102px, (max-width: 740px) 116px, 142px"
        src={src}
        onError={() => setFailed(true)}
      />
    </span>
  );
}
