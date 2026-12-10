import { motion, type Variants } from "motion/react";
import UseScrollReveal from "../designs/scroll-reveal";



const TECH_CATEGORIES = [
  {
    label: "AI & Machine Learning",
    desc: "AI integrations, intelligent assistants and automated workflows for modern business applications.",
    color: "#5A56C2",
    items: [
      "LLM Integration",
      "RAG Systems",
      "AI Agents",
      "Prompt Engineering",
      "Vector Search",
      "AI Automation",
      "Fine-tuning",
    ],
  },
  {
    label: "Development",
    desc: "Modern frontend and backend technologies for responsive websites and scalable applications.",
    color: "#7B78E0",
    items: [
      "React",
      "Next.js",
      "Node.js",
      "TypeScript",
      "REST APIs",
      "GraphQL",
      "PostgreSQL",
      "Cloud Services",
    ],
  },
  {
    label: "Design",
    desc: "User-focused interfaces, design systems and visual identities for digital products and brands.",
    color: "#8F8BFF",
    items: [
      "UI/UX Design",
      "Design Systems",
      "Branding",
      "Motion Design",
      "Figma",
      "Prototyping",
    ],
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

function Technology() {
  const { ref, isInView } = UseScrollReveal();

  return (
    <section className="py-20 md:py-28 px-4" ref={ref}>
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <motion.span variants={revealUp} className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide section-badge font-mono-custom mb-4">
            Technology
          </motion.span>
          <motion.h2 variants={revealUp} className="font-display font-bold text-white mb-4 leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
            Built With{" "}
            <span className="gradient-text">Modern Technology.</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {TECH_CATEGORIES.map((cat) => (
            <motion.div
              key={cat.label}
              variants={revealUp}
              className="card-glass rounded-2xl p-6"
            >
              <div className="flex items-center gap-2 mb-5">
                <div className="w-2 h-2 rounded-full" style={{ background: cat.color }} />
                <h3 className="font-display font-semibold text-white text-sm">{cat.label}</h3>

              </div>
              <p
                className="text-xs leading-relaxed mb-4"
                style={{ color: "#B8B8D4" }}
              >
                {cat.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg font-mono-custom text-xs cursor-default transition-all duration-200"
                    style={{
                      background: `rgba(${cat.color === "#5A56C2" ? "90,86,194" : cat.color === "#7B78E0" ? "123,120,224" : "143,139,255"},0.1)`,
                      border: `1px solid rgba(${cat.color === "#5A56C2" ? "90,86,194" : "143,139,255"},0.2)`,
                      color: "#B8B8D4",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLSpanElement).style.color = "#fff";
                      (e.currentTarget as HTMLSpanElement).style.borderColor = cat.color;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLSpanElement).style.color = "#B8B8D4";
                      (e.currentTarget as HTMLSpanElement).style.borderColor = `rgba(${cat.color === "#5A56C2" ? "90,86,194" : "143,139,255"},0.2)`;
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Technology