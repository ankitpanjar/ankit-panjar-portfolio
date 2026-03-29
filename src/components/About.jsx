import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaCode, FaServer, FaDatabase, FaMobileAlt } from 'react-icons/fa';

const highlights = [
  { icon: FaCode, label: '3+ Years', sub: 'Experience' },
  { icon: FaServer, label: '20+', sub: 'Projects Built' },
  { icon: FaDatabase, label: '10+', sub: 'Technologies' },
  { icon: FaMobileAlt, label: '100%', sub: 'Passion' },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="section-padding max-w-7xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5 }}
      >
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-violet-400 font-mono text-sm tracking-widest uppercase mb-3">About Me</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Who I <span className="gradient-text">Am</span>
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left – Avatar + decorations */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500 to-cyan-500 blur-xl opacity-30 scale-105" />
              {/* Avatar container */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-2xl glass overflow-hidden flex items-center justify-center">
                <img
                  src="/images/image_2.jpeg"
                  alt="Ankit"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [-4, 4, -4] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-2 text-sm font-semibold text-violet-300"
              >
                💻 Open to Work
              </motion.div>
            </div>
          </motion.div>

          {/* Right – Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-5"
          >
            <h3 className="text-2xl font-bold text-white">
              A passionate <span className="gradient-text">Full Stack Engineer</span> based in India
            </h3>
            <p className="text-gray-400 leading-relaxed">
              I&apos;m a software engineer with 3+ years of experience building scalable, 
              production-grade web applications — from intuitive front-end interfaces to robust, 
              high-performance back-end systems. I focus on writing clean, 
              efficient code that solves real-world problems and delivers seamless user experiences.
            </p>
            <p className="text-gray-400 leading-relaxed">
              My expertise spans React.js, Next.js, Node.js, NestJS, and TypeScript, along with cloud platforms like AWS. 
              I have strong experience in designing RESTful APIs, implementing secure authentication systems, and developing 
              responsive UIs using Tailwind CSS. I particularly enjoy working on backend architecture, performance optimization, 
              and building systems that are reliable and maintainable at scale.
            </p>
            <p className="text-gray-400 leading-relaxed">
              I thrive in collaborative environments, actively contribute to team success, and continuously explore new tools and technologies 
              to stay aligned with modern development practices.
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {['React','Next.js', 'Node.js','Express', 'TypeScript', 'NestJS', 'AWS', 'Docker'].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-medium text-violet-300 rounded-full glass border-violet-500/30 border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {highlights.map(({ icon: Icon, label, sub }) => (
            <div
              key={sub}
              className="glass rounded-2xl p-6 text-center hover:border-violet-500/30 transition-all duration-300 group"
            >
              <Icon className="text-violet-400 mx-auto mb-3 group-hover:scale-110 transition-transform duration-200" size={28} />
              <p className="text-2xl font-bold gradient-text">{label}</p>
              <p className="text-gray-400 text-sm mt-1">{sub}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
