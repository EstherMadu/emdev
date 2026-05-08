import { motion } from 'framer-motion'
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { HiMail } from 'react-icons/hi'
import { useTheme } from '../ThemeContext'

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

const socials = [
  { icon: FaGithub, href: 'https://github.com/EstherMadu', label: 'GitHub' },
  { icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/esther-maduabuchi/', label: 'LinkedIn' },
  { icon: HiMail, href: 'mailto:esther.nmaduabuchi@gmail.com', label: 'Email' },
  { icon: FaWhatsapp, href: 'https://wa.me/2349022805152', label: 'WhatsApp' },
]

export default function Footer() {
  const { isDark } = useTheme()

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      className={`py-14 px-5 sm:px-8 border-t ${
        isDark
          ? 'bg-[#08080d] border-white/[0.05]'
          : 'bg-white border-purple-100'
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-8">

          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-mono font-bold text-xl tracking-tight"
          >
            <span className="gradient-text">EM</span>
            <span className={isDark ? 'text-white/40' : 'text-gray-400'}>.dev</span>
          </motion.button>

          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollTo(link.href)}
                className={`text-sm transition-colors hover:text-purple-400 ${
                  isDark ? 'text-white/35' : 'text-gray-400'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className={`p-2.5 rounded-xl transition-all ${
                  isDark
                    ? 'text-white/35 hover:text-purple-400 hover:bg-white/[0.05]'
                    : 'text-gray-400 hover:text-purple-600 hover:bg-purple-50'
                }`}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>

          <div className={`w-full h-px ${isDark ? 'bg-white/[0.05]' : 'bg-purple-100'}`} />

          <p className={`text-xs text-center ${isDark ? 'text-white/25' : 'text-gray-400'}`}>
            © {new Date().getFullYear()} Esther Maduabuchi · Designed & Built with{' '}
            <span className="gradient-text font-medium">React + Three.js</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
