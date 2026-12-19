import { useCallback, useState } from 'react';
import { hasSeenIntroThisSession, MascotIntro } from '@/components/home/MascotIntro';
import { StaircaseShowcase } from '@/components/home/StaircaseShowcase';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function HomePage() {
  const reducedMotion = useReducedMotion();
  const [introOpen, setIntroOpen] = useState(
    () => !reducedMotion && !hasSeenIntroThisSession()
  );

  const handleIntroComplete = useCallback(() => {
    setIntroOpen(false);
  }, []);

  return (
    <>
      <MascotIntro isOpen={introOpen} onComplete={handleIntroComplete} />

      <StaircaseShowcase />
    </>
  );
}
