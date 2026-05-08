import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import { motion } from 'framer-motion'
import { useTheme } from '../ThemeContext'

// Orbital ring with spheres travelling along it
function OrbitRing({ radius, speed, color, tiltX = 0, tiltZ = 0, sphereCount = 3 }) {
  const groupRef = useRef()

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * speed
    }
  })

  const spheres = Array.from({ length: sphereCount }, (_, i) => {
    const angle = (i / sphereCount) * Math.PI * 2
    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius
    return { x, z }
  })

  return (
    <group rotation={[tiltX, 0, tiltZ]}>
      {/* Visible ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.015, 8, 80]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} transparent opacity={0.4} />
      </mesh>
      {/* Travelling spheres */}
      <group ref={groupRef}>
        {spheres.map((pos, i) => (
          <mesh key={i} position={[pos.x, 0, pos.z]}>
            <sphereGeometry args={[0.12, 16, 16]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.9}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
        ))}
      </group>
    </group>
  )
}

// Central glowing sphere
function CoreSphere() {
  const ref = useRef()

  useFrame((state) => {
    if (ref.current) {
      ref.current.material.emissiveIntensity = 0.5 + Math.sin(state.clock.elapsedTime * 1.5) * 0.25
    }
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.55, 64, 64]} />
      <meshStandardMaterial
        color="#a855f7"
        emissive="#a855f7"
        emissiveIntensity={0.5}
        roughness={0.15}
        metalness={0.9}
      />
    </mesh>
  )
}

// Particle field
function Particles({ count = 120 }) {
  const positions = Array.from({ length: count }, () => ({
    x: (Math.random() - 0.5) * 14,
    y: (Math.random() - 0.5) * 14,
    z: (Math.random() - 0.5) * 14,
  }))

  return (
    <>
      {positions.map((pos, i) => (
        <mesh key={i} position={[pos.x, pos.y, pos.z]}>
          <sphereGeometry args={[0.022, 4, 4]} />
          <meshStandardMaterial
            color={i % 2 === 0 ? '#a855f7' : '#ec4899'}
            emissive={i % 2 === 0 ? '#a855f7' : '#ec4899'}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </>
  )
}

function AtomScene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 0, 0]} intensity={2.5} color="#a855f7" distance={8} />
      <pointLight position={[5, 5, 5]} intensity={0.6} color="#ec4899" />
      <pointLight position={[-5, -5, -5]} intensity={0.4} color="#8b5cf6" />

      {/* Stars background */}
      <Stars radius={60} depth={50} count={1500} factor={3} saturation={0} fade speed={0.5} />

      {/* Particle field */}
      <Particles count={100} />

      {/* Core */}
      <CoreSphere />

      {/* Orbital rings at different tilts */}
      <OrbitRing radius={1.8} speed={0.6} color="#a855f7" tiltX={0.5} sphereCount={2} />
      <OrbitRing radius={2.6} speed={-0.4} color="#ec4899" tiltX={1.2} tiltZ={0.3} sphereCount={3} />
      <OrbitRing radius={3.5} speed={0.25} color="#8b5cf6" tiltX={0.2} tiltZ={1.1} sphereCount={4} />
    </>
  )
}

const features = [
  { icon: 'React', label: 'React' },
  { icon: 'Python', label: 'Python' },
  { icon: 'DB', label: 'PostgreSQL' },
  { icon: 'Django', label: 'Django' },
  { icon: 'UI', label: 'Tailwind' },
  { icon: 'API', label: 'REST API' },
]

export default function Scene3D() {
  const { isDark } = useTheme()

  return (
    <section
      id="scene3d"
      className={`py-24 px-5 sm:px-8 ${isDark ? 'bg-[#0a0a0f]' : 'bg-[#f8f7ff]'}`}
    >
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className={`text-sm font-mono font-medium tracking-widest uppercase mb-3 ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
            Interactive
          </p>
          <h2 className={`text-3xl sm:text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
            My Tech <span className="gradient-text">Universe</span>
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto mb-4" />
          <p className={`text-sm ${isDark ? 'text-white/35' : 'text-gray-400'}`}>
            Drag to rotate · Scroll to zoom
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left - 3D Canvas */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className={`relative h-[420px] sm:h-[500px] rounded-3xl overflow-hidden ${
              isDark
                ? 'bg-gradient-to-br from-[#0d0820] to-[#0a0a0f] border border-purple-500/15'
                : 'bg-gradient-to-br from-[#f0ebff] to-[#fdf2f8] border border-purple-200/50'
            }`}
          >
            <Canvas
              camera={{ position: [0, 0, 9], fov: 55 }}
              dpr={[1, 1.5]}
              gl={{ antialias: false }}
            >
              <Suspense fallback={null}>
                <AtomScene />
              </Suspense>
              <OrbitControls
                enableZoom={true}
                minDistance={5}
                maxDistance={14}
                enablePan={false}
                autoRotate
                autoRotateSpeed={0.5}
              />
            </Canvas>
            {/* Corner label */}
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end pointer-events-none">
              <span className={`text-xs font-mono ${isDark ? 'text-white/20' : 'text-purple-200'}`}>
                threejs × react-three-fiber
              </span>
            </div>
          </motion.div>

          {/* Right - text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            <h3 className={`text-2xl sm:text-3xl font-bold mb-4 ${isDark ? 'text-white' : 'text-[#0f0720]'}`}>
              A Cohesive Stack,{' '}
              <span className="gradient-text">Built for Impact</span>
            </h3>
            <p className={`text-base leading-relaxed mb-8 ${isDark ? 'text-white/55' : 'text-gray-500'}`}>
              Every technology in my stack is chosen deliberately. From React frontends that users
              love to Django backends that hold up under pressure - I build systems that work
              together seamlessly to deliver results.
            </p>

            {/* Tech badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              {features.map((f) => (
                <motion.div
                  key={f.label}
                  whileHover={{ scale: 1.08, y: -3 }}
                  className={`glass-card grad-border flex items-center gap-2 px-4 py-2.5 cursor-default transition-all ${
                    isDark ? 'hover:bg-white/[0.07]' : 'hover:bg-purple-50'
                  }`}
                >
                  <span>{f.icon}</span>
                  <span className={`text-sm font-medium ${isDark ? 'text-white/80' : 'text-gray-700'}`}>
                    {f.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Highlighted stat */}
            <div
              className={`p-5 rounded-2xl ${
                isDark
                  ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20'
                  : 'bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-100'
              }`}
            >
              <p className={`text-sm ${isDark ? 'text-white/60' : 'text-gray-500'}`}>
                <span className="gradient-text font-bold text-base">Full-stack from scratch</span>
                {' '}- databases designed, APIs built, frontends polished, and servers configured.
                Every layer, hands-on.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
