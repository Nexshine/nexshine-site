import Where2studyCover from "../../../../assets/projects/where2studyCover.webp"
import KrishsenTechCover from "../../../../assets/projects/krishsenTechCover.webp"
import UseScrollReveal from "../designs/scroll-reveal";
import { useState } from "react";
import { motion, type Variants } from "motion/react";
import { ArrowRight } from "lucide-react";

const PROJECTS = [

  {
    title: "Where2Study",
    category: "Web Application",
    desc: "A web application designed to help students explore study opportunities through a dedicated digital platform.",
    image: Where2studyCover,
    url: "https://www.where2study.in/",
    accent: "#8F8BFF",
    tags: ["Next.js", "TypeScript", "Strapi"],
  },
  {
    title: "Krishen Tech",
    category: "Business Website",
    desc: "A professional corporate website for an IT infrastructure and network security solutions provider, showcasing its services and business capabilities.",
    image: KrishsenTechCover,
    url: "https://krishsentech.in/",
    accent: "#5A56C2",
    tags: ["Web Development", "UI/UX", "Responsive"],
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



function Portfolio() {
  const { ref, isInView } = UseScrollReveal();
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="work" className="py-20 md:py-28 px-4" ref={ref}>
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <motion.span variants={revealUp} className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wide section-badge font-mono-custom mb-4">
              Portfolio
            </motion.span>
            <motion.h2 variants={revealUp} className="font-display font-bold text-white leading-tight" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>
              Selected <span className="gradient-text">Work.</span>
            </motion.h2>
          </div>
          {/* <motion.a
            variants={revealUp}
            href="#contact"
            className="inline-flex items-center gap-2 text-sm font-medium"
            style={{ color: "#8F8BFF" }}
          >
            View all case studies <ChevronRight className="w-4 h-4" />
          </motion.a> */}
        </motion.div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
        >
          {PROJECTS.map((p) => (
            <motion.div
              key={p.title}
              variants={revealScale}
              className="spatial-card spatial-project relative rounded-2xl overflow-hidden cursor-pointer group"
              style={{
                border: "1px solid rgba(90,86,194,0.2)",
                transition: "border-color 0.3s ease, transform 0.3s ease",
              }}
              onMouseEnter={() => setHovered(p.title)}
              onMouseLeave={() => setHovered(null)}
            >

              {/* Actual Website Cover */}
              <div className="relative h-52 md:h-64 overflow-hidden bg-[#13152B]">

                {/* Website Screenshot */}
                <img
                  src={p.image}
                  alt={`${p.title} website homepage screenshot`}
                  loading="lazy"
                  decoding="async"
                  className="
    w-full h-full
    object-cover object-top
    transition-transform duration-700 ease-out
    group-hover:scale-105
  "
                />
                {/* Image Overlay */}
                <div className="
    absolute inset-0
    bg-gradient-to-t
    from-[#0F1020]/40
    via-transparent
    to-transparent
    pointer-events-none
  " />

                {/* Hover Overlay */}
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-all duration-300"
                  style={{
                    background: hovered === p.title
                      ? "rgba(15,16,32,0.88)"
                      : "rgba(15,16,32,0)",
                    opacity: hovered === p.title ? 1 : 0,
                  }}
                >
                  <div
                    className="font-mono-custom text-xs mb-2"
                    style={{ color: "#8F8BFF" }}
                  >
                    {p.category}
                  </div>

                  <h3 className="font-display font-bold text-white text-xl mb-2">
                    {p.title}
                  </h3>

                  <p className="text-sm leading-relaxed mb-4" style={{ color: "#B8B8D4" }}>
                    {p.desc}
                  </p>

                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${p.title} website`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold"
                    style={{ color: "#8F8BFF" }}
                  >
                    Visit Website
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>


              {/* Card footer */}
              <div
                className="px-5 py-4 flex items-center justify-between"
                style={{ background: "rgba(19,21,43,0.9)", borderTop: "1px solid rgba(90,86,194,0.14)" }}
              >
                <div>
                  <div className="font-display font-semibold text-white text-sm">{p.title}</div>
                  <div className="font-mono-custom text-xs mt-0.5" style={{ color: "#8F8BFF" }}>{p.category}</div>
                </div>
                <div className="flex gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 rounded-md font-mono-custom text-[10px]"
                      style={{ background: "rgba(90,86,194,0.1)", border: "1px solid rgba(90,86,194,0.18)", color: "#B8B8D4" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Portfolio