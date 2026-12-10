import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const testimonials = [
  {
    quote: "Working with this team transformed our digital presence completely. The attention to detail and technical expertise is unmatched. Our conversion rate increased by 300% within the first month!",
    author: "Sarah Johnson",
    role: "CEO, TechFlow Inc",
    rating: 5,
  },
  {
    quote: "Exceptional work from start to finish. They took our vision and elevated it beyond what we imagined. The website they built is not only beautiful but performs flawlessly.",
    author: "Michael Chen",
    role: "Founder, DesignHub",
    rating: 5,
  },
  {
    quote: "Professional, creative, and incredibly responsive. They delivered our mobile app ahead of schedule and it's been a game-changer for our business. Highly recommend!",
    author: "Emily Rodriguez",
    role: "Product Director, InnovateCo",
    rating: 5,
  },
  {
    quote: "The best agency we've ever worked with. Their strategic approach to web development and design resulted in a platform that our users absolutely love.",
    author: "David Park",
    role: "CTO, NextGen Solutions",
    rating: 5,
  },
];

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#5A56C2] rounded-full blur-3xl" />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#8F8BFF] rounded-full blur-3xl" />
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
          <span className="text-[#8F8BFF] font-semibold mb-2 block">TESTIMONIALS</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-[#B8B8D4] max-w-2xl mx-auto">
            Don't just take our word for it—hear from those who've experienced our work
          </p>
        </motion.div>

        {/* Main Testimonial Card */}
        <motion.div
          className="max-w-4xl mx-auto mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl border border-white/20 p-12 shadow-2xl">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-12">
              <div className="p-4 bg-gradient-to-br from-[#5A56C2] to-[#8F8BFF] rounded-2xl shadow-lg shadow-[#5A56C2]/50">
                <Quote className="w-8 h-8 text-white" />
              </div>
            </div>

            {/* Stars */}
            <div className="flex gap-1 mb-6 justify-center">
              {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-[#FFD700] text-[#FFD700]" />
              ))}
            </div>

            {/* Quote Text */}
            <motion.p
              key={activeIndex}
              className="text-2xl text-white leading-relaxed mb-8 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              "{testimonials[activeIndex].quote}"
            </motion.p>

            {/* Author Info */}
            <motion.div
              key={`author-${activeIndex}`}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="font-bold text-xl text-white mb-1">
                {testimonials[activeIndex].author}
              </div>
              <div className="text-[#8F8BFF]">
                {testimonials[activeIndex].role}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Carousel Navigation */}
        <div className="flex justify-center gap-3">
          {testimonials.map((_, index) => (
            <motion.button
              key={index}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? 'bg-gradient-to-r from-[#5A56C2] to-[#8F8BFF] w-12'
                  : 'bg-white/20 hover:bg-white/30'
              }`}
              onClick={() => setActiveIndex(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
            />
          ))}
        </div>

        {/* Small Testimonial Cards Grid */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className={`group cursor-pointer p-6 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl border transition-all duration-300 ${
                index === activeIndex
                  ? 'border-[#8F8BFF]/50'
                  : 'border-white/10 hover:border-white/20'
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => setActiveIndex(index)}
              whileHover={{ y: -5 }}
            >
              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#FFD700] text-[#FFD700]" />
                ))}
              </div>
              <p className="text-sm text-[#B8B8D4] mb-4 line-clamp-3">
                "{testimonial.quote}"
              </p>
              <div className="text-white font-semibold text-sm">
                {testimonial.author}
              </div>
              <div className="text-xs text-[#8F8BFF]">
                {testimonial.role}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}