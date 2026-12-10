


import { useEffect, useState } from "react";
import { Star } from "lucide-react";

import UseScrollReveal from "../designs/scroll-reveal";
import { motion, type Variants } from "motion/react";


const revealUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] } },
};
const revealScale: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.65, ease: [0.25, 0.1, 0.25, 1] } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};


const TESTIMONIALS = [
  {
    text: "Working with this team transformed how we think about our digital product. They didn't just build what we asked for — they challenged our assumptions, introduced AI capabilities we hadn't considered and delivered something far beyond the original brief.",
    name: "Sarah Mitchell",
    role: "Chief Product Officer",
    company: "TechFlow Inc.",
    stars: 5,
  },
  {
    text: "The AI chatbot they built for our customer support has reduced ticket volume by over 40%. It handles complex queries, escalates intelligently and never feels like a bot to our customers.",
    name: "James Okafor",
    role: "Head of Customer Experience",
    company: "Nexus Commerce",
    stars: 5,
  },
  {
    text: "Rare combination of design quality and engineering depth. They took our SaaS idea from wireframes to production in 14 weeks, and the product has been stable and scalable from day one.",
    name: "Priya Sharma",
    role: "Founder",
    company: "DataPulse",
    stars: 5,
  },
];

function Testimonials() {
  const { ref, isInView } = UseScrollReveal();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const t = setInterval(() => setCurrent((i) => (i + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(t);
  }, [isInView]);

  return (
    <section className="py-20 md:py-28 px-4" ref={ref}>
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.span variants={revealUp} className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide section-badge font-mono-custom mb-4">
            Testimonials
          </motion.span>
          <motion.h2 variants={revealUp} className="font-display font-bold text-white leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
            What Clients <span className="gradient-text">Say.</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25 }}
        >
          {/* Featured */}
          <div
            key={current}
            className="rounded-2xl p-8 md:p-10 mb-6 relative overflow-hidden"
            style={{
              background: "rgba(19,21,43,0.8)",
              border: "1px solid rgba(90,86,194,0.25)",
              backdropFilter: "blur(16px)",
            }}
          >
            <div
              className="absolute top-0 left-0 w-64 h-64 rounded-full pointer-events-none"
              style={{
                background: "radial-gradient(circle, rgba(90,86,194,0.1) 0%, transparent 70%)",
                transform: "translate(-30%, -30%)",
              }}
            />
            <div className="flex gap-1 mb-6">
              {Array.from({ length: TESTIMONIALS[current].stars }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" style={{ color: "#F59E0B" }} />
              ))}
            </div>
            <blockquote
              className="font-display text-lg md:text-xl font-medium leading-relaxed text-white mb-6"
              style={{ maxWidth: "820px" }}
            >
              &ldquo;{TESTIMONIALS[current].text}&rdquo;
            </blockquote>
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-white"
                style={{ background: "linear-gradient(135deg,#5A56C2,#8F8BFF)" }}
              >
                {TESTIMONIALS[current].name[0]}
              </div>
              <div>
                <div className="font-display font-semibold text-white text-sm">{TESTIMONIALS[current].name}</div>
                <div className="font-mono-custom text-xs" style={{ color: "#B8B8D4" }}>
                  {TESTIMONIALS[current].role} · {TESTIMONIALS[current].company}
                </div>
              </div>
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mb-6">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? 24 : 8,
                  height: 8,
                  background: i === current ? "#5A56C2" : "rgba(90,86,194,0.3)",
                }}
              />
            ))}
          </div>

          {/* Mini cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setCurrent(i)}
                className="text-left card-glass rounded-xl p-4 transition-all duration-300"
                style={{
                  opacity: i === current ? 1 : 0.5,
                  borderColor: i === current ? "rgba(143,139,255,0.4)" : "rgba(90,86,194,0.18)",
                }}
              >
                <div className="flex gap-0.5 mb-2">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="w-3 h-3 fill-current" style={{ color: "#F59E0B" }} />
                  ))}
                </div>
                <p className="text-xs leading-relaxed mb-3 line-clamp-3" style={{ color: "#B8B8D4" }}>
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="font-display font-semibold text-white text-xs">{t.name}</div>
                <div className="font-mono-custom text-[10px]" style={{ color: "#8F8BFF" }}>{t.company}</div>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}


export default Testimonials