import { motion, useScroll, useTransform } from 'motion/react';
import { useEffect, useState } from 'react';

export function InteractiveBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll();
  
  // Transform scroll into different animation values
  const orb1X = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const orb1Y = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const orb2X = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const orb2Y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const orb3Rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const particleY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Mouse-following gradient orbs */}
      <motion.div
        className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#5A56C2] rounded-full opacity-15 blur-3xl"
        style={{
          x: orb1X,
          y: orb1Y,
        }}
        animate={{
          x: mousePosition.x,
          y: mousePosition.y,
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          x: { type: "spring", stiffness: 50, damping: 30 },
          y: { type: "spring", stiffness: 50, damping: 30 },
          scale: { duration: 20, repeat: Infinity, ease: "easeInOut" },
        }}
      />
      
      <motion.div
        className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-[#8F8BFF] rounded-full opacity-15 blur-3xl"
        style={{
          x: orb2X,
          y: orb2Y,
        }}
        animate={{
          x: -mousePosition.x * 0.5,
          y: -mousePosition.y * 0.5,
          scale: [1, 0.8, 1.2, 1],
        }}
        transition={{
          x: { type: "spring", stiffness: 50, damping: 30 },
          y: { type: "spring", stiffness: 50, damping: 30 },
          scale: { duration: 25, repeat: Infinity, ease: "easeInOut" },
        }}
      />

      <motion.div
        className="absolute bottom-0 left-1/3 w-[550px] h-[550px] bg-[#E6E5FF] rounded-full opacity-15 blur-3xl"
        animate={{
          x: mousePosition.x * 0.3,
          y: mousePosition.y * 0.3,
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          x: { type: "spring", stiffness: 50, damping: 30 },
          y: { type: "spring", stiffness: 50, damping: 30 },
          scale: { duration: 30, repeat: Infinity, ease: "easeInOut" },
        }}
      />

      <motion.div
        className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-[#5A56C2] rounded-full opacity-15 blur-3xl"
        style={{
          rotate: orb3Rotate,
        }}
        animate={{
          x: [-200 + mousePosition.x * 0.2, 50, -100, -200 + mousePosition.x * 0.2],
          y: [-200 + mousePosition.y * 0.2, 100, -50, -200 + mousePosition.y * 0.2],
          scale: [1, 1.3, 0.7, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Scroll-responsive floating particles */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#8F8BFF] rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            y: particleY,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0, 0.6, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 5 + Math.random() * 5,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Animated waves with scroll */}
      <svg className="absolute inset-0 w-full h-full opacity-5">
        <defs>
          <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5A56C2" />
            <stop offset="50%" stopColor="#8F8BFF" />
            <stop offset="100%" stopColor="#E6E5FF" />
          </linearGradient>
        </defs>
        
        <motion.path
          d="M0,100 Q250,50 500,100 T1000,100 T1500,100 T2000,100"
          stroke="url(#waveGradient)"
          strokeWidth="2"
          fill="none"
          style={{ y: particleY }}
          animate={{
            pathLength: [0, 1, 0],
            y: [0, -50, 0],
          }}
          transition={{
            pathLength: { duration: 15, repeat: Infinity, ease: "linear" },
            y: { duration: 10, repeat: Infinity, ease: "easeInOut" },
          }}
        />
        
        <motion.path
          d="M0,300 Q250,250 500,300 T1000,300 T1500,300 T2000,300"
          stroke="url(#waveGradient)"
          strokeWidth="2"
          fill="none"
          animate={{
            pathLength: [0, 1, 0],
            y: [0, 50, 0],
          }}
          transition={{
            pathLength: { duration: 20, repeat: Infinity, ease: "linear" },
            y: { duration: 15, repeat: Infinity, ease: "easeInOut" },
          }}
        />
      </svg>

      {/* Rotating geometric shapes with mouse parallax */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-1/4 left-1/4 w-32 h-32 border border-[#8F8BFF]/20 rounded-xl"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1],
            x: mousePosition.x * 0.1,
            y: mousePosition.y * 0.1,
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity, ease: "linear" },
            scale: { duration: 10, repeat: Infinity, ease: "easeInOut" },
            x: { type: "spring", stiffness: 50, damping: 30 },
            y: { type: "spring", stiffness: 50, damping: 30 },
          }}
        />
        
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-24 h-24 border border-[#5A56C2]/20 rounded-full"
          animate={{
            rotate: [360, 0],
            scale: [1, 0.8, 1],
            x: -mousePosition.x * 0.15,
            y: -mousePosition.y * 0.15,
          }}
          transition={{
            rotate: { duration: 15, repeat: Infinity, ease: "linear" },
            scale: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            x: { type: "spring", stiffness: 50, damping: 30 },
            y: { type: "spring", stiffness: 50, damping: 30 },
          }}
        />
        
        <motion.div
          className="absolute top-1/2 right-1/3 w-20 h-20 border border-[#E6E5FF]/20"
          animate={{
            rotate: [0, 180, 360],
            x: [0, 30 + mousePosition.x * 0.05, 0],
            y: [0, -30 + mousePosition.y * 0.05, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ borderRadius: '30%' }}
        />
      </div>

      {/* Vertical scanning line with scroll */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#8F8BFF]/30 to-transparent"
        style={{
          top: useTransform(scrollYProgress, [0, 1], ['0%', '100%']),
        }}
      />

      {/* Grid overlay with scroll animation */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(rgba(143, 139, 255, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(143, 139, 255, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
        animate={{
          backgroundPosition: ['0px 0px', '100px 100px'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Constellation-like connecting lines */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        {[...Array(5)].map((_, i) => (
          <motion.line
            key={i}
            x1={`${20 + i * 20}%`}
            y1={`${10 + i * 15}%`}
            x2={`${30 + i * 15}%`}
            y2={`${40 + i * 10}%`}
            stroke="#8F8BFF"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ 
              pathLength: [0, 1, 0], 
              opacity: [0, 0.5, 0],
            }}
            transition={{
              duration: 3 + i,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
