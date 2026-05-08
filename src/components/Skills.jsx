import { motion } from 'framer-motion'
import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiTailwindcss, SiBootstrap,
  SiPython, SiDjango, SiPostgresql, SiFastapi,
  SiGit, SiGithub, SiNginx, SiLinux, SiGunicorn,
} from 'react-icons/si'
import { useTheme } from '../ThemeContext'

const iconMap = {
  SiHtml5: SiHtml5,
  SiCss3: SiCss,
  SiJavascript: SiJavascript,
  SiReact: SiReact,
  SiTailwindcss: SiTailwindcss,
  SiBootstrap: SiBootstrap,
  SiPython: SiPython,
  SiDjango: SiDjango,
  SiPostgresql: SiPostgresql,
  SiFastapi: SiFastapi,
  SiGit: SiGit,
  SiGithub: SiGithub,
  SiNginx: SiNginx,
  SiLinux: SiLinux,
  SiGunicorn: SiGunicorn,
}

const skillCategories = [
  {
    label: 'Frontend',
    gradient: 'from-purple-500 to-violet-500',
    glow: 'shadow-purple-500/20',
    skills: [
      { name: 'HTML', icon: 'SiHtml5', color: '#E34F26' },
      { name: 'CSS', icon: 'SiCss3', color: '#1572B6' },
      { name: 'JavaScript', icon: 'SiJavascript', color: '#F7DF1E' },
      { name: 'React', icon: 'SiReact', color: '#61DAFB' },
      { name: 'Tailwind CSS', icon: 'SiTailwindcss', color: '#06B6D4' },
      { name: 'Bootstrap', icon: 'SiBootstrap', color: '#7952B3' },
    ],
  },
  {
    label: 'Backend',
    gradient: 'from-pink-500 to-rose-500',
    glow: 'shadow-pink-500/20',
    skills: [
      { name: 'Python', icon: 'SiPython', color: '#3776AB' },
      { name: 'Django', icon: 'SiDjango', color: '#092E20' },
      { name: 'REST API', icon: 'SiFastapi', color: '#009688' },
      { name: 'PostgreSQL', icon: 'SiPostgresql', color: '#4169E1' },
    ],
  },
  {
    label: 'Tools & DevOps',
    gradient: 'from-violet-500 to-fuchsia-500',
    glow: 'shadow-violet-500/20',
    skills: [
      { name: 'Git', icon: 'SiGit', color: '#F05032' },
      { name: 'GitHub', icon: 'SiGithub', color: '#181717' },
      { name: 'Nginx', icon: 'SiNginx', color: '#009639' },
      { name: 'Gunicorn', icon: 'SiGunicorn', color: '#499848' },
      { name: 'Linux', icon: 'SiLinux', color: '#FCC624' },
    ],
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
}

const badgeVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 16 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

export default function Skills() {
  const { isDark } = useTheme()

  return (
    <section
      id="skills"
      className={`py-24 px-5 sm:px-8 ${
        isDark
          ? 'bg-gradient-to-b from-[#0a0a0f] via-[#0d0a18] to-[#0a0a0f]'
          : 'bg-gradient-to-b from-[#f8f7ff] via-[#f2eeff] to-[#f8f7ff]'
      }`}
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
            What I Work With
          </p>
          <h2 className={`text-3xl sm:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
            My <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4" />
          <p className={`text-base max-w-xl mx-auto ${isDark ? 'text-white/45' : 'text-gray-500'}`}>
            A toolkit built through real projects — not just tutorials.
          </p>
        </motion.div>

        <div className="space-y-12">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: ci * 0.1, duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`h-px flex-1 bg-gradient-to-r ${cat.gradient} opacity-20`} />
                <span
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase bg-gradient-to-r ${cat.gradient} text-white`}
                >
                  {cat.label}
                </span>
                <div className={`h-px flex-1 bg-gradient-to-l ${cat.gradient} opacity-20`} />
              </div>

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-3 justify-center"
              >
                {cat.skills.map((skill) => {
                  const IconComponent = iconMap[skill.icon]
                  return (
                    <motion.div
                      key={skill.name}
                      variants={badgeVariants}
                      whileHover={{
                        scale: 1.08,
                        y: -4,
                        boxShadow: `0 8px 32px ${skill.color}40`,
                      }}
                      className={`glass-card grad-border flex items-center gap-2.5 px-4 py-3 cursor-default transition-all duration-300 ${
                        isDark ? 'hover:bg-white/[0.07]' : 'hover:bg-purple-50'
                      }`}
                    >
                      {IconComponent && (
                        <IconComponent
                          size={20}
                          style={{ color: skill.color, filter: `drop-shadow(0 0 6px ${skill.color}70)` }}
                        />
                      )}
                      <span
                        className={`text-sm font-medium ${isDark ? 'text-white/85' : 'text-gray-700'}`}
                      >
                        {skill.name}
                      </span>
                    </motion.div>
                  )
                })}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
