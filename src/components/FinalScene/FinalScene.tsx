import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { RevealWrapper } from '@/components/ui/RevealWrapper'

export function FinalScene() {
  return (
    <section className="relative py-32 px-6 flex flex-col items-center justify-center overflow-hidden" style={{ background: '#1A1208' }}>
      {/* Background Images */}
      <div className="absolute inset-0 flex flex-col md:flex-row opacity-20 pointer-events-none">
        <div className="flex-1 bg-cover bg-center" style={{ backgroundImage: 'url(/photos/photo-029.jpg)' }} />
        <div className="flex-1 bg-cover bg-center hidden md:block" style={{ backgroundImage: 'url(/photos/photo-013.jpg)' }} />
      </div>
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #1A1208, transparent 40%, #1A1208)' }} />
      <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, #1A1208, transparent 80%, #1A1208)' }} />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <RevealWrapper>
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex justify-center mb-8"
          >
            <Heart className="w-16 h-16" style={{ color: '#E8C4B8', fill: '#E8C4B8' }} />
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-kannada font-bold mb-6 leading-tight" style={{ color: '#FAF5ED' }}>
            ಮಂಜುನಾಥ್ —<br />ನಮ್ಮ ಕುಟುಂಬದ ಹೃದಯ
          </h2>
          
          <p className="text-2xl md:text-3xl font-kannada mb-12" style={{ color: '#C9A84C' }}>
            ಹುಟ್ಟುಹಬ್ಬದ ಹಾರ್ದಿಕ ಶುಭಾಶಯಗಳು ❤️
          </p>
          
          <div className="w-24 h-px mx-auto mb-8" style={{ background: 'rgba(201,168,76,0.5)' }} />
          
          <p className="font-kannada text-sm" style={{ color: 'rgba(232,196,184,0.6)' }}>
            ಪ್ರೀತಿಯಿಂದ: ಶೋಭಾರಾಣಿ, ಹೇಮಶ್ರೀ, ಧರಣಿ, ಧರ್ಶಿನಿ
          </p>
        </RevealWrapper>
      </div>
    </section>
  )
}
