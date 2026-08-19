import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Music2, VolumeX, Volume2 } from 'lucide-react'

const MUSIC_SRC = '/music/background.mp3'

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [hasInteracted, setHasInteracted] = useState(false)
  const [showPrompt, setShowPrompt] = useState(false)

  // Create audio element once
  useEffect(() => {
    const audio = new Audio(MUSIC_SRC)
    audio.loop = true
    audio.volume = 0.45
    audioRef.current = audio

    return () => {
      audio.pause()
      audio.src = ''
    }
  }, [])

  const startPlayback = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.play()
      .then(() => {
        setIsPlaying(true)
        setShowPrompt(false)
      })
      .catch(() => {
        // Autoplay blocked — show prompt
        setShowPrompt(true)
      })
  }, [])

  // Try autoplay on first user interaction (scroll, click, touch)
  useEffect(() => {
    if (hasInteracted) return

    const handleInteraction = () => {
      setHasInteracted(true)
      startPlayback()
    }

    // Try silent autoplay immediately first
    const audio = audioRef.current
    if (audio) {
      audio.muted = true
      audio.play()
        .then(() => {
          // Unmute after brief delay — creates a smooth fade-in feel
          setTimeout(() => {
            if (audioRef.current) {
              audioRef.current.muted = false
              setIsPlaying(true)
            }
          }, 800)
          setHasInteracted(true)
        })
        .catch(() => {
          // Need user gesture — listen for first interaction
          window.addEventListener('scroll', handleInteraction, { once: true, passive: true })
          window.addEventListener('click', handleInteraction, { once: true })
          window.addEventListener('touchstart', handleInteraction, { once: true, passive: true })
        })
    }

    return () => {
      window.removeEventListener('scroll', handleInteraction)
      window.removeEventListener('click', handleInteraction)
      window.removeEventListener('touchstart', handleInteraction)
    }
  }, [hasInteracted, startPlayback])

  const togglePlayPause = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(() => {})
      setShowPrompt(false)
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = !isMuted
    setIsMuted(!isMuted)
  }

  return (
    <>
      {/* Tap to play prompt — shows only if autoplay was blocked */}
      <AnimatePresence>
        {showPrompt && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full cursor-pointer font-kannada text-sm"
            style={{
              background: '#4A1528',
              color: '#C9A84C',
              border: '1px solid rgba(201,168,76,0.4)',
              boxShadow: '0 8px 32px rgba(74,21,40,0.5)',
              whiteSpace: 'nowrap',
            }}
            onClick={() => { setShowPrompt(false); startPlayback() }}
          >
            🎵 ಸಂಗೀತ ಕೇಳಲು ಒತ್ತಿ
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating music control pill */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 3, duration: 0.6 }}
        className="fixed bottom-6 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full select-none"
        style={{
          background: 'rgba(26,18,8,0.88)',
          border: '1px solid rgba(201,168,76,0.35)',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 4px 24px rgba(74,21,40,0.4)',
        }}
      >
        {/* Equalizer bars — visible when playing */}
        <div className="flex items-end gap-0.5 h-4" aria-hidden>
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="w-0.5 rounded-full eq-bar"
              style={{
                height: isPlaying && !isMuted ? '100%' : '30%',
                background: '#C9A84C',
                animationDelay: `${i * 0.15}s`,
                animationPlayState: isPlaying && !isMuted ? 'running' : 'paused',
                transition: 'height 0.3s ease',
              }}
            />
          ))}
        </div>

        {/* Song label */}
        <span
          className="font-kannada text-xs hidden sm:block"
          style={{ color: '#E8C4B8', maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
        >
          ನೀಟಿ ಮುಲ್ಲೈ
        </span>

        {/* Mute toggle */}
        <button
          onClick={toggleMute}
          className="p-1 rounded-full transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          aria-label={isMuted ? 'ಧ್ವನಿ ಆನ್' : 'ಧ್ವನಿ ಆಫ್'}
          title={isMuted ? 'ಧ್ವನಿ ಆನ್' : 'ಧ್ವನಿ ಆಫ್'}
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5" style={{ color: '#9E7D30' }} />
          ) : (
            <Volume2 className="w-3.5 h-3.5" style={{ color: '#C9A84C' }} />
          )}
        </button>

        {/* Play/pause */}
        <button
          onClick={togglePlayPause}
          className="p-1 rounded-full transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          aria-label={isPlaying ? 'ವಿರಾಮ' : 'ನುಡಿಸು'}
          title={isPlaying ? 'ವಿರಾಮ' : 'ನುಡಿಸು'}
        >
          <Music2 className="w-4 h-4" style={{ color: isPlaying ? '#C9A84C' : '#9E7D30' }} />
        </button>
      </motion.div>
    </>
  )
}
