// Form controls that already have the label, hint, error message and links between them that WCAG needs.
// Use these instead of writing a bare <input>.

import { useEffect, useRef, type ReactNode } from "react";
import type { FieldError } from "../types";
import { Icon } from "./Icon";

interface FieldProps {
  /** Also the `field` used in FieldError, so the error summary can move focus here. */
  id: string;
  label: ReactNode;
  /** true shows "(required)". Text shows that text instead, for example "choose one". */
  required?: boolean | string;
  hint?: ReactNode;
  error?: string;
  disabled?: boolean;
}

export function RequiredNote({ required }: { required?: boolean | string }) {
  if (!required) return null;
  return <> <span className="req">({required === true ? "required" : required})</span></>;
}

export function FieldErrorText({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return <p className="field-error" id={`${id}-error`}><Icon name="error" /><span>{error}</span></p>;
}

/** Links a control to its hint and error so a screen reader reads both. */
function describe({ id, hint, error }: Pick<FieldProps, "id" | "hint" | "error">) {
  const ids = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return { "aria-describedby": ids || undefined, "aria-invalid": error ? true : undefined };
}

function Field({ id, label, required, hint, error, children }: FieldProps & { children: ReactNode }) {
  return (
    <div className="form-group">
      <label htmlFor={id}>{label}<RequiredNote required={required} /></label>
      <FieldErrorText id={id} error={error} />
      {hint && <p className="hint" id={`${id}-hint`}>{hint}</p>}
      {children}
    </div>
  );
}

export function TextField({ value, onChange, type = "text", maxLength, width, ...field }: FieldProps & {
  value: string;
  onChange: (value: string) => void;
  type?: "text" | "search" | "email" | "url";
  maxLength?: number;
  width?: string;
}) {
  return (
    <Field {...field}>
      <input
        id={field.id} className="form-control" type={type} value={value} maxLength={maxLength} disabled={field.disabled}
        autoComplete="off" spellCheck={type === "text" ? undefined : false} style={width ? { maxWidth: width } : undefined}
        onChange={event => onChange(event.target.value)} {...describe(field)}
      />
    </Field>
  );
}

/** A large text box with a character count. */
export function TextAreaField({ value, onChange, maxLength, rows, hint, ...field }: FieldProps & {
  value: string;
  onChange: (value: string) => void;
  maxLength: number;
  rows: number;
}) {
  const fullHint = <>{hint}{hint && " "}Up to {maxLength} characters.</>;
  return (
    <Field {...field} hint={fullHint}>
      <textarea
        id={field.id} className="form-control" rows={rows} maxLength={maxLength} value={value} disabled={field.disabled}
        onChange={event => onChange(event.target.value)} {...describe({ ...field, hint: fullHint })}
      />
      <span className="counter" aria-hidden="true">{value.length} of {maxLength}</span>
    </Field>
  );
}

/** Pass the <option> elements as children. */
export function SelectField({ value, onChange, children, ...field }: FieldProps & {
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
}) {
  return (
    <Field {...field}>
      <select
        id={field.id} className="form-control" value={value} disabled={field.disabled}
        onChange={event => onChange(event.target.value)} {...describe(field)}
      >{children}</select>
    </Field>
  );
}

/** The browser's own date picker. Values are "YYYY-MM-DD", or null when empty. */
export function DateInput({ id, value, onChange, hint, error, disabled }: Omit<FieldProps, "label"> & {
  value: string | null;
  onChange: (value: string | null) => void;
}) {
  return (
    <input
      id={id} type="date" className="form-control date-input" value={value ?? ""} disabled={disabled}
      onChange={event => onChange(event.target.value || null)} {...describe({ id, hint, error })}
    />
  );
}

export function DateField({ value, onChange, ...field }: FieldProps & {
  value: string | null;
  onChange: (value: string | null) => void;
}) {
  return <Field {...field}><DateInput {...field} value={value} onChange={onChange} /></Field>;
}

export interface Choice<Value extends string> {
  value: Value;
  label: ReactNode;
  hint?: string;
  /** Extra fields shown under this choice while it is selected. */
  reveal?: ReactNode;
}

interface FieldGroupProps extends Omit<FieldProps, "disabled"> {
  hideLabel?: boolean;
  className?: string;
}

/** Several controls that answer one question, with the question above them. */
export function FieldGroup({ id, label, required, hint, error, hideLabel, className = "inner", children }: FieldGroupProps & {
  children: ReactNode;
}) {
  return (
    <fieldset className={className} aria-describedby={describe({ id, hint, error })["aria-describedby"]}>
      <legend className={hideLabel ? "sr-only" : undefined}>{label}<RequiredNote required={required} /></legend>
      <FieldErrorText id={id} error={error} />
      {hint && <p className="hint" id={`${id}-hint`}>{hint}</p>}
      {children}
    </fieldset>
  );
}

export function RadioGroup<Value extends string>({ value, onChange, choices, inline, disabled, ...group }: FieldGroupProps & {
  value: Value | null;
  onChange: (value: Value) => void;
  choices: Choice<Value>[];
  inline?: boolean;
  disabled?: boolean;
}) {
  const radios = choices.map(choice => (
    <RadioChoice
      key={choice.value} group={group.id} choice={choice} disabled={disabled}
      checked={value === choice.value} onSelect={() => onChange(choice.value)}
    />
  ));
  return <FieldGroup {...group}>{inline ? <div className="choices-inline">{radios}</div> : radios}</FieldGroup>;
}

function RadioChoice<Value extends string>({ group, choice, checked, disabled, onSelect }: {
  group: string;
  choice: Choice<Value>;
  checked: boolean;
  disabled?: boolean;
  onSelect: () => void;
}) {
  return (
    <>
      <label className="choice">
        <input type="radio" name={group} value={choice.value} checked={checked} disabled={disabled} onChange={onSelect} />
        <span>{choice.label}{choice.hint && <small>{choice.hint}</small>}</span>
      </label>
      {checked && choice.reveal && <div className="reveal">{choice.reveal}</div>}
    </>
  );
}

export const YES_NO: Choice<"yes" | "no">[] = [{ value: "yes", label: "Yes" }, { value: "no", label: "No" }];
export const toYesNo = (value: boolean | null) => (value === null ? null : value ? "yes" : "no");

export const errorFor = (errors: FieldError[], field: string) => errors.find(error => error.field === field)?.message;

function focusField(field: string) {
  const control = document.getElementById(field) ?? document.querySelector<HTMLElement>(`[name="${field}"]`);
  control?.focus();
  control?.scrollIntoView({ block: "center" });
}

/** Lists every problem at the top of the form. It takes focus each time the form is submitted with problems. */
export function ErrorSummary({ errors, title }: { errors: FieldError[]; title?: string }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => box.current?.focus(), [errors]);
  if (!errors.length) return null;
  return (
    <div className="error-summary" tabIndex={-1} role="alert" ref={box}>
      <h3>{title ?? `There ${errors.length === 1 ? "is 1 problem" : `are ${errors.length} problems`} to fix`}</h3>
      <ul>
        {errors.map(({ field, message }) => (
          <li key={field + message}>
            <a href={`#${field}`} onClick={event => { event.preventDefault(); focusField(field); }}>{message}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
