"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";
import { field, fieldLabel, btnPrimary } from "@/lib/ui";
import { WhatsAppGlyph } from "./Icons";

export type Field =
  | { name: string; label: string; type?: "text" | "email" | "tel"; required?: boolean; placeholder?: string; autoComplete?: string; half?: boolean }
  | { name: string; label: string; type: "select"; options: string[]; required?: boolean; half?: boolean }
  | { name: string; label: string; type: "textarea"; required?: boolean; placeholder?: string };

/**
 * Enquiry form that hands off to WhatsApp with every answer filled in.
 * TODO: when an email/CRM service is chosen, POST to an API route here as well.
 */
export default function EnquiryForm({
  id,
  subject,
  fields,
  submitLabel = "Send on WhatsApp",
  dark = false,
}: {
  id: string;
  subject: string;
  fields: Field[];
  submitLabel?: string;
  dark?: boolean;
}) {
  const [sent, setSent] = useState(false);

  const lbl = dark ? `${fieldLabel} text-white` : fieldLabel;
  const inp = dark ? `${field} border-white/10 bg-white/[0.06] text-white placeholder:text-white/40 focus:border-sun` : field;

  return (
    <form
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const lines = fields.map((f) => `${f.label}: ${String(data.get(f.name) || "-")}`);
        window.open(whatsappLink(`${subject}\n\n${lines.join("\n")}`), "_blank", "noopener,noreferrer");
        setSent(true);
      }}
    >
      {fields.map((f) => {
        const fid = `${id}-${f.name}`;
        const span = f.type === "textarea" || !("half" in f && f.half) ? "sm:col-span-2" : "";
        return (
          <div key={f.name} className={span}>
            <label htmlFor={fid} className={lbl}>
              {f.label}
              {f.required && <span className="text-sun-deep"> *</span>}
            </label>
            {f.type === "select" ? (
              <select id={fid} name={f.name} required={f.required} defaultValue="" className={`${inp} appearance-none`}>
                <option value="" disabled>Choose one</option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : f.type === "textarea" ? (
              <textarea id={fid} name={f.name} required={f.required} placeholder={f.placeholder} rows={4} className={`${inp} h-auto py-3`} />
            ) : (
              <input id={fid} name={f.name} type={f.type ?? "text"} required={f.required} placeholder={f.placeholder} autoComplete={f.autoComplete} className={inp} />
            )}
          </div>
        );
      })}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button type="submit" className={btnPrimary}>
          <WhatsAppGlyph width={20} height={20} /> {submitLabel}
        </button>
        <p role="status" className={`text-[13.5px] font-medium ${dark ? "text-white/60" : "text-muted"}`}>
          {sent ? "WhatsApp opened with your details. Just press send." : "We reply Monday–Friday, 8:30–17:00."}
        </p>
      </div>
    </form>
  );
}
