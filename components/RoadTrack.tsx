"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion, subscribeScroll } from "@/lib/scroll";

export function RoadTrack() {
  const dashesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = dashesRef.current;
    if (!node || prefersReducedMotion()) return;

    return subscribeScroll(() => {
      node.style.transform = `translate3d(${-(window.scrollY % 52)}px, 0, 0)`;
    });
  }, []);

  return (
    <div className="road-track" aria-hidden="true">
      <div ref={dashesRef} className="road-dashes" />
    </div>
  );
}
