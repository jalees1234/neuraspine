import { useEffect, useState } from 'react';

export function useIsTouchDevice() {
  const [isTouchDevice, setIsTouchDevice] = useState<boolean | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: coarse)');
    const updateIsTouch = () => setIsTouchDevice(mediaQuery.matches);

    updateIsTouch();
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', updateIsTouch);
    } else {
      mediaQuery.addListener(updateIsTouch);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', updateIsTouch);
      } else {
        mediaQuery.removeListener(updateIsTouch);
      }
    };
  }, []);

  return isTouchDevice;
}
