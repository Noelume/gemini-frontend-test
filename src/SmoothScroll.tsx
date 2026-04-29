import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';

interface SmoothScrollProps {
  children: React.ReactNode;
  options?: {
    duration?: number;
    wheelMultiplier?: number;
    easingType?: 'expo' | 'linear' | 'sine';
  };
}

export default function SmoothScroll({ children, options }: SmoothScrollProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const requestRef = useRef<number | null>(null);

  // Define easing functions
  const easings = {
    expo: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    linear: (t: number) => t,
    sine: (t: number) => Math.sin((t * Math.PI) / 2),
  };

  useEffect(() => {
    // Clean up previous instance if options change
    if (lenisRef.current) {
      lenisRef.current.destroy();
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    }

    const currentEasing = easings[options?.easingType || 'expo'];

    // Initialize new Lenis instance with current options
    const lenis = new Lenis({
      duration: options?.duration ?? 1.2,
      easing: currentEasing,
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: options?.wheelMultiplier ?? 1,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestRef.current = requestAnimationFrame(raf);
    }

    requestRef.current = requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [options?.duration, options?.wheelMultiplier, options?.easingType]); // Re-run when options change

  return <>{children}</>;
}
