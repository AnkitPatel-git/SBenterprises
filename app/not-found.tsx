import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you requested is not available.",
};

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20">
      <Reveal>
        <p className="font-display text-sm tracking-[0.2em] text-orange-deep uppercase">404</p>
        <h1 className="mt-3 font-display text-4xl tracking-wide">Page not found</h1>
        <p className="mt-4 leading-7 text-bronze">
          The page you requested is not available. Return home or contact SB Enterprises for transport
          enquiries.
        </p>
        <Link href="/" className="btn-primary mt-8">
          Back to home
        </Link>
      </Reveal>
    </section>
  );
}
