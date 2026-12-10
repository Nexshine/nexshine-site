import { motion } from 'motion/react';
import { ArrowRight, Play, Code, Palette, Zap, Cpu, Globe, Layers } from 'lucide-react';

export function Hero() {
  // Tech icon elements for animation
  const techIcons = [
    { Icon: Code, delay: 0, position: { top: '20%', left: '10%' } },
    { Icon: Palette, delay: 0.2, position: { top: '60%', left: '15%' } },
    { Icon: Zap, delay: 0.4, position: { top: '30%', right: '10%' } },
    { Icon: Cpu, delay: 0.6, position: { bottom: '30%', right: '15%' } },
    { Icon: Globe, delay: 0.8, position: { top: '50%', left: '5%' } },
    { Icon: Layers, delay: 1, position: { bottom: '20%', right: '8%' } },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(rgba(143, 139, 255, 0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(143, 139, 255, 0.1) 1px, transparent 1px)
              `,
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        {/* Moving gradient orbs */}
        <motion.div
          className="absolute top-20 left-10 w-96 h-96 bg-[#5A56C2] rounded-full opacity-20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-80 h-80 bg-[#8F8BFF] rounded-full opacity-20 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -30, 0],
            y: [0, -50, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#E6E5FF] rounded-full opacity-10 blur-3xl"
          animate={{
            scale: [1, 1.5, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#8F8BFF] rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Floating Tech Icons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {techIcons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute"
            style={item.position}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ 
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: item.delay,
              ease: "easeInOut",
            }}
          >
            <div className="p-4 bg-gradient-to-br from-[#5A56C2]/20 to-[#8F8BFF]/20 backdrop-blur-sm rounded-2xl border border-[#8F8BFF]/30 shadow-lg shadow-[#5A56C2]/20">
              <item.Icon className="w-6 h-6 text-[#8F8BFF]" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating UI Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Code Window */}
        <motion.div
          className="absolute top-32 right-1/4 w-64 h-40 bg-gradient-to-br from-[#5A56C2]/20 to-[#8F8BFF]/20 backdrop-blur-sm rounded-2xl border border-[#8F8BFF]/30 p-4"
          style={{ boxShadow: '0 8px 32px rgba(90, 86, 194, 0.2)' }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 2, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Code lines simulation */}
          <div className="space-y-2">
            <div className="h-2 bg-[#8F8BFF]/40 rounded w-3/4" />
            <div className="h-2 bg-[#E6E5FF]/40 rounded w-1/2" />
            <div className="h-2 bg-[#8F8BFF]/40 rounded w-5/6" />
            <div className="h-2 bg-[#5A56C2]/40 rounded w-2/3" />
          </div>
        </motion.div>

        {/* Design Card */}
        <motion.div
          className="absolute bottom-40 left-1/4 w-48 h-48 bg-gradient-to-tr from-[#8F8BFF]/20 to-[#E6E5FF]/20 backdrop-blur-sm rounded-3xl border border-[#E6E5FF]/30 p-4"
          style={{ boxShadow: '0 8px 32px rgba(143, 139, 255, 0.2)' }}
          animate={{
            y: [0, 20, 0],
            rotate: [0, -3, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Design elements */}
          <div className="space-y-3">
            <div className="w-full h-20 bg-gradient-to-br from-[#5A56C2]/30 to-[#8F8BFF]/30 rounded-xl" />
            <div className="flex gap-2">
              <div className="flex-1 h-8 bg-[#8F8BFF]/30 rounded-lg" />
              <div className="w-8 h-8 bg-[#E6E5FF]/30 rounded-lg" />
            </div>
          </div>
        </motion.div>

        {/* Browser Window */}
        <motion.div
          className="absolute top-1/2 right-12 w-56 h-32 bg-gradient-to-br from-[#E6E5FF]/20 to-[#5A56C2]/20 backdrop-blur-sm rounded-xl border border-[#E6E5FF]/30"
          animate={{
            y: [0, -15, 0],
            x: [0, 10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Browser header */}
          <div className="flex gap-1.5 p-3 border-b border-white/10">
            <div className="w-2 h-2 rounded-full bg-[#8F8BFF]/50" />
            <div className="w-2 h-2 rounded-full bg-[#8F8BFF]/50" />
            <div className="w-2 h-2 rounded-full bg-[#8F8BFF]/50" />
          </div>
          <div className="p-3 space-y-2">
            <div className="h-2 bg-white/20 rounded w-full" />
            <div className="h-2 bg-white/15 rounded w-4/5" />
          </div>
        </motion.div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="inline-block mb-6 px-4 py-2 bg-[#5A56C2]/10 backdrop-blur-sm rounded-full border border-[#5A56C2]/30"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <span className="text-[#8F8BFF] text-sm font-medium">
              ✨ Award-Winning Digital Agency
            </span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight">
            We Design & Build
            <br />
            <span className="bg-gradient-to-r from-[#5A56C2] via-[#8F8BFF] to-[#E6E5FF] bg-clip-text text-transparent">
              Digital Experiences
            </span>
            <br />
            That Convert.
          </h1>

          <p className="text-xl md:text-2xl text-[#B8B8D4] mb-12 max-w-3xl mx-auto leading-relaxed">
            Websites, branding, and apps crafted to elevate your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              className="group relative px-8 py-4 bg-gradient-to-r from-[#5A56C2] to-[#8F8BFF] text-white rounded-full font-semibold text-lg overflow-hidden shadow-lg shadow-[#5A56C2]/50 hover:shadow-xl hover:shadow-[#5A56C2]/70 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                Get a Free Consultation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#8F8BFF] to-[#5A56C2] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>

            <motion.button
              className="group px-8 py-4 bg-white/5 backdrop-blur-sm text-white rounded-full font-semibold text-lg border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-2">
                <Play className="w-5 h-5" />
                View Our Work
              </span>
            </motion.button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {[
            { number: '500+', label: 'Projects Delivered' },
            { number: '200+', label: 'Happy Clients' },
            { number: '98%', label: 'Client Satisfaction' },
            { number: '50+', label: 'Industry Awards' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-sm md:text-base text-[#B8B8D4]">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <motion.div
            className="w-1.5 h-1.5 bg-white rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}