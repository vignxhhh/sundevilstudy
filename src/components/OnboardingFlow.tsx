import SubjectIcon from '@/components/SubjectIcon';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { BookOpen, FlaskConical, Zap, ArrowRight, ArrowLeft, Check, Sparkles } from 'lucide-react';
import { subjects, courses } from '@/data/courses';
import { cn } from '@/lib/utils';

const DONE_KEY = 'sundevil-onboarding-done';
const WELCOME_KEY = 'sundevil-welcome-dismissed';

type Step = 0 | 1 | 2;

export default function OnboardingFlow() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>(0);
  const [subjectId, setSubjectId] = useState<string | null>(null);
  const [courseId, setCourseId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (localStorage.getItem(DONE_KEY)) return;

    let cancelled = false;
    const tryOpen = () => {
      if (cancelled) return;
      // Wait until WelcomeModal is gone so we don't stack dialogs
      if (!localStorage.getItem(WELCOME_KEY)) {
        setTimeout(tryOpen, 800);
        return;
      }
      setTimeout(() => !cancelled && setOpen(true), 600);
    };
    // Wait for splash (~2.6s) to finish
    const t = setTimeout(tryOpen, 2800);
    return () => { cancelled = true; clearTimeout(t); };
  }, []);

  const subjectCourses = useMemo(
    () => (subjectId ? courses.filter((c) => c.subject === subjectId) : []),
    [subjectId]
  );
  const selectedCourse = useMemo(
    () => courses.find((c) => c.id === courseId) || null,
    [courseId]
  );

  const finish = () => {
    localStorage.setItem(DONE_KEY, '1');
    setOpen(false);
  };

  const goNotes = () => {
    if (!selectedCourse) return;
    finish();
    navigate(`/course/${selectedCourse.id}`);
  };

  const goExamples = () => {
    if (!selectedCourse || !subjectId) return;
    finish();
    navigate(`/study/${subjectId}/deep-dive?course=${selectedCourse.id}`);
  };

  const goFlashcards = () => {
    if (!subjectId) return;
    finish();
    navigate(`/study/${subjectId}/cram`);
  };

  const handleSkip = () => finish();

  const stepLabel = ['Pick your subject', 'Pick a class', 'Start studying'][step];

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) handleSkip(); else setOpen(v); }}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden">
        <div className="px-6 pt-6">
          <DialogHeader className="text-left">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="h-3.5 w-3.5" />
              Quick setup · Step {step + 1} of 3
            </div>
            <DialogTitle className="text-2xl mt-2">{stepLabel}</DialogTitle>
            <DialogDescription>
              {step === 0 && 'Choose the area you want to focus on first. You can switch anytime.'}
              {step === 1 && 'Pick the ASU class you want to study. We tailor your guide to it.'}
              {step === 2 && 'Jump straight into notes, worked examples, or flashcards.'}
            </DialogDescription>
          </DialogHeader>
          <Progress value={((step + 1) / 3) * 100} className="h-1.5 mt-4" />
        </div>

        <div className="px-6 pb-2 pt-5 min-h-[320px]">
          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="s0"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-2 sm:grid-cols-3 gap-3"
              >
                {subjects.map((s) => {
                  const active = subjectId === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => { setSubjectId(s.id); setCourseId(null); }}
                      className={cn(
                        'rounded-xl border bg-card p-4 text-left transition-all hover-card-lift',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        active ? 'border-primary ring-2 ring-primary/30' : 'hover:border-primary/30'
                      )}
                    >
                      <div className="text-2xl mb-1.5"><SubjectIcon icon={s.icon} /></div>
                      <div className="font-semibold text-sm">{s.name}</div>
                      <div className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{s.description}</div>
                    </button>
                  );
                })}
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="s1"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="grid sm:grid-cols-2 gap-2.5 max-h-[340px] overflow-y-auto pr-1"
              >
                {subjectCourses.length === 0 && (
                  <p className="text-sm text-muted-foreground col-span-full">
                    No classes available for this subject yet.
                  </p>
                )}
                {subjectCourses.map((c) => {
                  const active = courseId === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCourseId(c.id)}
                      className={cn(
                        'rounded-xl border bg-card p-3.5 text-left transition-all',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                        active ? 'border-primary ring-2 ring-primary/30' : 'hover:border-primary/30 hover:bg-secondary/40'
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-primary tracking-wider">{c.code}</span>
                        {active && <Check className="h-3.5 w-3.5 text-primary ml-auto" />}
                      </div>
                      <div className="font-semibold text-sm mt-1 line-clamp-1">{c.title}</div>
                      <div className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{c.description}</div>
                    </button>
                  );
                })}
              </motion.div>
            )}

            {step === 2 && selectedCourse && (
              <motion.div
                key="s2"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="space-y-3"
              >
                <div className="rounded-xl border bg-secondary/40 p-3.5">
                  <div className="text-xs text-muted-foreground">You're studying</div>
                  <div className="font-semibold mt-0.5">
                    <span className="text-primary mr-2">{selectedCourse.code}</span>
                    {selectedCourse.title}
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-3">
                  <GuideCard
                    icon={BookOpen}
                    title="Notes"
                    desc="Structured lessons with objectives & formulas."
                    cta="Open notes"
                    onClick={goNotes}
                  />
                  <GuideCard
                    icon={FlaskConical}
                    title="Examples"
                    desc="Walk through worked examples step-by-step."
                    cta="See examples"
                    onClick={goExamples}
                  />
                  <GuideCard
                    icon={Zap}
                    title="Flashcards"
                    desc="Quick recall practice with spaced repetition."
                    cta="Start cards"
                    onClick={goFlashcards}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between gap-2 px-6 py-4 border-t bg-secondary/30">
          <Button variant="ghost" size="sm" onClick={handleSkip}>
            Skip
          </Button>
          <div className="flex items-center gap-2">
            {step > 0 && (
              <Button variant="outline" size="sm" onClick={() => setStep((s) => (s - 1) as Step)}>
                <ArrowLeft className="h-4 w-4 mr-1" /> Back
              </Button>
            )}
            {step < 2 && (
              <Button
                size="sm"
                onClick={() => setStep((s) => (s + 1) as Step)}
                disabled={(step === 0 && !subjectId) || (step === 1 && !courseId)}
                className="gradient-bg text-primary-foreground"
              >
                Continue <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            )}
            {step === 2 && (
              <Button size="sm" variant="outline" onClick={finish}>
                Done
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function GuideCard({
  icon: Icon, title, desc, cta, onClick,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string; desc: string; cta: string; onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'group rounded-xl border bg-card p-4 text-left transition-all hover-card-lift',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring hover:border-primary/40'
      )}
    >
      <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-2.5">
        <Icon className="h-4.5 w-4.5" />
      </div>
      <div className="font-semibold text-sm">{title}</div>
      <p className="text-xs text-muted-foreground mt-1 mb-3 leading-relaxed">{desc}</p>
      <span className="inline-flex items-center text-xs font-semibold text-primary group-hover:gap-1.5 gap-1 transition-all">
        {cta} <ArrowRight className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}