import { useEffect, useState } from 'react';

export function usePerformanceProfile() {
  const [profile, setProfile] = useState({
    isMobile: false,
    reducedMotion: false,
    dpr: [1, 1.75],
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 768px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const isMobile = mobileQuery.matches;
      const reducedMotion = motionQuery.matches;
      setProfile({
        isMobile,
        reducedMotion,
        dpr: isMobile ? [1, 1.25] : [1, 1.75],
      });
    };

    update();
    mobileQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    return () => {
      mobileQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return profile;
}
