import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { getService, services } from "@/content/services";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}/` },
    openGraph: {
      title: `${service.title} | SB Enterprises`,
      description: service.summary,
      url: `/services/${service.slug}/`,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [
        {
          url: service.image.src,
          width: service.image.width,
          height: service.image.height,
          alt: service.image.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | SB Enterprises`,
      description: service.summary,
      images: [service.image.src],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.summary}
        image={service.image}
      />
      <section className="mx-auto max-w-3xl px-4 py-16 md:py-20">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-line bg-card">
            <div className="relative aspect-[16/9]">
              <Image
                src={service.image.src}
                alt={service.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 48rem"
                className="object-cover"
              />
            </div>
            <div className="p-6 md:p-8">
            <p className="text-lg leading-8 text-bronze">{service.details}</p>
            <p className="mt-6 leading-7 text-bronze">
              Vehicle availability, route coverage, cargo acceptance, and transit timelines are confirmed
              at the time of enquiry.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn-primary">
                Enquire about this service
              </Link>
              <Link href="/services/" className="btn-ghost">
                All services
              </Link>
            </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
