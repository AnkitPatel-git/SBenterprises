"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion, subscribeScroll } from "@/lib/scroll";

export function Parallax({
  children,
  className = "",
  speed = 0.18,
  axis = "y",
}: {
  children?: ReactNode;
  className?: string;
  speed?: number;
  axis?: "x" | "y";
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;

    return subscribeScroll(() => {
      const rect = node.getBoundingClientRect();
      const view = window.innerHeight || 1;
      const progress = (view / 2 - (rect.top + rect.height / 2)) / view;
      const offset = progress * speed * 140;
      node.style.transform =
        axis === "x" ? `translate3d(${offset}px, 0, 0)` : `translate3d(0, ${offset}px, 0)`;
    });
  }, [axis, speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
