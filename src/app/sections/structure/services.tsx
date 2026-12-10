
import { Code2, LayoutDashboard, MessageSquare, Palette, Smartphone, Sparkles } from "lucide-react";
import { motion, useInView, type Variants } from "motion/react";
import UseScrollReveal from "../designs/scroll-reveal";


const SERVICES = [
  {
    n: "01",
    icon: Sparkles,
    title: "AI-Powered Web Application Development",
    desc: "Build intelligent web applications with AI integrations, automation and personalized experiences tailored to your business needs.",
    tags: ["React", "Next.js", "AI APIs"],
    featured: true,
  },
  {
    n: "02",
    icon: MessageSquare,
    title: "AI Chatbots & Assistants",
    desc: "Develop AI chatbots and virtual assistants that understand user questions, provide relevant answers and automate everyday tasks.",
    tags: ["NLP", "Context-Aware", "Integrations"],
    featured: true,
  },
  {
    n: "03",
    icon: Code2,
    title: "Custom Website & Web App Development",
    desc: "Create responsive business websites and custom web applications focused on performance, usability and long-term scalability.",
    tags: ["React", "Node.js", "TypeScript"],
    featured: false,
  },
  {
    n: "04",
    icon: LayoutDashboard,
    title: "SaaS & Digital Product Development",
    desc: "Turn your ideas into scalable software products, from MVP planning and development to production-ready applications.",
    tags: ["MVP", "SaaS", "Full-Stack"],
    featured: false,
  },
  {
    n: "05",
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Develop modern mobile applications with intuitive interfaces, reliable performance and experiences for iOS and Android.",
    tags: ["React Native", "iOS", "Android"],
    featured: false,
  },
  {
    n: "06",
    icon: Palette,
    title: "UI/UX & Graphic Design",
    desc: "Design user-friendly digital experiences, polished interfaces, visual identities and creative brand assets.",
    tags: ["Figma", "Design Systems", "Branding"],
    featured: false,
  },
  {
    n: "07",
    icon: Palette,
    title: "Digital Marketing",
    desc: "Improve your online visibility through digital marketing strategies, paid advertising and data-driven campaign optimization.",
    tags: ["Meta Ads", "Google Ads", "SEMrush"],
    featured: false,
  },
  {
    n: "08",
    icon: Palette,
    title: "Social Media Management",
    desc: "Build a consistent online presence through social media strategy, content creation, creative design and audience engagement.",
    tags: ["Meta Business Suite", "Content Strategy"],
    featured: false,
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



function Services() {
  const { ref, isInView } = UseScrollReveal();

  return (
    <section id="services" className="py-20 md:py-28 px-4" ref={ref}>
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="mb-14 max-w-2xl"
        >
          <motion.span variants={revealUp} className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide section-badge font-mono-custom mb-4">
            Capabilities
          </motion.span>
          <motion.h2 variants={revealUp} className="font-display font-bold text-white mb-4 leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
            What We Build
          </motion.h2>
          <motion.p variants={revealUp} style={{ color: "#B8B8D4" }} className="text-base md:text-lg leading-relaxed">
            End-to-end digital product development — from strategy and design through engineering and AI integration.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.n}
                variants={revealUp}
                className="spatial-card spatial-service card-glass rounded-2xl p-5 relative group cursor-default"
                style={s.featured ? { borderColor: "rgba(90,86,194,0.35)" } : {}}
              >
                {s.featured && (
                  <div
                    className="absolute top-3 right-3 w-1.5 h-1.5 rounded-full"
                    style={{ background: "#8F8BFF", boxShadow: "0 0 6px rgba(143,139,255,0.8)" }}
                  />
                )}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: s.featured
                      ? "linear-gradient(135deg, rgba(90,86,194,0.3), rgba(143,139,255,0.2))"
                      : "rgba(90,86,194,0.1)",
                    border: s.featured ? "1px solid rgba(143,139,255,0.3)" : "1px solid rgba(90,86,194,0.15)",
                  }}
                >
                  <Icon className="w-5 h-5" style={{ color: s.featured ? "#8F8BFF" : "#5A56C2" }} />
                </div>
                <div className="font-mono-custom text-xs mb-1.5" style={{ color: "#5A56C2" }}>{s.n}</div>
                <h3 className="font-display font-semibold text-white text-base mb-2 leading-snug group-hover:text-[#E6E5FF] transition-colors">{s.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: "#B8B8D4" }}>{s.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {s.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md font-mono-custom text-[10px]"
                      style={{
                        background: "rgba(90,86,194,0.1)",
                        border: "1px solid rgba(90,86,194,0.18)",
                        color: "#8F8BFF",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

export default Services