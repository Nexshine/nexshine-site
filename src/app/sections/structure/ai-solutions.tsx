import { ArrowRight, BarChart3, Brain, Database, FileText, Globe, Network, Users, Zap } from "lucide-react";
import { motion, useInView, type Variants } from "motion/react";
import { useState } from "react";
import UseScrollReveal from "../designs/scroll-reveal";

const AI_NODES = [
  { label: "CRM", icon: Users, angle: 90 },
  { label: "Website", icon: Globe, angle: 30 },
  { label: "Database", icon: Database, angle: 330 },
  { label: "Documents", icon: FileText, angle: 270 },
  { label: "APIs", icon: Network, angle: 210 },
  { label: "Analytics", icon: BarChart3, angle: 150 },
];


const AI_SOLUTIONS = [
  {
    label: "AI Customer Support",
    desc: "Build AI customer support assistants that answer common questions, handle enquiries and escalate complex issues when human support is needed."
  },
  {
    label: "AI Sales Assistant",
    desc: "Use AI sales assistants to qualify leads, answer product questions, capture enquiries and help schedule meetings."
  },
  {
    label: "AI Knowledge Assistant",
    desc: "Create AI knowledge assistants that retrieve relevant answers from your business documents, internal wikis and knowledge bases."
  },
  {
    label: "AI Document Intelligence",
    desc: "Automate document processing with AI that extracts information, summarizes content and organizes important business data."
  },
  {
    label: "AI Data Analysis",
    desc: "Make business data easier to understand with AI-powered analysis, natural-language questions and useful insights."
  },
  {
    label: "AI Workflow Automation",
    desc: "Connect business applications and automate repetitive, multi-step workflows using AI-powered decision support."
  },
];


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


function AINodeGraph() {
  const [active, setActive] = useState<string | null>(null);
  const radius = 110;

  return (
    <div className="spatial-panel spatial-graph relative flex items-center justify-center" style={{ width: 320, height: 320 }}>
      {/* SVG connections */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
        style={{ overflow: "visible" }}
      >
        {AI_NODES.map((n) => {
          const rad = (n.angle * Math.PI) / 180;
          const x2 = 160 + radius * Math.cos(rad);
          const y2 = 160 - radius * Math.sin(rad);
          return (
            <g key={n.label}>
              <line
                x1={160} y1={160} x2={x2} y2={y2}
                stroke={active === n.label ? "rgba(143,139,255,0.6)" : "rgba(90,86,194,0.22)"}
                strokeWidth={active === n.label ? 1.5 : 1}
                strokeDasharray="4 4"
                style={{ transition: "stroke 0.3s ease" }}
              />
              <circle className="spatial-signal" cx={160} cy={160} r={1.7}
                style={{ "--dx": `${x2 - 160}px`, "--dy": `${y2 - 160}px`, "--delay": `${-n.angle / 80}s` } as React.CSSProperties}
              />
            </g>
          );
        })}
      </svg>

      {/* Center node */}
      <div
        className="relative flex flex-col items-center justify-center rounded-full z-10 node-active"
        style={{
          width: 90,
          height: 90,
          background: "linear-gradient(135deg, #5A56C2, #8F8BFF)",
          border: "2px solid rgba(255,255,255,0.15)",
          boxShadow: "0 0 40px rgba(90,86,194,0.5)",
        }}
      >
        <Brain className="w-6 h-6 text-white mb-1" />
        <span className="font-mono-custom text-[9px] text-white font-medium">AI Engine</span>
      </div>

      {/* Orbit nodes */}
      {AI_NODES.map((n) => {
        const Icon = n.icon;
        const rad = (n.angle * Math.PI) / 180;
        const x = 160 + radius * Math.cos(rad) - 28;
        const y = 160 - radius * Math.sin(rad) - 28;
        return (
          <div
            key={n.label}
            className="absolute flex flex-col items-center justify-center rounded-xl cursor-pointer z-10 transition-all duration-250"
            style={{
              left: x,
              top: y,
              width: 56,
              height: 56,
              background: active === n.label ? "rgba(90,86,194,0.35)" : "rgba(19,21,43,0.9)",
              border: `1px solid ${active === n.label ? "rgba(143,139,255,0.5)" : "rgba(90,86,194,0.25)"}`,
              backdropFilter: "blur(12px)",
              boxShadow: active === n.label ? "0 0 20px rgba(90,86,194,0.4)" : "none",
            }}
            onMouseEnter={() => setActive(n.label)}
            onMouseLeave={() => setActive(null)}
          >
            <Icon className="w-4 h-4 mb-0.5" style={{ color: active === n.label ? "#E6E5FF" : "#8F8BFF" }} />
            <span className="font-mono-custom text-[9px]" style={{ color: active === n.label ? "#fff" : "#B8B8D4" }}>
              {n.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function AISolutions() {
  const { ref, isInView } = UseScrollReveal();

  return (
    <section id="ai-solutions" className="py-20 md:py-28 px-4" ref={ref}>
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="text-center mb-16 max-w-3xl mx-auto"
        >
          <motion.span variants={revealUp} className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide section-badge font-mono-custom mb-4">
            AI Integration
          </motion.span>
          <motion.h2 variants={revealUp} className="font-display font-bold text-white mb-4 leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
            AI That Works{" "}
            <span className="gradient-text">Inside Your Business.</span>
          </motion.h2>
          <motion.p variants={revealUp} style={{ color: "#B8B8D4" }} className="text-base md:text-lg leading-relaxed">
            We connect AI to your existing systems — CRM, databases, documents, APIs — to create intelligent workflows that actually improve how your business operates.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Node graph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <AINodeGraph />
          </motion.div>

          {/* Solutions list */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stagger}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {AI_SOLUTIONS.map((s) => (
              <motion.div
                key={s.label}
                variants={revealUp}
                className="card-glass rounded-xl p-4 cursor-default"
              >
                <div className="flex items-start gap-2.5">
                  <div
                    className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0 mt-0.5"
                    style={{ background: "rgba(90,86,194,0.2)" }}
                  >
                    <Zap className="w-2.5 h-2.5" style={{ color: "#8F8BFF" }} />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-white text-sm mb-1">{s.label}</h4>
                    <p className="text-xs leading-relaxed" style={{ color: "#B8B8D4" }}>{s.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-center mt-12"
        >
          <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm btn-primary">
            Explore AI Solutions <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}


export default AISolutions