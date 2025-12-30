import { useState } from 'react';
import { Flashcard } from '@/types/course';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, RotateCcw, Lightbulb, Check, X, Shuffle } from 'lucide-react';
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
  const [wrongCards, setWrongCards] = useState<Set<string>>(new Set());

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

  const handleKnewIt = () => {
    setMasteredCards(prev => {
      const newSet = new Set(prev);
      newSet.add(currentCard.id);
      return newSet;
    });
    setWrongCards(prev => {
      const newSet = new Set(prev);
      newSet.delete(currentCard.id);
      return newSet;
    });
    if (currentIndex < flashcards.length - 1) {
      setTimeout(() => handleNext(), 300);
    }
  };

  const handleDidntKnow = () => {
    setWrongCards(prev => {
      const newSet = new Set(prev);
      newSet.add(currentCard.id);
      return newSet;
    });
    setMasteredCards(prev => {
      const newSet = new Set(prev);
      newSet.delete(currentCard.id);
      return newSet;
    });
    if (currentIndex < flashcards.length - 1) {
      setTimeout(() => handleNext(), 300);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setMasteredCards(new Set());
    setWrongCards(new Set());
  };

  const handleShuffle = () => {
    setCurrentIndex(Math.floor(Math.random() * flashcards.length));
    setIsFlipped(false);
    setShowHint(false);
  };

  const progress = ((currentIndex + 1) / flashcards.length) * 100;
  const masteredCount = masteredCards.size;
  const wrongCount = wrongCards.size;

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="bg-card rounded-xl p-4 border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold">Flashcards</h3>
            <p className="text-sm text-muted-foreground">{lessonTitle}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleShuffle}>
              <Shuffle className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm" onClick={handleReset}>
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-muted/50 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-foreground">{flashcards.length}</div>
            <div className="text-xs text-muted-foreground">Total Cards</div>
          </div>
          <div className="bg-emerald-500/10 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-emerald-600">{masteredCount}</div>
            <div className="text-xs text-muted-foreground">Mastered</div>
          </div>
          <div className="bg-destructive/10 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-destructive">{wrongCount}</div>
            <div className="text-xs text-muted-foreground">Review</div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative">
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-xs text-muted-foreground">Card {currentIndex + 1}</span>
          <span className="text-xs text-muted-foreground">{flashcards.length} total</span>
        </div>
      </div>

      {/* Flashcard */}
      <div 
        className="relative h-72 cursor-pointer group"
        onClick={handleFlip}
        style={{ perspective: '1000px' }}
      >
        <div 
          className={cn(
            "absolute inset-0 transition-transform duration-500",
            isFlipped && "[transform:rotateY(180deg)]"
          )}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Front */}
          <div 
            className={cn(
              "absolute inset-0 rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-lg",
              "bg-gradient-to-br from-card via-card to-muted/50 border-2",
              masteredCards.has(currentCard.id) && "border-emerald-500 bg-gradient-to-br from-emerald-500/5 to-emerald-500/10",
              wrongCards.has(currentCard.id) && "border-destructive/50",
              !masteredCards.has(currentCard.id) && !wrongCards.has(currentCard.id) && "border-border hover:border-primary/50"
            )}
            style={{ backfaceVisibility: 'hidden' }}
          >
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Question</span>
              {masteredCards.has(currentCard.id) && (
                <span className="text-xs font-medium text-emerald-600 bg-emerald-500/10 px-2 py-1 rounded-full">Mastered</span>
              )}
            </div>
            <div className="text-xl font-medium leading-relaxed text-foreground max-w-md">{currentCard.front}</div>
            <div className="absolute bottom-4 text-sm text-muted-foreground">
              Click to reveal answer
            </div>
          </div>

          {/* Back */}
          <div 
            className={cn(
              "absolute inset-0 rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-lg",
              "bg-gradient-to-br from-primary/5 via-accent/5 to-card border-2 border-accent/30"
            )}
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <div className="absolute top-4 left-4">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Answer</span>
            </div>
            <div className="text-xl font-medium leading-relaxed text-foreground max-w-md">{currentCard.back}</div>
            <div className="absolute bottom-4 text-sm text-muted-foreground">
              Click to see question
            </div>
          </div>
        </div>
      </div>

      {/* Hint */}
      {currentCard.hint && (
        <div className="text-center">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={(e) => {
              e.stopPropagation();
              setShowHint(!showHint);
            }}
            className="gap-2"
          >
            <Lightbulb className="h-4 w-4" />
            {showHint ? 'Hide Hint' : 'Show Hint'}
          </Button>
          
          {showHint && (
            <div className="mt-3 bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 text-center animate-fade-in">
              <span className="text-amber-600 dark:text-amber-400 text-sm">{currentCard.hint}</span>
            </div>
          )}
        </div>
      )}

      {/* Response Buttons (shown when flipped) */}
      {isFlipped && (
        <div className="flex justify-center gap-4 animate-fade-in">
          <Button
            variant="outline"
            size="lg"
            className="gap-2 border-destructive/50 text-destructive hover:bg-destructive hover:text-destructive-foreground"
            onClick={(e) => {
              e.stopPropagation();
              handleDidntKnow();
            }}
          >
            <X className="h-5 w-5" />
            Didn't Know
          </Button>
          <Button
            size="lg"
            className="gap-2 bg-emerald-600 hover:bg-emerald-700 text-white"
            onClick={(e) => {
              e.stopPropagation();
              handleKnewIt();
            }}
          >
            <Check className="h-5 w-5" />
            Knew It!
          </Button>
        </div>
      )}

      {/* Navigation Controls */}
      <div className="flex items-center justify-between pt-4 border-t">
        <Button
          variant="outline"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="gap-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>

        <div className="flex items-center gap-2">
          {flashcards.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentIndex(index);
                setIsFlipped(false);
                setShowHint(false);
              }}
              className={cn(
                "w-2.5 h-2.5 rounded-full transition-all",
                index === currentIndex && "bg-primary w-6",
                index !== currentIndex && masteredCards.has(flashcards[index].id) && "bg-emerald-500",
                index !== currentIndex && wrongCards.has(flashcards[index].id) && "bg-destructive",
                index !== currentIndex && !masteredCards.has(flashcards[index].id) && !wrongCards.has(flashcards[index].id) && "bg-muted-foreground/30"
              )}
            />
          ))}
        </div>

        <Button
          onClick={handleNext}
          disabled={currentIndex === flashcards.length - 1}
          className="gap-2"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default FlashcardViewer;