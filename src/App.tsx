import { Hero } from '@/components/Hero/Hero'
import { Countdown } from '@/components/Countdown/Countdown'
import { FamilyTree } from '@/components/FamilyTree/FamilyTree'
import { Timeline } from '@/components/Timeline/Timeline'
import { MemoryGallery } from '@/components/MemoryGallery/MemoryGallery'
import { Messages } from '@/components/Messages/Messages'
import { BirthdayCake } from '@/components/BirthdayCake/BirthdayCake'
import { FinalScene } from '@/components/FinalScene/FinalScene'
import { Navigation } from '@/components/Navigation/Navigation'
import { MusicPlayer } from '@/components/Music/MusicPlayer'
import { ClickSparkles } from '@/components/ui/ClickSparkles'

function App() {
  return (
    <>
      {/* Global dynamic click sparkle particles */}
      <ClickSparkles />

      {/* Music player — fixed overlay, auto-plays Neeti Mullai */}
      <MusicPlayer />

      <main lang="kn" className="relative">
        <Navigation />
        <Hero />
        <Countdown />
        <FamilyTree />
        <Timeline />
        <MemoryGallery />
        <Messages />
        <BirthdayCake />
        <FinalScene />
      </main>
    </>
  )
}

export default App
