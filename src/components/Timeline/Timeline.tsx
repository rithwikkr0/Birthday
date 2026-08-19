import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TIMELINE, type TimelineEvent } from '@/data/timeline'
import { RevealWrapper } from '@/components/ui/RevealWrapper'

function TimelineEventCard({ event, isActive, onClick, index }: { event: TimelineEvent; isActive: boolean; onClick: () => void; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative"
    >
      {/* Connector line (vertical, for mobile) */}
      <div className="md:hidden absolute left-5 top-10 bottom-0 w-px" style={{ background: 'rgba(201,168,76,0.3)' }} />
      
      <button
        onClick={onClick}
        className="w-full text-left p-5 rounded-2xl transition-all focus:outline-none focus-visible:ring-2 md:min-w-48"
        style={{
          background: isActive ? '#4A1528' : 'white',
          border: `2px solid ${isActive ? '#C9A84C' : 'rgba(74,21,40,0.15)'}`,
          boxShadow: isActive ? '0 8px 32px rgba(74,21,40,0.25)' : '0 2px 12px rgba(0,0,0,0.06)',
        }}
        aria-pressed={isActive}
      >
        <div className="flex items-start gap-4 md:flex-col md:items-start">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-kannada shrink-0"
            style={{ background: isActive ? '#C9A84C' : 'rgba(201,168,76,0.2)', color: isActive ? '#1A1208' : '#9E7D30' }}
          >
            {event.isCurrentMilestone ? '✦' : '●'}
          </div>
          <div>
            <p className="font-display font-bold text-xl" style={{ color: isActive ? '#C9A84C' : '#4A1528' }}>
              {event.year}
            </p>
            <p className="font-kannada font-semibold" style={{ color: isActive ? '#FAF5ED' : '#1A1208' }}>
              {event.titleKannada}
            </p>
          </div>
        </div>
      </button>

      {/* Mobile detail */}
      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden"
          >
            <div className="ml-14 mt-2 p-4 rounded-xl" style={{ background: 'rgba(74,21,40,0.06)' }}>
              <p className="font-kannada" style={{ color: '#4A1528' }}>{event.descriptionKannada}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function Timeline() {
  const [activeId, setActiveId] = useState<string | null>('birthday41')

  const activeEvent = TIMELINE.find(e => e.id === activeId)

  return (
    <section id="timeline" className="py-24" style={{ background: '#F0E8D8' }}>
      <div className="max-w-6xl mx-auto px-6">
        <RevealWrapper>
          <p className="text-center font-kannada text-sm tracking-widest mb-2" style={{ color: '#C9A84C', letterSpacing: '0.2em' }}>ನಮ್ಮ</p>
          <h2 className="text-4xl md:text-5xl font-kannada font-bold text-center mb-16" style={{ color: '#4A1528' }}>ಕಾಲರೇಖೆ</h2>
        </RevealWrapper>

        {/* Mobile: vertical */}
        <div className="md:hidden flex flex-col gap-3">
          {TIMELINE.map((event, i) => (
            <TimelineEventCard
              key={event.id}
              event={event}
              index={i}
              isActive={activeId === event.id}
              onClick={() => setActiveId(activeId === event.id ? null : event.id)}
            />
          ))}
        </div>

        {/* Desktop: horizontal */}
        <div className="hidden md:block">
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-thin">
            {TIMELINE.map((event, i) => (
              <TimelineEventCard
                key={event.id}
                event={event}
                index={i}
                isActive={activeId === event.id}
                onClick={() => setActiveId(activeId === event.id ? null : event.id)}
              />
            ))}
          </div>

          {/* Desktop detail panel */}
          <AnimatePresence mode="wait">
            {activeEvent && (
              <motion.div
                key={activeEvent.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                className="mt-8 p-8 rounded-3xl"
                style={{ background: 'rgba(74,21,40,0.06)', border: '1px solid rgba(74,21,40,0.15)' }}
              >
                <h3 className="font-display text-2xl font-bold mb-2" style={{ color: '#4A1528' }}>
                  {activeEvent.year} — {activeEvent.titleKannada}
                </h3>
                <p className="font-kannada text-lg" style={{ color: '#1A1208' }}>{activeEvent.descriptionKannada}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
