import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMail, HiCheckCircle } from 'react-icons/hi'
import { FaLinkedinIn, FaGithub, FaWhatsapp } from 'react-icons/fa'
import { useTheme } from '../ThemeContext'

const socials = [
  {
    label: 'Email',
    value: 'esther.nmaduabuchi@gmail.com',
    href: 'mailto:esther.nmaduabuchi@gmail.com',
    icon: HiMail,
    color: '#a855f7',
    bg: 'from-purple-500/15 to-violet-500/10',
    border: 'border-purple-500/25',
  },
  {
    label: 'LinkedIn',
    value: 'esther-maduabuchi',
    href: 'https://www.linkedin.com/in/esther-maduabuchi/',
    icon: FaLinkedinIn,
    color: '#0A66C2',
    bg: 'from-blue-500/15 to-blue-400/10',
    border: 'border-blue-500/25',
  },
  {
    label: 'GitHub',
    value: 'EstherMadu',
    href: 'https://github.com/EstherMadu',
    icon: FaGithub,
    color: isDark => isDark ? '#f0f6fc' : '#24292f',
    bg: 'from-gray-500/15 to-gray-400/10',
    border: 'border-gray-500/20',
  },
  {
    label: 'WhatsApp',
    value: '+234 902 280 5152',
    href: 'https://wa.me/2349022805152',
    icon: FaWhatsapp,
    color: '#25D366',
    bg: 'from-green-500/15 to-emerald-500/10',
    border: 'border-green-500/25',
  },
]

export default function Contact() {
  const { isDark } = useTheme()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate form submission — wire up to your backend or Formspree/EmailJS
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      setForm({ name: '', email: '', message: '' })
    }, 1400)
  }

  const inputClass = `w-full px-4 py-3.5 rounded-xl text-sm outline-none transition-all duration-200 ${
    isDark
      ? 'bg-white/[0.05] border border-white/[0.08] text-white placeholder-white/25 focus:border-purple-500/50 focus:bg-white/[0.07]'
      : 'bg-white border border-purple-100 text-gray-800 placeholder-gray-400 focus:border-purple-400 shadow-sm'
  }`

  return (
    <section
      id="contact"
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
            Get In Touch
          </p>
          <h2 className={`text-3xl sm:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4" />
          <p className={`text-base max-w-xl mx-auto ${isDark ? 'text-white/45' : 'text-gray-500'}`}>
            Open to opportunities, collaborations, and interesting projects.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glass-card grad-border p-8"
          >
            <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
              Send a Message
            </h3>

            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-12 text-center gap-4"
                >
                  <HiCheckCircle size={56} className="text-emerald-400" />
                  <h4 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
                    Message Sent!
                  </h4>
                  <p className={`text-sm ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                    Thanks for reaching out. I'll get back to you soon.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-2 text-sm text-purple-400 hover:text-pink-400 transition-colors"
                  >
                    Send another →
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-4"
                >
                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                      Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className={`block text-xs font-medium mb-1.5 ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      placeholder="Tell me about your project or opportunity..."
                      value={form.message}
                      onChange={handleChange}
                      className={`${inputClass} resize-none`}
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="mt-2 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-shadow disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                        </svg>
                        Sending…
                      </span>
                    ) : (
                      'Send Message'
                    )}
                  </motion.button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            <div
              className={`p-7 rounded-2xl ${
                isDark
                  ? 'bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20'
                  : 'bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-100'
              }`}
            >
              <p className={`text-2xl font-bold leading-snug mb-3 ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
                Let's build something{' '}
                <span className="gradient-text">meaningful together.</span>
              </p>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-white/50' : 'text-gray-500'}`}>
                Whether you have a project in mind, want to collaborate, or just want to say hi —
                my inbox is always open.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              {socials.map((s) => {
                const Icon = s.icon
                const color = typeof s.color === 'function' ? s.color(isDark) : s.color
                return (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    whileHover={{ x: 5, scale: 1.02 }}
                    className={`flex items-center gap-4 p-4 rounded-2xl border bg-gradient-to-r ${s.bg} ${s.border} transition-all duration-200 hover:shadow-lg group`}
                    style={{ '--shadow-color': `${color}25` }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${color}20`, border: `1px solid ${color}30` }}
                    >
                      <Icon size={18} style={{ color }} />
                    </div>
                    <div>
                      <p className={`text-xs font-medium mb-0.5 ${isDark ? 'text-white/40' : 'text-gray-400'}`}>
                        {s.label}
                      </p>
                      <p className={`text-sm font-medium ${isDark ? 'text-white/80' : 'text-gray-700'}`}>
                        {s.value}
                      </p>
                    </div>
                    <div className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={color}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M7 17L17 7M7 7h10v10" />
                      </svg>
                    </div>
                  </motion.a>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
