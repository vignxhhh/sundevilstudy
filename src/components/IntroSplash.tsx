import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Brain, Zap, FlaskConical, GraduationCap, Sparkles } from 'lucide-react';
import DevilLogo from '@/components/DevilLogo';

const features = [
  { icon: BookOpen, label: 'Notes' },
  { icon: Zap, label: 'Flashcards' },
  { icon: Brain, label: 'AI Tutor' },
  { icon: FlaskConical, label: 'Practice' },
  { icon: GraduationCap, label: 'Mastery' },
];

const SESSION_KEY = 'sundevil-intro-shown';

export default function IntroSplash() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    if (sessionStorage.getItem(SESSION_KEY)) return;
    setShow(true);
    sessionStorage.setItem(SESSION_KEY, '1');
    const t = setTimeout(() => setShow(false), 2600);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro-splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-background overflow-hidden"
          role="presentation"
          aria-hidden="true"
          onClick={() => setShow(false)}
        >
          {/* Animated background orbs */}
          <motion.div
            className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full bg-primary/20 blur-[120px]"
            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/4 w-[420px] h-[420px] rounded-full bg-accent/25 blur-[120px]"
            animate={{ scale: [1, 1.3, 1], opacity: [0.25, 0.55, 0.25] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          />

          {/* Particles */}
          {[...Array(14)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-accent/70"
              style={{ left: `${(i * 73) % 100}%`, top: `${(i * 37) % 100}%` }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0], y: [-20, -80] }}
              transition={{ duration: 2, delay: 0.2 + i * 0.08, ease: 'easeOut' }}
            />
          ))}

          <div className="relative flex flex-col items-center gap-8 px-6 text-center">
            {/* Logo with sweep ring */}
            <motion.div
              initial={{ scale: 0, rotate: -180, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.9, type: 'spring', stiffness: 110, damping: 12 }}
              className="relative"
            >
              <motion.div
                className="absolute -inset-6 rounded-full border-2 border-primary/40"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: [0.6, 1.6], opacity: [0.8, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
              />
              <motion.div
                className="absolute -inset-6 rounded-full border-2 border-accent/50"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: [0.6, 1.8], opacity: [0.7, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut', delay: 0.5 }}
              />
              <DevilLogo size="lg" />
            </motion.div>

            {/* Wordmark */}
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent bg-[length:200%_auto] animate-gradient-shift"
              >
                SunDevilStudy
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.75 }}
              className="text-sm sm:text-base text-muted-foreground inline-flex items-center gap-2"
            >
              <Sparkles className="h-4 w-4 text-accent" />
              Built for ASU Engineering. Forks Up.
            </motion.p>

            {/* Feature pills */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 max-w-md">
              {features.map((f, i) => (
                <motion.div
                  key={f.label}
                  initial={{ opacity: 0, y: 20, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.4, delay: 1 + i * 0.09, type: 'spring', stiffness: 200 }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-card border border-border shadow-sm text-xs font-semibold"
                >
                  <f.icon className="h-3.5 w-3.5 text-primary" />
                  {f.label}
                </motion.div>
              ))}
            </div>

            {/* Loading bar */}
            <div className="relative h-1 w-56 sm:w-72 rounded-full bg-secondary overflow-hidden mt-2">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-primary to-accent rounded-full"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 2.2, ease: 'easeInOut' }}
              />
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4 }}
              onClick={() => setShow(false)}
              className="text-xs text-muted-foreground/70 hover:text-foreground transition-colors"
            >
              Tap to skip
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}