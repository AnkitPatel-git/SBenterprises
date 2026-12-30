import type { Metadata } from "next";
import Image from "next/image";
import { EnquiryForm } from "@/components/EnquiryForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { media } from "@/content/media";
import { ogImage, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact SB Enterprises for Pan-India road transportation, FTL, LTL, and commercial cargo enquiries.",
  alternates: { canonical: "/contact/" },
  openGraph: {
    title: "Contact | SB Enterprises",
    description:
      "Contact SB Enterprises for Pan-India road transportation, FTL, LTL, and commercial cargo enquiries.",
    url: "/contact/",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | SB Enterprises",
    description:
      "Contact SB Enterprises for Pan-India road transportation, FTL, LTL, and commercial cargo enquiries.",
    images: [ogImage.url],
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Share your shipment requirement"
        description="Send pickup and delivery locations, cargo type, approximate weight or volume, and preferred date."
        image={media.loadingDock}
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-[0.9fr_1.1fr] md:py-20">
        <Reveal from="left">
          <div className="overflow-hidden rounded-3xl border border-line bg-card">
            <div className="relative aspect-[16/10]">
              <Image
                src={media.pickupDelivery.src}
                alt={media.pickupDelivery.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="p-6">
            <h2 className="font-display text-3xl tracking-wide">Office details</h2>
            <address className="mt-5 space-y-4 not-italic leading-7 text-bronze">
              <p>{site.address}</p>
              <p>
                Phone:{" "}
                <a className="inline-flex min-h-6 items-center font-semibold text-ink hover:text-orange-deep" href={site.phoneHref}>
                  {site.phoneDisplay}
                </a>
              </p>
              <p>
                Email:{" "}
                <a className="inline-flex min-h-6 items-center font-semibold text-ink hover:text-orange-deep" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </p>
              <p>
                Website:{" "}
                <a className="inline-flex min-h-6 items-center font-semibold text-ink hover:text-orange-deep" href={site.url}>
                  sbenterprisess.com
                </a>
              </p>
            </address>
            <a
              href={site.mapsUrl}
              className="mt-6 inline-flex min-h-11 items-center font-semibold text-orange-deep hover:text-bronze"
            >
              Open in Google Maps
            </a>
            </div>
          </div>
        </Reveal>
        <Reveal from="right" delay={80}>
          <EnquiryForm />
        </Reveal>
      </section>
    </>
  );
}
