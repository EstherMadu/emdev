import { motion } from 'framer-motion'
import { HiArrowRight, HiCode } from 'react-icons/hi'
import { FaGithub } from 'react-icons/fa'
import { useTheme } from '../ThemeContext'
import { projects } from '../data/projects'

function ProjectCard({ project, index }) {
  const { isDark } = useTheme()

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: 'easeOut' }}
      whileHover={{ y: -6 }}
      className="group relative glass-card grad-border overflow-hidden transition-all duration-400"
      style={{ '--accent': project.accent }}
    >
      <div className={`h-1 w-full bg-gradient-to-r ${project.color.replace('/20', '')} opacity-80`} />

      <div
        className={`relative h-44 bg-gradient-to-br ${project.color} overflow-hidden`}
      >
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.04)'} 1px, transparent 1px)`,
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl"
            style={{ background: `${project.accent}20`, border: `1px solid ${project.accent}30` }}
          >
            <HiCode style={{ color: project.accent }} size={26} />
          </div>
          <span
            className={`text-xs font-mono font-medium px-3 py-1 rounded-full border`}
            style={{ color: project.accent, borderColor: `${project.accent}40`, background: `${project.accent}10` }}
          >
            {project.category}
          </span>
        </div>
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: `radial-gradient(circle at center, ${project.accent}20, transparent 70%)` }}
        />
      </div>

      <div className="p-6">
        <h3 className={`text-lg font-bold mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 transition-all duration-300 ${
          isDark ? 'text-white' : 'text-[#0f0720]'
        }`}>
          {project.title}
        </h3>
        <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((t) => (
            <span
              key={t}
              className={`text-[11px] font-medium px-2.5 py-1 rounded-full ${
                isDark
                  ? 'bg-white/[0.06] text-white/60 border border-white/[0.08]'
                  : 'bg-purple-50 text-purple-600 border border-purple-100'
              }`}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/20 hover:shadow-purple-500/35 transition-shadow"
          >
            View Details
            <HiArrowRight size={14} />
          </motion.a>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.92 }}
            className={`p-2.5 rounded-xl transition-colors ${
              isDark
                ? 'bg-white/[0.06] text-white/60 hover:bg-white/10 hover:text-white border border-white/[0.08]'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200'
            }`}
          >
            <FaGithub size={17} />
          </motion.a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const { isDark } = useTheme()

  return (
    <section
      id="projects"
      className={`py-24 px-5 sm:px-8 ${isDark ? 'bg-[#0a0a0f]' : 'bg-[#f8f7ff]'}`}
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className={`text-sm font-mono font-medium tracking-widest uppercase mb-3 ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
            What I've Built
          </p>
          <h2 className={`text-3xl sm:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4" />
          <p className={`text-base max-w-xl mx-auto ${isDark ? 'text-white/45' : 'text-gray-500'}`}>
            Real-world applications built to solve real business problems.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className={`text-center mt-12 text-sm ${isDark ? 'text-white/30' : 'text-gray-400'}`}
        >
          More projects available on{' '}
          <a
            href="https://github.com/EstherMadu"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:text-pink-400 transition-colors font-medium"
          >
            GitHub →
          </a>
        </motion.p>
      </div>
    </section>
  )
}
