import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getGalleryPhotos, type PhotoMeta, type PhotoCategory } from '@/data/photos'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const CATEGORIES: { id: PhotoCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'ಎಲ್ಲಾ ನೆನಪುಗಳು' },
  { id: 'family', label: 'ಕುಟುಂಬ' },
  { id: 'festival', label: 'ಹಬ್ಬಗಳು' },
  { id: 'temple', label: 'ದೇವಸ್ಥಾನ' },
  { id: 'travel', label: 'ಪ್ರವಾಸ' },
  { id: 'home', label: 'ಮನೆ' },
]

export function MemoryGallery() {
  const [activeCategory, setActiveCategory] = useState<PhotoCategory | 'all'>('all')
  const [selectedPhoto, setSelectedPhoto] = useState<PhotoMeta | null>(null)
  
  const allPhotos = getGalleryPhotos()
  const filteredPhotos = activeCategory === 'all' 
    ? allPhotos 
    : allPhotos.filter(p => p.category === activeCategory)

  // Handlers for lightbox
  const currentIndex = selectedPhoto ? filteredPhotos.findIndex(p => p.id === selectedPhoto.id) : -1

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
    <section id="gallery" className="py-24 px-6" style={{ background: '#FAF5ED' }}>
      <div className="max-w-7xl mx-auto">
        <RevealWrapper>
          <p className="text-center font-kannada text-sm tracking-widest mb-2" style={{ color: '#C9A84C', letterSpacing: '0.2em' }}>ಸುಂದರ</p>
          <h2 className="text-4xl md:text-5xl font-kannada font-bold text-center mb-12" style={{ color: '#4A1528' }}>ನೆನಪುಗಳು</h2>
        </RevealWrapper>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className="px-5 py-2 rounded-full font-kannada text-sm transition-colors"
              style={{
                background: activeCategory === cat.id ? '#4A1528' : 'rgba(74,21,40,0.08)',
                color: activeCategory === cat.id ? '#FAF5ED' : '#4A1528',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid (CSS columns) */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          <AnimatePresence>
            {filteredPhotos.map((photo) => (
              <motion.div
                key={photo.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="break-inside-avoid relative group cursor-pointer"
                onClick={() => setSelectedPhoto(photo)}
              >
                <img
                  src={`/photos/${photo.filename}`}
                  alt={photo.captionKannada || 'ನೆನಪು'}
                  className="w-full rounded-2xl bg-gray-200"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl flex items-end p-4">
                  <p className="text-white font-kannada text-sm">{photo.captionKannada || 'ವೀಕ್ಷಿಸಿ'}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8"
          >
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white z-50"
              title="ಮುಚ್ಚಿ"
            >
              <X className="w-6 h-6" />
            </button>
            
            {currentIndex > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); handlePrev() }}
                className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white z-50"
                title="ಹಿಂದೆ"
              >
                <ChevronLeft className="w-8 h-8" />
              </button>
            )}

            <motion.img
              key={selectedPhoto.id}
              src={`/photos/${selectedPhoto.filename}`}
              alt={selectedPhoto.captionKannada || 'ನೆನಪು'}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-full max-h-[85vh] object-contain rounded-lg"
            />

            {currentIndex < filteredPhotos.length - 1 && (
              <button
                onClick={(e) => { e.stopPropagation(); handleNext() }}
                className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white z-50"
                title="ಮುಂದೆ"
              >
                <ChevronRight className="w-8 h-8" />
              </button>
            )}
            
            {selectedPhoto.captionKannada && (
              <div className="absolute bottom-6 left-0 w-full text-center px-4">
                <p className="text-white/90 font-kannada text-lg bg-black/50 inline-block px-4 py-2 rounded-lg backdrop-blur-sm">
                  {selectedPhoto.captionKannada}
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
