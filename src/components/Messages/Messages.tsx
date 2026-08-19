import { MESSAGES } from '@/data/messages'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { Quote } from 'lucide-react'

export function Messages() {
  return (
    <section id="messages" className="py-24 px-6" style={{ background: '#F0E8D8' }}>
      <div className="max-w-6xl mx-auto">
        <RevealWrapper>
          <p className="text-center font-kannada text-sm tracking-widest mb-2" style={{ color: '#C9A84C', letterSpacing: '0.2em' }}>ಪ್ರೀತಿಯ</p>
          <h2 className="text-4xl md:text-5xl font-kannada font-bold text-center mb-16" style={{ color: '#4A1528' }}>ಶುಭಾಶಯಗಳು</h2>
        </RevealWrapper>

        <div className="grid md:grid-cols-2 gap-6">
          {MESSAGES.map((msg, i) => (
            <RevealWrapper key={msg.id} delay={i * 0.1} direction={i % 2 === 0 ? 'left' : 'right'}>
              <div 
                className="p-8 rounded-3xl h-full relative"
                style={{ 
                  background: '#FAF5ED', 
                  border: '1px solid rgba(201,168,76,0.2)',
                  boxShadow: '0 8px 32px rgba(74,21,40,0.05)'
                }}
              >
                <Quote className="absolute top-8 right-8 w-8 h-8 opacity-20" style={{ color: '#C9A84C' }} />
                
                {msg.isPlaceholder && (
                  <span className="inline-block px-3 py-1 text-xs rounded-full mb-4 font-kannada" style={{ background: 'rgba(74,21,40,0.1)', color: '#4A1528' }}>
                    ಮಾದರಿ ಸಂದೇಶ (Placeholder)
                  </span>
                )}
                
                <p className="font-kannada text-lg md:text-xl leading-relaxed mb-8" style={{ color: '#1A1208' }}>
                  "{msg.messageKannada}"
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-kannada font-bold text-xl" style={{ background: '#4A1528', color: '#FAF5ED' }}>
                    {msg.fromKannada[0]}
                  </div>
                  <div>
                    <p className="font-kannada font-bold" style={{ color: '#4A1528' }}>{msg.fromKannada}</p>
                    <p className="font-kannada text-sm" style={{ color: '#9E7D30' }}>ಇಂದ: {msg.toKannada}</p>
                  </div>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
    </section>
  )
}
