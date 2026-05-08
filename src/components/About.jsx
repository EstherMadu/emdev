import { motion } from 'framer-motion'
import { useTheme } from '../ThemeContext'

// Specialty cards data
const specialties = [
  {
    icon: '⚡',
    title: 'Frontend Development',
    desc: 'Responsive UIs with React, Tailwind CSS, and smooth animations.',
    color: 'from-purple-500/15 to-violet-500/10',
    border: 'border-purple-500/20',
  },
  {
    icon: '🔧',
    title: 'Backend Development',
    desc: 'Robust APIs and server-side logic with Python and Django.',
    color: 'from-pink-500/15 to-rose-500/10',
    border: 'border-pink-500/20',
  },
  {
    icon: '🗄️',
    title: 'Database Design',
    desc: 'Efficient PostgreSQL schemas, queries, and data modelling.',
    color: 'from-violet-500/15 to-purple-500/10',
    border: 'border-violet-500/20',
  },
  {
    icon: '🏢',
    title: 'Business Automation',
    desc: 'Turning manual workflows into streamlined software systems.',
    color: 'from-fuchsia-500/15 to-pink-500/10',
    border: 'border-fuchsia-500/20',
  },
  {
    icon: '📊',
    title: 'Dashboard Development',
    desc: 'Admin panels and analytics dashboards for decision-making.',
    color: 'from-purple-500/15 to-fuchsia-500/10',
    border: 'border-purple-500/20',
  },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function About() {
  const { isDark } = useTheme()

  return (
    <section
      id="about"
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
            Who I Am
          </p>
          <h2 className={`text-3xl sm:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex flex-col items-center lg:items-start gap-8"
          >
            <div className="relative flex-shrink-0">
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 blur-xl" />
              <div className="absolute -inset-2 rounded-3xl border border-purple-500/20" />
              <div
                className={`relative w-56 h-56 sm:w-64 sm:h-64 rounded-3xl flex items-center justify-center overflow-hidden ${
                  isDark
                    ? 'bg-gradient-to-br from-purple-900/40 to-pink-900/30 border border-purple-500/25'
                    : 'bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200'
                }`}
              >
                <div className="text-center select-none">
                  <p className="text-7xl font-black gradient-text leading-none">EM</p>
                  <p className={`text-xs mt-2 font-mono ${isDark ? 'text-white/30' : 'text-gray-400'}`}>
                    esther.dev
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center lg:text-left">
              <h3 className={`text-2xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
                Esther Maduabuchi
              </h3>
              <p className={`text-base leading-relaxed mb-4 ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
                I'm a software engineer passionate about building useful digital tools that make
                work easier and businesses smarter. I bridge the gap between design and functionality —
                creating clean frontends backed by solid, scalable backends.
              </p>
              <p className={`text-base leading-relaxed ${isDark ? 'text-white/60' : 'text-gray-600'}`}>
                With experience across the full stack — from React interfaces to Django APIs and
                PostgreSQL databases — I've built inventory systems, HR platforms, marketplaces, and
                internal tools used by real teams every day.
              </p>
              <div className="mt-6 flex flex-wrap gap-3 justify-center lg:justify-start">
                {['Full-Stack', 'Problem Solver', 'Business-Focused'].map((tag) => (
                  <span
                    key={tag}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                      isDark
                        ? 'bg-purple-500/10 text-purple-300 border border-purple-500/20'
                        : 'bg-purple-50 text-purple-700 border border-purple-200'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {specialties.map((s) => (
              <motion.div
                key={s.title}
                variants={itemVariants}
                whileHover={{ y: -4, scale: 1.02 }}
                className={`glass-card grad-border p-5 cursor-default transition-all duration-300 ${
                  s.title === 'Business Automation' ? 'sm:col-span-2 sm:max-w-xs sm:mx-auto' : ''
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} border ${s.border} flex items-center justify-center text-xl mb-3`}
                >
                  {s.icon}
                </div>
                <h4 className={`text-sm font-semibold mb-1.5 ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
                  {s.title}
                </h4>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-white/45' : 'text-gray-500'}`}>
                  {s.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
