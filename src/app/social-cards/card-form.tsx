import { ArrowRightIcon, Link2Icon, LoaderCircleIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import styles from "./editor.module.css";
import type { CardEditor } from "./use-card-editor";

export function ArticleForm({
  url,
  changeUrl,
  fetchLink,
  fetching,
  busy,
  linkError,
}: CardEditor["link"]) {
  return (
    <form
      className={styles.linkForm}
      onSubmit={(e) => {
        e.preventDefault();
        void fetchLink(url);
      }}
    >
      <label htmlFor="link">Article link</label>
      <div className={styles.urlRow}>
        <Link2Icon size={18} aria-hidden="true" />
        <Input
          type="text"
          inputMode="url"
          autoComplete="off"
          id="link"
          placeholder="Paste a public link…"
          value={url}
          disabled={busy}
          maxLength={4096}
          onChange={(e) => {
            changeUrl(e.target.value);
          }}
          onPaste={(e) => {
            if (e.clipboardData.files.length) return;
            const value = e.clipboardData.getData("text").trim();
            if (!value || value.length > 4096) return;
            e.preventDefault();
            changeUrl(value);
            void fetchLink(value);
          }}
          aria-invalid={Boolean(linkError)}
          aria-describedby="link-status"
        />
        <Button className="h-9 px-4 text-sm" type="submit" disabled={busy}>
          {fetching ? (
            <>
              <LoaderCircleIcon
                size={16}
                className="motion-safe:animate-spin"
                aria-hidden="true"
              />{" "}
              Fetching
            </>
          ) : (
            <>
              Fetch <ArrowRightIcon size={16} aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
      <output
        id="link-status"
        className={linkError ? styles.error : styles.note}
      >
        {linkError ||
          (fetching
            ? "Looking for the cover and article details…"
            : "Paste to fetch the cover, title and subtitle.")}
      </output>
    </form>
  );
}

export function TextFields({ text, edit }: CardEditor["content"]) {
  return (
    <>
      <div>
        <label htmlFor="title">Title</label>
        <textarea
          id="title"
          rows={2}
          maxLength={160}
          placeholder="Give your card a headline"
          value={text.title}
          onChange={(e) => edit("title", e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="subtitle">
          Subtitle <span>Optional</span>
        </label>
        <textarea
          id="subtitle"
          rows={2}
          maxLength={300}
          placeholder="Add a short description"
          value={text.subtitle}
          onChange={(e) => edit("subtitle", e.target.value)}
        />
      </div>
      <div className="grid grid-cols-2 gap-3 [&>div]:min-w-0">
        <div>
          <label htmlFor="source">Source</label>
          <Input
            id="source"
            placeholder="Medium"
            maxLength={60}
            value={text.source}
            onChange={(e) => edit("source", e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="author">Author</label>
          <Input
            id="author"
            placeholder="@handle"
            maxLength={70}
            value={text.author}
            onChange={(e) => edit("author", e.target.value)}
          />
        </div>
      </div>
    </>
  );
}
