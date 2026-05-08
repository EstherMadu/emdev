import { Suspense, useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Float } from '@react-three/drei'
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { HiArrowDown } from 'react-icons/hi'
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa'
import { useTheme } from '../ThemeContext'
import profilePhoto from '../assets/profile.png'

const ROLES = ['Software Engineer', 'Full-Stack Developer', 'API Builder', 'Problem Solver']

const TECH_BADGES = [
  { label: 'React', icon: 'React', style: { top: '-18px', right: '-10px' }, delay: 1.0 },
  { label: 'Django', icon: 'Django', style: { bottom: '40px', left: '-28px' }, delay: 1.15 },
  { label: 'Python', icon: 'Python', style: { top: '38%', right: '-34px' }, delay: 1.3 },
  { label: 'PostgreSQL', icon: 'DB', style: { bottom: '-18px', right: '28px' }, delay: 1.05 },
  { label: 'Tailwind', icon: 'UI', style: { top: '10px', left: '-28px' }, delay: 1.2 },
]

function FloatingMesh({ position, geometry, color, speed = 0.3, scale = 1 }) {
  const ref = useRef()

  useFrame((state) => {
    if (!ref.current) return
    ref.current.rotation.x = state.clock.elapsedTime * speed
    ref.current.rotation.y = state.clock.elapsedTime * (speed * 0.7)
  })

  return (
    <Float speed={1.8} rotationIntensity={0.5} floatIntensity={0.7}>
      <mesh ref={ref} position={position} scale={scale}>
        {geometry === 'ico' && <icosahedronGeometry args={[1, 0]} />}
        {geometry === 'oct' && <octahedronGeometry args={[1, 0]} />}
        {geometry === 'torus' && <torusGeometry args={[1, 0.3, 12, 30]} />}
        {geometry === 'box' && <boxGeometry args={[1, 1, 1]} />}
        <meshStandardMaterial
          color={color}
          wireframe
          emissive={color}
          emissiveIntensity={0.6}
          transparent
          opacity={0.8}
        />
      </mesh>
    </Float>
  )
}

function HeroScene() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[10, 10, 8]} intensity={1.4} color="#a855f7" />
      <pointLight position={[-10, -6, -6]} intensity={0.9} color="#ec4899" />
      <Stars radius={100} depth={80} count={3500} factor={5} saturation={0} fade speed={0.7} />
      <FloatingMesh position={[5, 2, -5]} geometry="ico" color="#a855f7" scale={1.4} speed={0.22} />
      <FloatingMesh position={[-5.5, -2, -4]} geometry="oct" color="#ec4899" scale={1.1} speed={0.3} />
      <FloatingMesh position={[1, 3.5, -7]} geometry="torus" color="#8b5cf6" scale={1.3} speed={0.18} />
      <FloatingMesh position={[-3, 3.5, -6]} geometry="ico" color="#f472b6" scale={0.8} speed={0.38} />
      <FloatingMesh position={[6, -3, -5]} geometry="box" color="#c084fc" scale={0.9} speed={0.27} />
      <FloatingMesh position={[-6.5, 1.5, -7]} geometry="oct" color="#a855f7" scale={0.7} speed={0.24} />
      <FloatingMesh position={[0, -3.5, -5]} geometry="torus" color="#d946ef" scale={0.75} speed={0.32} />
      <gridHelper args={[40, 30, '#3b0764', '#1a0a2e']} position={[0, -4, -2]} />
    </>
  )
}

function AnimLetter({ char, delay }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 70, rotateX: -80 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay, duration: 0.55, ease: [0.215, 0.61, 0.355, 1] }}
      className="inline-block"
      style={{ transformOrigin: 'bottom' }}
    >
      {char}
    </motion.span>
  )
}

function PhotoCard({ isDark }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-1, 1], [12, -12])
  const rotateY = useTransform(x, [-1, 1], [-12, 12])
  const springX = useSpring(rotateX, { stiffness: 120, damping: 18 })
  const springY = useSpring(rotateY, { stiffness: 120, damping: 18 })

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    x.set(((e.clientX - rect.left) / rect.width - 0.5) * 2)
    y.set(((e.clientY - rect.top) / rect.height - 0.5) * 2)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <div style={{ perspective: '1000px' }} className="relative">
      <motion.div
        style={{ rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative cursor-pointer select-none"
      >
        <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-purple-600/25 to-pink-500/20 blur-2xl animate-pulse-glow pointer-events-none" />

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
          className="absolute -inset-[3px] rounded-[32px] pointer-events-none"
          style={{
            background: 'conic-gradient(from 0deg, #a855f7, #ec4899, #8b5cf6, #f472b6, #a855f7)',
          }}
        />

        <div
          className={`absolute -inset-[1px] rounded-[30px] pointer-events-none ${
            isDark ? 'bg-[#0a0a0f]' : 'bg-[#f8f7ff]'
          }`}
        />

        <div
          className={`relative w-64 h-72 sm:w-80 sm:h-96 rounded-[28px] overflow-hidden ${
            isDark
              ? 'bg-gradient-to-br from-[#1a0a2e] via-[#120820] to-[#0a0a0f]'
              : 'bg-gradient-to-br from-purple-50 via-pink-50 to-white'
          }`}
        >
          <img
            src={profilePhoto}
            alt="Esther Maduabuchi"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-black/20 pointer-events-none" />
        </div>

        {TECH_BADGES.map((badge) => (
          <motion.div
            key={badge.label}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: badge.delay, duration: 0.4, type: 'spring' }}
            style={{ ...badge.style, translateZ: 30 }}
            className={`absolute flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-semibold shadow-xl animate-float ${
              isDark
                ? 'bg-[#1a0a2e]/90 border border-purple-500/30 text-white backdrop-blur-sm'
                : 'bg-white/90 border border-purple-200 text-gray-700 backdrop-blur-sm shadow-purple-100'
            }`}
          >
            <span>{badge.icon}</span>
            {badge.label}
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export default function Hero() {
  const { isDark } = useTheme()
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setRoleIndex((p) => (p + 1) % ROLES.length), 2600)
    return () => clearInterval(t)
  }, [])

  const name1 = 'ESTHER'
  const name2 = 'MADUABUCHI'
  const baseDelay = 0.35
  const letterDelay = 0.055

  return (
    <section
      id="hero"
      className={`relative min-h-screen flex items-center overflow-hidden ${
        isDark
          ? 'bg-gradient-to-br from-[#0a0a0f] via-[#0f0820] to-[#0a0a0f]'
          : 'bg-gradient-to-br from-[#f8f7ff] via-[#ede8ff] to-[#fdf2f8]'
      }`}
    >
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 10], fov: 60 }} dpr={[1, 1.5]} gl={{ antialias: false }}>
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </Canvas>
      </div>

      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] -left-32 w-[500px] h-[500px] bg-purple-700/18 rounded-full blur-[150px]" />
        <div className="absolute bottom-[5%] -right-32 w-[450px] h-[450px] bg-pink-500/15 rounded-full blur-[130px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-600/8 rounded-full blur-[180px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-20">
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 xl:gap-20 items-center">
          <div className="flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono mb-6 ${
                isDark
                  ? 'bg-white/[0.05] border border-white/10 text-purple-300'
                  : 'bg-purple-50 border border-purple-200 text-purple-600'
              }`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              available for opportunities
              <span className="opacity-60 animate-pulse">_</span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22, duration: 0.5 }}
              className={`text-lg sm:text-xl font-light mb-1 ${isDark ? 'text-white/50' : 'text-gray-400'}`}
            >
              Hi, I'm
            </motion.p>

            <h1 className="overflow-hidden leading-none mb-2" style={{ perspective: '600px' }}>
              <div className={`text-6xl sm:text-7xl xl:text-8xl font-black tracking-tight ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
                {[...name1].map((c, i) => (
                  <AnimLetter key={i} char={c} delay={baseDelay + i * letterDelay} />
                ))}
              </div>
              <div className="text-6xl sm:text-7xl xl:text-8xl font-black tracking-tight gradient-text">
                {[...name2].map((c, i) => (
                  <AnimLetter
                    key={i}
                    char={c}
                    delay={baseDelay + name1.length * letterDelay + 0.08 + i * letterDelay}
                  />
                ))}
              </div>
            </h1>

            <div
              className={`flex items-center gap-2 mt-5 mb-4 text-lg sm:text-xl font-medium ${
                isDark ? 'text-white/60' : 'text-gray-500'
              }`}
            >
              <span>I'm a</span>
              <div className="overflow-hidden h-[1.5em] min-w-[240px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -28, opacity: 0 }}
                    transition={{ duration: 0.32, ease: 'easeInOut' }}
                    className="gradient-text font-bold block"
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              className={`text-base sm:text-lg max-w-lg leading-relaxed mb-8 ${
                isDark ? 'text-white/45' : 'text-gray-500'
              }`}
            >
              I design and build scalable web applications, dashboards, APIs, and business
              systems that <span className={isDark ? 'text-white/70 font-medium' : 'text-gray-700 font-medium'}>solve real problems</span>.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0, duration: 0.6 }}
              className="flex flex-wrap items-center gap-3 mb-10"
            >
              <motion.button
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(168,85,247,0.4)' }}
                whileTap={{ scale: 0.97 }}
                className="px-7 py-3.5 rounded-full font-semibold text-sm bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-xl shadow-purple-500/30 transition-all duration-300"
              >
                View Projects
              </motion.button>
              <motion.button
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className={`px-7 py-3.5 rounded-full font-semibold text-sm border transition-all duration-300 ${
                  isDark
                    ? 'border-white/15 text-white/80 hover:bg-white/[0.06] hover:border-white/25'
                    : 'border-purple-200 text-purple-700 hover:bg-purple-50'
                }`}
              >
                Contact Me
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1 }}
              className="flex flex-wrap items-center gap-8"
            >
              <div className="flex items-center gap-3">
                {[
                  { Icon: FaGithub, href: 'https://github.com/EstherMadu', label: 'GitHub' },
                  { Icon: FaLinkedinIn, href: 'https://www.linkedin.com/in/esther-maduabuchi/', label: 'LinkedIn' },
                  { Icon: FaWhatsapp, href: 'https://wa.me/2349022805152', label: 'WhatsApp' },
                ].map(({ Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-2.5 rounded-xl transition-all ${
                      isDark
                        ? 'bg-white/[0.06] text-white/50 hover:text-purple-400 hover:bg-white/10 border border-white/[0.06]'
                        : 'bg-white text-gray-400 hover:text-purple-600 hover:bg-purple-50 shadow-sm border border-gray-100'
                    }`}
                  >
                    <Icon size={16} />
                  </motion.a>
                ))}
              </div>

              <div className={`w-px h-8 ${isDark ? 'bg-white/10' : 'bg-gray-200'}`} />

              {[
                { v: '4+', l: 'Projects' },
                { v: '10+', l: 'Technologies' },
                { v: '2+', l: 'Years' },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <p className="text-xl font-bold gradient-text leading-none">{s.v}</p>
                  <p className={`text-[11px] mt-0.5 ${isDark ? 'text-white/30' : 'text-gray-400'}`}>{s.l}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.8, ease: 'easeOut' }}
            className="hidden lg:flex justify-center"
          >
            <PhotoCard isDark={isDark} />
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.7 }}
        className="relative z-10 flex lg:hidden justify-center pb-10 px-5"
      >
        <PhotoCard isDark={isDark} />
      </motion.div>

      <motion.button
        onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className={`absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-1.5 transition-colors ${
          isDark ? 'text-white/20 hover:text-white/45' : 'text-gray-300 hover:text-gray-500'
        }`}
      >
        <span className="text-[9px] tracking-[0.25em] uppercase font-medium">Scroll</span>
        <motion.div animate={{ y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.7 }}>
          <HiArrowDown size={14} />
        </motion.div>
      </motion.button>
    </section>
  )
}
