import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { Home } from 'lucide-react'

export function NewHouse() {
  return (
    <section id="new-house" className="py-24 px-6 relative overflow-hidden" style={{ background: '#FAF5ED' }}>
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%234A1528\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <RevealWrapper>
          <div className="w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-8" style={{ background: 'rgba(201,168,76,0.15)' }}>
            <Home className="w-10 h-10" style={{ color: '#C9A84C' }} />
          </div>
          <p className="text-sm font-kannada tracking-widest mb-2" style={{ color: '#C9A84C', letterSpacing: '0.2em' }}>ನಮ್ಮ</p>
          <h2 className="text-4xl md:text-5xl font-kannada font-bold mb-8" style={{ color: '#4A1528' }}>ಹೊಸ ಮನೆ — ಹೊಸ ಅಧ್ಯಾಯ</h2>
          
          <p className="font-kannada text-xl leading-relaxed mb-16" style={{ color: '#1A1208' }}>
            ಅಪ್ಪನ ಕನಸು, ಕುಟುಂಬದ ಆಸೆ. ಇಷ್ಟು ವರ್ಷಗಳ ಪರಿಶ್ರಮದ ಫಲವಾಗಿ ನಮ್ಮ ಸ್ವಂತ ಮನೆಯ ಕನಸು ನನಸಾಗುತ್ತಿದೆ. ಈ ಹೊಸ ಮನೆಯ ಪ್ರತಿಯೊಂದು ಇಟ್ಟಿಗೆಯಲ್ಲೂ ನಿಮ್ಮ ಪ್ರೀತಿ, ತ್ಯಾಗ ಮತ್ತು ಆಶೀರ್ವಾದವಿದೆ.
          </p>

          <div className="rounded-3xl p-12" style={{ border: '2px dashed rgba(201,168,76,0.5)', background: 'rgba(201,168,76,0.05)' }}>
            <p className="font-kannada text-lg" style={{ color: '#9E7D30' }}>
              ನಿರ್ಮಾಣ ಚಿತ್ರಗಳು ಶೀಘ್ರದಲ್ಲೇ...
            </p>
            <p className="font-kannada text-sm mt-2" style={{ color: '#C9A84C' }}>
              (ಫೋಟೋಗಳನ್ನು ಸೇರಿಸಲು ಕಾಯಲಾಗುತ್ತಿದೆ)
            </p>
          </div>
        </RevealWrapper>
      </div>
    </section>
  )
}
