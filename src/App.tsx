import { useState, useEffect } from 'react';
import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { AudioProvider } from './context/AudioContext';
import { EnvelopeOpening } from './components/EnvelopeOpening/EnvelopeOpening';
import { LanguageSwitcher } from './components/LanguageSwitcher/LanguageSwitcher';
import { MusicPlayer } from './components/MusicPlayer/MusicPlayer';
import { FloatingAccents } from './components/Particles/FloatingAccents';
import { RangoliSeparator } from './assets/decorations/RoyalTemplateArt';
import { WelcomeSection } from './sections/Welcome/WelcomeSection';
import { CoupleSection } from './sections/Couple/CoupleSection';
import { EventsSection } from './sections/Events/EventsSection';
import { VenueSection } from './sections/VenueSection/VenueSection';
import { ClosingSection } from './sections/Closing/ClosingSection';
import { WeddingDetailsSection } from './sections/WeddingDetails/WeddingDetailsSection';
import { Footer } from './components/Footer/Footer';

function InvitationShell() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [heroRevealStarted, setHeroRevealStarted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = envelopeOpen ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [envelopeOpen]);

  const handleDoorsStartOpening = () => {
    setHeroRevealStarted(true);
  };

  const handleOpenComplete = () => {
    setEnvelopeOpen(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen patrika-paper relative">
      {!envelopeOpen && (
        <EnvelopeOpening
          onDoorsStartOpening={handleDoorsStartOpening}
          onOpenComplete={handleOpenComplete}
        />
      )}

      {/* Main invitation rendered underneath so parting curtains reveal the real Hero Mandap */}
      <div className="relative" aria-hidden={!envelopeOpen}>
        {envelopeOpen && <FloatingAccents variant="petals-and-gold" density="celebration" />}

        <main className="relative z-20">
          <WelcomeSection revealStage={heroRevealStarted || envelopeOpen} />

          <div className="flex justify-center py-2">
            <RangoliSeparator />
          </div>

          <CoupleSection />

          <div className="flex justify-center py-2">
            <RangoliSeparator />
          </div>

          <EventsSection />

          <div className="flex justify-center py-2">
            <RangoliSeparator />
          </div>

          <VenueSection />

          <div className="flex justify-center py-2">
            <RangoliSeparator />
          </div>

          <ClosingSection />

          <div className="flex justify-center py-2">
            <RangoliSeparator />
          </div>

          {/* Countdown Timer Section placed at last */}
          <WeddingDetailsSection />
        </main>

        <Footer />

        {/* Subtle bottom-corner floating controls */}
        {envelopeOpen && (
          <>
            <div className="fixed bottom-3 left-3 sm:bottom-4 sm:left-4 z-40">
              <LanguageSwitcher compact tone="maroon" />
            </div>
            <MusicPlayer />
          </>
        )}
      </div>
    </div>
  );
}

export function App() {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <LanguageProvider>
          <AudioProvider>
            <InvitationShell />
          </AudioProvider>
        </LanguageProvider>
      </MotionConfig>
    </LazyMotion>
  );
}

export default App;
