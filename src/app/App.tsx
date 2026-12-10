import { useState } from "react";
import { useSpatialPointer } from "./useSpatialPointer";
import {
  MessageCircle,
} from "lucide-react";
import ProjectInquiryModal from "./components/project-enquiry-modal";
import { SITE_CONFIG } from "./config/site-config";
import InteractiveBackground from "./sections/designs/interactice-background";
import Navigation from "./sections/structure/navigation";
import Hero from "./sections/structure/hero";
import Services from "./sections/structure/services";
import AISolutions from "./sections/structure/ai-solutions";
import ChatbotShowcase from "./sections/structure/chat-showcase";

import Technology from "./sections/structure/technology";

import Process from "./sections/structure/process";
import FAQ from "./sections/structure/faq";
import CTA from "./sections/structure/cta";
import Footer from "./sections/structure/footer";
import WhyChooseUs from "./sections/structure/why-choose-us";
import Portfolio from "./sections/structure/portfolio";


// ─────────────────────────────────────────────
// GLOBAL STYLES
// ─────────────────────────────────────────────
function GlobalStyles() {
  return (
    <style>{`
      *, *::before, *::after { box-sizing: border-box; }

      html { scroll-behavior: smooth; font-family: 'Inter', sans-serif; }

      .font-display { font-family: 'Outfit', sans-serif; }
      .font-mono-custom { font-family: 'JetBrains Mono', monospace; }

      @keyframes orb1 {
        0%,100% { transform: translate(0,0) scale(1); }
        33%      { transform: translate(80px,-60px) scale(1.12); }
        66%      { transform: translate(-50px,70px) scale(0.9); }
      }
      @keyframes orb2 {
        0%,100% { transform: translate(0,0) scale(1); }
        40%      { transform: translate(-70px,80px) scale(1.08); }
        75%      { transform: translate(60px,-30px) scale(0.92); }
      }
      @keyframes orb3 {
        0%,100% { transform: translate(0,0) scale(1); }
        50%      { transform: translate(40px,50px) scale(1.05); }
      }
      @keyframes float-y {
        0%,100% { transform: translateY(0px); }
        50%      { transform: translateY(-10px); }
      }
      @keyframes typing-dot {
        0%,80%,100% { transform: translateY(0); opacity: 0.3; }
        40%          { transform: translateY(-6px); opacity: 1; }
      }
      @keyframes scan-h {
        0%   { transform: translateX(-100%); opacity: 0; }
        10%  { opacity: 1; }
        90%  { opacity: 1; }
        100% { transform: translateX(100vw); opacity: 0; }
      }
      @keyframes particle-rise {
        0%   { transform: translateY(0) translateX(0) scale(0); opacity: 0; }
        15%  { opacity: 0.8; transform: scale(1); }
        85%  { opacity: 0.4; }
        100% { transform: translateY(-160px) translateX(20px) scale(0); opacity: 0; }
      }
      @keyframes wa-pulse {
        0%   { transform: scale(1); box-shadow: 0 0 0 0 rgba(37,211,102,0.6); }
        70%  { transform: scale(1.04); box-shadow: 0 0 0 14px rgba(37,211,102,0); }
        100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(37,211,102,0); }
      }
      @keyframes data-flow {
        0%   { stroke-dashoffset: 300; opacity: 0; }
        10%  { opacity: 1; }
        90%  { opacity: 1; }
        100% { stroke-dashoffset: 0; opacity: 0; }
      }
      @keyframes node-glow {
        0%,100% { box-shadow: 0 0 0 0 rgba(90,86,194,0.4); }
        50%      { box-shadow: 0 0 0 8px rgba(90,86,194,0); }
      }
      @keyframes gradient-xy {
        0%,100% { background-position: 0% 50%; }
        50%      { background-position: 100% 50%; }
      }
      @keyframes spin-slow {
        to { transform: rotate(360deg); }
      }

      .gradient-text {
        background: linear-gradient(120deg, #E6E5FF 0%, #8F8BFF 40%, #5A56C2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .gradient-text-warm {
        background: linear-gradient(120deg, #ffffff 0%, #C4C2FF 60%, #8F8BFF 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      .card-glass {
        background: rgba(19, 21, 43, 0.7);
        border: 1px solid rgba(90, 86, 194, 0.18);
        backdrop-filter: blur(16px);
        transition: border-color 0.3s ease, box-shadow 0.3s ease, transform 0.3s ease;
      }
      .card-glass:hover {
        border-color: rgba(143, 139, 255, 0.35);
        box-shadow: 0 0 40px rgba(90,86,194,0.12), 0 24px 64px rgba(0,0,0,0.4);
        transform: translateY(-4px);
      }
      .btn-primary {
        background: linear-gradient(135deg, #5A56C2 0%, #7B78E0 100%);
        border: 1px solid rgba(143,139,255,0.35);
        color: #fff;
        transition: all 0.25s ease;
      }
      .btn-primary:hover {
        background: linear-gradient(135deg, #6962d4 0%, #8F8BFF 100%);
        box-shadow: 0 0 32px rgba(90,86,194,0.5), 0 8px 24px rgba(0,0,0,0.3);
        transform: translateY(-1px);
      }
      .btn-secondary {
        background: rgba(90,86,194,0.08);
        border: 1px solid rgba(90,86,194,0.3);
        color: #E6E5FF;
        transition: all 0.25s ease;
      }
      .btn-secondary:hover {
        background: rgba(90,86,194,0.18);
        border-color: rgba(143,139,255,0.5);
        transform: translateY(-1px);
      }
      .section-badge {
        background: rgba(90,86,194,0.1);
        border: 1px solid rgba(90,86,194,0.25);
        color: #8F8BFF;
      }
      .node-active {
        animation: node-glow 2s ease infinite;
      }
      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-track { background: #0F1020; }
      ::-webkit-scrollbar-thumb { background: rgba(90,86,194,0.5); border-radius: 2px; }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: 0.01ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: 0.01ms !important;
        }
      }
    `}</style>
  );
}


// ─────────────────────────────────────────────
// FLOATING WHATSAPP
// ─────────────────────────────────────────────
function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip */}
      <div
        className="rounded-xl px-3 py-2 text-sm font-medium text-white max-w-[200px] text-center transition-all duration-300"
        style={{
          background: "rgba(19,21,43,0.95)",
          border: "1px solid rgba(90,86,194,0.3)",
          backdropFilter: "blur(16px)",
          opacity: showTooltip ? 1 : 0,
          transform: showTooltip ? "translateY(0)" : "translateY(8px)",
          pointerEvents: "none",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        }}
      >
        Have a project idea?{" "}
        <span style={{ color: "#8F8BFF" }}>Let's talk.</span>
      </div>

      {/* Button */}
      <a
        href={SITE_CONFIG.contact.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full flex items-center justify-center text-white"
        style={{
          background: "#25D366",
          boxShadow: "0 4px 20px rgba(37,211,102,0.4)",
          animation: "wa-pulse 2.5s ease-in-out infinite",
        }}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
      </a>
    </div>
  );
}

// ─────────────────────────────────────────────
// SECTION DIVIDER
// ─────────────────────────────────────────────
function Divider() {
  return (
    <div className="max-w-[1200px] mx-auto px-4">
      <div className="h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(90,86,194,0.2), transparent)" }} />
    </div>
  );
}

// ─────────────────────────────────────────────
// APP
// ─────────────────────────────────────────────
export default function App() {
  useSpatialPointer();

  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);

  const openProjectModal = () => setIsProjectModalOpen(true);
  const closeProjectModal = () => setIsProjectModalOpen(false);

  return (
    <div
      className="min-h-screen overflow-x-hidden relative"
      style={{
        background: "#0F1020",
        color: "#fff",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <GlobalStyles />
      <InteractiveBackground />

      <div className="relative z-10">
        <Navigation onStartProject={openProjectModal} />
        <Hero onStartProject={openProjectModal} />

        <Divider />
        <Services />
        <Divider />
        <AISolutions />
        <Divider />
        <ChatbotShowcase />
        <Divider />
        <WhyChooseUs />
        <Divider />
        <Technology />
        <Divider />
        <Portfolio />
        <Divider />
        <Process />
        <Divider />
        {/* <Testimonials /> */}
        <Divider />
        <FAQ />
        <CTA onStartProject={openProjectModal} />
        <Footer />
      </div>

      <FloatingWhatsApp />

      {isProjectModalOpen && (
        <ProjectInquiryModal onClose={closeProjectModal} />
      )}
    </div>
  );
}
