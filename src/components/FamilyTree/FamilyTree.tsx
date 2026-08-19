import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FAMILY, type FamilyMember } from '@/data/family'
import { RevealWrapper } from '@/components/ui/RevealWrapper'
import { getPhotosByPerson } from '@/data/photos'
import { Heart, X } from 'lucide-react'

function MemberCard({ member, onClick, isActive }: { member: FamilyMember; onClick: () => void; isActive: boolean }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      className="flex flex-col items-center gap-3 p-5 rounded-2xl transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      style={{
        background: isActive ? '#4A1528' : 'rgba(74,21,40,0.15)',
        border: `2px solid ${isActive ? '#C9A84C' : 'rgba(201,168,76,0.3)'}`,
        boxShadow: isActive ? '0 8px 32px rgba(201,168,76,0.3)' : 'none',
        minWidth: '120px',
      }}
      aria-pressed={isActive}
      aria-label={member.nameKannada}
    >
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold font-kannada"
        style={{ background: member.color, color: '#FAF5ED' }}
      >
        {member.nameKannada[0]}
      </div>
      <div className="text-center">
        <p className="font-kannada font-semibold text-sm" style={{ color: isActive ? '#C9A84C' : '#1A1208' }}>
          {member.nameKannada}
        </p>
        <p className="font-kannada text-xs mt-0.5" style={{ color: isActive ? '#E8C4B8' : '#6B5A47' }}>
          {member.roleKannada}
        </p>
        {member.born && (
          <p className="font-kannada text-xs mt-0.5" style={{ color: isActive ? '#E8C4B8' : '#9E7D30' }}>
            {member.born}
          </p>
        )}
      </div>
    </motion.button>
  )
}

export function FamilyTree() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const allMembers = [FAMILY.father, FAMILY.mother, ...FAMILY.daughters]
  const activeMember = allMembers.find(m => m.id === activeId)
  const photos = activeMember ? getPhotosByPerson(activeMember.id as any) : []

  return (
    <section id="family" className="py-24 px-6" style={{ background: '#FAF5ED' }}>
      <div className="max-w-4xl mx-auto">
        <RevealWrapper>
          <p className="text-center font-kannada text-sm tracking-widest mb-2" style={{ color: '#C9A84C', letterSpacing: '0.2em' }}>ನಮ್ಮ</p>
          <h2 className="text-4xl md:text-5xl font-kannada font-bold text-center mb-16" style={{ color: '#4A1528' }}>ಕುಟುಂಬ</h2>
        </RevealWrapper>

        {/* Tree layout */}
        <RevealWrapper delay={0.2}>
          <div className="flex flex-col items-center gap-6">
            {/* Parents row */}
            <div className="flex items-center gap-4 md:gap-8 flex-wrap justify-center">
              <MemberCard member={FAMILY.father} onClick={() => setActiveId(activeId === FAMILY.father.id ? null : FAMILY.father.id)} isActive={activeId === FAMILY.father.id} />
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5" style={{ color: '#C9A84C', fill: '#C9A84C' }} />
              </div>
              <MemberCard member={FAMILY.mother} onClick={() => setActiveId(activeId === FAMILY.mother.id ? null : FAMILY.mother.id)} isActive={activeId === FAMILY.mother.id} />
            </div>

            {/* Connector */}
            <div className="flex flex-col items-center">
              <div className="w-px h-8" style={{ background: 'rgba(74,21,40,0.3)' }} />
              <div className="flex gap-8 md:gap-16 relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px" style={{ background: 'rgba(74,21,40,0.3)' }} />
                {FAMILY.daughters.map((d) => (
                  <div key={d.id} className="flex flex-col items-center z-10">
                    <div className="w-px h-8" style={{ background: 'rgba(74,21,40,0.3)' }} />
                    <MemberCard member={d} onClick={() => setActiveId(activeId === d.id ? null : d.id)} isActive={activeId === d.id} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealWrapper>

        {/* Selected member detail */}
        <AnimatePresence>
          {activeMember && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-12 rounded-3xl p-8 relative"
              style={{ background: 'rgba(74,21,40,0.08)', border: '1px solid rgba(74,21,40,0.2)' }}
            >
              <button
                onClick={() => setActiveId(null)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-[rgba(74,21,40,0.1)]"
                aria-label="ಮುಚ್ಚಿ"
              >
                <X className="w-5 h-5" style={{ color: '#4A1528' }} />
              </button>
              <h3 className="text-2xl font-kannada font-bold mb-1" style={{ color: '#4A1528' }}>{activeMember.nameKannada}</h3>
              <p className="font-kannada text-sm mb-6" style={{ color: '#9E7D30' }}>{activeMember.roleKannada}</p>
              {photos.length === 0 ? (
                <p className="font-kannada text-sm text-center py-8" style={{ color: '#9E7D30' }}>
                  ✦ ಫೋಟೋಗಳ ಲೇಬಲ್ಗಳು ಖಚಿತಪಡಿಸಿದ ನಂತರ ಚಿತ್ರಗಳು ಕಾಣಿಸುತ್ತವೆ
                </p>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {photos.slice(0, 8).map(p => (
                    <img key={p.id} src={`/photos/${p.filename}`} alt={p.captionKannada || 'ನೆನಪು'} className="w-full aspect-square object-cover rounded-xl" loading="lazy" />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
