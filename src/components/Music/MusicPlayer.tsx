import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Music, Volume2, VolumeX, Play, Pause } from 'lucide-react'

const MUSIC_SRC = '/music/background.mp3'

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [hasStarted, setHasStarted] = useState(false)

  // Smooth fade-in volume ramp
  const fadeInAudio = useCallback((audio: HTMLAudioElement) => {
    audio.volume = 0
    let currentVol = 0
    const targetVol = 0.5
    const step = 0.05
    const interval = setInterval(() => {
      currentVol = Math.min(targetVol, currentVol + step)
      if (audio) audio.volume = currentVol
      if (currentVol >= targetVol) clearInterval(interval)
    }, 80)
  }, [])

  // Start playback reliably
  const playAudio = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.play()
      .then(() => {
        setIsPlaying(true)
        setHasStarted(true)
        fadeInAudio(audio)
      })
      .catch((err) => {
        console.log('Autoplay waiting for user gesture:', err)
      })
  }, [fadeInAudio])

  // Attach global unlock listeners for any user gesture (scroll, click, touch, keydown)
  useEffect(() => {
    // 1. Try immediate playback (works in permissive browsers / if already interacted)
    playAudio()

    // 2. Add high-priority capture listeners across all interaction types
    const events = ['click', 'touchstart', 'touchend', 'pointerdown', 'scroll', 'keydown']
    
    const onUserInteraction = () => {
      const audio = audioRef.current
      if (audio && audio.paused) {
        playAudio()
      }
    }

    events.forEach(evt => {
      window.addEventListener(evt, onUserInteraction, { capture: true, passive: true })
      document.addEventListener(evt, onUserInteraction, { capture: true, passive: true })
    })

    return () => {
      events.forEach(evt => {
        window.removeEventListener(evt, onUserInteraction, { capture: true })
        document.removeEventListener(evt, onUserInteraction, { capture: true })
      })
    }
  }, [playAudio])

  const togglePlayPause = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play()
        .then(() => {
          setIsPlaying(true)
          setHasStarted(true)
          if (audio.volume === 0) fadeInAudio(audio)
        })
        .catch(() => {})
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
      {/* Native hidden audio element for robust browser lifecycle management */}
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        loop
        preload="auto"
        playsInline
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      {/* Floating Interactive Music Pill */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="fixed bottom-6 right-5 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-full select-none shadow-2xl backdrop-blur-xl border"
        style={{
          background: 'rgba(26, 18, 8, 0.92)',
          borderColor: isPlaying ? '#C9A84C' : 'rgba(201, 168, 76, 0.3)',
          boxShadow: isPlaying
            ? '0 8px 30px rgba(201, 168, 76, 0.35), 0 0 15px rgba(74, 21, 40, 0.5)'
            : '0 4px 20px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* Animated Equalizer or Music Icon */}
        <button
          onClick={togglePlayPause}
          className="flex items-center gap-2 focus:outline-none"
          title={isPlaying ? 'ವಿರಾಮ (Pause)' : 'ನುಡಿಸು (Play)'}
        >
          {isPlaying && !isMuted ? (
            <div className="flex items-end gap-0.5 h-4 w-4" aria-hidden="true">
              {[0.1, 0.3, 0.2, 0.4].map((delay, i) => (
                <div
                  key={i}
                  className="w-1 bg-[#C9A84C] rounded-full eq-bar"
                  style={{ animationDelay: `${delay}s` }}
                />
              ))}
            </div>
          ) : (
            <Music className="w-4 h-4 text-[#C9A84C]" />
          )}

          <span className="font-kannada text-xs text-[#FAF5ED] font-semibold hidden sm:inline">
            {isPlaying ? 'ನೀಟಿ ಮುಲ್ಲೈ 🎵' : 'ಸಂಗೀತ 🎵'}
          </span>
        </button>

        {/* Play/Pause Button */}
        <button
          onClick={togglePlayPause}
          className="p-1.5 rounded-full bg-[#4A1528] text-[#FAF5ED] hover:bg-[#6B2040] transition-colors focus:outline-none"
          aria-label={isPlaying ? 'ವಿರಾಮ' : 'ನುಡಿಸು'}
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
        </button>

        {/* Mute/Unmute Button */}
        <button
          onClick={toggleMute}
          className="p-1.5 rounded-full text-[#C9A84C] hover:text-white transition-colors focus:outline-none"
          aria-label={isMuted ? 'ಧ್ವನಿ ಆನ್' : 'ಧ್ವನಿ ಆಫ್'}
          title={isMuted ? 'ಧ್ವನಿ ಆನ್' : 'ಧ್ವನಿ ಆಫ್'}
        >
          {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </motion.div>

      {/* Gentle Floating Prompt if music hasn't started yet */}
      <AnimatePresence>
        {!hasStarted && !isPlaying && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 2.5 }}
            onClick={playAudio}
            className="fixed bottom-24 right-6 z-50 px-4 py-2 rounded-2xl bg-[#4A1528] border border-[#C9A84C] text-[#FAF5ED] font-kannada text-xs flex items-center gap-2 cursor-pointer shadow-2xl hover:scale-105 transition-transform"
          >
            <span className="animate-bounce">🎵</span>
            <span>ಸಂಗೀತ ಕೇಳಲು ಕ್ಲಿಕ್ ಮಾಡಿ</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
