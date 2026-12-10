


import UseScrollReveal from "../designs/scroll-reveal";
import { motion, type Variants } from "motion/react";
import { ArrowRight, PhoneCall, Sparkles} from "lucide-react";
import { SITE_CONFIG } from "@/app/config/site-config";





function CTA({
  onStartProject,
}: {
  onStartProject: () => void;
}) {
  const { ref, isInView } = UseScrollReveal();

  return (
    <section id="contact" className="py-20 md:py-28 px-4" ref={ref}>
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl overflow-hidden text-center px-6 py-16 md:py-20"
          style={{
            background: "linear-gradient(135deg, #13152b 0%, #1d1f45 40%, #1a1c38 100%)",
            border: "1px solid rgba(90,86,194,0.3)",
          }}
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(90,86,194,0.18) 0%, transparent 70%)",
            }}
          />

          {/* Particles */}
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 rounded-full pointer-events-none"
              style={{
                left: `${(i * 13 + 8) % 92}%`,
                bottom: "10%",
                background: "rgba(143,139,255,0.5)",
                animation: `particle-rise ${5 + (i % 4)}s ${i * 0.6}s ease-out infinite`,
              }}
            />
          ))}

          <div className="relative">
            <span
              className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide section-badge font-mono-custom mb-6"
            >
              <Sparkles className="w-3 h-3 mr-1.5" /> Ready to build?
            </span>

            <h2
              className="font-display font-bold text-white mb-5 leading-tight"
              style={{ fontSize: "clamp(2.2rem,5vw,3.8rem)" }}
            >
              Ready to Build Something{" "}
              <span className="gradient-text">Intelligent?</span>
            </h2>

            <p
              className="text-base md:text-lg leading-relaxed mb-8 max-w-xl mx-auto"
              style={{ color: "#B8B8D4" }}
            >
              Tell us what you're building. We'll help turn the idea into a digital product that works.
            </p>

            <div className="flex flex-wrap gap-4 justify-center">
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold btn-primary"
              >
                Start Your Project <ArrowRight className="w-4 h-4" />
              </button>
              <a
               href={SITE_CONFIG.contact.phoneLink}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold btn-secondary"
              >
                <PhoneCall className="w-4 h-4" /> Book a Free Consultation
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


export default CTA