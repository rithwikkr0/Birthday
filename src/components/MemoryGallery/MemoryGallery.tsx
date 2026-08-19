import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ALL_32_PHOTOS, CHAPTER_CONFIG, type PhotoMeta } from '@/data/photos'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { X, ChevronLeft, ChevronRight, Maximize2, RotateCw, Sparkles, Calendar, Tag, Image as ImageIcon } from 'lucide-react'

// 4 distinct retro aesthetic themes
type RetroStyle = 'polaroid' | 'vintage-slide' | 'antique-gold' | 'postcard'
const RETRO_STYLES: RetroStyle[] = ['polaroid', 'vintage-slide', 'antique-gold', 'postcard']

interface CardProps {
  photo: PhotoMeta
  index: number
  onSelect: (photo: PhotoMeta) => void
}

function Retro3DCard({ photo, index, onSelect }: CardProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const styleType = RETRO_STYLES[index % RETRO_STYLES.length]
  const cardRef = useRef<HTMLDivElement>(null)

  // 3D Parallax Tilt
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
    mouseX.set((e.clientX - rect.left) / width - 0.5)
    mouseY.set((e.clientY - rect.top) / height - 0.5)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  // Organic slight rotation for scrapbook/polaroid natural look
  const baseRotation = ((index % 5) - 2) * 1.2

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
        initial={{ opacity: 0, y: 25, rotateZ: baseRotation }}
        whileInView={{ opacity: 1, y: 0, rotateZ: baseRotation }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
      >
        {/* ========================================================================= */}
        {/* FRONT OF 3D RETRO CARD */}
        {/* ========================================================================= */}
        <div
          className={`w-full backface-hidden rounded-2xl relative overflow-hidden transition-all duration-300 ${
            styleType === 'polaroid'
              ? 'p-3 pb-8 bg-[#FFFDF9] shadow-[0_12px_30px_-5px_rgba(0,0,0,0.18),0_0_0_1px_rgba(0,0,0,0.06)]'
              : styleType === 'vintage-slide'
              ? 'p-4 bg-[#231A14] border-2 border-[#5A4333] shadow-[0_15px_35px_-8px_rgba(35,26,20,0.4)] text-[#FAF5ED]'
              : styleType === 'antique-gold'
              ? 'p-3.5 bg-gradient-to-b from-[#FAF5ED] to-[#F0E8D8] border-3 border-[#C9A84C] shadow-[0_12px_32px_rgba(201,168,76,0.25)]'
              : 'p-3 pb-6 bg-[#FCF8F2] border-2 border-dashed border-[#C9A84C]/50 shadow-[0_10px_28px_rgba(74,21,40,0.12)]'
          }`}
          style={{ transform: 'translateZ(1px)' }}
        >
          {/* Polaroid Washi Tape Accent */}
          {styleType === 'polaroid' && (
            <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 washi-tape rotate-[-2deg] rounded-sm z-20 pointer-events-none" />
          )}

          {/* Photo Frame Container */}
          <div className="relative overflow-hidden rounded-xl bg-[#E8C4B8]/20 aspect-[4/5] sm:aspect-auto">
            <img
              src={`/photos/${photo.filename}`}
              alt={photo.titleKannada}
              className="w-full h-auto object-cover rounded-lg transition-transform duration-500 hover:scale-105"
              loading="lazy"
              style={{
                filter:
                  styleType === 'polaroid'
                    ? 'sepia(0.1) contrast(1.04) brightness(1.02)'
                    : styleType === 'vintage-slide'
                    ? 'contrast(1.08) saturate(1.1)'
                    : styleType === 'antique-gold'
                    ? 'sepia(0.06) brightness(1.04)'
                    : 'sepia(0.12) contrast(0.98)',
              }}
            />

            {/* 3D Specular Glare */}
            <motion.div
              className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/30 to-transparent"
              style={{ opacity: glareOpacity }}
            />

            {/* Quick Actions Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 opacity-0 hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
              <div className="flex justify-between items-center">
                <span className="bg-[#4A1528]/90 text-[#FAF5ED] text-xs font-kannada px-2.5 py-1 rounded-full backdrop-blur-sm border border-[#C9A84C]/40">
                  {photo.id.replace('photo-', '#')}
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
                <p className="text-white text-xs font-kannada drop-shadow-md truncate font-semibold">
                  {photo.titleKannada}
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

          {/* Bottom Caption Bar */}
          <div className="mt-3 px-1 flex items-center justify-between">
            <div className="flex items-center gap-1.5 truncate">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A84C] shrink-0" />
              <span className="font-kannada text-xs font-bold text-[#4A1528] truncate">
                {photo.titleKannada}
              </span>
            </div>
            <button
              onClick={() => setIsFlipped(true)}
              className="text-[11px] font-kannada text-[#9E7D30] hover:text-[#4A1528] flex items-center gap-1 font-bold shrink-0 ml-2"
            >
              <RotateCw className="w-3 h-3" />
              3D
            </button>
          </div>
        </div>

        {/* ========================================================================= */}
        {/* BACK OF 3D RETRO CARD (FLIPPED 180 DEG) */}
        {/* ========================================================================= */}
        <div
          className="w-full h-full absolute inset-0 backface-hidden rotate-y-180 rounded-2xl p-5 bg-[#FAF5ED] border-2 border-[#C9A84C] shadow-[0_16px_36px_rgba(74,21,40,0.2)] flex flex-col justify-between"
          style={{ transform: 'rotateY(180deg) translateZ(1px)' }}
          onClick={() => setIsFlipped(false)}
        >
          <div>
            <div className="flex justify-between items-start border-b border-[#C9A84C]/30 pb-3 mb-4">
              <div>
                <span className="font-display font-bold text-lg text-[#4A1528] tracking-widest">
                  MEMORIES
                </span>
                <p className="font-kannada text-xs text-[#9E7D30]">{photo.titleKannada}</p>
              </div>
              <div className="w-10 h-12 border-2 border-dashed border-[#C9A84C] rounded flex flex-col items-center justify-center bg-[#C9A84C]/10">
                <span className="font-display text-[9px] font-bold text-[#4A1528]">APPA</span>
                <span className="text-[10px] font-bold text-[#C9A84C]">41</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-kannada text-[#4A1528]">
                <Tag className="w-3.5 h-3.5 text-[#C9A84C]" />
                <span>ಚಿತ್ರ ಸಂಖ್ಯೆ: <strong>{photo.id.replace('photo-', 'ಫೋಟೋ ')}</strong></span>
              </div>

              {photo.year && (
                <div className="flex items-center gap-2 text-xs font-kannada text-[#4A1528]">
                  <Calendar className="w-3.5 h-3.5 text-[#C9A84C]" />
                  <span>ವರ್ಷ: <strong>{photo.year}</strong></span>
                </div>
              )}

              <div className="p-3 rounded-xl bg-white/80 border border-[#C9A84C]/20 font-kannada text-xs text-[#6B5A47] leading-relaxed">
                {photo.notes}
              </div>
            </div>
          </div>

          <div className="flex gap-2 pt-4 border-t border-[#C9A84C]/20">
            <button
              onClick={(e) => {
                e.stopPropagation()
                onSelect(photo)
              }}
              className="flex-1 py-2 px-3 rounded-xl bg-[#4A1528] hover:bg-[#6B2040] text-[#FAF5ED] font-kannada text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5 text-[#C9A84C]" />
              ಪೂರ್ಣ ನೋಟ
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
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoMeta | null>(null)

  // Lightbox handlers
  const currentIndex = selectedPhoto
    ? ALL_32_PHOTOS.findIndex((p) => p.id === selectedPhoto.id)
    : -1

  const handleNext = () => {
    if (currentIndex >= 0 && currentIndex < ALL_32_PHOTOS.length - 1) {
      setSelectedPhoto(ALL_32_PHOTOS[currentIndex + 1])
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setSelectedPhoto(ALL_32_PHOTOS[currentIndex - 1])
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

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(`chapter-${id}`)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="gallery" className="py-28 px-4 sm:px-6 relative overflow-hidden" style={{ background: '#FAF5ED' }}>
      <div className="absolute inset-0 retro-film-grain pointer-events-none opacity-40" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Section Header */}
        <RevealWrapper>
          <div className="text-center mb-10">
            <span className="font-display font-semibold text-xs tracking-widest text-[#C9A84C] uppercase border border-[#C9A84C]/40 px-3 py-1 rounded-full">
              COMPLETE 32 PHOTO ALBUM
            </span>
            <h2 className="text-4xl md:text-6xl font-kannada font-bold mt-3 mb-4 text-[#4A1528]">
              ಅಪ್ಪನ ೩೨ ಸುಂದರ ನೆನಪುಗಳು
            </h2>
            <p className="font-kannada text-sm md:text-base text-[#6B5A47] max-w-2xl mx-auto">
              ಎಲ್ಲಾ 32 ನೆನಪುಗಳನ್ನು ವ್ಯವಸ್ಥಿತವಾಗಿ ಜೋಡಿಸಲಾಗಿದೆ: ಸೋಲೋ ಚಿತ್ರಗಳು, ಕುಟುಂಬ, ಪವಿತ್ರ ದೇವಸ್ಥಾನಗಳು ಮತ್ತು ಪ್ರವಾಸದ ಸವಿ ಕ್ಷಣಗಳು.
            </p>
          </div>
        </RevealWrapper>

        {/* Quick-Jump Section Navigation */}
        <RevealWrapper delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-16 sticky top-20 z-30 py-2 backdrop-blur-md bg-[#FAF5ED]/80 rounded-full max-w-4xl mx-auto border border-[#C9A84C]/30 shadow-sm">
            {CHAPTER_CONFIG.map((ch, idx) => (
              <button
                key={ch.id}
                onClick={() => scrollToChapter(ch.id)}
                className="px-4 py-2 rounded-full font-kannada text-xs sm:text-sm font-bold transition-all duration-300 hover:scale-105 bg-[#4A1528] text-[#FAF5ED] hover:bg-[#C9A84C] hover:text-[#1A1208] flex items-center gap-1.5 shadow-sm"
              >
                <span>{idx + 1}.</span>
                <span>{ch.titleKannada}</span>
                <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-[11px]">
                  {ch.count}
                </span>
              </button>
            ))}
          </div>
        </RevealWrapper>

        {/* ========================================================================= */}
        {/* 4 ORGANIZED VISUAL CHAPTERS SHOWING ALL 32 PHOTOS */}
        {/* ========================================================================= */}
        <div className="space-y-24">
          {CHAPTER_CONFIG.map((chapter) => {
            const chapterPhotos = ALL_32_PHOTOS.filter((p) => p.group === chapter.id)

            return (
              <div key={chapter.id} id={`chapter-${chapter.id}`} className="scroll-mt-32">
                {/* Chapter Heading Banner */}
                <RevealWrapper>
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-2 border-[#C9A84C]/30 pb-4 mb-8">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-md bg-[#4A1528] text-[#C9A84C] font-kannada text-xs font-bold">
                          {chapter.badge}
                        </span>
                        <span className="text-xs font-kannada text-[#9E7D30] font-semibold">
                          {chapterPhotos.length} ಚಿತ್ರಗಳು
                        </span>
                      </div>
                      <h3 className="text-2xl sm:text-4xl font-kannada font-bold text-[#4A1528]">
                        {chapter.titleKannada}
                      </h3>
                      <p className="font-kannada text-xs sm:text-sm text-[#6B5A47] mt-1">
                        {chapter.subtitleKannada}
                      </p>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 text-xs font-kannada text-[#9E7D30] font-semibold">
                      <ImageIcon className="w-4 h-4 text-[#C9A84C]" />
                      <span>3D ತಿರುಗಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ</span>
                    </div>
                  </div>
                </RevealWrapper>

                {/* 3D Masonry Grid for this Chapter */}
                <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6">
                  {chapterPhotos.map((photo, i) => (
                    <Retro3DCard
                      key={photo.id}
                      photo={photo}
                      index={i}
                      onSelect={(p) => setSelectedPhoto(p)}
                    />
                  ))}
                </div>
              </div>
            )
          })}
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
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-[#C9A84C] text-white hover:text-[#1A1208] z-50 transition-colors shadow-lg"
              title="ಮುಚ್ಚಿ (Esc)"
            >
              <X className="w-6 h-6" />
            </button>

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
                alt={selectedPhoto.titleKannada}
                className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl border border-white/10"
              />

              <div className="mt-4 px-6 py-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-center flex items-center gap-3">
                <span className="text-[#C9A84C] font-kannada text-xs font-bold">
                  {currentIndex + 1} / {ALL_32_PHOTOS.length}
                </span>
                <span className="text-white/40">•</span>
                <span className="text-white font-kannada text-sm font-semibold">
                  {selectedPhoto.titleKannada}
                </span>
              </div>
            </motion.div>

            {currentIndex < ALL_32_PHOTOS.length - 1 && (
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
