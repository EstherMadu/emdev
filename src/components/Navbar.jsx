import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../ThemeContext'
import { HiSun, HiMoon, HiMenuAlt3, HiX } from 'react-icons/hi'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (href) => {
    setMobileOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? isDark
              ? 'bg-[#0a0a0f]/90 backdrop-blur-2xl border-b border-white/[0.06] shadow-2xl shadow-purple-950/20'
              : 'bg-white/90 backdrop-blur-2xl border-b border-purple-100 shadow-lg shadow-purple-100/50'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between h-16">

            <motion.button
              whileHover={{ scale: 1.06 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-mono font-bold text-lg tracking-tight"
            >
              <span className="gradient-text">EM</span>
              <span className={`${isDark ? 'text-white/50' : 'text-gray-400'}`}>.dev</span>
            </motion.button>

            <div className="hidden md:flex items-center gap-7">
              {navLinks.map((link) => (
                <motion.button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  whileHover={{ y: -2 }}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-purple-400 ${
                    isDark ? 'text-white/60' : 'text-gray-500'
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}

              <motion.button
                onClick={toggleTheme}
                whileHover={{ scale: 1.1, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                className={`p-2 rounded-full transition-all ${
                  isDark
                    ? 'bg-white/[0.06] text-yellow-300 hover:bg-white/10'
                    : 'bg-purple-50 text-purple-600 hover:bg-purple-100'
                }`}
                aria-label="Toggle theme"
              >
                {isDark ? <HiSun size={17} /> : <HiMoon size={17} />}
              </motion.button>

              <motion.button
                onClick={() => scrollTo('#contact')}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="px-5 py-2.5 rounded-full text-sm font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/45 transition-shadow"
              >
                Hire Me
              </motion.button>
            </div>

            <div className="flex items-center gap-2 md:hidden">
              <motion.button
                onClick={toggleTheme}
                whileTap={{ scale: 0.9 }}
                className={`p-2 rounded-full ${isDark ? 'bg-white/[0.06] text-yellow-300' : 'bg-purple-50 text-purple-600'}`}
              >
                {isDark ? <HiSun size={16} /> : <HiMoon size={16} />}
              </motion.button>
              <motion.button
                onClick={() => setMobileOpen(!mobileOpen)}
                whileTap={{ scale: 0.9 }}
                className={isDark ? 'text-white/70' : 'text-gray-600'}
              >
                {mobileOpen ? <HiX size={23} /> : <HiMenuAlt3 size={23} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className={`fixed top-16 inset-x-0 z-40 border-b ${
              isDark
                ? 'bg-[#0d0d15]/97 backdrop-blur-2xl border-white/[0.06]'
                : 'bg-white/97 backdrop-blur-2xl border-purple-100'
            }`}
          >
            <div className="max-w-7xl mx-auto px-5 py-4 flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`px-4 py-3 rounded-xl text-sm font-medium text-left transition-colors ${
                    isDark
                      ? 'text-white/65 hover:text-white hover:bg-white/[0.05]'
                      : 'text-gray-500 hover:text-purple-600 hover:bg-purple-50'
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                onClick={() => scrollTo('#contact')}
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="mt-2 py-3 rounded-full text-sm font-semibold bg-gradient-to-r from-purple-500 to-pink-500 text-white"
              >
                Hire Me
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
