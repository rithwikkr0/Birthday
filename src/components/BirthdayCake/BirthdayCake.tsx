import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import confetti from 'canvas-confetti'

export function BirthdayCake() {
  const TOTAL_CANDLES = 41
  const [litCandles, setLitCandles] = useState(TOTAL_CANDLES)
  const [celebrated, setCelebrated] = useState(false)

  // Position 41 candles on tiers
  const candles = Array.from({ length: TOTAL_CANDLES }).map((_, i) => {
    // 3 tiers: bottom (20), middle (14), top (7)
    let tier = 0, indexInTier = i, tierTotal = 20
    if (i >= 20 && i < 34) { tier = 1; indexInTier = i - 20; tierTotal = 14 }
    else if (i >= 34) { tier = 2; indexInTier = i - 34; tierTotal = 7 }
    
    // Spread evenly across the width of the tier (0 to 100%)
    const left = `${(indexInTier / Math.max(1, tierTotal - 1)) * 90 + 5}%`
    return { id: i, tier, left }
  })

  const extinguish = (_id: number) => {
    if (litCandles === 0) return
    setLitCandles(prev => Math.max(0, prev - 1))
  }

  const blowAll = () => {
    setLitCandles(0)
  }

  useEffect(() => {
    if (litCandles === 0 && !celebrated) {
      setCelebrated(true)
      const duration = 3000
      const end = Date.now() + duration
      const frame = () => {
        confetti({
          particleCount: 5,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors: ['#4A1528', '#C9A84C', '#E8C4B8']
        })
        confetti({
          particleCount: 5,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors: ['#4A1528', '#C9A84C', '#E8C4B8']
        })
        if (Date.now() < end) requestAnimationFrame(frame)
      }
      frame()
    }
  }, [litCandles, celebrated])

  return (
    <section className="py-24 px-6 overflow-hidden" style={{ background: '#2D0C18' }}>
      <div className="max-w-3xl mx-auto text-center">
        <RevealWrapper>
          <p className="text-sm font-kannada tracking-widest mb-2" style={{ color: '#E8C4B8', letterSpacing: '0.2em' }}>ಆಚರಣೆ</p>
          <h2 className="text-4xl md:text-5xl font-kannada font-bold mb-16" style={{ color: '#C9A84C' }}>
            {celebrated ? 'ಹುಟ್ಟುಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು ಅಪ್ಪಾ! ❤️' : 'ಮೇಣದಬತ್ತಿ ಆರಿಸಿ'}
          </h2>
        </RevealWrapper>

        {/* Cake Visual */}
        <RevealWrapper delay={0.2}>
          <div className="relative mx-auto mt-20" style={{ width: '280px', height: '200px' }}>
            {/* Top Tier */}
            <div className="absolute bottom-[100px] left-1/2 -translate-x-1/2 w-[120px] h-[50px] rounded-t-xl z-30" style={{ background: '#E2C876' }}>
              <div className="absolute top-0 w-full h-3 rounded-t-xl bg-white/40" />
            </div>
            {/* Middle Tier */}
            <div className="absolute bottom-[50px] left-1/2 -translate-x-1/2 w-[200px] h-[50px] rounded-t-xl z-20" style={{ background: '#C9A84C' }}>
              <div className="absolute top-0 w-full h-3 rounded-t-xl bg-white/40" />
            </div>
            {/* Bottom Tier */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[280px] h-[50px] rounded-t-xl z-10" style={{ background: '#9E7D30' }}>
              <div className="absolute top-0 w-full h-3 rounded-t-xl bg-white/40" />
            </div>
            {/* Plate */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-[320px] h-6 rounded-[50%] z-0" style={{ background: '#4A1528', boxShadow: '0 10px 20px rgba(0,0,0,0.5)' }} />

            {/* Candles */}
            {candles.map((candle, i) => {
              const isLit = i < litCandles
              const bottom = candle.tier === 0 ? 50 : candle.tier === 1 ? 100 : 150
              const width = candle.tier === 0 ? 280 : candle.tier === 1 ? 200 : 120
              
              return (
                <div
                  key={candle.id}
                  className="absolute z-40 cursor-pointer"
                  style={{ 
                    left: `calc(50% - ${width/2}px + ${candle.left})`, 
                    bottom: `${bottom}px`,
                    width: '6px',
                    height: '24px'
                  }}
                  onClick={() => extinguish(candle.id)}
                >
                  {/* Body */}
                  <div className="w-full h-full rounded-sm" style={{ background: '#FAF5ED', border: '1px solid #E8C4B8' }} />
                  {/* Flame */}
                  <AnimatePresence>
                    {isLit && (
                      <motion.div
                        initial={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0, y: -10 }}
                        animate={{ 
                          scale: [1, 1.1, 0.9, 1],
                          rotate: [0, -5, 5, 0]
                        }}
                        transition={{ 
                          duration: 0.5 + Math.random() * 0.5, 
                          repeat: Infinity,
                          repeatType: 'mirror'
                        }}
                        className="absolute -top-4 left-1/2 -translate-x-1/2 w-3 h-4 rounded-[50%_50%_50%_50%_/_60%_60%_40%_40%]"
                        style={{ 
                          background: 'radial-gradient(ellipse at bottom, #FFF 10%, #FFD700 40%, #FF8C00 80%)',
                          boxShadow: '0 0 10px #FFD700'
                        }}
                      />
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>
        </RevealWrapper>

        {/* Controls */}
        <RevealWrapper delay={0.4}>
          <div className="mt-20">
            {!celebrated ? (
              <button
                onClick={blowAll}
                className="px-8 py-4 rounded-full font-kannada font-bold text-lg transition-all hover:scale-105 active:scale-95"
                style={{ background: '#C9A84C', color: '#1A1208' }}
              >
                ಎಲ್ಲಾ ಮೇಣದಬತ್ತಿ ಆರಿಸಿ
              </button>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-kannada text-xl"
                style={{ color: '#FAF5ED' }}
              >
                ಪ್ರೀತಿಯ ಅಪ್ಪನಿಗೆ 41ನೇ ಹುಟ್ಟುಹಬ್ಬದ ಸಂಭ್ರಮ
              </motion.div>
            )}
          </div>
        </RevealWrapper>
      </div>
    </section>
  )
}
