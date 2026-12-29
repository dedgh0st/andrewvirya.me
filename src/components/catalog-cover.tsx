import Image from "next/image";
import styles from "./catalog.module.css";

export default function Cover({
  slug,
  section = "writeups",
  eager = false,
}: {
  slug: string;
  section?: "labs" | "writeups";
  eager?: boolean;
}) {
  return (
    <div className={styles.cover}>
      <Image
        src={`/${section}/${slug}.png`}
        width={480}
        height={300}
        alt=""
        unoptimized
        loading={eager ? "eager" : "lazy"}
      />
    </div>
  );
}
