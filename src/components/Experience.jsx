import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { MdWork, MdSchool } from 'react-icons/md';

const experiences = [
  {
    type: 'work',
    role: 'Senior Software Engineer',
    company: 'Candy Technologies Private Limited',
    duration: 'June 2023 – Present',
    location: 'Hyderabad, India',
    description: [
      'Developed and maintained scalable RESTful APIs using Node.js, NestJS, and TypeScript for production-grade applications.',
      'Designed and implemented microservices architecture, improving system scalability and performance.',
      'Built secure authentication systems using JWT, Redis, and 2FA, ensuring robust user access control.',
      'Designed and optimized database schemas using PostgreSQL, MySQL, and Prisma ORM.',
      'Implemented role-based access control (RBAC) and permission management for secure operations.',
      'Integrated logging and monitoring using Kibana to improve debugging and system reliability.',
      'Developed a work log and billing system to track user activity and automate invoice generation.',
      'Deployed and managed Dockerized applications on AWS (EC2, S3, Lambda) and DigitalOcean.',
      'Enabled data export features (PDF, Excel, CSV) for reporting and analytics.',
      'Collaborated in Agile/Scrum teams with Git-based workflows, code reviews, and Jira tracking'
    ],
    skills: ['NestJS', 'Node.js', 'AWS', 'Docker', 'MySQL', 'Redis', 'Prisma', 'JWT', 'Kibana', 'Microservices', 'RBAC', '2FA','BullMQ', 'Data Export','cron jobs'],
  }, 
  {
    type: 'work',
    role: 'Full Stack Java Development Trainee',
    company: 'J-Spider',
    duration: 'Nov 2022 – May 2023',
    location: 'Bangalore, India',
    description: [
      'Completed intensive full stack Java development training covering Core Java, Advanced Java, and web technologies.',
      'Built web applications using Java, Servlets, JSP, and Spring Framework.',
      'Gained hands-on experience with SQL databases and JDBC for backend data management.',
      'Developed frontend interfaces using HTML5, CSS3, and JavaScript.',
    ],
    skills: ['Java', 'Spring', 'JSP', 'Servlets', 'MySQL', 'JDBC', 'React', 'Telwindcss', 'JavaScript'],
  },
  {
    type: 'work',
    role: 'Web Development Intern',
    company: 'The Spark Foundation',
    duration: 'May 2022 – Aug 2022',
    location: 'Remote',
    description: [
    'Assisted in building RESTful APIs for a fintech-based application focused on payment processing.',
    'Contributed to designing database schemas for managing user and transaction data.',
    'Gained hands-on experience in web development fundamentals and real-world project workflows.'
    ],
    skills: ['Html5','Css', 'MongoDB', 'Transactional Banking','Web Design'],
  },
  
  {
    type: 'education',
    role: 'B.Tech in Computer Science and Engineering',
    company: 'Biju Patnaik University of Technology',
    duration: '2018 – 2022',
    location: 'India',
    description: [
      'Graduated with First Class Honours (9.0 CGPA).',
      'Relevant coursework: Data Structures, Algorithms, DBMS, OS, Computer Networks.',
      'Final year project:  recommendation system for e-commerce.',
    ],
    skills: ['Php', 'MySQL', 'React', 'Data Structures'],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="experience" className="section-padding">
      <div className="max-w-4xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-violet-400 font-mono text-sm tracking-widest uppercase mb-3">My Journey</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full mx-auto" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 sm:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-violet-500/60 via-purple-500/40 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.role + exp.company}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="relative pl-16 sm:pl-20"
              >
                {/* Icon bubble */}
                <div className={`absolute left-0 sm:left-2 w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                  exp.type === 'work'
                    ? 'bg-violet-900/60 border-violet-500 text-violet-400'
                    : 'bg-cyan-900/60 border-cyan-500 text-cyan-400'
                }`}>
                  {exp.type === 'work' ? <MdWork size={20} /> : <MdSchool size={20} />}
                </div>

                {/* Card */}
                <div className="glass rounded-2xl p-6 hover:border-white/20 transition-all duration-300 group">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-violet-400 font-semibold text-sm">{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-mono text-gray-400 bg-white/5 px-2.5 py-1 rounded-lg">
                        {exp.duration}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">{exp.location}</p>
                    </div>
                  </div>

                  <ul className="space-y-2 mb-4">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex gap-2 text-sm text-gray-400 leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-violet-500 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-2.5 py-1 rounded-lg bg-violet-500/10 text-violet-300 border border-violet-500/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
