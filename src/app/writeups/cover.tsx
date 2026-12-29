import Image from "next/image";
import type { WriteupSlug } from "@/data/writeups";
import styles from "./writeups.module.css";

export default function Cover({
  slug,
  eager = false,
}: {
  slug: WriteupSlug;
  eager?: boolean;
}) {
  return (
    <div className={styles.cover}>
      <Image
        src={`/writeups/${slug}.png`}
        width={480}
        height={300}
        alt=""
        unoptimized
        loading={eager ? "eager" : "lazy"}
      />
    </div>
  );
}
