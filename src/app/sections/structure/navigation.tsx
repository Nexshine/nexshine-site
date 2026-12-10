// ─────────────────────────────────────────────
// NAVIGATION

import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import Logo from "../../../../assets/logo/Name logo.svg"

// ─────────────────────────────────────────────
function Navigation({
  onStartProject,
}: {
  onStartProject: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "AI Solutions", href: "#ai-solutions" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <>
      <nav
        className="fixed top-3 left-1/2 z-50 w-[calc(100%-24px)] max-w-[1100px]"
        style={{ transform: "translateX(-50%)" }}
      >
        <div
          className="flex items-center justify-between px-4 md:px-6 py-3 rounded-2xl"
          style={{
            background: scrolled ? "rgba(15,16,32,0.94)" : "rgba(15,16,32,0.72)",
            backdropFilter: "blur(24px)",
            border: "1px solid rgba(90,86,194,0.22)",
            boxShadow: scrolled
              ? "0 8px 40px rgba(0,0,0,0.4), 0 0 0 0 rgba(90,86,194,0.15)"
              : "0 4px 24px rgba(0,0,0,0.2)",
            transition: "all 0.35s ease",
          }}
        >
          <a href="#" className="flex items-center gap-2.5 select-none">
            <img src={Logo} width={200} />
          </a>

          <div className="hidden md:flex items-center gap-0.5">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-3 py-1.5 rounded-xl text-sm font-medium transition-all duration-200 hover:text-white"
                style={{ color: "#B8B8D4" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "rgba(90,86,194,0.14)";
                  (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                  (e.currentTarget as HTMLAnchorElement).style.color = "#B8B8D4";
                }}
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onStartProject}
              className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold btn-primary"
            >
              Start a Project <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              className="md:hidden text-white p-1 rounded-lg"
              style={{ background: "rgba(90,86,194,0.12)" }}
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className="fixed inset-0 z-40 md:hidden flex flex-col items-center justify-center gap-8"
        style={{
          background: "rgba(15,16,32,0.97)",
          backdropFilter: "blur(24px)",
          opacity: open ? 1 : 0,
          pointerEvents: open ? "all" : "none",
          transition: "opacity 0.3s ease",
        }}
      >
        {links.map((l, i) => (
          <a
            key={l.label}
            href={l.href}
            className="font-display font-semibold text-3xl text-white"
            style={{
              opacity: open ? 1 : 0,
              transform: open ? "translateY(0)" : "translateY(20px)",
              transition: `opacity 0.3s ${i * 0.06}s ease, transform 0.3s ${i * 0.06}s ease`,
            }}
            onClick={() => setOpen(false)}
          >
            {l.label}
          </a>
        ))}
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            onStartProject();
          }}
          className="mt-4 flex items-center gap-2 px-8 py-3.5 rounded-2xl text-lg font-semibold btn-primary"
        >
          Start a Project <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </>
  );
}

export default Navigation