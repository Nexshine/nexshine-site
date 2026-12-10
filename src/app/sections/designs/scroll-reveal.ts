// ─────────────────────────────────────────────
// SCROLL ANIMATION HOOK

import { useInView } from "motion/react";
import { useRef } from "react";

// ─────────────────────────────────────────────
function UseScrollReveal(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: threshold });
  return { ref, isInView };
}

export default UseScrollReveal