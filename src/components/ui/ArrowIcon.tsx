import { cx } from "@/lib/cx";

export type ArrowDirection = "right" | "down" | "left";

type ArrowIconProps = {
  direction?: ArrowDirection;
  className?: string;
};

/** Small inline arrow used in links and CTAs. Decorative; hidden from assistive tech. */
export function ArrowIcon({ direction = "right", className }: ArrowIconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cx(
        "size-[1em] shrink-0",
        direction === "down" && "rotate-90",
        direction === "left" && "rotate-180",
        className,
      )}
    >
      <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}
