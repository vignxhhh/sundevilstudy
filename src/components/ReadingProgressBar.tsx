import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export default function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setProgress(Math.min((scrollTop / docHeight) * 100, 100));
      }
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  if (progress < 1) return null;

  return (
    <div className="fixed top-14 left-0 right-0 z-[49] h-0.5 bg-muted/30">
      <motion.div
        className="h-full bg-primary"
        style={{ width: `${progress}%` }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.1 }}
      />
    </div>
  );
}
