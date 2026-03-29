import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: 'Real-Time Chat App',
    description:
      'A scalable real-time messaging application built with WebSockets (Socket.io), supporting private chats, group rooms, typing indicators, message reactions, and JWT authentication.',
    tags: ['React', 'Socket.io', 'NestJS', 'MongoDB', 'Redis'],
    github: 'https://github.com/ankit/chat-app',
    live: 'https://chat.example.com',
    category: 'Full Stack',
    gradient: 'from-cyan-500/20 to-blue-500/10',
    accent: 'text-cyan-400',
    accentBorder: 'border-cyan-500/30',
  },
  {
    title: 'AI Task Manager',
    description:
      'A productivity app powered by OpenAI GPT-4 that auto-categorizes tasks, suggests priorities, and generates subtasks. Includes a Kanban board and analytics dashboard.',
    tags: ['Next.js', 'TypeScript', 'FastAPI', 'OpenAI', 'PostgreSQL'],
    github: 'https://github.com/ankit/ai-tasks',
    live: 'https://ai-tasks.example.com',
    category: 'AI / ML',
    gradient: 'from-emerald-500/20 to-teal-500/10',
    accent: 'text-emerald-400',
    accentBorder: 'border-emerald-500/30',
  },
  {
    title: 'DevMetrics Dashboard',
    description:
      'A GitHub analytics dashboard that aggregates contribution data, pull request stats, code review metrics, and team velocity. Built with D3.js charts and REST API.',
    tags: ['React', 'D3.js', 'Python', 'GraphQL', 'AWS'],
    github: 'https://github.com/ankit/devmetrics',
    live: null,
    category: 'Frontend',
    gradient: 'from-orange-500/20 to-amber-500/10',
    accent: 'text-orange-400',
    accentBorder: 'border-orange-500/30',
  },
  {
    title: 'SyncOffice',
    description:
      'A cloud-based document management and workflow automation platform that enables secure file storage, role-based access control, and seamless collaboration. Designed to streamline business operations, improve data security, and automate document workflows using a scalable microservices architecture.',
    tags: ['NestJS', 'RESTful API Development', 'Microservices Architecture','JWT (JSON Web Tokens)','Redis'],
    github: 'https://github.com/ankit/ecommerce',
    live: 'https://www.syncoffice.com/',
    category: 'Backend',
    gradient: 'from-violet-500/20 to-purple-500/10',
    accent: 'text-violet-400',
    accentBorder: 'border-violet-500/30',
  },
  {
    title: 'URL Shortener Service',
    description:
      'A high-performance URL shortener that handles 10K+ requests/sec with custom aliases, click analytics, QR code generation, and link expiration. Deployed on AWS.',
    tags: ['Go', 'Redis', 'PostgreSQL', 'Docker', 'AWS Lambda'],
    github: 'https://github.com/ankit/url-shortener',
    live: 'https://short.example.com',
    category: 'Backend',
    gradient: 'from-pink-500/20 to-rose-500/10',
    accent: 'text-pink-400',
    accentBorder: 'border-pink-500/30',
  },
  {
    title: 'Portfolio Website',
    description:
      'This very portfolio! Built with React, Tailwind CSS, and Framer Motion. Features smooth animations, dark mode design, responsive layout, and optimized performance.',
    tags: ['React', 'Tailwind CSS', 'Framer Motion', 'Vite'],
    github: 'https://github.com/ankit/portfolio',
    live: '#',
    category: 'Frontend',
    gradient: 'from-violet-500/20 to-cyan-500/10',
    accent: 'text-violet-400',
    accentBorder: 'border-violet-500/30',
  },
];

const categories = ['All', 'Full Stack', 'Frontend', 'Backend', 'AI / ML'];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="section-padding bg-gray-900/30">
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-violet-400 font-mono text-sm tracking-widest uppercase mb-3">Portfolio</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full mx-auto" />
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-violet-600 text-white shadow-lg shadow-violet-900/40'
                  : 'glass text-gray-400 hover:text-violet-300 hover:border-violet-500/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Project cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className={`glass rounded-2xl overflow-hidden group hover:border-white/20 transition-all duration-300 hover:-translate-y-1 flex flex-col bg-gradient-to-br ${project.gradient}`}
              >
                {/* Card header */}
                <div className="p-6 flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <span className={`text-xs font-mono px-2.5 py-1 rounded-full glass ${project.accentBorder} ${project.accent}`}>
                      {project.category}
                    </span>
                    <div className="flex gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="GitHub"
                          className="text-gray-500 hover:text-white transition-colors"
                        >
                          <FaGithub size={17} />
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Live demo"
                          className="text-gray-500 hover:text-white transition-colors"
                        >
                          <FaExternalLinkAlt size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-3 group-hover:text-violet-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{project.description}</p>
                </div>

                {/* Tags */}
                <div className="px-6 pb-6 pt-2 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-md bg-white/5 text-gray-400 border border-white/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-14"
        >
          <a
            href="https://github.com/ankit"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass border-violet-500/30 hover:border-violet-500 text-gray-300 hover:text-violet-300 font-medium text-sm transition-all duration-200 group"
          >
            <FaGithub size={18} />
            View All Projects on GitHub
            <FaExternalLinkAlt size={12} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
