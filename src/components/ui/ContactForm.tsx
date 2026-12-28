"use client";

import { useState, type FormEvent } from "react";
import { Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type Field =
  | { name: string; label: string; type: "text" | "email" | "tel" | "date" | "time" | "number"; required?: boolean; placeholder?: string; half?: boolean }
  | { name: string; label: string; type: "select"; options: string[]; required?: boolean; half?: boolean; defaultValue?: string }
  | { name: string; label: string; type: "textarea"; required?: boolean; placeholder?: string; rows?: number };

type Props = {
  fields: Field[];
  submitLabel?: string;
  successTitle?: string;
  successMessage?: string;
  className?: string;
  /** Classes shared by inputs, selects and textareas. */
  inputClassName?: string;
  labelClassName?: string;
  buttonClassName?: string;
  successClassName?: string;
  /** Visually hide labels (still read by screen readers). */
  hideLabels?: boolean;
};

const phoneOk = (v: string) => v.replace(/\D/g, "").length >= 10;
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/**
 * A fully working enquiry/booking form: client-side validation, inline errors,
 * submitting state and a confirmation screen. Wire `onSubmit` to an API or
 * Server Action when deploying for a real business.
 */
export function ContactForm({
  fields,
  submitLabel = "Send enquiry",
  successTitle = "Thank you!",
  successMessage = "We've received your request and will be in touch within one business day.",
  className,
  inputClassName,
  labelClassName,
  buttonClassName,
  successClassName,
  hideLabels = false,
}: Props) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  function validate(data: FormData) {
    const e: Record<string, string> = {};
    for (const f of fields) {
      const v = String(data.get(f.name) ?? "").trim();
      if (f.required && !v) e[f.name] = `${f.label} is required`;
      else if (v && f.type === "email" && !emailOk(v)) e[f.name] = "Enter a valid email address";
      else if (v && f.type === "tel" && !phoneOk(v)) e[f.name] = "Enter a valid phone number";
    }
    return e;
  }

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) return;
    setState("sending");
    await new Promise((r) => setTimeout(r, 900));
    setState("done");
  }

  return (
    <div className={cn("relative", className)}>
        {state === "done" ? (
          <div
            key="done"
            role="status"
            className={cn("ui-rise flex flex-col items-start gap-3 py-8", successClassName)}
          >
            <span className="grid size-12 place-items-center rounded-full bg-current/10">
              <Check className="size-6" aria-hidden />
            </span>
            <p className="text-2xl font-semibold">{successTitle}</p>
            <p className="opacity-75">{successMessage}</p>
            <button type="button" className="mt-2 text-sm underline underline-offset-4" onClick={() => setState("idle")}>
              Send another request
            </button>
          </div>
        ) : (
          <form key="form" noValidate onSubmit={onSubmit} className="grid grid-cols-2 gap-4">
            {fields.map((f) => {
              const id = `f-${f.name}`;
              const err = errors[f.name];
              const span = f.type !== "textarea" && f.half ? "col-span-2 sm:col-span-1" : "col-span-2";
              const common = {
                id,
                name: f.name,
                "aria-invalid": err ? true : undefined,
                "aria-describedby": err ? `${id}-err` : undefined,
                className: cn("w-full bg-transparent outline-none transition", inputClassName),
              };
              return (
                <div key={f.name} className={span}>
                  <label htmlFor={id} className={cn("mb-1.5 block text-sm", hideLabels && "sr-only", labelClassName)}>
                    {f.label}
                    {f.required && <span aria-hidden> *</span>}
                  </label>
                  {f.type === "textarea" ? (
                    <textarea {...common} rows={f.rows ?? 4} placeholder={f.placeholder} />
                  ) : f.type === "select" ? (
                    <select {...common} defaultValue={f.defaultValue ?? ""}>
                      <option value="" disabled>
                        Select {f.label.toLowerCase()}
                      </option>
                      {f.options.map((o) => (
                        <option key={o} value={o} className="text-black">
                          {o}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input {...common} type={f.type} placeholder={f.placeholder} />
                  )}
                  {err && (
                    <p id={`${id}-err`} className="mt-1 text-xs text-red-500">
                      {err}
                    </p>
                  )}
                </div>
              );
            })}
            <div className="col-span-2">
              <button type="submit" disabled={state === "sending"} className={cn("inline-flex items-center justify-center gap-2 disabled:opacity-70", buttonClassName)}>
                {state === "sending" && <Loader2 className="size-4 animate-spin" aria-hidden />}
                {state === "sending" ? "Sending…" : submitLabel}
              </button>
            </div>
          </form>
        )}
    </div>
  );
}
