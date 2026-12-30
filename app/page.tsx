import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { HeroSlideshow } from "@/components/HeroSlideshow";
import { Reveal } from "@/components/Reveal";
import { RoadTrack } from "@/components/RoadTrack";
import { ServiceCard } from "@/components/ServiceCard";
import { heroSlides, media } from "@/content/media";
import { services } from "@/content/services";
import { enquiryDetails, ogImage, processSteps, reasons, site, solutions } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} | Pan-India Road Transportation`,
    description: site.description,
    url: "/",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Pan-India Road Transportation`,
    description: site.description,
    images: [ogImage.url],
  },
};

const featuredServices = services.slice(0, 4);

export default function HomePage() {
  return (
    <>
      <section className="hero-panel">
        <HeroSlideshow slides={heroSlides} />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-[1.15fr_0.85fr] md:py-24">
          <Reveal from="left">
            <p className="font-display text-sm tracking-[0.22em] text-gold uppercase">
              Complete transportation & logistics solutions
            </p>
            <h1 className="mt-4 font-display text-4xl tracking-wide text-balance md:text-6xl">
              {site.tagline}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-silver">
              Pan-India road transportation for business cargo. Full truck load, part load, and
              commercial goods movement with careful coordination and clear communication.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn-primary">
                Request a quote
              </Link>
              <Link href="/services/" className="btn-secondary">
                View services
              </Link>
            </div>
          </Reveal>
          <Reveal from="right" delay={120}>
            <div className="relative mx-auto aspect-[4/3] w-full max-w-md overflow-hidden rounded-3xl border border-white/15 shadow-2xl">
              <Image
                src={media.fullTruckLoad.src}
                alt={media.fullTruckLoad.alt}
                fill
                sizes="(max-width: 768px) 100vw, 28rem"
                className="object-cover"
              />
            </div>
          </Reveal>
        </div>
        <RoadTrack />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <Reveal>
          <p className="font-display text-sm tracking-[0.2em] text-orange-deep uppercase">Our services</p>
          <h2 className="mt-2 font-display text-3xl tracking-wide md:text-4xl">
            Flexible road transport shaped around cargo, route, and delivery
          </h2>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featuredServices.map((service, index) => (
            <Reveal key={service.slug} delay={index * 80}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.slice(4).map((service, index) => (
            <Reveal key={service.slug} delay={index * 80}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <Link
            href="/services/"
            className="mt-8 inline-flex min-h-11 items-center font-semibold text-orange-deep hover:text-bronze"
          >
            See all services
          </Link>
        </Reveal>
      </section>

      <section className="bg-white/80">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-20">
          <Reveal from="left">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src={media.aboutTrailer.src}
                alt={media.aboutTrailer.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal from="right">
            <p className="font-display text-sm tracking-[0.2em] text-orange-deep uppercase">
              About SB Enterprises
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-wide md:text-4xl">Moving business forward</h2>
            <p className="mt-4 leading-8 text-bronze">
              SB Enterprises is a transportation and logistics service provider focused on dependable
              Pan-India road transportation for businesses. We support full truck load and part load
              shipments with careful coordination, clear communication, and delivery-focused service.
            </p>
            <p className="mt-4 leading-8 text-bronze">
              We understand that transportation is a vital link in the supply chain. Our objective is
              to make the movement of commercial goods easier to plan and manage.
            </p>
            <Link
              href="/about/"
              className="mt-6 inline-flex min-h-11 items-center font-semibold text-orange-deep hover:text-bronze"
            >
              Read about the company
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <Reveal>
          <p className="font-display text-sm tracking-[0.2em] text-orange-deep uppercase">
            What we offer
          </p>
          <h2 className="mt-2 font-display text-3xl tracking-wide md:text-4xl">
            Transportation solutions for business
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-bronze">
            We start by understanding the practical needs behind every shipment.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              href: "/services/full-truck-load/",
              image: media.fullTruckLoad,
              title: "Full Truck Load",
              body: "Dedicated vehicle solutions for shipments requiring the capacity of an entire truck.",
            },
            {
              href: "/services/part-load-ltl/",
              image: media.partLoad,
              title: "Part Load / LTL",
              body: "Flexible options for consignments that do not require a full vehicle.",
            },
            {
              href: "/services/business-logistics/",
              image: media.businessLogistics,
              title: "Business Logistics",
              body: "Transport planning and coordination to support business movement and distribution.",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <article className="card-lift overflow-hidden rounded-3xl border border-line bg-card">
                <div className="relative aspect-[16/10]">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl tracking-wide">{item.title}</h3>
                  <p className="mt-3 leading-7 text-bronze">{item.body}</p>
                  <Link
                    href={item.href}
                    className="mt-4 inline-flex min-h-11 items-center font-semibold text-orange-deep hover:text-bronze"
                  >
                    Read more about {item.title}
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white/80">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <Reveal>
            <p className="font-display text-sm tracking-[0.2em] text-orange-deep uppercase">
              Business solutions
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-wide md:text-4xl">
              Practical support for every shipment
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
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
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <Reveal>
          <p className="font-display text-sm tracking-[0.2em] text-orange-deep uppercase">
            Why choose SB Enterprises
          </p>
          <h2 className="mt-2 font-display text-3xl tracking-wide md:text-4xl">
            A professional service approach
          </h2>
          <p className="mt-4 max-w-3xl leading-8 text-bronze">
            Reliability, flexibility, and customer requirements guide every transport discussion.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason, index) => (
            <Reveal key={reason.title} delay={(index % 3) * 80}>
              <article className="card-lift h-full rounded-3xl border border-line bg-card p-6">
                <h3 className="font-display text-2xl tracking-wide">{reason.title}</h3>
                <p className="mt-3 leading-7 text-bronze">{reason.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-white/80">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <Reveal>
            <p className="font-display text-sm tracking-[0.2em] text-orange-deep uppercase">
              Shipment details
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-wide md:text-4xl">
              What to share for a transport enquiry
            </h2>
            <p className="mt-4 max-w-3xl leading-8 text-bronze">
              From enquiry to delivery, each movement begins with understanding the requirement.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {enquiryDetails.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <article className="card-lift h-full rounded-3xl border border-line bg-card p-5">
                  <h3 className="font-display text-2xl tracking-wide">{item.title}</h3>
                  <p className="mt-3 leading-7 text-bronze">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-sm text-bronze">
            Vehicle availability, route coverage, cargo acceptance, and transit timelines are
            confirmed at the time of enquiry.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <Reveal>
          <p className="font-display text-sm tracking-[0.2em] text-orange-deep uppercase">Our process</p>
          <h2 className="mt-2 font-display text-3xl tracking-wide md:text-4xl">
            From enquiry to delivery
          </h2>
        </Reveal>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {processSteps.map((step, index) => (
            <li key={step.number}>
              <Reveal delay={index * 90} className="h-full">
                <div className="card-lift h-full rounded-3xl border border-line bg-card p-5">
                  <p className="font-display text-3xl text-orange-deep">{step.number}</p>
                  <h3 className="mt-3 font-display text-2xl tracking-wide">{step.title}</h3>
                  <p className="mt-3 leading-7 text-bronze">{step.body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-white/80">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-20">
          <Reveal from="left">
            <p className="font-display text-sm tracking-[0.2em] text-orange-deep uppercase">
              Questions
            </p>
            <h2 className="mt-2 font-display text-3xl tracking-wide md:text-4xl">
              Common transport questions
            </h2>
            <p className="mt-4 leading-8 text-bronze">
              If you do not find the answer you need, contact SB Enterprises and share the shipment
              requirement.
            </p>
            <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-3xl md:block">
              <Image
                src={media.loadingDock.src}
                alt={media.loadingDock.alt}
                fill
                sizes="40vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal from="right">
            <FaqList />
          </Reveal>
        </div>
      </section>

      <section className="hero-panel">
        <div className="hero-photo">
          <Image
            src={media.highwayTruck.src}
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="hero-overlay" />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 md:flex-row md:items-center md:justify-between">
          <Reveal>
            <h2 className="font-display text-3xl tracking-wide">Let’s move business forward together</h2>
            <p className="mt-3 max-w-2xl leading-7 text-silver">
              Whether your business needs a full truck, a part-load movement, or coordinated
              transportation for commercial cargo, SB Enterprises welcomes the opportunity to
              understand your requirement and discuss a suitable solution.
            </p>
          </Reveal>
          <Reveal delay={100}>
            <Link href="/contact/" className="btn-primary">
              Contact SB Enterprises
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
