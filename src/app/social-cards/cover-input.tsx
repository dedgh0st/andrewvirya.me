import { UploadIcon, XIcon } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import styles from "./editor.module.css";
import type { CardEditor } from "./use-card-editor";
import { fileTypes } from "./use-card-editor";
export function CoverInput({
  original,
  cover,
  changeCover,
  fit,
  setFit,
  upload,
  uploading,
  coverError,
}: CardEditor["cover"]) {
  const fileInput = useRef<HTMLInputElement>(null);
  return (
    <div>
      <div className="flex items-center justify-between">
        <label htmlFor="cover">Cover image</label>
        {original && cover !== original && (
          <Button
            variant="link"
            className="-mt-2 p-0 text-muted-foreground"
            type="button"
            onClick={() => changeCover(original)}
          >
            Restore original
          </Button>
        )}
      </div>
      <input
        hidden
        ref={fileInput}
        id="cover"
        type="file"
        accept={fileTypes.join(",")}
        onChange={(e) => {
          void upload(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <div className="flex items-center gap-2 max-[355px]:gap-1">
        <Button
          variant="outline"
          type="button"
          className="h-9 flex-1 border-dashed border-foreground/35 px-1.5 hover:border-primary sm:text-sm"
          onClick={() => fileInput.current?.click()}
        >
          <UploadIcon aria-hidden="true" size={16} />
          {uploading ? "Opening…" : cover ? "Replace cover" : "Upload cover"}
        </Button>
        {cover && (
          <>
            <div className="flex">
              <Button
                variant="outline"
                type="button"
                className={styles.fitOption}
                aria-pressed={fit}
                onClick={() => setFit(true)}
              >
                Fit
              </Button>
              <Button
                variant="outline"
                type="button"
                className={styles.fitOption}
                aria-pressed={!fit}
                onClick={() => setFit(false)}
              >
                Fill
              </Button>
            </div>
            <Button
              variant="outline"
              type="button"
              aria-label="Remove cover"
              size="icon"
              className="size-9 text-muted-foreground"
              onClick={() => changeCover(null)}
            >
              <XIcon aria-hidden="true" size={17} />
            </Button>
          </>
        )}
      </div>
      <output className={coverError ? styles.error : styles.note}>
        {coverError ||
          "Drop or paste an image anywhere. Up to 12 MB, kept on this device."}
      </output>
    </div>
  );
}
