import { useState } from 'react';
import { Flashcard } from '@/types/course';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, RotateCcw, Lightbulb, Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FlashcardViewerProps {
  flashcards: Flashcard[];
  lessonTitle: string;
}

const FlashcardViewer = ({ flashcards, lessonTitle }: FlashcardViewerProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [masteredCards, setMasteredCards] = useState<Set<string>>(new Set());

  const currentCard = flashcards[currentIndex];

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
      setShowHint(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
      setShowHint(false);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleMastered = () => {
    setMasteredCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(currentCard.id)) {
        newSet.delete(currentCard.id);
      } else {
        newSet.add(currentCard.id);
      }
      return newSet;
    });
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setMasteredCards(new Set());
  };

  const progress = ((currentIndex + 1) / flashcards.length) * 100;
  const masteredCount = masteredCards.size;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Flashcards</h3>
          <p className="text-sm text-muted-foreground">{lessonTitle}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-sm">
            <span className="text-primary font-medium">{masteredCount}</span>
            <span className="text-muted-foreground"> / {flashcards.length} mastered</span>
          </div>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4 mr-1" />
            Reset
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-muted rounded-full h-2">
        <div 
          className="bg-primary h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Flashcard */}
      <div 
        className="relative h-80 cursor-pointer perspective-1000"
        onClick={handleFlip}
      >
        <div 
          className={cn(
            "absolute inset-0 transition-transform duration-500 transform-style-preserve-3d",
            isFlipped && "rotate-y-180"
          )}
        >
          {/* Front */}
          <div className={cn(
            "absolute inset-0 backface-hidden rounded-xl p-8 flex flex-col items-center justify-center text-center",
            "bg-gradient-to-br from-primary/10 via-primary/5 to-background border-2 border-primary/20",
            masteredCards.has(currentCard.id) && "border-emerald-500/50 from-emerald-500/10"
          )}>
            <div className="text-xs uppercase tracking-wide text-muted-foreground mb-4">Question</div>
            <div className="text-xl font-medium leading-relaxed">{currentCard.front}</div>
            <div className="mt-6 text-sm text-muted-foreground">Click to reveal answer</div>
          </div>

          {/* Back */}
          <div className={cn(
            "absolute inset-0 backface-hidden rounded-xl p-8 flex flex-col items-center justify-center text-center rotate-y-180",
            "bg-gradient-to-br from-accent/10 via-accent/5 to-background border-2 border-accent/20",
            masteredCards.has(currentCard.id) && "border-emerald-500/50 from-emerald-500/10"
          )}>
            <div className="text-xs uppercase tracking-wide text-muted-foreground mb-4">Answer</div>
            <div className="text-xl font-medium leading-relaxed">{currentCard.back}</div>
            <div className="mt-6 text-sm text-muted-foreground">Click to see question</div>
          </div>
        </div>
      </div>

      {/* Hint */}
      {currentCard.hint && (
        <div className="flex justify-center">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={(e) => {
              e.stopPropagation();
              setShowHint(!showHint);
            }}
          >
            <Lightbulb className="h-4 w-4 mr-1" />
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </Button>
        </div>
      )}

      {showHint && currentCard.hint && (
        <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 text-center">
          <span className="text-amber-600 dark:text-amber-400">{currentCard.hint}</span>
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          Previous
        </Button>

        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            {currentIndex + 1} of {flashcards.length}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={masteredCards.has(currentCard.id) ? "default" : "outline"}
            size="sm"
            onClick={handleMastered}
          >
            {masteredCards.has(currentCard.id) ? (
              <><Eye className="h-4 w-4 mr-1" /> Mastered</>
            ) : (
              <><EyeOff className="h-4 w-4 mr-1" /> Mark Mastered</>
            )}
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={currentIndex === flashcards.length - 1}
          >
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FlashcardViewer;
