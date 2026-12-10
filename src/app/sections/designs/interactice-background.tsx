import { useEffect, useRef } from "react";

function InteractiveBackground() {
  const mouseRef = useRef({ x: 0, y: 0 });
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  const particles = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${(i * 17 + 5) % 95}%`,
    delay: `${(i * 1.3) % 8}s`,
    duration: `${6 + (i % 5)}s`,
  }));

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="spatial-field" aria-hidden="true">
        <i className="spatial-grid" />
        <i className="spatial-wire" />
        <i className="spatial-sphere" />
      </div>
      {/* Gradient orbs */}
      <div
        className="absolute rounded-full"
        style={{
          width: 700,
          height: 700,
          top: "-15%",
          left: "-8%",
          background: "radial-gradient(circle, rgba(90,86,194,0.22) 0%, rgba(90,86,194,0.06) 50%, transparent 70%)",
          animation: "orb1 28s ease-in-out infinite",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 600,
          height: 600,
          bottom: "5%",
          right: "-10%",
          background: "radial-gradient(circle, rgba(143,139,255,0.18) 0%, rgba(90,86,194,0.08) 50%, transparent 70%)",
          animation: "orb2 35s ease-in-out infinite",
          filter: "blur(50px)",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 400,
          height: 400,
          top: "40%",
          left: "40%",
          background: "radial-gradient(circle, rgba(90,86,194,0.12) 0%, transparent 70%)",
          animation: "orb3 22s ease-in-out infinite",
          filter: "blur(60px)",
        }}
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: "radial-gradient(circle, rgba(90,86,194,0.4) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Rising particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: p.left,
            bottom: "10%",
            background: "rgba(143,139,255,0.6)",
            animation: `particle-rise ${p.duration} ${p.delay} ease-out infinite`,
          }}
        />
      ))}

      {/* Mouse-follow glow */}
      <div
        ref={glowRef}
        className="absolute pointer-events-none"
        style={{
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(90,86,194,0.08) 0%, transparent 70%)",
          transform: "translate(-50%, -50%)",
          transition: "left 0.12s ease-out, top 0.12s ease-out",
        }}
      />
    </div>
  );
}

export default InteractiveBackground