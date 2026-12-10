import { motion, type Variants } from "motion/react";

import {
  ArrowRight,
  Bot,
  Check,
  Shield,
  TrendingUp,
  Activity,
} from "lucide-react";

import { useEffect, useState } from "react";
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

const CHAT_MESSAGES = [
  { role: "user", text: "Summarise this month's sales performance." },
  {
    role: "ai",
    text: "Revenue increased 18% compared with last month — €142,000 total vs €120,000. Top performers: Enterprise tier (+32%) and SMB upsells (+24%). Churn dropped to 1.8%, the lowest since Q1.",
    cards: [
      { label: "+18%", sub: "Revenue", icon: TrendingUp },
      { label: "1.8%", sub: "Churn", icon: Shield },
      { label: "32%", sub: "Enterprise", icon: Activity },
    ],
  },
];

function ChatbotShowcase() {
  const { ref, isInView } = UseScrollReveal();
  const [step, setStep] = useState(0);
  const [aiText, setAiText] = useState("");
  const fullText = CHAT_MESSAGES[1].text;

  useEffect(() => {
    if (!isInView) return;
    let t: ReturnType<typeof setTimeout>;
    if (step === 0) {
      t = setTimeout(() => setStep(1), 1200);
    } else if (step === 1) {
      if (aiText.length < fullText.length) {
        t = setTimeout(() => setAiText(fullText.slice(0, aiText.length + 1)), 20);
      } else {
        t = setTimeout(() => setStep(2), 800);
      }
    }
    return () => clearTimeout(t);
  }, [step, aiText, fullText, isInView]);

  const badges = ["AI Agent", "Knowledge Base", "API", "Analytics", "Automation"];

  return (
    <section className="py-20 md:py-28 px-4" ref={ref}>
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stagger}
            className="space-y-6"
          >
            <motion.span variants={revealUp} className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide section-badge font-mono-custom">
              AI Showcase
            </motion.span>
            <motion.h2 variants={revealUp} className="font-display font-bold text-white leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
              More Than a{" "}
              <span className="gradient-text">Chatbot.</span>
            </motion.h2>

            <motion.p
              variants={revealUp}
              style={{ color: "#B8B8D4" }}
              className="text-base leading-relaxed"
            >
              NexShine develops AI chatbots and intelligent business
              assistants that connect with your data, documents, APIs
              and business tools. From automated customer support to
              AI-powered business workflows, we build assistants that
              help businesses work smarter.
            </motion.p>

            <motion.div variants={revealUp} className="space-y-3">
              {[
                "Connected to your real business data",
                "Executes actions across your tools and APIs",
                "Context-aware with memory and reasoning",
                "Fully customisable to your brand and workflows",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(90,86,194,0.2)" }}
                  >
                    <Check className="w-3 h-3" style={{ color: "#8F8BFF" }} />
                  </div>
                  <span className="text-sm" style={{ color: "#E6E5FF" }}>{item}</span>
                </div>
              ))}
            </motion.div>
            <motion.div variants={revealUp}>
              <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm btn-primary">
                Discuss Your AI Idea <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          {/* Chat interface */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <div
              className="spatial-panel spatial-chat relative rounded-2xl overflow-hidden"
              style={{
                background: "rgba(19,21,43,0.8)",
                border: "1px solid rgba(90,86,194,0.25)",
                backdropFilter: "blur(20px)",
                boxShadow: "0 24px 80px rgba(0,0,0,0.4)",
              }}
            >
              {/* Header */}
              <div
                className="flex items-center justify-between px-4 py-3"
                style={{ borderBottom: "1px solid rgba(90,86,194,0.15)" }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ background: "linear-gradient(135deg,#5A56C2,#8F8BFF)" }}
                  >
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-white text-xs">Business AI Assistant</div>
                    <div className="font-mono-custom text-[9px] text-green-400">● Online</div>
                  </div>
                </div>
                <div className="flex gap-3">
                  {badges.map((b) => (
                    <span
                      key={b}
                      className="hidden sm:block font-mono-custom text-[9px] px-2 py-0.5 rounded"
                      style={{
                        background: "rgba(90,86,194,0.12)",
                        border: "1px solid rgba(90,86,194,0.2)",
                        color: "#8F8BFF",
                      }}
                    >
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              {/* Messages */}
              <div className="p-4 space-y-4 min-h-[260px]">
                {/* User */}
                <div className="flex justify-end">
                  <div
                    className="max-w-[75%] px-3 py-2.5 rounded-xl text-sm text-white"
                    style={{ background: "linear-gradient(135deg,#5A56C2,#7B78E0)" }}
                  >
                    {CHAT_MESSAGES[0].text}
                  </div>
                </div>

                {/* AI */}
                {step >= 1 && (
                  <div className="flex items-start gap-2">
                    <div
                      className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(90,86,194,0.2)" }}
                    >
                      <Bot className="w-3.5 h-3.5" style={{ color: "#8F8BFF" }} />
                    </div>
                    <div className="flex-1 space-y-3">
                      <div
                        className="px-3 py-2.5 rounded-xl text-sm leading-relaxed"
                        style={{
                          background: "rgba(255,255,255,0.04)",
                          border: "1px solid rgba(90,86,194,0.12)",
                          color: "#E6E5FF",
                        }}
                      >
                        {aiText}
                        {step === 1 && aiText.length < fullText.length && (
                          <span
                            className="inline-block w-0.5 h-3.5 ml-0.5 align-middle"
                            style={{ background: "#8F8BFF", animation: "typing-dot 0.8s ease infinite" }}
                          />
                        )}
                      </div>
                      {step === 2 && (
                        <div className="flex gap-2">
                          {(CHAT_MESSAGES[1].cards ?? []).map((c) => {
                            const Icon = c.icon;
                            return (
                              <div
                                key={c.label}
                                className="flex-1 p-2.5 rounded-xl text-center"
                                style={{
                                  background: "rgba(90,86,194,0.1)",
                                  border: "1px solid rgba(90,86,194,0.2)",
                                }}
                              >
                                <Icon className="w-3.5 h-3.5 mx-auto mb-1" style={{ color: "#8F8BFF" }} />
                                <div className="font-display font-bold text-white text-sm">{c.label}</div>
                                <div className="font-mono-custom text-[9px]" style={{ color: "#B8B8D4" }}>{c.sub}</div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <div
                className="px-4 py-3"
                style={{ borderTop: "1px solid rgba(90,86,194,0.14)" }}
              >
                <div
                  className="flex items-center gap-2 px-3 py-2 rounded-xl"
                  style={{ background: "rgba(90,86,194,0.06)", border: "1px solid rgba(90,86,194,0.14)" }}
                >
                  <span className="flex-1 text-sm" style={{ color: "rgba(184,184,212,0.5)" }}>Ask anything…</span>
                  <ArrowRight className="w-4 h-4 flex-shrink-0" style={{ color: "#5A56C2" }} />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ChatbotShowcase