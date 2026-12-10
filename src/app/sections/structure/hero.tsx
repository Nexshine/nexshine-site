import { ArrowRight } from "lucide-react";
import UseScrollReveal from "../designs/scroll-reveal";
import HeroVisualization from "./hero-ai-visual";
import { motion, useInView, type Variants } from "motion/react";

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


function Hero({
  onStartProject,
}: {
  onStartProject: () => void;
}) {
  const { ref, isInView } = UseScrollReveal(0.05);

  return (
    <section
      ref={ref}
      className="relative pt-28 md:pt-36 pb-20 md:pb-28 px-4"
      style={{ minHeight: "100svh", display: "flex", alignItems: "center" }}
    >
      <div className="max-w-[1200px] mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          {/* Left */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stagger}
            className="space-y-6 md:space-y-8"
          >
            <motion.div variants={revealUp}>
              <span
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase section-badge font-mono-custom"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-green-400"
                  style={{ animation: "node-glow 2s ease infinite" }}
                />
                AI & Digital Product Studio
              </span>
            </motion.div>

            <motion.h1
              variants={revealUp}
              className="font-display font-bold leading-[1.08] tracking-tight"
              style={{ fontSize: "clamp(2.6rem, 5.5vw, 4.5rem)", color: "#fff" }}
            >
              Build Smarter{" "}
              <span className="gradient-text">Digital Products</span>{" "}
              With AI.
            </motion.h1>

            <motion.p
              variants={revealUp}
              className="text-base md:text-lg leading-relaxed max-w-lg"
              style={{ color: "#B8B8D4" }}
            >
              We design, build and scale high-performance websites, applications
              and AI-powered experiences that move businesses forward.
            </motion.p>

            <motion.div variants={revealUp} className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm btn-primary"
              >
                Start a Project <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="#work"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm btn-secondary"
              >
                View Our Work
              </a>
            </motion.div>

            <motion.div variants={revealUp} className="flex flex-wrap items-center gap-4 pt-2">
              {["Design", "Engineering", "Intelligence"].map((t, i) => (
                <div key={t} className="flex items-center gap-2">
                  {i > 0 && (
                    <div className="w-1 h-1 rounded-full" style={{ background: "#5A56C2" }} />
                  )}
                  <span className="font-mono-custom text-xs font-medium" style={{ color: "#8F8BFF" }}>
                    {t}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={revealUp}
              className="flex flex-wrap gap-2 pt-1"
            >
              {["From idea to production", "Built for performance", "AI-first thinking"].map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-lg text-xs"
                  style={{
                    background: "rgba(90,86,194,0.08)",
                    border: "1px solid rgba(90,86,194,0.18)",
                    color: "#B8B8D4",
                  }}
                >
                  {t}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — AI visualization */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex justify-center lg:justify-end"
            style={{ animation: isInView ? "float-y 6s ease-in-out infinite" : undefined }}
          >
            <HeroVisualization />
          </motion.div>
        </div>
      </div>
    </section>
  );
}


export default Hero