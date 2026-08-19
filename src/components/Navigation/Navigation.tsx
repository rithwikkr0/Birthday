import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const LINKS = [
  { href: '#family', label: 'ಕುಟುಂಬ' },
  { href: '#timeline', label: 'ಕಾಲರೇಖೆ' },
  { href: '#gallery', label: 'ನೆನಪುಗಳು' },
  { href: '#messages', label: 'ಶುಭಾಶಯಗಳು' },
  { href: '#celebration', label: 'ಆಚರಣೆ' },
]

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'py-4 backdrop-blur-md shadow-md' : 'py-6'
        }`}
        style={{
          background: isScrolled ? 'rgba(26, 18, 8, 0.92)' : 'transparent',
          borderBottom: isScrolled ? '1px solid rgba(201, 168, 76, 0.2)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a
            href="#hero"
            className="font-display font-bold text-2xl tracking-wider transition-colors hover:opacity-80 flex items-center gap-2"
            style={{ color: '#C9A84C' }}
          >
            <span>APPA</span>
            <span className="text-xs font-kannada px-2 py-0.5 rounded-full bg-[#4A1528] text-[#FAF5ED] border border-[#C9A84C]/40">
              41
            </span>
          </a>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="font-kannada text-sm transition-colors hover:text-[#C9A84C] relative py-1"
                style={{ color: '#FAF5ED' }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setIsOpen(true)}
            style={{ color: '#C9A84C' }}
            aria-label="ಮೆನು ತೆರೆಯಿರಿ"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] flex flex-col p-6 backdrop-blur-xl"
            style={{ background: 'rgba(26, 18, 8, 0.98)' }}
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-display font-bold text-2xl" style={{ color: '#C9A84C' }}>
                APPA 41
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 -mr-2"
                style={{ color: '#C9A84C' }}
                aria-label="ಮೆನು ಮುಚ್ಚಿ"
              >
                <X className="w-8 h-8" />
              </button>
            </div>

            <div className="flex flex-col gap-6 items-center mt-8">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="font-kannada text-xl transition-colors hover:text-[#C9A84C]"
                  style={{ color: '#FAF5ED' }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
