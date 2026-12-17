import type { ReactNode } from "react";

/** Labelled form field with the label above and an inline error line. */
export function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="label mb-2 block text-text-muted">
        {label}
        {required && <span className="text-primary"> *</span>}
        {hint && <span className="ml-1 text-text-dim">({hint})</span>}
      </label>
      {children}
      {error && <p className="label mt-1.5 text-right text-red-600">{error}</p>}
    </div>
  );
}

export function inputClass(invalid: boolean) {
  return `w-full rounded border bg-transparent px-4 py-3 font-body text-ink placeholder:text-text-muted transition-colors duration-[400ms] ease-site focus:border-ink focus:outline-none ${
    invalid ? "border-red-500" : "border-divider"
  }`;
}
