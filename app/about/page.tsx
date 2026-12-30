import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { media } from "@/content/media";
import { ogImage, reasons, site, solutions } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about SB Enterprises, a customer-focused transportation partner for Pan-India business cargo movement.",
  alternates: { canonical: "/about/" },
  openGraph: {
    title: "About | SB Enterprises",
    description:
      "Learn about SB Enterprises, a customer-focused transportation partner for Pan-India business cargo movement.",
    url: "/about/",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | SB Enterprises",
    description:
      "Learn about SB Enterprises, a customer-focused transportation partner for Pan-India business cargo movement.",
    images: [ogImage.url],
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Company overview"
        title="A customer-focused transportation partner"
        description="Dependable Pan-India road transportation for businesses, with careful coordination and clear communication."
        image={media.highwayTruck}
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-20">
        <Reveal from="left">
          <h2 className="font-display text-3xl tracking-wide">About SB Enterprises</h2>
          <p className="mt-4 leading-8 text-bronze">
            SB Enterprises is a transportation and logistics service provider focused on dependable
            Pan-India road transportation for businesses. We support full truck load and part load
            shipments with an emphasis on careful coordination, clear communication, and
            delivery-focused service.
          </p>
          <p className="mt-4 leading-8 text-bronze">
            We understand that transportation is a vital link in the supply chain. Our objective is
            to make the movement of commercial goods easier to plan and manage by understanding each
            shipment requirement and coordinating a suitable transport solution.
          </p>
          <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-3xl">
            <Image
              src={media.aboutTrailer.src}
              alt={media.aboutTrailer.alt}
              fill
              sizes="(max-width: 768px) 100vw, 60vw"
              className="object-cover"
            />
          </div>
        </Reveal>
        <Reveal from="right">
          <aside className="card-lift rounded-3xl border border-line bg-card p-6">
            <h2 className="font-display text-2xl tracking-wide">Company profile</h2>
            <p className="mt-3 leading-7 text-bronze">
              Download the SB Enterprises company profile for an overview of services, approach, and
              contact details.
            </p>
            <a href={site.profilePdf} className="btn-primary mt-5">
              Download PDF
            </a>
          </aside>
        </Reveal>
      </section>

      <section className="bg-white/80">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-16 md:grid-cols-3">
          {[
            {
              title: "Our vision",
              body: "To be a trusted transportation partner for businesses across India.",
            },
            {
              title: "Our mission",
              body: "To simplify goods transportation through responsive coordination and flexible solutions.",
            },
            {
              title: "Our approach",
              body: "Customer-first service, clear communication, and professional coordination.",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 90}>
              <article className="card-lift h-full rounded-3xl border border-line bg-card p-6">
                <h2 className="font-display text-2xl tracking-wide text-orange-deep">{item.title}</h2>
                <p className="mt-3 leading-7 text-bronze">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <Reveal>
          <h2 className="font-display text-3xl tracking-wide">Transportation solutions for business</h2>
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {solutions.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <article className="card-lift h-full rounded-3xl border-l-4 border-gold bg-card p-6">
                <h3 className="font-display text-2xl tracking-wide">{item.title}</h3>
                <p className="mt-3 leading-7 text-bronze">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-sm text-bronze">
          Cargo acceptance and any special handling requirements are reviewed individually before
          confirmation.
        </p>
      </section>

      <section className="hero-panel">
        <div className="relative mx-auto max-w-6xl px-4 py-16">
          <Reveal>
            <h2 className="font-display text-3xl tracking-wide">Why choose SB Enterprises?</h2>
          </Reveal>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 70}>
                <article className="h-full rounded-3xl border border-white/10 bg-white/5 p-5">
                  <h3 className="font-display text-xl tracking-wide text-gold">{reason.title}</h3>
                  <p className="mt-3 leading-7 text-silver">{reason.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <Link href="/contact/" className="btn-primary mt-10">
              Discuss a shipment
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
