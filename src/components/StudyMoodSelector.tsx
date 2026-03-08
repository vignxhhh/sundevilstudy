import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Smile, Frown, Meh, Coffee, Zap, Moon, 
  Battery, BatteryMedium, BatteryLow,
  X, Sparkles
} from 'lucide-react';

type Mood = 'confident' | 'focused' | 'stressed' | 'tired' | 'confused' | null;

const moods = [
  { id: 'confident' as Mood, label: 'Confident', icon: Sparkles, color: 'text-success', bg: 'bg-success/10', message: "You're crushing it! 💪 Keep pushing—this momentum will carry you through your exam." },
  { id: 'focused' as Mood, label: 'Focused', icon: Zap, color: 'text-primary', bg: 'bg-primary/10', message: "Great focus! 🎯 You're in the zone. Make the most of this flow state." },
  { id: 'stressed' as Mood, label: 'Stressed', icon: Coffee, color: 'text-warning', bg: 'bg-warning/10', message: "Take a breath, Sun Devil. 🌵 One topic at a time. You don't have to learn everything today." },
  { id: 'tired' as Mood, label: 'Tired', icon: Moon, color: 'text-muted-foreground', bg: 'bg-muted', message: "Your brain needs rest to consolidate what you've learned. Maybe a 20-min power nap? 😴" },
  { id: 'confused' as Mood, label: 'Confused', icon: Frown, color: 'text-destructive', bg: 'bg-destructive/10', message: "Confusion means you're learning! 🧠 Try the 'Explain Like I'm 5' style or re-read the key points." },
];

interface StudyMoodSelectorProps {
  className?: string;
}

export default function StudyMoodSelector({ className }: StudyMoodSelectorProps) {
  const [currentMood, setCurrentMood] = useState<Mood>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const handleMoodSelect = (mood: Mood) => {
    setCurrentMood(mood);
    setShowMessage(true);
    localStorage.setItem('sundevil-study-mood', mood || '');
    setTimeout(() => setShowMessage(false), 5000);
  };

  useEffect(() => {
    const saved = localStorage.getItem('sundevil-study-mood');
    if (saved) setCurrentMood(saved as Mood);
  }, []);

  const selectedMood = moods.find(m => m.id === currentMood);

  return (
    <div className={className}>
      <Button 
        variant="outline" 
        size="sm" 
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-full gap-2 text-xs"
      >
        {selectedMood ? (
          <>
            <selectedMood.icon className={`h-3.5 w-3.5 ${selectedMood.color}`} />
            {selectedMood.label}
          </>
        ) : (
          <>
            <Meh className="h-3.5 w-3.5" />
            How are you feeling?
          </>
        )}
      </Button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="absolute right-0 mt-2 z-50"
          >
            <Card className="p-3 w-64 shadow-xl">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold">Study Mood</span>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsOpen(false)}>
                  <X className="h-3 w-3" />
                </Button>
              </div>
              <div className="grid grid-cols-5 gap-1">
                {moods.map((mood) => (
                  <motion.button
                    key={mood.id}
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => { handleMoodSelect(mood.id); setIsOpen(false); }}
                    className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                      currentMood === mood.id ? mood.bg + ' ring-1 ring-primary/30' : 'hover:bg-secondary'
                    }`}
                  >
                    <mood.icon className={`h-5 w-5 ${mood.color}`} />
                    <span className="text-[10px]">{mood.label}</span>
                  </motion.button>
                ))}
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showMessage && selectedMood && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute right-0 mt-2 z-40"
          >
            <Card className={`p-3 w-72 shadow-lg border-l-4 ${selectedMood.bg}`} style={{ borderLeftColor: 'hsl(var(--primary))' }}>
              <p className="text-sm">{selectedMood.message}</p>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
