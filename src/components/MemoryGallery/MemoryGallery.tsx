import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { getGalleryPhotos, type PhotoMeta, type PhotoCategory } from '@/data/photos'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { X, ChevronLeft, ChevronRight, Maximize2, RotateCw, Sparkles, Calendar, Tag } from 'lucide-react'

const CATEGORIES: { id: PhotoCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'ಎಲ್ಲಾ ನೆನಪುಗಳು' },
  { id: 'family', label: 'ಕುಟುಂಬ' },
  { id: 'festival', label: 'ಹಬ್ಬಗಳು' },
  { id: 'temple', label: 'ದೇವಸ್ಥಾನ' },
  { id: 'travel', label: 'ಪ್ರವಾಸ' },
  { id: 'home', label: 'ಮನೆ' },
]

// 4 distinct retro aesthetic themes
type RetroStyle = 'polaroid' | 'vintage-slide' | 'antique-gold' | 'postcard'

const RETRO_STYLES: RetroStyle[] = ['polaroid', 'vintage-slide', 'antique-gold', 'postcard']

const CATEGORY_NAMES_KN: Record<string, string> = {
  all: 'ಎಲ್ಲಾ ನೆನಪುಗಳು',
  family: 'ಕುಟುಂಬ',
  festival: 'ಹಬ್ಬದ ಕ್ಷಣಗಳು',
  temple: 'ದೇವಸ್ಥಾನ ದರ್ಶನ',
  travel: 'ಪ್ರವಾಸದ ದಿನಗಳು',
  home: 'ಮನೆಯ ಸಂಭ್ರಮ',
  couple: 'ದಂಪತಿ',
  daughters: 'ಹೆಣ್ಣುಮಕ್ಕಳು',
  outing: 'ಮಧುರ ಪಯಣ',
  childhood: 'ಹಳೆಯ ನೆನಪುಗಳು',
  celebration: 'ಸಂಭ್ರಮ',
  uncategorized: 'ವಿಶೇಷ ನೆನಪು',
}

interface CardProps {
  photo: PhotoMeta
  index: number
  onSelect: (photo: PhotoMeta) => void
}

function Retro3DCard({ photo, index, onSelect }: CardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const styleType = RETRO_STYLES[index % RETRO_STYLES.length]
  const cardRef = useRef<HTMLDivElement>(null)

  // 3D Parallax Tilt calculation
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 20, stiffness: 300 }
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), springConfig)
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig)
  const glareOpacity = useSpring(useTransform(mouseY, [-0.5, 0.5], [0.3, 0]), springConfig)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || isFlipped) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const clientX = e.clientX - rect.left
    const clientY = e.clientY - rect.top
    mouseX.set(clientX / width - 0.5)
    mouseY.set(clientY / height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  // Random gentle rotation for scrapbook/polaroid feel
  const baseRotation = (index % 5 - 2) * 1.5

  return (
    <div
      className="perspective-1500 break-inside-avoid mb-6 select-none"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="w-full relative preserve-3d cursor-pointer"
        style={{
          rotateX: isFlipped ? 0 : rotateX,
          rotateY: isFlipped ? 180 : rotateY,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, y: 30, rotateZ: baseRotation }}
        whileInView={{ opacity: 1, y: 0, rotateZ: baseRotation }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, delay: (index % 4) * 0.1 }}
      >
        {/* ========================================================================= */}
        {/* FRONT FACE OF 3D RETRO CARD */}
        {/* ========================================================================= */}
        <div
          className={`w-full backface-hidden rounded-2xl relative overflow-hidden transition-all duration-300 ${
            styleType === 'polaroid'
              ? 'p-3 pb-8 bg-[#FFFDF9] shadow-[0_12px_30px_-5px_rgba(0,0,0,0.2),0_0_0_1px_rgba(0,0,0,0.06)]'
              : styleType === 'vintage-slide'
              ? 'p-4 bg-[#231A14] border-2 border-[#5A4333] shadow-[0_15px_35px_-8px_rgba(35,26,20,0.4)] text-[#FAF5ED]'
              : styleType === 'antique-gold'
              ? 'p-3.5 bg-gradient-to-b from-[#FAF5ED] to-[#F0E8D8] border-3 border-[#C9A84C] shadow-[0_12px_32px_rgba(201,168,76,0.25)]'
              : 'p-3 pb-6 bg-[#FCF8F2] border-2 border-dashed border-[#C9A84C]/50 shadow-[0_10px_28px_rgba(74,21,40,0.12)]'
          }`}
          style={{ transform: 'translateZ(1px)' }}
        >
          {/* Washi Tape / Tape Decors */}
          {styleType === 'polaroid' && (
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 washi-tape rotate-[-2deg] rounded-sm z-20 pointer-events-none" />
          )}

          {styleType === 'postcard' && (
            <div className="absolute top-2 right-2 px-2 py-0.5 vintage-stamp rounded text-[10px] font-display text-[#9E7D30] font-bold uppercase tracking-wider z-20 pointer-events-none">
              POST 1985
            </div>
          )}

          {/* Photo Container */}
          <div className="relative overflow-hidden rounded-xl bg-[#E8C4B8]/20 aspect-[4/5] sm:aspect-auto">
            <img
              src={`/photos/${photo.filename}`}
              alt={photo.captionKannada || 'ಕುಟುಂಬದ ಸುಂದರ ನೆನಪು'}
              className="w-full h-auto object-cover rounded-lg transition-transform duration-500 hover:scale-105"
              loading="lazy"
              style={{
                filter:
                  styleType === 'polaroid'
                    ? 'sepia(0.12) contrast(1.05) brightness(1.02)'
                    : styleType === 'vintage-slide'
                    ? 'contrast(1.1) saturate(1.1)'
                    : styleType === 'antique-gold'
                    ? 'sepia(0.08) brightness(1.04)'
                    : 'sepia(0.15) contrast(0.98)',
              }}
            />

            {/* Dynamic 3D Glare effect on mouse tilt */}
            <motion.div
              className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/30 to-transparent"
              style={{ opacity: glareOpacity }}
            />

            {/* Quick Action Overlay on Hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
              <div className="flex justify-between items-center">
                <span className="bg-[#4A1528]/90 text-[#FAF5ED] text-xs font-kannada px-2.5 py-1 rounded-full backdrop-blur-sm border border-[#C9A84C]/40">
                  {CATEGORY_NAMES_KN[photo.category] || 'ನೆನಪು'}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onSelect(photo)
                  }}
                  className="p-2 rounded-full bg-[#1A1208]/80 text-[#FAF5ED] hover:bg-[#C9A84C] hover:text-[#1A1208] transition-colors"
                  title="ಪೂರ್ಣ ಗಾತ್ರ"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-white text-xs font-kannada drop-shadow-md truncate">
                  {photo.captionKannada || 'ಕ್ಲಿಕ್ ಮಾಡಿ ತಿರುಗಿಸಿ'}
                </p>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    setIsFlipped(true)
                  }}
                  className="flex items-center gap-1 text-[11px] font-kannada bg-[#C9A84C] text-[#1A1208] font-bold px-2.5 py-1 rounded-full hover:bg-white transition-colors"
                >
                  <RotateCw className="w-3 h-3" />
                  ತಿರುಗಿಸಿ
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Label Area */}
          <div className="mt-3 px-1 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
              <span className="font-kannada text-xs font-semibold text-[#4A1528] tracking-tight">
                {photo.captionKannada || CATEGORY_NAMES_KN[photo.category] || 'ನೆನಪಿನ ಕ್ಷಣ'}
              </span>
            </div>
            <button
              onClick={() => setIsFlipped(true)}
              className="text-[11px] font-kannada text-[#9E7D30] hover:text-[#4A1528] flex items-center gap-1 font-bold"
            >
              <RotateCw className="w-3 h-3" />
              3D ನೋಟ
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* BACK FACE OF 3D RETRO CARD (FLIPPED 180 DEG) */}
        {/* ========================================================================= */}
        <div
          className="w-full h-full absolute inset-0 backface-hidden rotate-y-180 rounded-2xl p-5 bg-[#FAF5ED] border-2 border-[#C9A84C] shadow-[0_16px_36px_rgba(74,21,40,0.2)] flex flex-col justify-between"
          style={{ transform: 'rotateY(180deg) translateZ(1px)' }}
          onClick={() => setIsFlipped(false)}
        >
          {/* Postcard Header */}
          <div>
            <div className="flex justify-between items-start border-b border-[#C9A84C]/30 pb-3 mb-4">
              <div>
                <span className="font-display font-bold text-lg text-[#4A1528] tracking-widest">
                  MEMORIES
                </span>
                <p className="font-kannada text-xs text-[#9E7D30]">ಕುಟುಂಬದ ನೆನಪಿನ ಪುಟ</p>
              </div>
              <div className="w-10 h-12 border-2 border-dashed border-[#C9A84C] rounded flex flex-col items-center justify-center bg-[#C9A84C]/10">
                <span className="font-display text-[9px] font-bold text-[#4A1528]">APPA</span>
                <span className="text-[10px] font-bold text-[#C9A84C]">41</span>
              </div>
            </div>

            {/* Note Content */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-kannada text-[#4A1528]">
                <Tag className="w-3.5 h-3.5 text-[#C9A84C]" />
                <span>ವರ್ಗ: <strong>{CATEGORY_NAMES_KN[photo.category] || 'ವಿಶೇಷ ನೆನಪು'}</strong></span>
              </div>

              {photo.year && (
                <div className="flex items-center gap-2 text-xs font-kannada text-[#4A1528]">
                  <Calendar className="w-3.5 h-3.5 text-[#C9A84C]" />
                  <span>ವರ್ಷ: <strong>{photo.year}</strong></span>
                </div>
              )}

              <div className="p-3 rounded-xl bg-white/70 border border-[#C9A84C]/20 font-kannada text-xs text-[#6B5A47] leading-relaxed">
                {photo.notes || 'ಮಂಜುನಾಥ್ ಅವರ ಜೀವನ ಪಯಣದ ಒಂದು ಸುಂದರ ಹಾಗೂ ಅಮೂಲ್ಯ ಕ್ಷಣ.'}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 pt-4 border-t border-[#C9A84C]/20">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onSelect(photo)
              }}
              className="flex-1 py-2 px-3 rounded-xl bg-[#4A1528] hover:bg-[#6B2040] text-[#FAF5ED] font-kannada text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#C9A84C]" />
              ಪೂರ್ಣ ಚಿತ್ರ
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation()
                setIsFlipped(false)
              }}
              className="py-2 px-3 rounded-xl bg-[#FAF5ED] border border-[#C9A84C] hover:bg-[#C9A84C]/20 text-[#4A1528] font-kannada text-xs font-bold flex items-center justify-center gap-1 transition-colors"
            >
              <RotateCw className="w-3.5 h-3.5" />
              ಮುಂಭಾಗ
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export function MemoryGallery() {
  const [activeCategory, setActiveCategory] = useState<PhotoCategory | 'all'>('all')
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoMeta | null>(null)

  const allPhotos = getGalleryPhotos()
  const filteredPhotos =
    activeCategory === 'all'
      ? allPhotos
      : allPhotos.filter((p) => p.category === activeCategory)

  // Lightbox handlers
  const currentIndex = selectedPhoto
    ? filteredPhotos.findIndex((p) => p.id === selectedPhoto.id)
    : -1

  const handleNext = () => {
    if (currentIndex >= 0 && currentIndex < filteredPhotos.length - 1) {
      setSelectedPhoto(filteredPhotos[currentIndex + 1])
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedPhoto(filteredPhotos[currentIndex - 1])
    }
  }

  const handleClose = () => setSelectedPhoto(null)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedPhoto) return
      if (e.key === 'Escape') handleClose()
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedPhoto, currentIndex])

  return (
    <section id="gallery" className="py-28 px-4 sm:px-6 relative overflow-hidden" style={{ background: '#FAF5ED' }}>
      {/* Background retro decorative touches */}
      <div className="absolute inset-0 retro-film-grain pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto relative z-10">
        <RevealWrapper>
          <div className="text-center mb-14">
            <span className="font-display font-semibold text-xs tracking-widest text-[#C9A84C] uppercase border border-[#C9A84C]/40 px-3 py-1 rounded-full">
              3D PHOTO ALBUM
            </span>
            <h2 className="text-4xl md:text-6xl font-kannada font-bold mt-3 mb-4 text-[#4A1528]">
              ಸುಂದರ ನೆನಪುಗಳು
            </h2>
            <p className="font-kannada text-sm md:text-base text-[#6B5A47] max-w-xl mx-auto">
              ಪ್ರತಿ ಚಿತ್ರದಲ್ಲೂ ಒಂದು ಕಥೆ ಇದೆ. ಚಿತ್ರದ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ 3D ನಲ್ಲಿ ತಿರುಗಿಸಿ ನೋಡಿ.
            </p>
          </div>
        </RevealWrapper>

        {/* Filter Pills */}
        <RevealWrapper delay={0.15}>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-14">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <motion.button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 rounded-full font-kannada text-xs sm:text-sm font-semibold transition-all duration-300 shadow-sm"
                  style={{
                    background: isActive ? '#4A1528' : 'rgba(74,21,40,0.07)',
                    color: isActive ? '#FAF5ED' : '#4A1528',
                    border: isActive ? '1px solid #C9A84C' : '1px solid transparent',
                    boxShadow: isActive ? '0 4px 16px rgba(74,21,40,0.25)' : 'none',
                  }}
                >
                  {cat.label}
                </motion.button>
              )
            })}
          </div>
        </RevealWrapper>

        {/* 3D Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredPhotos.map((photo, i) => (
              <Retro3DCard
                key={photo.id}
                photo={photo}
                index={i}
                onSelect={(p) => setSelectedPhoto(p)}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* FULLSCREEN 3D LIGHTBOX */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8 backdrop-blur-md"
            onClick={handleClose}
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-[#C9A84C] text-white hover:text-[#1A1208] z-50 transition-colors shadow-lg"
              title="ಮುಚ್ಚಿ (Esc)"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Left Nav */}
            {currentIndex > 0 && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handlePrev()
                }}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-white/10 hover:bg-[#C9A84C] text-white hover:text-[#1A1208] z-50 transition-colors shadow-lg"
                title="ಹಿಂದೆ"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
            )}

            {/* Center Image Container */}
            <motion.div
              key={selectedPhoto.id}
              initial={{ opacity: 0, scale: 0.9, rotateY: 10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', damping: 25 }}
              className="relative max-w-4xl max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={`/photos/${selectedPhoto.filename}`}
                alt={selectedPhoto.captionKannada || 'ನೆನಪು'}
                className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl border border-white/10"
              />

              {/* Caption & Category Footer */}
              <div className="mt-4 px-6 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-center flex items-center gap-3">
                <span className="text-[#C9A84C] font-kannada text-xs font-bold">
                  {CATEGORY_NAMES_KN[selectedPhoto.category] || 'ನೆನಪು'}
                </span>
                <span className="text-white/40">•</span>
                <span className="text-white font-kannada text-sm">
                  {selectedPhoto.captionKannada || 'ಮಂಜುನಾಥ್ ಅವರ ಅಮೂಲ್ಯ ನೆನಪು'}
                </span>
              </div>
            </motion.div>

            {/* Right Nav */}
            {currentIndex < filteredPhotos.length - 1 && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleNext()
                }}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3.5 rounded-full bg-white/10 hover:bg-[#C9A84C] text-white hover:text-[#1A1208] z-50 transition-colors shadow-lg"
                title="ಮುಂದೆ"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
