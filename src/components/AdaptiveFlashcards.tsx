import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flashcard } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  ChevronLeft, ChevronRight, RotateCcw, Lightbulb, 
  Shuffle, Brain, Clock, Target, Zap, CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface CardData extends Flashcard {
  ease: number; // 1.3 - 2.5+ (lower = harder)
  interval: number; // days until next review
  repetitions: number;
  nextReview: number; // timestamp
  lastReviewed?: number;
}

interface AdaptiveFlashcardsProps {
  flashcards: Flashcard[];
  lessonTitle: string;
  courseId?: string;
}

const STORAGE_KEY = 'sundevil_srs_data';

const AdaptiveFlashcards = ({ flashcards, lessonTitle, courseId = 'default' }: AdaptiveFlashcardsProps) => {
  const [cards, setCards] = useState<CardData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [sessionStats, setSessionStats] = useState({ reviewed: 0, easy: 0, medium: 0, hard: 0 });
  const [mode, setMode] = useState<'all' | 'due' | 'new'>('all');

  // Initialize cards with SRS data from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const srsData: Record<string, CardData> = stored ? JSON.parse(stored) : {};
    
    const initializedCards = flashcards.map(card => {
      const key = `${courseId}_${card.id}`;
      return srsData[key] || {
        ...card,
        ease: 2.5,
        interval: 0,
        repetitions: 0,
        nextReview: Date.now()
      };
    });
    
    setCards(initializedCards);
  }, [flashcards, courseId]);

  // Save SRS data
  const saveSRSData = useCallback((updatedCards: CardData[]) => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const srsData: Record<string, CardData> = stored ? JSON.parse(stored) : {};
    
    updatedCards.forEach(card => {
      const key = `${courseId}_${card.id}`;
      srsData[key] = card;
    });
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(srsData));
  }, [courseId]);

  // SM-2 Algorithm implementation
  const processResponse = (quality: 0 | 1 | 2 | 3 | 4 | 5) => {
    const card = cards[currentIndex];
    let { ease, interval, repetitions } = card;
    
    if (quality >= 3) {
      // Correct response
      if (repetitions === 0) {
        interval = 1;
      } else if (repetitions === 1) {
        interval = 6;
      } else {
        interval = Math.round(interval * ease);
      }
      repetitions++;
    } else {
      // Incorrect - reset
      repetitions = 0;
      interval = 1;
    }
    
    // Update ease factor
    ease = Math.max(1.3, ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
    
    const nextReview = Date.now() + interval * 24 * 60 * 60 * 1000;
    
    const updatedCards = cards.map((c, i) => 
      i === currentIndex 
        ? { ...c, ease, interval, repetitions, nextReview, lastReviewed: Date.now() }
        : c
    );
    
    setCards(updatedCards);
    saveSRSData(updatedCards);
    
    // Update stats
    setSessionStats(prev => ({
      ...prev,
      reviewed: prev.reviewed + 1,
      easy: quality >= 4 ? prev.easy + 1 : prev.easy,
      medium: quality === 3 ? prev.medium + 1 : prev.medium,
      hard: quality < 3 ? prev.hard + 1 : prev.hard
    }));
    
    // Next card
    setTimeout(() => {
      if (currentIndex < filteredCards.length - 1) {
        setCurrentIndex(currentIndex + 1);
      }
      setIsFlipped(false);
      setShowHint(false);
    }, 300);
  };

  // Filter cards based on mode
  const filteredCards = cards.filter(card => {
    if (mode === 'due') return card.nextReview <= Date.now();
    if (mode === 'new') return card.repetitions === 0;
    return true;
  });

  const currentCard = filteredCards[currentIndex];
  
  const dueCount = cards.filter(c => c.nextReview <= Date.now()).length;
  const newCount = cards.filter(c => c.repetitions === 0).length;
  const masteredCount = cards.filter(c => c.interval >= 21).length;

  const handleShuffle = () => {
    const shuffled = [...filteredCards].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setSessionStats({ reviewed: 0, easy: 0, medium: 0, hard: 0 });
  };

  if (!currentCard) {
    return (
      <Card className="p-8 text-center">
        <CheckCircle2 className="h-16 w-16 text-success mx-auto mb-4" />
        <h3 className="text-xl font-bold mb-2">All caught up!</h3>
        <p className="text-muted-foreground mb-4">
          {mode === 'due' 
            ? "No cards due for review. Check back later!" 
            : "No cards available in this mode."}
        </p>
        <Button onClick={() => setMode('all')}>Review All Cards</Button>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header with SRS Stats */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Brain className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h3 className="font-bold">Adaptive Flashcards</h3>
              <p className="text-sm text-muted-foreground">{lessonTitle}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleShuffle}>
              <Shuffle className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mode Selection */}
        <div className="flex gap-2 mb-4">
          <Button 
            variant={mode === 'all' ? 'default' : 'outline'} 
            size="sm" 
            onClick={() => { setMode('all'); setCurrentIndex(0); }}
            className="flex-1"
          >
            All ({cards.length})
          </Button>
          <Button 
            variant={mode === 'due' ? 'default' : 'outline'} 
            size="sm" 
            onClick={() => { setMode('due'); setCurrentIndex(0); }}
            className="flex-1"
          >
            <Clock className="h-3 w-3 mr-1" />
            Due ({dueCount})
          </Button>
          <Button 
            variant={mode === 'new' ? 'default' : 'outline'} 
            size="sm" 
            onClick={() => { setMode('new'); setCurrentIndex(0); }}
            className="flex-1"
          >
            <Zap className="h-3 w-3 mr-1" />
            New ({newCount})
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-3">
          <div className="bg-muted/50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold">{filteredCards.length}</div>
            <div className="text-xs text-muted-foreground">Total</div>
          </div>
          <div className="bg-emerald-500/10 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-emerald-600">{masteredCount}</div>
            <div className="text-xs text-muted-foreground">Mastered</div>
          </div>
          <div className="bg-amber-500/10 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-amber-600">{dueCount}</div>
            <div className="text-xs text-muted-foreground">Due</div>
          </div>
          <div className="bg-primary/10 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-primary">{sessionStats.reviewed}</div>
            <div className="text-xs text-muted-foreground">Reviewed</div>
          </div>
        </div>
      </Card>

      {/* Progress */}
      <div className="relative">
        <Progress value={((currentIndex + 1) / filteredCards.length) * 100} className="h-2" />
        <div className="flex justify-between mt-1 text-xs text-muted-foreground">
          <span>Card {currentIndex + 1} of {filteredCards.length}</span>
          <span>
            {currentCard.interval > 0 
              ? `Next review: ${currentCard.interval} day${currentCard.interval > 1 ? 's' : ''}`
              : 'New card'}
          </span>
        </div>
      </div>

      {/* Card */}
      <motion.div
        className="relative h-72 cursor-pointer"
        onClick={() => setIsFlipped(!isFlipped)}
        style={{ perspective: '1000px' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={isFlipped ? 'back' : 'front'}
            initial={{ rotateY: isFlipped ? -90 : 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: isFlipped ? 90 : -90, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <Card className={cn(
              "h-full p-8 flex flex-col items-center justify-center text-center",
              "bg-gradient-to-br from-card via-card to-muted/50",
              currentCard.interval >= 21 && "border-emerald-500/50 from-emerald-500/5",
              currentCard.interval >= 7 && currentCard.interval < 21 && "border-blue-500/50",
            )}>
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <Badge variant="outline" className="text-xs">
                  {isFlipped ? 'Answer' : 'Question'}
                </Badge>
                {currentCard.interval >= 21 && (
                  <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/30">
                    Mastered
                  </Badge>
                )}
              </div>
              
              <motion.div 
                className="text-xl font-medium leading-relaxed max-w-md"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
              >
                {isFlipped ? currentCard.back : currentCard.front}
              </motion.div>
              
              <div className="absolute bottom-4 text-sm text-muted-foreground">
                {isFlipped ? 'Click to see question' : 'Click to reveal answer'}
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Hint */}
      {currentCard.hint && (
        <div className="text-center">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={(e) => { e.stopPropagation(); setShowHint(!showHint); }}
            className="gap-2"
          >
            <Lightbulb className="h-4 w-4" />
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </Button>
          
          <AnimatePresence>
            {showHint && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-3 bg-amber-500/10 border border-amber-500/30 rounded-lg p-4"
              >
                <span className="text-amber-600 dark:text-amber-400 text-sm">{currentCard.hint}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Response Buttons (when flipped) */}
      <AnimatePresence>
        {isFlipped && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="space-y-3"
          >
            <p className="text-center text-sm text-muted-foreground">How well did you know this?</p>
            <div className="grid grid-cols-3 gap-3">
              <Button
                variant="outline"
                className="flex-col h-auto py-3 border-red-500/50 text-red-600 hover:bg-red-500/10"
                onClick={(e) => { e.stopPropagation(); processResponse(1); }}
              >
                <span className="font-bold">Hard</span>
                <span className="text-xs opacity-70">Again soon</span>
              </Button>
              <Button
                variant="outline"
                className="flex-col h-auto py-3 border-amber-500/50 text-amber-600 hover:bg-amber-500/10"
                onClick={(e) => { e.stopPropagation(); processResponse(3); }}
              >
                <span className="font-bold">Good</span>
                <span className="text-xs opacity-70">~{Math.max(1, Math.round(currentCard.interval * currentCard.ease))}d</span>
              </Button>
              <Button
                variant="outline"
                className="flex-col h-auto py-3 border-emerald-500/50 text-emerald-600 hover:bg-emerald-500/10"
                onClick={(e) => { e.stopPropagation(); processResponse(5); }}
              >
                <span className="font-bold">Easy</span>
                <span className="text-xs opacity-70">~{Math.max(1, Math.round(currentCard.interval * currentCard.ease * 1.3))}d</span>
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between pt-4 border-t">
        <Button
          variant="outline"
          onClick={() => { setCurrentIndex(Math.max(0, currentIndex - 1)); setIsFlipped(false); }}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        <div className="flex items-center gap-1">
          {filteredCards.slice(Math.max(0, currentIndex - 3), currentIndex + 4).map((card, i) => {
            const actualIndex = Math.max(0, currentIndex - 3) + i;
            return (
              <button
                key={card.id}
                onClick={() => { setCurrentIndex(actualIndex); setIsFlipped(false); }}
                className={cn(
                  "w-2 h-2 rounded-full transition-all",
                  actualIndex === currentIndex && "bg-primary w-6",
                  actualIndex !== currentIndex && card.interval >= 21 && "bg-emerald-500",
                  actualIndex !== currentIndex && card.interval >= 7 && card.interval < 21 && "bg-blue-500",
                  actualIndex !== currentIndex && card.interval > 0 && card.interval < 7 && "bg-amber-500",
                  actualIndex !== currentIndex && card.interval === 0 && "bg-muted-foreground/30"
                )}
              />
            );
          })}
        </div>

        <Button
          onClick={() => { setCurrentIndex(Math.min(filteredCards.length - 1, currentIndex + 1)); setIsFlipped(false); }}
          disabled={currentIndex === filteredCards.length - 1}
        >
          Next
          <ChevronRight className="h-4 w-4 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default AdaptiveFlashcards;
