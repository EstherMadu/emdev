import { motion } from 'framer-motion'
import { useTheme } from '../ThemeContext'

const whatIDo = [
  {
    icon: '🌐',
    title: 'Full-Stack Web Applications',
    desc: 'End-to-end development from database schema to polished UI — using Django, React, and PostgreSQL.',
    step: '01',
  },
  {
    icon: '🎛️',
    title: 'Admin Dashboards',
    desc: 'Clean, data-rich admin panels and management interfaces tailored to business workflows.',
    step: '02',
  },
  {
    icon: '🗃️',
    title: 'Database Architecture',
    desc: 'Designing efficient, normalized PostgreSQL schemas that scale with the application.',
    step: '03',
  },
  {
    icon: '🔒',
    title: 'Secure REST APIs',
    desc: 'RESTful APIs with authentication, permissions, and robust data validation using Django REST Framework.',
    step: '04',
  },
  {
    icon: '🚀',
    title: 'Server Deployment',
    desc: 'Deploying Django applications on Linux servers with Nginx, Gunicorn, and proper security hardening.',
    step: '05',
  },
  {
    icon: '⚙️',
    title: 'Business Workflow Automation',
    desc: 'Replacing manual processes with smart software systems — saving time and reducing human error.',
    step: '06',
  },
]

export default function Experience() {
  const { isDark } = useTheme()

  return (
    <section
      id="experience"
      className={`py-24 px-5 sm:px-8 ${
        isDark
          ? 'bg-gradient-to-b from-[#0a0a0f] via-[#0e0a1a] to-[#0a0a0f]'
          : 'bg-gradient-to-b from-[#f8f7ff] via-[#f0ebff] to-[#f8f7ff]'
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
            What I Do
          </p>
          <h2 className={`text-3xl sm:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
            My <span className="gradient-text">Capabilities</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4" />
          <p className={`text-base max-w-xl mx-auto ${isDark ? 'text-white/45' : 'text-gray-500'}`}>
            The kind of work I do best — from concept to deployment.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whatIDo.map((item, i) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.55 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group glass-card grad-border p-6 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl ${
                  isDark ? 'bg-purple-500/10 border border-purple-500/20' : 'bg-purple-50 border border-purple-100'
                }`}>
                  {item.icon}
                </div>
                <span className={`text-3xl font-black font-mono leading-none ${
                  isDark ? 'text-white/[0.05]' : 'text-purple-100'
                } group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-br group-hover:from-purple-500/30 group-hover:to-pink-500/30 transition-all duration-300`}>
                  {item.step}
                </span>
              </div>

              <h3 className={`text-base font-semibold mb-2 ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
                {item.title}
              </h3>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-white/45' : 'text-gray-500'}`}>
                {item.desc}
              </p>

              <div className="mt-4 h-px w-0 group-hover:w-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500 rounded-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
