import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Brain, FileText, Volume2, Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

type Action = {
  icon: typeof Brain;
  label: string;
  to: string;
  color: string;
  action?: 'search';
};

const actions: Action[] = [
  { icon: Brain, label: 'Flashcards', to: '/study/math/cram', color: 'from-fuchsia-500 to-pink-500' },
  { icon: FileText, label: 'Practice Test', to: '/practice-tests/mat-265', color: 'from-emerald-500 to-teal-500' },
  { icon: Volume2, label: 'Audio Notes', to: '/study/math/audio-notes', color: 'from-sky-500 to-blue-500' },
  { icon: Search, label: 'Search (⌘K)', to: '#', color: 'from-violet-500 to-indigo-500', action: 'search' },
];

export default function QuickActionsFab() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const triggerSearch = () => {
    setOpen(false);
    // Dispatch ⌘K to open the GlobalSearch command palette
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true }));
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true, bubbles: true }));
  };

  return (
    <div className="fixed bottom-6 left-6 z-40 flex flex-col-reverse items-start gap-3 print:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col-reverse gap-2"
          >
            {actions.map((a, i) => {
              const Inner = (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.8 }}
                  transition={{ delay: i * 0.04, type: 'spring', stiffness: 400, damping: 28 }}
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-2 group/fab"
                >
                  <div className={cn(
                    'flex h-11 w-11 items-center justify-center rounded-full text-white shadow-lg bg-gradient-to-br',
                    a.color
                  )}>
                    <a.icon className="h-4 w-4" />
                  </div>
                  <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-popover border shadow-sm whitespace-nowrap opacity-0 group-hover/fab:opacity-100 transition-opacity">
                    {a.label}
                  </span>
                </motion.div>
              );
              return a.action === 'search' ? (
                <button key={a.label} onClick={triggerSearch} className="text-left">{Inner}</button>
              ) : (
                <Link key={a.label} to={a.to} onClick={() => setOpen(false)}>{Inner}</Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen(o => !o)}
        aria-label="Quick actions"
        className={cn(
          "relative h-14 w-14 rounded-full shadow-2xl flex items-center justify-center",
          "bg-gradient-to-br from-primary via-primary to-accent text-white",
          "ring-4 ring-primary/10"
        )}
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span
              key="sparkle"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
            >
              <Sparkles className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
        {/* Pulsing halo */}
        {!open && (
          <span className="pointer-events-none absolute inset-0 rounded-full bg-primary/40 animate-ping" />
        )}
      </motion.button>
    </div>
  );
}