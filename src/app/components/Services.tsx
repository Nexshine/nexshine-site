import { motion } from 'motion/react';
import { Code, Palette, Smartphone, TrendingUp, Globe } from 'lucide-react';

const services = [
  {
    icon: Code,
    title: 'Web Development',
    description: 'Custom-coded websites built with modern frameworks, optimized for performance and scalability.',
  },
  {
    icon: Globe,
    title: 'Custom Websites',
    description: 'Tailored solutions that perfectly align with your brand identity and business objectives.',
  },
  {
    icon: Palette,
    title: 'Graphic Design',
    description: 'Beautiful, on-brand visuals that communicate your message and captivate your audience.',
  },
  {
    icon: TrendingUp,
    title: 'Digital Marketing',
    description: 'Data-driven strategies to boost your online presence and drive measurable results.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and cross-platform apps that deliver exceptional user experiences on any device.',
  },
];

export function Services() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#5A56C2] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#8F8BFF] rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#8F8BFF] font-semibold mb-2 block">WHAT WE DO</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our Services
          </h2>
          <p className="text-xl text-[#B8B8D4] max-w-2xl mx-auto">
            Comprehensive digital solutions to transform your vision into reality
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group relative p-8 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-3xl border border-white/10 hover:border-[#8F8BFF]/50 transition-all duration-300 cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#5A56C2]/0 to-[#8F8BFF]/0 group-hover:from-[#5A56C2]/10 group-hover:to-[#8F8BFF]/10 rounded-3xl transition-all duration-300" />
              
              {/* Icon */}
              <div className="relative mb-6">
                <div className="inline-flex p-4 bg-gradient-to-br from-[#5A56C2]/20 to-[#8F8BFF]/20 rounded-2xl group-hover:from-[#5A56C2]/30 group-hover:to-[#8F8BFF]/30 transition-all duration-300">
                  <service.icon className="w-8 h-8 text-[#8F8BFF] group-hover:text-white transition-colors duration-300" />
                </div>
                {/* Glow behind icon */}
                <div className="absolute inset-0 bg-[#5A56C2] rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <h3 className="relative text-2xl font-bold text-white mb-3 group-hover:text-[#E6E5FF] transition-colors duration-300">
                {service.title}
              </h3>
              <p className="relative text-[#B8B8D4] leading-relaxed">
                {service.description}
              </p>

              {/* Hover Arrow */}
              <motion.div
                className="relative mt-4 flex items-center text-[#8F8BFF] font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={false}
              >
                <span className="mr-2">Learn More</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}