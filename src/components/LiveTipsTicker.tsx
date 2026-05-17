import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lightbulb, Flame, BookMarked, Target, Brain, Coffee, Trophy, Sparkles } from 'lucide-react';

const tips = [
  { icon: Flame, text: 'Active recall beats re-reading by 50%. Use flashcards daily.' },
  { icon: Target, text: 'Press ⌘K (or Ctrl+K) anywhere to jump to any course in seconds.' },
  { icon: Brain, text: 'Spaced repetition: review just before you forget for max retention.' },
  { icon: BookMarked, text: 'Bookmark tricky lessons — they appear in your Study Hub.' },
  { icon: Coffee, text: 'Pomodoro: 25 min focus, 5 min break. Try the Study Timer.' },
  { icon: Trophy, text: 'Daily Challenges build your streak and unlock badges.' },
  { icon: Sparkles, text: 'Simulators let you experiment with circuits, physics, and graphs.' },
];

export default function LiveTipsTicker({ className = '' }: { className?: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % tips.length), 4500);
    return () => clearInterval(id);
  }, []);

  const Tip = tips[i];

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 backdrop-blur-sm ${className}`}
      role="status"
      aria-live="polite"
    >
      <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary to-accent" aria-hidden="true" />
      <div className="flex items-center gap-3 px-4 sm:px-5 py-3 min-h-[56px]">
        <div className="shrink-0 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-primary">
          <Lightbulb className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Study Tip</span>
        </div>
        <div className="relative flex-1 min-w-0 h-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="absolute inset-0 flex items-center gap-2 text-sm text-foreground/85"
            >
              <Tip.icon className="h-4 w-4 text-accent shrink-0" />
              <span className="truncate">{Tip.text}</span>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="hidden sm:flex shrink-0 items-center gap-1" aria-hidden="true">
          {tips.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${idx === i ? 'w-5 bg-primary' : 'w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/50'}`}
              aria-label={`Show tip ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}