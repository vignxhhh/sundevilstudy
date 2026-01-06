import { Button } from '@/components/ui/button';
import { 
  Video, 
  BookOpen, 
  Layers, 
  FileQuestion,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface MobileBottomNavProps {
  currentMode: 'video' | 'notes' | 'flashcards' | 'practice';
  onModeChange: (mode: 'video' | 'notes' | 'flashcards' | 'practice') => void;
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
}

const modes = [
  { id: 'video' as const, icon: Video, label: 'Video' },
  { id: 'notes' as const, icon: BookOpen, label: 'Notes' },
  { id: 'flashcards' as const, icon: Layers, label: 'Cards' },
  { id: 'practice' as const, icon: FileQuestion, label: 'Practice' },
];

const MobileBottomNav = ({
  currentMode,
  onModeChange,
  onPrevious,
  onNext,
  hasPrevious,
  hasNext
}: MobileBottomNavProps) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-xl border-t z-50 lg:hidden safe-area-bottom">
      <div className="flex items-center justify-between px-2 py-2">
        {/* Previous Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onPrevious}
          disabled={!hasPrevious}
          className="shrink-0"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        {/* Mode Tabs */}
        <div className="flex items-center gap-1 flex-1 justify-center">
          {modes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onModeChange(mode.id)}
              className={cn(
                "flex flex-col items-center gap-1 px-3 py-1.5 rounded-lg transition-all",
                currentMode === mode.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted"
              )}
            >
              <mode.icon className="h-4 w-4" />
              <span className="text-[10px] font-medium">{mode.label}</span>
            </button>
          ))}
        </div>

        {/* Next Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onNext}
          disabled={!hasNext}
          className="shrink-0"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};

export default MobileBottomNav;
