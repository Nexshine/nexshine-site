import { motion } from 'motion/react';
import { Search, Palette, Code2, Rocket, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';

const steps = [
  {
    icon: Search,
    title: 'Discover',
    description: 'We dive deep into your business goals, target audience, and competitive landscape to inform our strategy.',
    details: [
      'Market Research',
      'Competitor Analysis',
      'Goal Definition',
      'Audience Profiling'
    ],
    color: 'from-[#5A56C2] to-[#7B77E8]'
  },
  {
    icon: Palette,
    title: 'Design',
    description: 'Our designers craft pixel-perfect interfaces that blend aesthetics with functionality and user experience.',
    details: [
      'Wireframing',
      'UI/UX Design',
      'Prototyping',
      'Design System'
    ],
    color: 'from-[#7B77E8] to-[#8F8BFF]'
  },
  {
    icon: Code2,
    title: 'Develop',
    description: 'Clean, scalable code brought to life using cutting-edge technologies and best practices.',
    details: [
      'Frontend Development',
      'Backend Integration',
      'Quality Assurance',
      'Performance Optimization'
    ],
    color: 'from-[#8F8BFF] to-[#A8A5FF]'
  },
  {
    icon: Rocket,
    title: 'Launch',
    description: 'Rigorous testing and seamless deployment ensure your project launches flawlessly to the world.',
    details: [
      'Final Testing',
      'Deployment Setup',
      'Go-Live Support',
      'Training & Documentation'
    ],
    color: 'from-[#A8A5FF] to-[#C5C3FF]'
  },
  {
    icon: TrendingUp,
    title: 'Grow',
    description: 'Ongoing optimization, support, and updates to keep your digital presence ahead of the curve.',
    details: [
      'Performance Monitoring',
      'Regular Updates',
      'Feature Enhancement',
      'Analytics & Insights'
    ],
    color: 'from-[#C5C3FF] to-[#E6E5FF]'
  },
];

export function Process() {
  return (
    <section className="py-32 relative overflow-hidden" id="process">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute top-0 left-1/2 w-96 h-96 bg-[#8F8BFF] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#5A56C2] rounded-full blur-3xl" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 right-10 w-64 h-64 border border-[#8F8BFF]/10 rounded-full"
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-20 left-10 w-48 h-48 border border-[#5A56C2]/10 rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-24"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#5A56C2]/20 to-[#8F8BFF]/20 backdrop-blur-sm rounded-full border border-[#8F8BFF]/30 mb-6"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-2 h-2 bg-[#8F8BFF] rounded-full animate-pulse" />
            <span className="text-[#8F8BFF] font-semibold text-sm uppercase tracking-wider">
              How We Work
            </span>
          </motion.div>
          
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Our{' '}
            <span className="bg-gradient-to-r from-[#5A56C2] via-[#8F8BFF] to-[#E6E5FF] bg-clip-text text-transparent">
              Process
            </span>
          </h2>
          <p className="text-xl text-[#B8B8D4] max-w-3xl mx-auto leading-relaxed">
            A proven methodology refined over years of delivering exceptional results. 
            From initial discovery to post-launch growth, we guide you every step of the way.
          </p>
        </motion.div>

        {/* Process Timeline - Vertical for Mobile, Horizontal for Desktop */}
        <div className="relative">
          {/* Desktop Timeline Line */}
          <div className="hidden lg:block absolute top-32 left-0 right-0 z-0">
            <div className="relative h-1 bg-gradient-to-r from-[#5A56C2]/20 via-[#8F8BFF]/40 to-[#E6E5FF]/20 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-[#5A56C2] via-[#8F8BFF] to-[#E6E5FF]"
                initial={{ x: '-100%' }}
                whileInView={{ x: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </div>
          </div>

          {/* Mobile Timeline Line */}
          <div className="lg:hidden absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-[#5A56C2]/20 via-[#8F8BFF]/40 to-[#E6E5FF]/20 rounded-full overflow-hidden">
            <motion.div
              className="absolute inset-0 bg-gradient-to-b from-[#5A56C2] via-[#8F8BFF] to-[#E6E5FF]"
              initial={{ y: '-100%' }}
              whileInView={{ y: '100%' }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                className="relative lg:pl-0 pl-20"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
              >
                {/* Step Card */}
                <motion.div
                  className="relative group h-full"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Card Container */}
                  <div className="relative h-full bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-3xl border border-white/10 p-8 shadow-2xl group-hover:border-[#8F8BFF]/50 transition-all duration-500 overflow-hidden">
                    {/* Gradient Overlay on Hover */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
                    
                    {/* Top Glow Effect */}
                    <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#8F8BFF] rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

                    {/* Number Badge - Absolutely positioned */}
                    <motion.div
                      className={`absolute -top-4 -right-4 w-14 h-14 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-2xl z-20`}
                      style={{ 
                        boxShadow: '0 8px 32px rgba(90, 86, 194, 0.4)'
                      }}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      {index + 1}
                    </motion.div>

                    {/* Mobile Timeline Node */}
                    <div className="lg:hidden absolute -left-[4.75rem] top-8 w-8 h-8 bg-gradient-to-br from-[#5A56C2] to-[#8F8BFF] rounded-full border-4 border-[#0F1020] z-20" />

                    {/* Icon Container */}
                    <motion.div
                      className="relative mb-6 inline-flex"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className={`relative p-5 bg-gradient-to-br ${step.color} rounded-2xl shadow-lg`}>
                        <step.icon className="w-8 h-8 text-white relative z-10" />
                        {/* Icon Glow */}
                        <div className="absolute inset-0 bg-white/20 rounded-2xl blur-md" />
                      </div>
                    </motion.div>

                    {/* Content */}
                    <div className="relative z-10">
                      <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#E6E5FF] transition-colors duration-300">
                        {step.title}
                      </h3>
                      <p className="text-[#B8B8D4] leading-relaxed mb-6 text-sm">
                        {step.description}
                      </p>

                      {/* Details List */}
                      <div className="space-y-2.5">
                        {step.details.map((detail, detailIndex) => (
                          <motion.div
                            key={detailIndex}
                            className="flex items-start gap-2"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.15 + detailIndex * 0.1 }}
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#8F8BFF] mt-0.5 flex-shrink-0" />
                            <span className="text-[#B8B8D4] text-sm">{detail}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Arrow Connector - Desktop Only */}
                    {index < steps.length - 1 && (
                      <div className="hidden lg:block absolute top-32 -right-8 z-30">
                        <motion.div
                          animate={{ x: [0, 8, 0] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <ArrowRight className="w-6 h-6 text-[#8F8BFF]/60" />
                        </motion.div>
                      </div>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Stats Section */}
        <motion.div
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          {[
            { number: '100+', label: 'Projects Delivered' },
            { number: '98%', label: 'Client Satisfaction' },
            { number: '24/7', label: 'Support Available' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="text-center p-8 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl border border-white/10 group hover:border-[#8F8BFF]/50 transition-all duration-300"
              whileHover={{ y: -5 }}
            >
              <div className="text-5xl font-bold bg-gradient-to-r from-[#5A56C2] to-[#8F8BFF] bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-[#B8B8D4] font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <p className="text-[#B8B8D4] text-lg mb-6">
            Ready to start your journey with us?
          </p>
          <motion.button
            className="group relative px-10 py-5 bg-gradient-to-r from-[#5A56C2] to-[#8F8BFF] text-white rounded-full font-semibold text-lg shadow-2xl shadow-[#5A56C2]/50 overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 flex items-center gap-2">
              Schedule a Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            {/* Shine effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}