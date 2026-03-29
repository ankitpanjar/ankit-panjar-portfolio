import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiNodedotjs, SiExpress, SiPostgresql, SiMongodb,
  SiRedis, SiDocker, SiGit, SiTailwindcss,
  SiHtml5,
  SiCss,
  SiNestjs,
  SiMysql,
} from 'react-icons/si';
import { FaAws, FaJava } from 'react-icons/fa';

const skillCategories = [
  {
    category: 'Frontend',
    color: 'from-violet-500 to-purple-500',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    skills: [
      { name: 'React', icon: SiReact, level: 95, color: '#61DAFB' },
      { name: 'JavaScript', icon: SiJavascript, level: 95, color: '#F7DF1E' },
      { name: 'Next.js', icon: SiNextdotjs, level: 88, color: '#ffffff' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, level: 92, color: '#38BDF8' },
      {name: 'HTML5', icon: SiHtml5, level: 90, color: '#E34F26' },
      {name: 'CSS3', icon: SiCss, level: 90, color: '#1572B6' },
    ],
  },
  {
    category: 'Backend & Frameworks',
    color: 'from-cyan-500 to-blue-500',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, level: 90, color: '#8CC84B' },
      { name: 'Express.js', icon: SiExpress, level: 88, color: '#ffffff' },
      { name: 'NestJS', icon: SiNestjs, level: 100, color: '#E0234E' },
      { name: 'TypeScript', icon: SiTypescript, level: 90, color: '#3178C6' },
      { name: 'Java', icon: FaJava, level: 80, color: '#ED8B00'},
      { name: 'Git & GitHub', icon: SiGit, level: 100, color: '#F05032' },
    ],
  },
  {
    category: 'Database & DevOps',
    color: 'from-emerald-500 to-teal-500',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    skills: [
      { name: 'MySQL', icon: SiMysql, level: 88, color: '#4479A1' },
      { name: 'PostgreSQL', icon: SiPostgresql, level: 85, color: '#336791' },
      { name: 'MongoDB', icon: SiMongodb, level: 82, color: '#4DB33D' },
      { name: 'Redis', icon: SiRedis, level: 75, color: '#DC382D' },
      { name: 'Docker', icon: SiDocker, level: 80, color: '#2496ED' },
      { name: 'AWS', icon: FaAws, level: 78, color: '#FF9900' },
    ],
  },
  
];

function SkillBar({ skill, delay, isInView }) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <skill.icon size={15} style={{ color: skill.color }} />
          <span className="text-sm text-gray-300 font-medium">{skill.name}</span>
        </div>
        <span className="text-xs text-gray-500 font-mono">{skill.level}%</span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : {}}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-500"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-violet-400 font-mono text-sm tracking-widest uppercase mb-3">Technical Skills</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full mx-auto" />
        </motion.div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: catIdx * 0.15 }}
              className={`glass rounded-2xl p-6 ${cat.border} space-y-5`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-2 h-6 rounded-full bg-gradient-to-b ${cat.color}`} />
                <h3 className="text-lg font-bold text-white">{cat.category}</h3>
              </div>
              <div className="space-y-4">
                {cat.skills.map((skill, skillIdx) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    delay={catIdx * 0.1 + skillIdx * 0.08}
                    isInView={isInView}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Icon cloud strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 glass rounded-2xl p-6"
        >
          <p className="text-center text-gray-500 text-xs font-mono uppercase tracking-widest mb-5">
            Also comfortable with
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {skillCategories.flatMap(c => c.skills).map(({ icon: Icon, name, color }) => (
              <motion.div
                key={name}
                whileHover={{ y: -4, scale: 1.15 }}
                title={name}
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center cursor-default"
              >
                <Icon size={20} style={{ color }} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
