import { XIcon, ZoomInIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import styles from "@/components/catalog.module.css";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import authorization from "./evidence/authorization.png";
import availability from "./evidence/availability.png";
import diagnostics from "./evidence/diagnostics.png";
import dialog from "./evidence/dialog.png";
import message from "./evidence/message.png";
import paid from "./evidence/paid.png";
import pending from "./evidence/pending.png";
import receipt from "./evidence/receipt.png";
import repository from "./evidence/repository.png";

export type Exhibit = {
  image: StaticImageData;
  title: string;
  source: string;
  alt: string;
};

// Only import redacted excerpts. Thumbnails and expanded views use the same file.
export const exhibits = {
  pending: {
    image: pending,
    title: "Pending",
    source: "Slide 4",
    alt: "Booking history shows IDR 1 with the status Pending.",
  },
  receipt: {
    image: receipt,
    title: "Receipt",
    source: "Slide 4",
    alt: "The payment provider confirms a successful QRIS payment of IDR 1.",
  },
  paid: {
    image: paid,
    title: "Paid",
    source: "Report §3.1",
    alt: "The booking history now shows Dibayar (paid) beside IDR 1.",
  },
  availability: {
    image: availability,
    title: "Availability response",
    source: "Slide 5",
    alt: "The server returns an error with the message Room Full.",
  },
  diagnostics: {
    image: diagnostics,
    title: "Debug panel",
    source: "Slide 6",
    alt: "The debug panel lists 20 queries. Query text has been excluded.",
  },
  repository: {
    image: repository,
    title: "Repository access",
    source: "Report §3.1",
    alt: "The directory returned HTTP 403, but a Git metadata file returned HTTP 200. The host and application path are redacted.",
  },
  authorization: {
    image: authorization,
    title: "Access control summary",
    source: "Slide 12",
    alt: "Report excerpt attributing unauthorized administrator account creation to missing session validation.",
  },
  message: {
    image: message,
    title: "Rendered message",
    source: "Slide 14",
    alt: "The message field contains a blue link highlighted by the report author.",
  },
  dialog: {
    image: dialog,
    title: "Browser dialog",
    source: "Bug report",
    alt: "The dialog shows the session cookie name. The site and cookie value have been removed.",
  },
};

export function Evidence({ shots }: { shots: Exhibit[] }) {
  return (
    <div className={styles.gallery} data-count={shots.length}>
      {shots.map(({ image, title, source, alt }) => (
        <figure key={image.src} className={styles.shot}>
          <Dialog>
            <DialogTrigger aria-label={`Enlarge evidence: ${title}`}>
              <span className={styles.toolbar}>
                <span>{title}</span>
                <small>{source}</small>
                <ZoomInIcon size={15} aria-hidden="true" />
              </span>
              <span className={styles.frame}>
                <Image src={image} alt={alt} unoptimized />
              </span>
            </DialogTrigger>
            <DialogContent className="max-w-4xl gap-4 rounded-lg">
              <div className="flex items-center justify-between gap-3">
                <DialogTitle>{title}</DialogTitle>
                <DialogClose
                  aria-label="Close evidence"
                  className="grid size-11 place-items-center hover:text-highlight"
                >
                  <XIcon size={18} aria-hidden="true" />
                </DialogClose>
              </div>
              <div className="overflow-x-auto bg-muted/40">
                <Image
                  src={image}
                  alt={alt}
                  unoptimized
                  className="mx-auto h-auto w-full max-w-none"
                  style={{ minWidth: Math.min(image.width, 720) }}
                />
              </div>
              <DialogDescription>
                {source} · {alt}
              </DialogDescription>
            </DialogContent>
          </Dialog>
        </figure>
      ))}
    </div>
  );
}
