"use client";

import { ArrowUpIcon, DownloadIcon, RotateCcwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CardDesign } from "./card-design";
import { ArticleForm, TextFields } from "./card-form";
import { CardPreview } from "./card-preview";
import { CoverInput } from "./cover-input";
import styles from "./editor.module.css";
import { useCardEditor } from "./use-card-editor";
import { useCoverInput } from "./use-cover-input";

export default function SocialCardEditor() {
  const editor = useCardEditor();
  const dragging = useCoverInput(editor.cover.upload);
  return (
    <div className={styles.root}>
      {dragging && (
        <output className="pointer-events-none fixed inset-3 z-50 grid place-items-center border-2 border-dashed border-primary bg-background/95 font-heading">
          Drop an image to set the cover
        </output>
      )}
      <div className={styles.actions}>
        <Button
          type="button"
          variant="outline"
          onClick={editor.reset}
          disabled={editor.busy}
          aria-label="Reset editor"
          title="Reset editor"
        >
          <RotateCcwIcon size={16} aria-hidden="true" />
          <span>Reset</span>
        </Button>
        <Button onClick={editor.download} disabled={!editor.canDownload}>
          <DownloadIcon aria-hidden="true" /> Download PNG
        </Button>
      </div>

      <div className={styles.workspace} id="editor">
        <ArticleForm {...editor.link} />
        <CardPreview {...editor.preview} preferences={editor.preferences} />
        <div className={styles.editor}>
          <fieldset className="grid min-w-0 gap-4" disabled={editor.busy}>
            <TextFields {...editor.content} />
            <CoverInput {...editor.cover} />
          </fieldset>
          <CardDesign {...editor.preferences} />
          <Button variant="outline" className="min-[821px]:hidden" asChild>
            <a href="#preview">
              <ArrowUpIcon size={16} aria-hidden="true" />
              Back to preview
            </a>
          </Button>
          <p className="text-xs text-muted-foreground">
            Free to use. No account or credit card needed.
          </p>
        </div>
      </div>
    </div>
  );
}
