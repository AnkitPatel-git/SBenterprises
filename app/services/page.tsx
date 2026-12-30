import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { media } from "@/content/media";
import { services } from "@/content/services";
import { ogImage, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Road transportation, full truck load, part load, commercial cargo, dedicated vehicles, and intercity movement from SB Enterprises.",
  alternates: { canonical: "/services/" },
  openGraph: {
    title: "Services | SB Enterprises",
    description:
      "Road transportation, full truck load, part load, commercial cargo, dedicated vehicles, and intercity movement from SB Enterprises.",
    url: "/services/",
    siteName: site.name,
    locale: "en_IN",
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Services | SB Enterprises",
    description:
      "Road transportation, full truck load, part load, commercial cargo, dedicated vehicles, and intercity movement from SB Enterprises.",
    images: [ogImage.url],
  },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Complete transport services"
        description="Flexible road transportation solutions shaped around cargo, route, and delivery requirements."
        image={media.heroConvoy}
      />
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={(index % 3) * 80}>
              <ServiceCard service={service} headingLevel="h2" />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
