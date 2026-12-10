import { useState } from "react";
import UseScrollReveal from "../designs/scroll-reveal";
import { motion, type Variants } from "motion/react";
import { ArrowRight, Check } from "lucide-react";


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



const STAGES = [
  {
    n: "01", label: "Discover",
    desc: "We map your business goals, users, competitive landscape and AI opportunities before writing a line of code.",
    sub: ["Stakeholder workshops", "User research", "Technical audit", "Opportunity mapping"],
  },
  {
    n: "02", label: "Strategize",
    desc: "Define product architecture, AI integration points, technical roadmap and success metrics.",
    sub: ["Product roadmap", "AI architecture", "Tech stack selection", "Milestone planning"],
  },
  {
    n: "03", label: "Design",
    desc: "Create UX/UI systems, interaction patterns and visual identity that match your product positioning.",
    sub: ["Wireframes & flows", "Design system", "Interactive prototype", "Accessibility review"],
  },
  {
    n: "04", label: "Build",
    desc: "Develop the product, APIs, AI integrations and intelligent workflows with rigorous quality standards.",
    sub: ["Agile sprints", "AI integration", "API development", "Continuous testing"],
  },
  {
    n: "05", label: "Launch & Grow",
    desc: "Deploy, measure, optimise and continuously improve — we stay with you past the launch date.",
    sub: ["Production deploy", "Performance monitoring", "Iteration cycles", "Ongoing support"],
  },
];

function Process() {
  const { ref, isInView } = UseScrollReveal();
  const [active, setActive] = useState(0);

  return (
    <section id="process" className="py-20 md:py-28 px-4" ref={ref}>
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <motion.span variants={revealUp} className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide section-badge font-mono-custom mb-4">
            Process
          </motion.span>
          <motion.h2 variants={revealUp} className="font-display font-bold text-white mb-4 leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
            How We <span className="gradient-text">Build.</span>
          </motion.h2>

          <motion.p
            variants={revealUp}
            style={{ color: "#B8B8D4" }}
            className="text-base leading-relaxed"
          >
            Our web development and AI product development process
            takes your idea from initial discovery and strategy
            through UI/UX design, development, AI integration,
            testing and launch. Every stage is focused on building
            reliable digital products that support your business goals.
          </motion.p>

        </motion.div>

        {/* Stage selector — desktop horizontal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.25, duration: 0.6 }}
          className="spatial-timeline hidden md:flex items-center justify-between mb-8 relative"
        >
          {/* Track */}
          <div
            className="absolute top-5 left-0 right-0 h-px"
            style={{ background: "rgba(90,86,194,0.2)" }}
          />
          <motion.div
            className="absolute top-5 left-0 h-px"
            style={{
              background: "linear-gradient(90deg,#5A56C2,#8F8BFF)",
              width: `${(active / (STAGES.length - 1)) * 100}%`,
              transition: "width 0.5s ease",
            }}
          />
          {STAGES.map((s, i) => (
            <button
              key={s.n}
              onClick={() => setActive(i)}
              className="relative flex flex-col items-center gap-2 cursor-pointer"
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-mono-custom text-xs font-bold transition-all duration-300 z-10"
                style={{
                  background: i <= active ? "linear-gradient(135deg,#5A56C2,#8F8BFF)" : "rgba(19,21,43,0.9)",
                  border: `2px solid ${i <= active ? "#8F8BFF" : "rgba(90,86,194,0.3)"}`,
                  color: i <= active ? "#fff" : "#B8B8D4",
                  boxShadow: i === active ? "0 0 20px rgba(90,86,194,0.5)" : "none",
                }}
              >
                {s.n}
              </div>
              <span
                className="font-display font-semibold text-sm whitespace-nowrap"
                style={{ color: i === active ? "#fff" : "#B8B8D4" }}
              >
                {s.label}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Active stage detail — desktop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="hidden md:block"
        >
          <div
            key={active}
            className="spatial-card spatial-stage relative card-glass rounded-2xl p-8"
            style={{ animation: "none" }}
          >
            <div className="grid grid-cols-2 gap-10">
              <div>
                <div className="font-mono-custom text-xs mb-2" style={{ color: "#8F8BFF" }}>Stage {STAGES[active].n}</div>
                <h3 className="font-display font-bold text-white text-2xl mb-4">{STAGES[active].label}</h3>
                <p className="text-base leading-relaxed" style={{ color: "#B8B8D4" }}>{STAGES[active].desc}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {STAGES[active].sub.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 p-3 rounded-xl"
                    style={{ background: "rgba(90,86,194,0.08)", border: "1px solid rgba(90,86,194,0.15)" }}
                  >
                    <Check className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "#8F8BFF" }} />
                    <span className="text-sm" style={{ color: "#E6E5FF" }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Vertical stack — mobile */}
        <div className="md:hidden space-y-4">
          {STAGES.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.1 + 0.2 }}
              className="spatial-stage card-glass rounded-xl p-5"
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center font-mono-custom text-xs font-bold flex-shrink-0"
                  style={{ background: "linear-gradient(135deg,#5A56C2,#8F8BFF)", color: "#fff" }}
                >
                  {s.n}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-white text-base mb-1">{s.label}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#B8B8D4" }}>{s.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-10"
        >
          <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm btn-primary">
            Let's Build It <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}


export default Process