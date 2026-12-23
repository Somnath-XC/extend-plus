import type { ReactNode } from "react";
import { Icon } from "@/shell/ui";
import type { Option } from "../types";

interface FieldProps {
  id: string;
  label: string;
  required?: boolean;
  /** Shows "(optional)" after the label */
  optional?: boolean;
  error?: string;
  hint?: string;
  /** Spans the full row of the form grid */
  full?: boolean;
  children: ReactNode;
}

/** Label, control and message, using the v2 `.field` / `.hint` styles. */
export function Field({ id, label, required, optional, error, hint, full, children }: FieldProps) {
  return (
    <div className="field" style={full ? { gridColumn: "1 / -1" } : undefined}>
      <label htmlFor={id}>
        {label}
        {required && <span className="ext-req" aria-hidden="true"> *</span>}
        {optional && <span className="opt"> (optional)</span>}
      </label>
      {children}
      {error ? (
        <span className="hint err" id={`${id}-msg`} role="alert">
          <Icon name="error" /> {error}
        </span>
      ) : (
        hint && <span className="hint" id={`${id}-msg`}>{hint}</span>
      )}
    </div>
  );
}

/** Shared a11y/state props for inputs inside a Field. */
export const controlProps = (id: string, error?: string, hasHint?: boolean) => ({
  id,
  name: id,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error || hasHint ? `${id}-msg` : undefined,
  className: `input ${error ? "err" : ""}`,
});

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  options: Option[];
  placeholder: string;
}

export function Select({ options, placeholder, className = "", ...rest }: SelectProps) {
  return (
    <select {...rest} className={`${className} ext-select`}>
      <option value="" disabled>
        {placeholder}
      </option>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
