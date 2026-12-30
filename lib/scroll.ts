const subscribers = new Set<() => void>();
let listening = false;
let frame = 0;

function notify() {
  frame = 0;
  for (const subscriber of subscribers) subscriber();
}

function onScroll() {
  if (frame) return;
  frame = requestAnimationFrame(notify);
}

export function subscribeScroll(fn: () => void) {
  subscribers.add(fn);
  if (!listening) {
    listening = true;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }
  fn();
  return () => {
    subscribers.delete(fn);
    if (subscribers.size === 0) {
      listening = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
