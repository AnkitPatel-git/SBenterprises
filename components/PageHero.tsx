import Image from "next/image";
import { Parallax } from "@/components/Parallax";
import { Reveal } from "@/components/Reveal";
import { RoadTrack } from "@/components/RoadTrack";
import type { MediaAsset } from "@/content/media";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image?: MediaAsset;
};

export function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="hero-panel">
      {image ? (
        <>
          <div className="hero-photo">
            <Image
              src={image.src}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="hero-overlay" />
        </>
      ) : (
        <>
          <Parallax className="hero-orb hero-orb-orange" speed={0.28} />
          <Parallax className="hero-orb hero-orb-gold" speed={-0.2} axis="x" />
        </>
      )}
      <div className="relative mx-auto max-w-6xl px-4 py-16 md:py-20">
        <Reveal>
          <p className="font-display text-sm tracking-[0.2em] text-gold uppercase">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl tracking-wide text-balance md:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-silver">{description}</p>
        </Reveal>
      </div>
      <RoadTrack />
    </section>
  );
}
