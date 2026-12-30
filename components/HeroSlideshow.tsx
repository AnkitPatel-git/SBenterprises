"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { MediaAsset } from "@/content/media";
import { prefersReducedMotion } from "@/lib/scroll";

const INTERVAL_MS = 5000;

export function HeroSlideshow({ slides }: { slides: readonly MediaAsset[] }) {
  const [index, setIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(mediaQuery.matches);
    syncMotion();
    mediaQuery.addEventListener("change", syncMotion);
    return () => mediaQuery.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (reduceMotion || prefersReducedMotion() || slides.length < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setIndex((current) => (current + 1) % slides.length);
    }, INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [reduceMotion, slides.length]);

  return (
    <>
      <div className="hero-photo" aria-hidden="true">
        {slides.map((slide, slideIndex) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt=""
            fill
            preload={slideIndex === 0}
            fetchPriority={slideIndex === 0 ? "high" : "low"}
            loading="eager"
            sizes="100vw"
            className={`hero-slide object-cover ${slideIndex === index ? "is-active" : ""}`}
          />
        ))}
      </div>
      <div className="hero-overlay" />
    </>
  );
}
