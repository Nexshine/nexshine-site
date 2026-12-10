
 import { ArrowRight, Brain, Code2, Database, Layers, Lock, Network, Palette, Shield, Smartphone, Sparkles, TrendingUp, Workflow, Zap } from "lucide-react";
import { motion, type Variants } from "motion/react";
import UseScrollReveal from "../designs/scroll-reveal";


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


const BENEFITS = [
  { icon: Sparkles, label: "Pixel-perfect interfaces" },
  { icon: Code2, label: "Clean, scalable engineering" },
  { icon: Brain, label: "AI-first product thinking" },
  { icon: Zap, label: "Performance-focused development" },
  { icon: Lock, label: "Secure API integrations" },
  { icon: TrendingUp, label: "Business-focused solutions" },
  { icon: Smartphone, label: "Responsive across all devices" },
  { icon: Shield, label: "Long-term support & growth" },
];

function WhyChooseUs() {
  const { ref, isInView } = UseScrollReveal();

  return (
    <section className="py-20 md:py-28 px-4" ref={ref}>
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stagger}
            className="space-y-6"
          >
            <motion.span variants={revealUp} className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide section-badge font-mono-custom">
              Our Approach
            </motion.span>
            <motion.h2 variants={revealUp} className="font-display font-bold text-white leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
              Engineering Meets{" "}
              <span className="gradient-text">Intelligence.</span>
            </motion.h2>
            <motion.p variants={revealUp} style={{ color: "#B8B8D4" }} className="text-base leading-relaxed">
              We don't separate design, engineering and AI — we bring them together from day one. The result is digital products that are beautiful, technically sound and intelligently powered.
            </motion.p>
            <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {BENEFITS.map((b) => {
                const Icon = b.icon;
                return (
                  <motion.div
                    key={b.label}
                    variants={revealUp}
                    className="flex items-center gap-3"
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(90,86,194,0.14)", border: "1px solid rgba(90,86,194,0.2)" }}
                    >
                      <Icon className="w-4 h-4" style={{ color: "#8F8BFF" }} />
                    </div>
                    <span className="text-sm font-medium" style={{ color: "#E6E5FF" }}>{b.label}</span>
                  </motion.div>
                );
              })}
            </motion.div>
            <motion.div variants={revealUp}>
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm btn-secondary">
                Let's Build Together <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right: product architecture visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.75, delay: 0.3 }}
          >
            <div
              className="spatial-panel spatial-architecture relative rounded-2xl p-6 space-y-3"
              style={{
                background: "rgba(19,21,43,0.7)",
                border: "1px solid rgba(90,86,194,0.22)",
                backdropFilter: "blur(16px)",
              }}
            >
              <div className="font-mono-custom text-xs mb-4" style={{ color: "#8F8BFF" }}>// Product Architecture</div>
              {[
                { label: "User Interface", icon: Palette, pct: 95 },
                { label: "API Layer", icon: Network, pct: 88 },
                { label: "AI Engine", icon: Brain, pct: 92 },
                { label: "Data & Knowledge", icon: Database, pct: 85 },
                { label: "Automation", icon: Workflow, pct: 78 },
                { label: "Business Systems", icon: Layers, pct: 90 },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={item.label}>
                    <div className="flex items-center justify-between mb-1.5">
                      <div className="flex items-center gap-2">
                        <Icon className="w-3.5 h-3.5" style={{ color: "#5A56C2" }} />
                        <span className="font-mono-custom text-xs" style={{ color: "#B8B8D4" }}>{item.label}</span>
                      </div>
                      <span className="font-mono-custom text-[10px]" style={{ color: "#5A56C2" }}>{item.pct}%</span>
                    </div>
                    <div
                      className="h-1 rounded-full overflow-hidden"
                      style={{ background: "rgba(90,86,194,0.12)" }}
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, #5A56C2, #8F8BFF)`,
                          width: isInView ? `${item.pct}%` : "0%",
                        }}
                        transition={{ duration: 1, delay: 0.4 + i * 0.08, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}


export default WhyChooseUs