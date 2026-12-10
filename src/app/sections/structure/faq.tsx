
import { useState } from "react";
import UseScrollReveal from "../designs/scroll-reveal";
import { motion, type Variants } from "motion/react";
import { ArrowRight, Check, Minus, Plus } from "lucide-react";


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




const FAQS = [
  {
    q: "What services does NexShine offer?",
    a: "NexShine provides custom website development, web applications, AI chatbots and assistants, SaaS development, mobile applications, UI/UX and graphic design, digital marketing and social media management.",
  },
  {
    q: "Do you build custom business websites?",
    a: "Yes. We design and develop responsive, professional websites tailored to your business goals, brand identity and customer needs.",
  },
  {
    q: "Can you develop custom web applications?",
    a: "Yes. We build custom web applications with frontend and backend functionality, database integrations and APIs based on your requirements.",
  },
  {
    q: "Do you develop AI chatbots and AI-powered applications?",
    a: "Yes. We develop AI chatbots, virtual assistants and AI-powered applications that can connect with business data, documents and existing systems.",
  },
  {
    q: "Can you build SaaS products from scratch?",
    a: "Yes. We can help transform your idea into a SaaS product, covering product planning, UI/UX design, development, integrations and deployment.",
  },
  {
    q: "Do you develop mobile applications?",
    a: "Yes. We offer mobile application development for businesses, with a focus on user experience, performance and platform requirements.",
  },
  {
    q: "Do you provide UI/UX and graphic design services?",
    a: "Yes. We create website and application interfaces, design systems, branding assets, marketing creatives and other visual design materials.",
  },
  {
    q: "Do you offer digital marketing services?",
    a: "Yes. Our digital marketing services can include SEO, social media advertising, Google Ads and online brand visibility strategies, depending on your requirements.",
  },
  {
    q: "Do you provide social media management?",
    a: "Yes. We help businesses manage their social media presence through content planning, poster design, video creation, editing and ongoing account management.",
  },
  {
    q: "Can you integrate third-party APIs and business tools?",
    a: "Yes. We can integrate APIs, payment services, CRM platforms, communication tools and other external services into websites and applications.",
  },
  {
    q: "How does your project development process work?",
    a: "We follow a structured process covering discovery, strategy, UI/UX design, development, testing, deployment and ongoing improvements.",
  },
  {
    q: "Do you provide support after project launch?",
    a: "Yes. Post-launch support, maintenance, performance improvements and additional feature development can be discussed based on your project requirements.",
  },
];


function FAQ() {
  const { ref, isInView } = UseScrollReveal();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-20 md:py-28 px-4" ref={ref}>
      <div className="max-w-[900px] mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="text-center mb-14"
        >
          <motion.span variants={revealUp} className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide section-badge font-mono-custom mb-4">
            FAQ
          </motion.span>
          <motion.h2 variants={revealUp} className="font-display font-bold text-white leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
            Common <span className="gradient-text">Questions.</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="space-y-3"
        >
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              variants={revealUp}
              className="rounded-xl overflow-hidden"
              style={{
                background: "rgba(19,21,43,0.7)",
                border: `1px solid ${open === i ? "rgba(143,139,255,0.35)" : "rgba(90,86,194,0.18)"}`,
                transition: "border-color 0.3s ease",
                backdropFilter: "blur(12px)",
              }}
            >
              <button
                className="w-full flex items-center justify-between px-5 py-4 text-left gap-4"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="font-display font-medium text-white text-sm leading-snug">{faq.q}</span>
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{
                    background: open === i ? "rgba(90,86,194,0.2)" : "rgba(90,86,194,0.08)",
                    border: "1px solid rgba(90,86,194,0.2)",
                  }}
                >
                  {open === i
                    ? <Minus className="w-3.5 h-3.5" style={{ color: "#8F8BFF" }} />
                    : <Plus className="w-3.5 h-3.5" style={{ color: "#8F8BFF" }} />
                  }
                </div>
              </button>
              <div
                style={{
                  maxHeight: open === i ? 300 : 0,
                  overflow: "hidden",
                  transition: "max-height 0.35s ease",
                }}
              >
                <p
                  className="px-5 pb-4 text-sm leading-relaxed"
                  style={{ color: "#B8B8D4" }}
                >
                  {faq.a}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


export default FAQ