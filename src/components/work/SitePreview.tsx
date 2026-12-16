"use client";

import { useEffect, useId, useRef, useState, type ReactNode, type Ref } from "react";
import { cx } from "@/lib/cx";

type Viewport = "desktop" | "mobile";

type SitePreviewProps = {
  title: string;
  url: string;
};

/**
 * In-page live preview: desktop / mobile / full screen, Shopify-theme-store style.
 * One iframe is resized so switching modes does not reload the site.
 */
export function SitePreview({ title, url }: SitePreviewProps) {
  const [viewport, setViewport] = useState<Viewport>("desktop");
  const [fullscreen, setFullscreen] = useState(false);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const labelId = useId();

  useEffect(() => {
    if (!fullscreen) return;

    lastFocus.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFullscreen(false);
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      lastFocus.current?.focus();
    };
  }, [fullscreen]);

  const toolbar = (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
      <div
        role="group"
        aria-labelledby={labelId}
        className="flex items-center gap-1 rounded-full border border-line p-1"
      >
        <span id={labelId} className="sr-only">
          Preview size
        </span>
        <ModeButton
          pressed={viewport === "desktop"}
          onClick={() => setViewport("desktop")}
          label="Desktop"
        >
          <DesktopIcon />
        </ModeButton>
        <ModeButton
          pressed={viewport === "mobile"}
          onClick={() => setViewport("mobile")}
          label="Mobile"
        >
          <PhoneIcon />
        </ModeButton>
        <ModeButton
          pressed={fullscreen}
          onClick={() => setFullscreen((value) => !value)}
          label={fullscreen ? "Exit full screen" : "Full screen"}
          buttonRef={fullscreen ? closeRef : undefined}
        >
          {fullscreen ? <CloseIcon /> : <ExpandIcon />}
        </ModeButton>
      </div>

      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm text-muted transition-colors hover:text-foreground"
      >
        Open in new tab
      </a>
    </div>
  );

  return (
    <div
      className={cx(
        "flex flex-col overflow-hidden border border-line bg-background",
        fullscreen && "fixed inset-0 z-[60] border-0",
      )}
    >
      {toolbar}

      <div
        className={cx(
          "flex flex-1 justify-center bg-line/80",
          fullscreen ? "overflow-auto p-4 md:p-8" : "p-4 md:p-8",
        )}
      >
        <div
          className={cx(
            "relative overflow-hidden bg-background shadow-[0_18px_50px_-20px_rgba(0,0,0,0.85)] ring-1 ring-foreground/10",
            viewport === "desktop" &&
              (fullscreen
                ? "h-full w-full min-h-[24rem]"
                : "aspect-[16/10] w-full"),
            viewport === "mobile" &&
              "w-full max-w-[390px] rounded-[1.25rem] p-1.5",
            viewport === "desktop" && "rounded-md",
          )}
        >
          {viewport === "mobile" && (
            <span
              aria-hidden="true"
              className="absolute top-2.5 left-1/2 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-background/80"
            />
          )}

          {status === "loading" && (
            <p className="absolute inset-0 z-10 flex items-center justify-center text-sm text-muted">
              Loading preview…
            </p>
          )}
          {status === "error" && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-6 text-center">
              <p className="text-sm text-muted">
                This site couldn&apos;t be shown here. It may be blocking embeds.
              </p>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground underline underline-offset-4 hover:text-accent"
              >
                Open {title} in a new tab
              </a>
            </div>
          )}

          <iframe
            title={`${title} live preview`}
            src={url}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            className={cx(
              "border-0 bg-foreground",
              viewport === "mobile"
                ? "aspect-[390/844] h-auto w-full rounded-[1rem]"
                : "h-full min-h-[22rem] w-full",
              status === "error" && "invisible",
            )}
            onLoad={() => setStatus("ready")}
            onError={() => setStatus("error")}
          />
        </div>
      </div>
    </div>
  );
}

function ModeButton({
  pressed,
  onClick,
  label,
  children,
  buttonRef,
}: {
  pressed: boolean;
  onClick: () => void;
  label: string;
  children: ReactNode;
  buttonRef?: Ref<HTMLButtonElement>;
}) {
  return (
    <button
      ref={buttonRef}
      type="button"
      aria-pressed={pressed}
      aria-label={label}
      title={label}
      onClick={onClick}
      className={cx(
        "flex size-9 items-center justify-center rounded-full transition-colors",
        pressed
          ? "bg-foreground text-background"
          : "text-muted hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

function DesktopIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4">
      <rect x="1.5" y="2.5" width="13" height="8.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 14.5h8M8 11v3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4">
      <rect x="4" y="1.5" width="8" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M7 12.5h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ExpandIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4">
      <path
        d="M9.5 2.5H13.5V6.5M13.5 2.5 9 7M6.5 13.5H2.5V9.5M2.5 13.5 7 9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="size-4">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
