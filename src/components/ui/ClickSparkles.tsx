import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Sparkle {
  id: number
  x: number
  y: number
  color: string
  size: number
  angle: number
  distance: number
}

const COLORS = ['#C9A84C', '#E2C876', '#E8C4B8', '#FAF5ED', '#FFD700']

export function ClickSparkles() {
  const [sparkles, setSparkles] = useState<Sparkle[]>([])

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      // Don't trigger if clicked on video/audio control to avoid distraction
      const target = e.target as HTMLElement
      if (target?.tagName === 'INPUT') return

      const count = 6
      const newSparkles: Sparkle[] = []
      const timestamp = Date.now()

      for (let i = 0; i < count; i++) {
        const angle = (i / count) * 360 + (Math.random() * 30 - 15)
        newSparkles.push({
          id: timestamp + i + Math.random(),
          x: e.clientX,
          y: e.clientY,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          size: Math.random() * 6 + 4,
          angle: (angle * Math.PI) / 180,
          distance: Math.random() * 40 + 25,
        })
      }

      setSparkles(prev => [...prev.slice(-24), ...newSparkles])
    }

    window.addEventListener('click', handleClick)
    return () => window.removeEventListener('click', handleClick)
  }, [])

  useEffect(() => {
    if (sparkles.length === 0) return
    const timer = setTimeout(() => {
      setSparkles([])
    }, 700)
    return () => clearTimeout(timer)
  }, [sparkles])

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {sparkles.map(s => (
          <motion.div
            key={s.id}
            initial={{
              x: s.x,
              y: s.y,
              scale: 1,
              opacity: 1,
            }}
            animate={{
              x: s.x + Math.cos(s.angle) * s.distance,
              y: s.y + Math.sin(s.angle) * s.distance,
              scale: 0,
              opacity: 0,
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              position: 'fixed',
              left: 0,
              top: 0,
              width: s.size,
              height: s.size,
              borderRadius: '50%',
              backgroundColor: s.color,
              boxShadow: `0 0 8px ${s.color}`,
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
