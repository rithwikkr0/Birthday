import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import confetti from 'canvas-confetti'
import { Sparkles, Wind, Mic, MicOff, RotateCcw, Heart } from 'lucide-react'

// Web Audio API Synthesizer for Realistic Sound Effects
function playBlowSound() {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    const ctx = new AudioContextClass()
    
    // Create white noise buffer for realistic breath/blow sound
    const bufferSize = ctx.sampleRate * 0.25
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1
    }

    const noise = ctx.createBufferSource()
    noise.buffer = buffer

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(400, ctx.currentTime)
    filter.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.25)

    const gain = ctx.createGain()
    gain.gain.setValueAtTime(0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25)

    noise.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    noise.start()
    setTimeout(() => ctx.close(), 300)
  } catch {
    // Audio context may be restricted before gesture
  }
}

function playFanfareChime() {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    const ctx = new AudioContextClass()

    const notes = [523.25, 659.25, 783.99, 1046.5] // C5, E5, G5, C6 celebratory chord
    notes.forEach((freq, index) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = 'sine'
      osc.frequency.value = freq

      const startTime = ctx.currentTime + index * 0.08
      gain.gain.setValueAtTime(0, startTime)
      gain.gain.linearRampToValueAtTime(0.2, startTime + 0.05)
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 1.2)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(startTime)
      osc.stop(startTime + 1.3)
    })
    setTimeout(() => ctx.close(), 2000)
  } catch {
    // Audio fallback
  }
}

export function BirthdayCake() {
  const TOTAL_CANDLES = 41
  const [litCandles, setLitCandles] = useState<boolean[]>(Array(TOTAL_CANDLES).fill(true))
  const [celebrated, setCelebrated] = useState(false)
  const [isMicActive, setIsMicActive] = useState(false)
  const [smokeList, setSmokeList] = useState<{ id: number; left: string; bottom: number }[]>([])
  const audioContextRef = useRef<AudioContext | null>(null)
  const micStreamRef = useRef<MediaStream | null>(null)

  const activeCount = litCandles.filter(Boolean).length

  // Calculate 41 candle coordinates across 3 cake tiers
  const candlePositions = Array.from({ length: TOTAL_CANDLES }).map((_, i) => {
    let tier = 0, indexInTier = i, tierTotal = 20
    if (i >= 20 && i < 34) {
      tier = 1
      indexInTier = i - 20
      tierTotal = 14
    } else if (i >= 34) {
      tier = 2
      indexInTier = i - 34
      tierTotal = 7
    }

    const percentage = (indexInTier / Math.max(1, tierTotal - 1)) * 84 + 8
    const bottom = tier === 0 ? 95 : tier === 1 ? 165 : 235
    const tierWidth = tier === 0 ? 320 : tier === 1 ? 240 : 150

    return {
      id: i,
      tier,
      bottom,
      tierWidth,
      left: `calc(50% - ${tierWidth / 2}px + ${(percentage / 100) * tierWidth}px)`,
    }
  })

  // Extinguish a single candle with realistic sound and rising smoke
  const extinguishCandle = (index: number) => {
    if (!litCandles[index]) return
    playBlowSound()

    setLitCandles(prev => {
      const next = [...prev]
      next[index] = false
      return next
    })

    const pos = candlePositions[index]
    setSmokeList(prev => [...prev, { id: Date.now() + Math.random(), left: pos.left, bottom: pos.bottom + 30 }])
  }

  // Blow all candles
  const blowAll = () => {
    playBlowSound()
    candlePositions.forEach((pos, i) => {
      if (litCandles[i]) {
        setTimeout(() => {
          setSmokeList(prev => [...prev, { id: Date.now() + i, left: pos.left, bottom: pos.bottom + 30 }])
        }, i * 15)
      }
    })
    setLitCandles(Array(TOTAL_CANDLES).fill(false))
  }

  // Relight all candles
  const relight = () => {
    setLitCandles(Array(TOTAL_CANDLES).fill(true))
    setCelebrated(false)
    setSmokeList([])
  }

  // Celebration fireworks when all 41 candles are extinguished
  useEffect(() => {
    if (activeCount === 0 && !celebrated) {
      setCelebrated(true)
      playFanfareChime()

      // Grand confetti cascade
      const duration = 4000
      const end = Date.now() + duration
      const frame = () => {
        confetti({
          particleCount: 7,
          angle: 60,
          spread: 60,
          origin: { x: 0, y: 0.7 },
          colors: ['#4A1528', '#C9A84C', '#E2C876', '#FAF5ED', '#E8C4B8'],
        })
        confetti({
          particleCount: 7,
          angle: 120,
          spread: 60,
          origin: { x: 1, y: 0.7 },
          colors: ['#4A1528', '#C9A84C', '#E2C876', '#FAF5ED', '#E8C4B8'],
        })
        if (Date.now() < end) requestAnimationFrame(frame)
      }
      frame()

      // Stop mic if active
      if (isMicActive) stopMic()
    }
  }, [activeCount, celebrated])

  // Clear smoke particles after they rise
  useEffect(() => {
    if (smokeList.length === 0) return
    const timer = setTimeout(() => {
      setSmokeList([])
    }, 1400)
    return () => clearTimeout(timer)
  }, [smokeList])

  // Microphone Blow Detection
  const startMic = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      micStreamRef.current = stream
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      const ctx = new AudioContextClass()
      audioContextRef.current = ctx

      const analyser = ctx.createAnalyser()
      analyser.fftSize = 512
      const source = ctx.createMediaStreamSource(stream)
      source.connect(analyser)

      const buffer = new Uint8Array(analyser.frequencyBinCount)
      setIsMicActive(true)

      const checkBlow = () => {
        if (!micStreamRef.current) return
        analyser.getByteFrequencyData(buffer)

        // Calculate average energy in the low-mid frequency spectrum characteristic of blowing
        let sum = 0
        for (let i = 0; i < 40; i++) sum += buffer[i]
        const average = sum / 40

        if (average > 75) {
          // Blow detected! Extinguish random active candles in quick succession
          setLitCandles(prev => {
            const activeIndices = prev.map((val, idx) => (val ? idx : -1)).filter(idx => idx !== -1)
            if (activeIndices.length > 0) {
              playBlowSound()
              const randomIdx = activeIndices[Math.floor(Math.random() * activeIndices.length)]
              const next = [...prev]
              next[randomIdx] = false
              const pos = candlePositions[randomIdx]
              setSmokeList(s => [...s, { id: Date.now() + Math.random(), left: pos.left, bottom: pos.bottom + 30 }])
              return next
            }
            return prev
          })
        }
        requestAnimationFrame(checkBlow)
      }
      checkBlow()
    } catch {
      alert('ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ಸಿಗಲಿಲ್ಲ. ಮೇಣದಬತ್ತಿಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ ಆರಿಸಬಹುದು!')
      setIsMicActive(false)
    }
  }

  const stopMic = () => {
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach(track => track.stop())
      micStreamRef.current = null
    }
    if (audioContextRef.current) {
      audioContextRef.current.close()
      audioContextRef.current = null
    }
    setIsMicActive(false)
  }

  useEffect(() => {
    return () => {
      stopMic()
    }
  }, [])

  return (
    <section id="celebration" className="py-28 px-4 sm:px-6 relative overflow-hidden" style={{ background: '#1A1208' }}>
      {/* Dynamic Ambiance Glow based on lit candles */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-1000"
        style={{
          background: `radial-gradient(ellipse at 50% 65%, rgba(201, 168, 76, ${0.15 + (activeCount / 41) * 0.25}) 0%, transparent 60%)`,
        }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <RevealWrapper>
          <span className="font-display font-semibold text-xs tracking-widest text-[#C9A84C] uppercase border border-[#C9A84C]/40 px-3 py-1 rounded-full">
            INTERACTIVE 3D CAKE
          </span>
          <h2 className="text-4xl md:text-6xl font-kannada font-bold mt-4 mb-4 text-[#FAF5ED]">
            {celebrated ? 'ಹುಟ್ಟುಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು ಅಪ್ಪಾ! ❤️' : 'ಅಪ್ಪನ 41ನೇ ಹುಟ್ಟುಹಬ್ಬದ ಕೇಕ್'}
          </h2>
          <p className="font-kannada text-sm md:text-base text-[#E8C4B8] max-w-xl mx-auto mb-10">
            {celebrated
              ? 'ಎಲ್ಲಾ 41 ಮೇಣದಬತ್ತಿಗಳನ್ನು ಆರಿಸಿ ಆಚರಿಸಲಾಗಿದೆ! ನಿಮ್ಮ ಎಲ್ಲಾ ಕನಸುಗಳು ನನಸಾಗಲಿ.'
              : 'ಮೇಣದಬತ್ತಿಗಳ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ ಅಥವಾ ಮೈಕ್ರೋಫೋನ್ ಮೂಲಕ ಊದಿ ಆರಿಸಿ.'}
          </p>
        </RevealWrapper>

        {/* Counter Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4A1528]/80 border border-[#C9A84C]/40 text-xs font-kannada text-[#FAF5ED] mb-12 shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
          <span>ಉಳಿದಿರುವ ಮೇಣದಬತ್ತಿಗಳು: <strong className="text-[#C9A84C] text-sm">{activeCount}</strong> / 41</span>
        </div>

        {/* ========================================================================= */}
        {/* REALISTIC 3D MULTI-TIER BIRTHDAY CAKE */}
        {/* ========================================================================= */}
        <div className="relative mx-auto select-none" style={{ width: '360px', height: '340px' }}>
          {/* Candlelight Ambient Glow under top tier */}
          {activeCount > 0 && (
            <motion.div
              className="absolute left-1/2 -translate-x-1/2 rounded-full pointer-events-none"
              style={{
                top: '50px',
                width: '280px',
                height: '180px',
                background: 'radial-gradient(circle, rgba(255, 170, 0, 0.4) 0%, rgba(255, 90, 0, 0.15) 50%, transparent 80%)',
                filter: 'blur(20px)',
              }}
              animate={{ opacity: [0.7, 1, 0.8] }}
              transition={{ duration: 0.6, repeat: Infinity, repeatType: 'reverse' }}
            />
          )}

          {/* Luxury Silver/Gold Platter */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[360px] h-10 rounded-[50%] z-0"
            style={{
              background: 'linear-gradient(to right, #4A1528, #C9A84C, #FAF5ED, #C9A84C, #4A1528)',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.8), 0 0 20px rgba(201, 168, 76, 0.3)',
              border: '2px solid rgba(201, 168, 76, 0.5)',
            }}
          />

          {/* BOTTOM TIER (Tier 0) */}
          <div
            className="absolute bottom-[20px] left-1/2 -translate-x-1/2 w-[320px] h-[75px] rounded-2xl z-10 overflow-hidden shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #4A1528 0%, #6B2040 50%, #2D0C18 100%)',
              border: '1px solid rgba(201, 168, 76, 0.4)',
            }}
          >
            {/* Dripping Vanilla Cream Frosting */}
            <div className="absolute top-0 w-full h-5 bg-gradient-to-b from-[#FFFDF9] to-[#FAF5ED]/90 shadow-md rounded-t-xl" />
            <div className="absolute top-4 left-4 w-4 h-6 bg-[#FFFDF9] rounded-full" />
            <div className="absolute top-4 left-16 w-5 h-8 bg-[#FFFDF9] rounded-full" />
            <div className="absolute top-4 left-36 w-4 h-5 bg-[#FFFDF9] rounded-full" />
            <div className="absolute top-4 right-20 w-5 h-7 bg-[#FFFDF9] rounded-full" />
            <div className="absolute top-4 right-6 w-4 h-5 bg-[#FFFDF9] rounded-full" />
            {/* Gold Sugar Pearls */}
            <div className="absolute bottom-2 inset-x-0 flex justify-around px-4">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="w-2.5 h-2.5 rounded-full bg-[#E2C876] shadow-[0_0_4px_#FFD700]" />
              ))}
            </div>
          </div>

          {/* MIDDLE TIER (Tier 1) */}
          <div
            className="absolute bottom-[95px] left-1/2 -translate-x-1/2 w-[240px] h-[70px] rounded-2xl z-20 overflow-hidden shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #6B2040 0%, #9E7D30 60%, #4A1528 100%)',
              border: '1px solid rgba(201, 168, 76, 0.5)',
            }}
          >
            {/* Dripping Cream */}
            <div className="absolute top-0 w-full h-5 bg-gradient-to-b from-[#FFFDF9] to-[#FAF5ED]/90 shadow-md rounded-t-xl" />
            <div className="absolute top-4 left-8 w-4 h-7 bg-[#FFFDF9] rounded-full" />
            <div className="absolute top-4 left-24 w-5 h-5 bg-[#FFFDF9] rounded-full" />
            <div className="absolute top-4 right-12 w-4 h-6 bg-[#FFFDF9] rounded-full" />
            {/* Gold Pearls */}
            <div className="absolute bottom-2 inset-x-0 flex justify-around px-4">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="w-2 h-2 rounded-full bg-[#E2C876] shadow-[0_0_4px_#FFD700]" />
              ))}
            </div>
          </div>

          {/* TOP TIER (Tier 2) */}
          <div
            className="absolute bottom-[165px] left-1/2 -translate-x-1/2 w-[150px] h-[70px] rounded-2xl z-30 overflow-hidden shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #C9A84C 0%, #E2C876 50%, #9E7D30 100%)',
              border: '1px solid rgba(255, 255, 255, 0.4)',
            }}
          >
            {/* Dripping Cream */}
            <div className="absolute top-0 w-full h-6 bg-gradient-to-b from-[#FFFDF9] to-[#FAF5ED] shadow-md rounded-t-xl" />
            <div className="absolute top-4 left-5 w-4 h-6 bg-[#FFFDF9] rounded-full" />
            <div className="absolute top-4 right-6 w-3 h-5 bg-[#FFFDF9] rounded-full" />
            {/* Gold Plaque 41 */}
            <div className="absolute inset-0 flex items-center justify-center pt-3">
              <span className="font-display font-black text-xl text-[#4A1528] tracking-widest drop-shadow-sm">
                41
              </span>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* 41 REALISTIC 3D WAX CANDLES WITH FLAMES */}
          {/* ========================================================================= */}
          {candlePositions.map((candle, i) => {
            const isLit = litCandles[i]
            const zIndex = candle.tier === 0 ? 15 : candle.tier === 1 ? 25 : 35

            return (
              <div
                key={candle.id}
                className="absolute cursor-pointer transition-transform duration-200 hover:scale-125"
                style={{
                  left: candle.left,
                  bottom: `${candle.bottom}px`,
                  width: '6px',
                  height: '24px',
                  zIndex,
                }}
                onClick={() => extinguishCandle(candle.id)}
                title={isLit ? 'ಆರಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ' : 'ಆರಿಸಲಾಗಿದೆ'}
              >
                {/* Candle Wick */}
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-0.5 h-2 bg-[#2D0C18]" />

                {/* Striped Wax Candle Body */}
                <div
                  className="w-full h-full rounded-sm shadow-md"
                  style={{
                    background:
                      i % 3 === 0
                        ? 'repeating-linear-gradient(45deg, #FAF5ED, #FAF5ED 3px, #E8C4B8 3px, #E8C4B8 6px)'
                        : i % 3 === 1
                        ? 'repeating-linear-gradient(45deg, #FAF5ED, #FAF5ED 3px, #C9A84C 3px, #C9A84C 6px)'
                        : 'repeating-linear-gradient(45deg, #FAF5ED, #FAF5ED 3px, #6B2040 3px, #6B2040 6px)',
                    border: '0.5px solid rgba(0,0,0,0.1)',
                  }}
                />

                {/* Multi-layered Realistic Flame */}
                <AnimatePresence>
                  {isLit && (
                    <motion.div
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0, y: -10 }}
                      className="absolute -top-5 left-1/2 candle-flame-real pointer-events-none"
                      style={{ transformOrigin: 'bottom center' }}
                    >
                      {/* Outer Flame Glow */}
                      <div
                        className="w-3.5 h-5 rounded-[50%_50%_50%_50%_/_60%_60%_40%_40%]"
                        style={{
                          background: 'radial-gradient(ellipse at bottom, #FFF 15%, #FFD700 45%, #FF6600 80%)',
                          boxShadow: '0 0 12px #FFAA00, 0 0 24px #FF4400',
                        }}
                      >
                        {/* Inner Blue-White Core */}
                        <div
                          className="w-1.5 h-2 rounded-full absolute bottom-0.5 left-1/2 -translate-x-1/2"
                          style={{ background: '#70D6FF', opacity: 0.8 }}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}

          {/* Rising Smoke Particles when extinguished */}
          {smokeList.map(smoke => (
            <div
              key={smoke.id}
              className="absolute w-3 h-3 rounded-full bg-white/70 smoke-puff pointer-events-none z-50 filter blur-[2px]"
              style={{
                left: smoke.left,
                bottom: `${smoke.bottom}px`,
              }}
            />
          ))}
        </div>

        {/* ========================================================================= */}
        {/* INTERACTION CONTROLS */}
        {/* ========================================================================= */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
          {!celebrated ? (
            <>
              {/* Blow All Button */}
              <motion.button
                onClick={blowAll}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3.5 rounded-full font-kannada font-bold text-base shadow-xl flex items-center gap-2 transition-all"
                style={{
                  background: 'linear-gradient(135deg, #C9A84C 0%, #E2C876 100%)',
                  color: '#1A1208',
                  boxShadow: '0 8px 24px rgba(201, 168, 76, 0.35)',
                }}
              >
                <Wind className="w-5 h-5" />
                ಮೇಣದಬತ್ತಿ ಊದಿ
              </motion.button>

              {/* Mic Blow Toggle */}
              <motion.button
                onClick={isMicActive ? stopMic : startMic}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3.5 rounded-full font-kannada font-semibold text-sm border flex items-center gap-2 transition-all"
                style={{
                  background: isMicActive ? '#4A1528' : 'rgba(255,255,255,0.06)',
                  color: isMicActive ? '#FAF5ED' : '#C9A84C',
                  borderColor: isMicActive ? '#C9A84C' : 'rgba(201,168,76,0.3)',
                }}
              >
                {isMicActive ? (
                  <>
                    <MicOff className="w-4 h-4 text-red-400" />
                    <span>ಮೈಕ್ ನಿಲ್ಲಿಸಿ (ಊದುತ್ತಿದ್ದೀರಿ...)</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" />
                    <span>ಮೈಕ್ ಮೂಲಕ ಊದಿ</span>
                  </>
                )}
              </motion.button>
            </>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-6 rounded-3xl bg-[#4A1528]/80 border-2 border-[#C9A84C] max-w-lg shadow-2xl backdrop-blur-md"
              >
                <div className="flex justify-center mb-3">
                  <Heart className="w-8 h-8 text-[#C9A84C] fill-[#C9A84C] animate-pulse" />
                </div>
                <h3 className="text-2xl font-kannada font-bold text-[#C9A84C] mb-2">
                  41ನೇ ಹುಟ್ಟುಹಬ್ಬದ ಸಂಭ್ರಮ!
                </h3>
                <p className="font-kannada text-sm text-[#FAF5ED] leading-relaxed">
                  ಅಪ್ಪಾ, ನಿಮ್ಮ 41ನೇ ವರ್ಷದ ಪ್ರತಿಯೊಂದು ದಿನವೂ ಸಂತೋಷ, ಆರೋಗ್ಯ ಮತ್ತು ನೆಮ್ಮದಿಯಿಂದ ತುಂಬಿರಲಿ ಎಂದು ಹಾರೈಸುತ್ತೇವೆ!
                </p>
              </motion.div>

              <button
                onClick={relight}
                className="px-6 py-2.5 rounded-full font-kannada text-xs font-semibold bg-white/10 hover:bg-white/20 text-[#FAF5ED] border border-white/20 flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                ಮತ್ತೆ ಬೆಳಗಿಸಿ
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
