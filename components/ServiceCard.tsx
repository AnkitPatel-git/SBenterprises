import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/content/services";

export function ServiceCard({
  service,
  headingLevel = "h3",
}: {
  service: Service;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <article className="card-lift flex h-full flex-col overflow-hidden rounded-3xl border border-bronze/70 bg-card shadow-sm">
      <div className="relative aspect-[16/10] bg-ink">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="h-1.5 w-16 rounded-full bg-linear-to-r from-orange to-gold" aria-hidden="true" />
        <Heading className="mt-4 font-display text-2xl tracking-wide text-ink">{service.title}</Heading>
        <p className="mt-3 flex-1 leading-7 text-bronze">{service.summary}</p>
        <Link
          href={`/services/${service.slug}/`}
          className="mt-5 inline-flex min-h-11 items-center font-semibold text-orange-deep hover:text-bronze"
        >
          View {service.title}
        </Link>
      </div>
    </article>
  );
}
