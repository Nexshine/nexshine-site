import { motion } from 'motion/react';
import { Check } from 'lucide-react';

const benefits = [
  'Pixel-perfect design',
  'Clean & scalable code',
  'Performance-optimized builds',
  'Brand-focused solutions',
  'Ongoing support',
];

export function WhyChooseUs() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#8F8BFF] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#8F8BFF] font-semibold mb-2 block">WHY CHOOSE US</span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Excellence in
              <br />
              Every Detail
            </h2>
            <p className="text-xl text-[#B8B8D4] mb-8 leading-relaxed">
              We don't just build websites—we create digital experiences that drive real business results. Our commitment to quality and innovation sets us apart.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-[#5A56C2] to-[#8F8BFF] rounded-full flex items-center justify-center shadow-lg shadow-[#5A56C2]/50">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-lg text-white font-medium">{benefit}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              className="px-8 py-4 bg-gradient-to-r from-[#5A56C2] to-[#8F8BFF] text-white rounded-full font-semibold text-lg shadow-lg shadow-[#5A56C2]/50 hover:shadow-xl hover:shadow-[#5A56C2]/70 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Learn More About Us
            </motion.button>
          </motion.div>

          {/* Right Column - Visual Elements */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              {/* Main Card */}
              <motion.div
                className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl border border-white/20 p-8 shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <div className="space-y-6">
                  {/* Mock UI Elements */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#5A56C2] to-[#8F8BFF] rounded-xl" />
                    <div className="flex-1">
                      <div className="h-3 bg-white/20 rounded-full w-3/4 mb-2" />
                      <div className="h-2 bg-white/10 rounded-full w-1/2" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-32 bg-gradient-to-br from-[#8F8BFF]/20 to-[#5A56C2]/20 rounded-2xl border border-[#8F8BFF]/30" />
                    <div className="h-32 bg-gradient-to-br from-[#5A56C2]/20 to-[#E6E5FF]/20 rounded-2xl border border-[#E6E5FF]/30" />
                  </div>

                  <div className="space-y-3">
                    <div className="h-3 bg-white/20 rounded-full" />
                    <div className="h-3 bg-white/15 rounded-full w-5/6" />
                    <div className="h-3 bg-white/10 rounded-full w-4/6" />
                  </div>

                  <div className="flex gap-3">
                    <div className="flex-1 h-10 bg-gradient-to-r from-[#5A56C2] to-[#8F8BFF] rounded-full" />
                    <div className="w-10 h-10 bg-white/10 rounded-full" />
                  </div>
                </div>
              </motion.div>

              {/* Floating Card 1 */}
              <motion.div
                className="absolute -top-6 -right-6 w-32 h-32 bg-gradient-to-br from-[#E6E5FF]/20 to-[#8F8BFF]/20 backdrop-blur-sm rounded-2xl border border-white/20"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Floating Card 2 */}
              <motion.div
                className="absolute -bottom-6 -left-6 w-24 h-24 bg-gradient-to-br from-[#5A56C2]/20 to-[#E6E5FF]/20 backdrop-blur-sm rounded-2xl border border-white/20"
                animate={{
                  y: [0, 10, 0],
                  rotate: [0, -5, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}