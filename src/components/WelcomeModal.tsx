import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { BookOpen, Zap, Brain, FlaskConical } from 'lucide-react';
import DevilLogo from '@/components/DevilLogo';

const features = [
  { icon: BookOpen, title: 'Comprehensive Notes', desc: 'Structured lessons with objectives, formulas & exam tips' },
  { icon: Zap, title: 'Adaptive Flashcards', desc: 'Spaced repetition powered by the SM-2 algorithm' },
  { icon: Brain, title: 'Interactive Simulators', desc: 'Circuits, physics & math visualizers' },
  { icon: FlaskConical, title: 'Practice Tests', desc: 'Timed exams with instant feedback' },
];

export default function WelcomeModal() {
  const [open, setOpen] = useState(false);
  const [dontShow, setDontShow] = useState(false);

  useEffect(() => {
    const dismissed = localStorage.getItem('sundevil-welcome-dismissed');
    if (!dismissed) setOpen(true);
  }, []);

  const handleClose = () => {
    if (dontShow) localStorage.setItem('sundevil-welcome-dismissed', 'true');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose(); else setOpen(v); }}>
      <DialogContent className="max-w-lg">
        <DialogHeader className="text-center items-center">
          <DevilLogo size="lg" />
          <DialogTitle className="text-2xl mt-3">Welcome to SunDevilStudy! 🔱</DialogTitle>
          <DialogDescription className="text-base">
            Your complete study companion for ASU Engineering courses
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-3 my-4">
          {features.map((f) => (
            <div key={f.title} className="flex items-start gap-3 p-3 rounded-xl bg-secondary/50 border">
              <f.icon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold">{f.title}</p>
                <p className="text-xs text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer">
            <Checkbox checked={dontShow} onCheckedChange={(v) => setDontShow(v === true)} />
            Don't show again
          </label>
          <Button onClick={handleClose} className="gradient-bg text-primary-foreground rounded-full px-6">
            Start Exploring
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
