"use client";

import {
  ArrowDownIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  BadgeCheckIcon,
  BookOpenTextIcon,
  CalendarDaysIcon,
  CornerDownLeftIcon,
  DicesIcon,
  FlagIcon,
  MailIcon,
  SearchIcon,
  SunIcon,
} from "lucide-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  type KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { NAVIGATION, QUICK_CALL, TOOLS } from "@/data/navigations";

import { WRITEUPS } from "@/data/writeups";

const pages = [
  ...NAVIGATION.map(({ name, href, icon }) => ({
    name: name.replace(/^~?\//, ""),
    href,
    icon,
  })),
  ...TOOLS,
  ...WRITEUPS.map(({ slug, title }) => ({
    name: title,
    href: `/writeups/${slug}`,
    icon: BookOpenTextIcon,
  })),
  {
    name: "Generate a password",
    href: "/password-tools?tab=generate",
    icon: DicesIcon,
  },
  { name: "Certifications", href: "/#certifications", icon: BadgeCheckIcon },
  { name: "CTF profiles", href: "/#ctf", icon: FlagIcon },
  { name: "Book a call", href: QUICK_CALL, icon: CalendarDaysIcon },
  {
    name: "Send an email",
    href: "mailto:avv03@protonmail.com",
    icon: MailIcon,
  },
  { name: "Switch theme", href: "theme", icon: SunIcon },
].map((item) => ({
  ...item,
  keywords: TOOLS.some((t) => item.href.startsWith(t.href)) ? "tools" : "",
}));

export default function QuickNavigation({
  articles,
}: {
  articles: { title: string; url: string }[];
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const [shortcut, setShortcut] = useState("⌘ K");
  const section = useRef<string | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const entries = [
    ...pages,
    ...articles.map(({ title, url }) => ({
      name: title,
      href: url,
      icon: BookOpenTextIcon,
      keywords: "medium article writing",
    })),
  ];
  const matches = entries.filter(({ name, href, keywords }) =>
    [name, href, keywords]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );

  const show = useCallback((next: boolean) => {
    setOpen(next);
    setQuery("");
    setIndex(0);
  }, []);
  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut("Ctrl K");
    function hotkey(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        if (
          !open &&
          document.querySelector(
            'dialog[open], [role="dialog"][data-state="open"]',
          )
        )
          return;
        event.preventDefault();
        show(!open);
      }
    }
    window.addEventListener("keydown", hotkey);
    return () => window.removeEventListener("keydown", hotkey);
  }, [open, show]);

  function select(event: KeyboardEvent<HTMLInputElement>) {
    if (!matches.length || event.nativeEvent.isComposing) return;
    if (event.key === "Enter") {
      event.preventDefault();
      (list.current?.children[index] as HTMLElement)?.click();
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const next =
        (index + (event.key === "ArrowDown" ? 1 : -1) + matches.length) %
        matches.length;
      setIndex(next);
      list.current?.children[next]?.scrollIntoView({ block: "nearest" });
    }
  }

  return (
    <Dialog open={open} onOpenChange={show}>
      <DialogTrigger
        className="quick-trigger"
        aria-label="Quick navigation"
        aria-keyshortcuts="Meta+k Control+k"
      >
        <SearchIcon size={16} aria-hidden="true" />
        <kbd>{shortcut}</kbd>
      </DialogTrigger>
      <DialogContent
        aria-describedby={undefined}
        onCloseAutoFocus={(event) => {
          // Wait until the dialog releases its scroll lock before jumping
          // to an anchor on the current page.
          if (section.current === null) return;
          event.preventDefault();
          const id = section.current;
          section.current = null;
          if (window.location.hash !== `#${id}`) window.location.hash = id;
          document.getElementById(id)?.scrollIntoView();
        }}
        className="max-w-lg gap-0 rounded-lg bg-card p-0 sm:p-0"
      >
        <DialogTitle className="sr-only">Quick navigation</DialogTitle>
        <div className="flex h-14 items-center gap-3 border-b px-4 text-muted-foreground">
          <SearchIcon size={18} aria-hidden="true" />
          <input
            aria-label="Search pages, tools and articles"
            placeholder="Find a page, tool or article…"
            autoComplete="off"
            className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none"
            role="combobox"
            aria-expanded={true}
            aria-controls="quick-results"
            aria-activedescendant={
              matches[index] ? `result-${index}` : undefined
            }
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setIndex(0);
              list.current?.scrollTo(0, 0);
            }}
            onKeyDown={select}
          />
          <DialogClose
            aria-label="Close search"
            className="rounded-sm border px-1.5 py-1 text-xs"
          >
            esc
          </DialogClose>
        </div>
        <div
          id="quick-results"
          ref={list}
          role="listbox"
          aria-label="Results"
          className="quick-results"
        >
          {matches.map(({ name, href, icon: Icon }, i) => {
            const external = href.startsWith("https:");
            const content = (
              <>
                <Icon size={16} aria-hidden="true" />
                <span>{name}</span>
                {external ? (
                  <ArrowUpRightIcon size={14} aria-hidden="true" />
                ) : (
                  <CornerDownLeftIcon size={14} aria-hidden="true" />
                )}
              </>
            );
            const props = {
              role: "option",
              tabIndex: -1,
              "aria-selected": i === index,
              id: `result-${i}`,
              onPointerMove: () => setIndex(i),
            };
            if (href === "theme")
              return (
                <button
                  key={href}
                  type="button"
                  {...props}
                  onClick={() => {
                    setTheme(resolvedTheme === "dark" ? "light" : "dark");
                    show(false);
                  }}
                >
                  {content}
                </button>
              );
            return (
              <Link
                {...props}
                key={href}
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                prefetch={false}
                onClick={(event) => {
                  if (
                    window.location.pathname === "/" &&
                    href.startsWith("/#") &&
                    !event.metaKey &&
                    !event.ctrlKey &&
                    !event.shiftKey
                  ) {
                    event.preventDefault();
                    section.current = href.slice(2);
                  }
                  show(false);
                }}
              >
                {content}
              </Link>
            );
          })}
        </div>
        {!matches.length && (
          <p className="p-5 text-center text-muted-foreground">
            No matches. Try “Medium” or “Tools”.
          </p>
        )}
        <div className="flex items-center gap-1 border-t px-4 py-3 text-xs text-muted-foreground">
          <ArrowUpIcon size={13} />
          <ArrowDownIcon size={13} /> Navigate{" "}
          <CornerDownLeftIcon className="ml-4" size={13} /> Open
        </div>
      </DialogContent>
    </Dialog>
  );
}
