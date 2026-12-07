import { HeaderNav } from '@/components/layout/HeaderNav';
import { TopographicalBackdrop } from '@/components/layout/TopographicalBackdrop';
import { ArsenalSection } from '@/components/sections/ArsenalSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { JourneySection } from '@/components/sections/JourneySection';
import { QuestsSection } from '@/components/sections/QuestsSection';
import { RiddleFooter } from '@/components/sections/RiddleFooter';

export default function HomePage() {
  return (
    <>
      <TopographicalBackdrop />
      <div className="relative z-10 flex min-h-screen flex-col">
        <HeaderNav />
        <main id="main-content" className="flex-1">
          <HeroSection />
          <QuestsSection />
          <ArsenalSection />
          <JourneySection />
        </main>
        <RiddleFooter />
      </div>
    </>
  );
}
