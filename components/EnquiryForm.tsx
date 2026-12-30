"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export function EnquiryForm() {
  const [status, setStatus] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const pickup = String(data.get("pickup") ?? "").trim();
    const delivery = String(data.get("delivery") ?? "").trim();
    const cargo = String(data.get("cargo") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Pickup: ${pickup}`,
      `Delivery: ${delivery}`,
      `Cargo: ${cargo}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Transport enquiry from ${name}`,
    )}&body=${encodeURIComponent(body)}`;
    setStatus("Your email app should open with the enquiry details.");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl border border-bronze/70 bg-card p-6 shadow-sm">
      <p className="text-sm text-bronze">Required fields are marked with an asterisk.</p>
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" name="name" autoComplete="name" required />
        <Field label="Email" name="email" type="email" autoComplete="email" required spellCheck={false} />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" required />
        <Field label="Cargo type" name="cargo" required />
        <Field label="Pickup location" name="pickup" required />
        <Field label="Delivery location" name="delivery" required />
      </div>
      <label className="grid gap-2 text-sm font-semibold text-ink">
        Shipment details
        <textarea
          name="message"
          rows={5}
          className="field-input min-h-32"
          placeholder="Weight or volume, preferred date, and any handling notes…"
        />
      </label>
      <button type="submit" className="btn-primary w-fit">
        Send enquiry
      </button>
      <p className="text-sm text-bronze" aria-live="polite">
        {status}
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
  required,
  spellCheck,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  required?: boolean;
  spellCheck?: boolean;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-ink">
      {required ? `${label} *` : label}
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        required={required}
        spellCheck={spellCheck}
        className="field-input"
      />
    </label>
  );
}
