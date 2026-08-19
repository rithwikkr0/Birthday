import { motion } from 'framer-motion'
import { useCountdown } from '@/hooks/useCountdown'
import { RevealWrapper } from '@/components/ui/RevealWrapper'

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-20 h-20 md:w-28 md:h-28 rounded-2xl flex items-center justify-center text-3xl md:text-5xl font-bold font-kannada"
        style={{ background: 'rgba(74,21,40,0.8)', color: '#C9A84C', border: '1px solid rgba(201,168,76,0.3)', boxShadow: '0 4px 24px rgba(74,21,40,0.4)' }}
      >
        {String(value).padStart(2, '0')}
      </motion.div>
      <p className="mt-2 text-sm md:text-base font-kannada" style={{ color: '#E8C4B8' }}>{label}</p>
    </div>
  )
}

export function Countdown() {
  const { days, hours, minutes, seconds, isBirthday, isPast } = useCountdown()

  return (
    <section id="countdown" className="py-24 px-6" style={{ background: '#1A1208' }}>
      <div className="max-w-4xl mx-auto text-center">
        <RevealWrapper>
          <p className="font-kannada text-lg tracking-widest mb-4" style={{ color: '#C9A84C', letterSpacing: '0.2em' }}>20 ಆಗಸ್ಟ್ 2026</p>
          {isBirthday ? (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-kannada font-bold" style={{ color: '#C9A84C' }}>
                🎉 ಇಂದು ಅಪ್ಪನ ಹುಟ್ಟುಹಬ್ಬ! 🎉
              </h2>
            </motion.div>
          ) : isPast ? (
            <div>
              <h2 className="text-3xl md:text-5xl font-kannada font-bold" style={{ color: '#FAF5ED' }}>ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು</h2>
              <p className="mt-4 font-kannada" style={{ color: '#E8C4B8' }}>41ನೇ ಹುಟ್ಟುಹಬ್ಬ ಆಚರಿಸಲಾಯಿತು</p>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl md:text-4xl font-kannada font-bold mb-12" style={{ color: '#FAF5ED' }}>
                ಅಪ್ಪನ ಹುಟ್ಟುಹಬ್ಬಕ್ಕೆ ಇನ್ನೆಷ್ಟು ದಿನ...
              </h2>
              <div className="flex items-start justify-center gap-4 md:gap-8 flex-wrap">
                <CountdownUnit value={days} label="ದಿನಗಳು" />
                <CountdownUnit value={hours} label="ಗಂಟೆಗಳು" />
                <CountdownUnit value={minutes} label="ನಿಮಿಷಗಳು" />
                <CountdownUnit value={seconds} label="ಸೆಕೆಂಡುಗಳು" />
              </div>
            </div>
          )}
        </RevealWrapper>
      </div>
    </section>
  )
}
