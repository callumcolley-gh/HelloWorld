import type { HTMLInputAutoCompleteAttribute, HTMLAttributes } from "react";
import { cx } from "@/lib/cx";

const controlClass =
  "w-full rounded-none border-0 border-b border-line bg-transparent px-0 py-3 text-base text-foreground placeholder:text-muted/70 transition-colors focus:border-foreground focus:outline-none aria-[invalid=true]:border-accent";

type FieldProps = {
  name: string;
  label: string;
  kind?: "text" | "email" | "url" | "textarea" | "select";
  /** Required for kind="select". */
  options?: readonly string[];
  placeholder?: string;
  hint?: string;
  error?: string;
  optional?: boolean;
  autoComplete?: HTMLInputAutoCompleteAttribute;
  inputMode?: HTMLAttributes<HTMLElement>["inputMode"];
  className?: string;
};

/** Labelled form control with hint and error messaging wired via aria-describedby. */
export function Field({
  name,
  label,
  kind = "text",
  options = [],
  placeholder,
  hint,
  error,
  optional = false,
  autoComplete,
  inputMode,
  className,
}: FieldProps) {
  const id = `contact-${name}`;
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  const a11y = {
    id,
    name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": [hintId, errorId].filter(Boolean).join(" ") || undefined,
    "aria-required": optional ? undefined : true,
  };

  return (
    <div className={cx("flex flex-col", className)}>
      <label htmlFor={id} className="text-sm text-muted">
        {label}
        {optional && <span className="ml-1.5 text-muted/70">(optional)</span>}
      </label>

      {kind === "textarea" ? (
        <textarea
          {...a11y}
          placeholder={placeholder}
          className={cx(controlClass, "min-h-40 resize-y")}
        />
      ) : kind === "select" ? (
        <select {...a11y} defaultValue="" className={cx(controlClass, "appearance-none")}>
          <option value="">{placeholder ?? "Select…"}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          {...a11y}
          type={kind}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
          className={controlClass}
        />
      )}

      {hint && (
        <p id={hintId} className="mt-2 text-sm text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-sm text-accent">
          {error}
        </p>
      )}
    </div>
  );
}
