"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { CurrentNavLink } from "@/components/CurrentNavLink";
import { nav } from "@/lib/site";

export function MobileNav() {
  const pathname = usePathname();
  return <MobileNavPanel key={pathname} />;
}

function MobileNavPanel() {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <nav aria-label="Mobile" className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-silver px-3 text-sm font-semibold tracking-wide text-white"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open ? (
        <div
          id={panelId}
          className="absolute inset-x-0 top-full border-t border-white/10 bg-ink px-4 py-4 shadow-lg"
        >
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <CurrentNavLink
                  href={item.href}
                  className="block min-h-11 px-2 py-3 text-base text-white aria-[current=page]:text-gold"
                >
                  {item.label}
                </CurrentNavLink>
              </li>
            ))}
            <li>
              <Link
                href="/contact/"
                className="btn-primary mt-2"
              >
                Get a quote
              </Link>
            </li>
          </ul>
        </div>
      ) : null}
    </nav>
  );
}
