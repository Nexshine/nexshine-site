// ─────────────────────────────────────────────
// HERO — AI VISUALIZATION

import { BarChart3, Bot, Database, Globe, Network, Workflow } from "lucide-react";
import { useEffect, useState } from "react";

// ─────────────────────────────────────────────
function HeroVisualization() {
  const [phase, setPhase] = useState<"idle" | "thinking" | "typing" | "done">("idle");
  const [charIdx, setCharIdx] = useState(0);
  const response = "Identified 3 growth opportunities: upselling to mid-tier customers (+22% revenue potential), churn reduction via re-engagement automation, and expansion into the SMB segment.";

  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    if (phase === "idle") {
      t = setTimeout(() => setPhase("thinking"), 1800);
    } else if (phase === "thinking") {
      t = setTimeout(() => { setPhase("typing"); setCharIdx(0); }, 2000);
    } else if (phase === "typing") {
      if (charIdx < response.length) {
        t = setTimeout(() => setCharIdx((i) => i + 1), 22);
      } else {
        t = setTimeout(() => setPhase("done"), 3500);
      }
    } else {
      t = setTimeout(() => { setPhase("idle"); setCharIdx(0); }, 5000);
    }
    return () => clearTimeout(t);
  }, [phase, charIdx, response.length]);

  const nodes = [
    { label: "AI Agent", icon: Bot, color: "#5A56C2" },
    { label: "Analytics", icon: BarChart3, color: "#7B78E0" },
    { label: "Automation", icon: Workflow, color: "#8F8BFF" },
    { label: "API", icon: Network, color: "#5A56C2" },
    { label: "Database", icon: Database, color: "#7B78E0" },
    { label: "Web App", icon: Globe, color: "#8F8BFF" },
  ];

  return (
    <div
      className="spatial-panel spatial-hero relative w-full max-w-[480px] rounded-2xl overflow-hidden"
      style={{
        background: "rgba(19,21,43,0.85)",
        border: "1px solid rgba(90,86,194,0.28)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(143,139,255,0.08), inset 0 1px 0 rgba(255,255,255,0.06)",
      }}
    >
      {/* Window chrome */}
      <div
        className="flex items-center justify-between px-4 py-3"
        style={{ borderBottom: "1px solid rgba(90,86,194,0.18)" }}
      >
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full" style={{ background: "#5A56C2" }} />
          <span className="font-mono-custom text-xs" style={{ color: "#B8B8D4" }}>AI Assistant</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          <span className="font-mono-custom text-xs text-green-400">Connected</span>
        </div>
      </div>

      {/* Chat area */}
      <div className="p-4 space-y-3 min-h-[200px]">
        {/* User message */}
        <div className="flex justify-end">
          <div
            className="max-w-[80%] px-3 py-2 rounded-xl text-sm text-white leading-relaxed"
            style={{ background: "linear-gradient(135deg, #5A56C2, #7B78E0)" }}
          >
            Analyze our customer data and identify growth opportunities.
          </div>
        </div>

        {/* AI response area */}
        <div className="flex items-start gap-2">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
            style={{ background: "rgba(90,86,194,0.2)" }}
          >
            <Bot className="w-3.5 h-3.5" style={{ color: "#8F8BFF" }} />
          </div>
          <div
            className="flex-1 px-3 py-2.5 rounded-xl text-sm leading-relaxed"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(90,86,194,0.12)",
              color: "#E6E5FF",
              minHeight: 44,
            }}
          >
            {phase === "thinking" && (
              <div className="flex items-center gap-1.5 py-1">
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background: "#8F8BFF",
                      animation: `typing-dot 1.2s ${i * 0.2}s ease-in-out infinite`,
                    }}
                  />
                ))}
              </div>
            )}
            {(phase === "typing" || phase === "done") && (
              <span>
                {response.slice(0, charIdx)}
                {phase === "typing" && (
                  <span
                    className="inline-block w-0.5 h-4 ml-0.5 align-middle"
                    style={{ background: "#8F8BFF", animation: "typing-dot 0.8s ease infinite" }}
                  />
                )}
              </span>
            )}
            {phase === "idle" && (
              <span style={{ color: "#B8B8D4" }}>Awaiting your request…</span>
            )}
          </div>
        </div>

        {/* Metric cards */}
        {(phase === "done") && (
          <div className="flex gap-2 flex-wrap pt-1">
            {[
              { label: "+22%", sub: "Revenue" },
              { label: "3x", sub: "Retention" },
              { label: "SMB", sub: "Segment" },
            ].map((m) => (
              <div
                key={m.label}
                className="flex-1 min-w-[72px] px-3 py-2 rounded-xl text-center"
                style={{
                  background: "rgba(90,86,194,0.12)",
                  border: "1px solid rgba(90,86,194,0.22)",
                }}
              >
                <div className="font-display font-bold text-sm text-white">{m.label}</div>
                <div className="font-mono-custom text-xs mt-0.5" style={{ color: "#B8B8D4" }}>{m.sub}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Node grid */}
      <div
        className="px-4 py-3 grid grid-cols-3 gap-2"
        style={{ borderTop: "1px solid rgba(90,86,194,0.14)" }}
      >
        {nodes.map((n) => {
          const Icon = n.icon;
          return (
            <div
              key={n.label}
              className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg cursor-default"
              style={{
                background: "rgba(90,86,194,0.07)",
                border: `1px solid rgba(90,86,194,0.15)`,
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(90,86,194,0.18)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(143,139,255,0.35)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(90,86,194,0.07)";
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(90,86,194,0.15)";
              }}
            >
              <Icon className="w-3 h-3 flex-shrink-0" style={{ color: n.color }} />
              <span className="font-mono-custom text-[10px]" style={{ color: "#B8B8D4" }}>{n.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default HeroVisualization