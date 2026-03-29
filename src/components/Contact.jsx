import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { contactSocials, contactInfo } from '../constant/socialMedia/social';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="section-padding bg-gray-900/30">
      <div className="max-w-3xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-violet-400 font-mono text-sm tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Let&apos;s <span className="gradient-text">Work Together</span>
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full mx-auto" />
          <p className="mt-6 text-gray-400 max-w-xl mx-auto text-sm leading-relaxed">
            Have a project in mind, want to collaborate, or just want to say hi? My inbox is always open!
          </p>
        </motion.div>

        <div className="flex flex-col gap-6">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass rounded-2xl p-6 space-y-5"
          >
            <h3 className="text-lg font-bold text-white mb-4">Contact Information</h3>
            {contactInfo.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 flex-shrink-0">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-mono uppercase tracking-wider">{label}</p>
                  {href ? (
                    <a href={href} className="text-sm text-gray-300 hover:text-violet-400 transition-colors">
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm text-gray-300">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Find me on */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glass rounded-2xl p-6"
          >
            <h3 className="text-sm font-bold text-white mb-4">Find me on</h3>
            <div className="flex gap-3">
              {contactSocials.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-violet-400 hover:border-violet-500/40 transition-colors"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Currently available */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass rounded-2xl p-6 bg-gradient-to-br from-violet-500/10 to-cyan-500/5"
          >
            <p className="text-sm text-gray-300 leading-relaxed">
              <span className="text-violet-400 font-semibold">Currently available</span> for
              full-time roles and freelance projects. Response time:{' '}
              <span className="text-cyan-400 font-semibold">within 24 hours</span>.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}