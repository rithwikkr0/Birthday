import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { ChevronDown } from 'lucide-react'

const LINES = [
  'ಒಂದು ಮನೆಯ ಕಥೆ...',
  'ಒಂದು ಕುಟುಂಬದ ಕಥೆ...',
  'ಆ ಕುಟುಂಬದ ಹೃದಯವಾದ ಒಬ್ಬ ವ್ಯಕ್ತಿಯ ಕಥೆ...',
]

export function Hero() {
  const [phase, setPhase] = useState(0)
  // phase 0-2: intro lines, phase 3: main reveal

  useEffect(() => {
    if (phase < 3) {
      const t = setTimeout(() => setPhase(p => p + 1), 2200)
      return () => clearTimeout(t)
    }
  }, [phase])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1A1208 0%, #2D0C18 50%, #1A1208 100%)' }}
    >
      {/* Background photo with overlay */}
      <div className="absolute inset-0">
        <img
          src="/photos/photo-001.jpg"
          alt="ಕುಟುಂಬದ ನೆನಪು"
          className="w-full h-full object-cover object-center opacity-20"
          loading="eager"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, rgba(26,18,8,0.7) 0%, rgba(45,12,24,0.6) 50%, rgba(26,18,8,0.9) 100%)' }} />
      </div>

      {/* Decorative particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 1,
              height: Math.random() * 4 + 1,
              background: '#C9A84C',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.6 + 0.2,
            }}
            animate={{ opacity: [0.2, 0.8, 0.2], y: [0, -20, 0] }}
            transition={{ duration: 3 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 3 }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        {/* Intro lines */}
        <AnimatePresence mode="wait">
          {phase < 3 && (
            <motion.p
              key={phase}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6 }}
              className="text-2xl md:text-3xl font-kannada text-cream/80 mb-8"
              style={{ color: 'rgba(250, 245, 237, 0.8)' }}
            >
              {LINES[phase]}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Main reveal */}
        {phase >= 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg text-gold-light font-kannada tracking-widest uppercase mb-4"
              style={{ color: '#E2C876', letterSpacing: '0.2em' }}
            >
              ನಮ್ಮ ಅಪ್ಪ
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5 }}
              className="text-6xl md:text-8xl font-kannada font-bold mb-6"
              style={{ color: '#C9A84C', textShadow: '0 4px 24px rgba(201,168,76,0.4)' }}
            >
              ಮಂಜುನಾಥ್
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.9 }}
              className="text-2xl md:text-3xl font-kannada"
              style={{ color: '#FAF5ED' }}
            >
              ಹುಟ್ಟುಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು ಅಪ್ಪಾ ❤️
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.4 }}
              className="mt-4 text-lg font-kannada"
              style={{ color: '#E8C4B8' }}
            >
              20 ಆಗಸ್ಟ್ 1985 — 41ನೇ ಹುಟ್ಟುಹಬ್ಬ
            </motion.p>
          </motion.div>
        )}
      </div>

      {/* Scroll indicator */}
      {phase >= 3 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 cursor-pointer"
            onClick={() => document.getElementById('countdown')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <p className="text-sm font-kannada" style={{ color: '#C9A84C' }}>ಮುಂದೆ ನೋಡಿ</p>
            <ChevronDown className="w-6 h-6" style={{ color: '#C9A84C' }} />
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
