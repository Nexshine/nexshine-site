import { motion } from 'motion/react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0F1020] border-t border-white/10">
      {/* Glow Effect at Top */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-[#8F8BFF] to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Logo */}
            <div className="mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#5A56C2] to-[#8F8BFF] rounded-xl flex items-center justify-center shadow-lg shadow-[#5A56C2]/50">
                  <span className="text-white font-bold text-xl">N</span>
                </div>
                <span className="text-2xl font-bold text-white">Nyla Digital</span>
              </div>
            </div>
            <p className="text-[#B8B8D4] leading-relaxed mb-6">
              Crafting exceptional digital experiences that elevate brands and drive measurable results.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { Icon: Facebook, href: '#' },
                { Icon: Twitter, href: '#' },
                { Icon: Instagram, href: '#' },
                { Icon: Linkedin, href: '#' },
              ].map(({ Icon, href }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  className="group p-3 bg-white/5 hover:bg-gradient-to-br hover:from-[#5A56C2] hover:to-[#8F8BFF] rounded-xl transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-5 h-5 text-[#B8B8D4] group-hover:text-white transition-colors" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Services Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white font-bold text-lg mb-6">Services</h3>
            <ul className="space-y-3">
              {[
                'Web Development',
                'Custom Websites',
                'Graphic Design',
                'Digital Marketing',
                'Mobile App Development',
              ].map((service, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-[#B8B8D4] hover:text-[#8F8BFF] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#8F8BFF] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Quick Links Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                'About Us',
                'Portfolio',
                'Case Studies',
                'Blog',
                'Careers',
                'Contact',
              ].map((link, index) => (
                <li key={index}>
                  <a
                    href="#"
                    className="text-[#B8B8D4] hover:text-[#8F8BFF] transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 bg-[#8F8BFF] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-white font-bold text-lg mb-6">Get in Touch</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:hello@nyladigital.com"
                  className="text-[#B8B8D4] hover:text-[#8F8BFF] transition-colors duration-300 flex items-start gap-3 group"
                >
                  <Mail className="w-5 h-5 mt-0.5 flex-shrink-0 group-hover:text-[#8F8BFF]" />
                  <span>hello@nyladigital.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+1234567890"
                  className="text-[#B8B8D4] hover:text-[#8F8BFF] transition-colors duration-300 flex items-start gap-3 group"
                >
                  <Phone className="w-5 h-5 mt-0.5 flex-shrink-0 group-hover:text-[#8F8BFF]" />
                  <span>+1 (234) 567-890</span>
                </a>
              </li>
              <li className="text-[#B8B8D4] flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>
                  123 Design Street
                  <br />
                  San Francisco, CA 94103
                </span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="pt-8 border-t border-white/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[#B8B8D4] text-sm text-center md:text-left">
              © {currentYear} Nyla Digital. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-[#B8B8D4] hover:text-[#8F8BFF] transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="text-[#B8B8D4] hover:text-[#8F8BFF] transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="text-[#B8B8D4] hover:text-[#8F8BFF] transition-colors duration-300">
                Cookie Policy
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
