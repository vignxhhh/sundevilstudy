import { Radio } from 'lucide-react';
import { Leaf } from 'lucide-react';
import { Coffee } from 'lucide-react';
import { CloudRain } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Minimize2, 
  Maximize2, 
  X, 
  Moon,
  Clock,
  BookOpen,
  Volume2,
  VolumeX,
  Play,
  Pause,
  SkipForward
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Slider } from '@/components/ui/slider';

interface FocusModeProps {
  isActive: boolean;
  onToggle: () => void;
  title?: string;
  children?: React.ReactNode;
}

export const FocusMode = ({ isActive, onToggle, title, children }: FocusModeProps) => {
  return (
    <AnimatePresence>
      {isActive && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-background/98 backdrop-blur-xl"
        >
          {/* Minimal header */}
          <div className="absolute top-0 left-0 right-0 h-14 flex items-center justify-between px-6 border-b bg-card/50">
            <div className="flex items-center gap-3">
              <Moon className="h-5 w-5 text-primary" />
              <span className="font-medium">Focus Mode</span>
              {title && (
                <span className="text-muted-foreground text-sm">• {title}</span>
              )}
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggle}
              className="gap-2"
            >
              <Minimize2 className="h-4 w-4" />
              Exit Focus Mode
            </Button>
          </div>

          {/* Content area */}
          <div className="pt-14 h-full overflow-y-auto">
            <div className="max-w-4xl mx-auto p-8">
              {children}
            </div>
          </div>

          {/* Focus overlay vignette */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-radial from-transparent via-transparent to-background/20" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// Focus Mode Toggle Button Component
interface FocusModeToggleProps {
  isActive: boolean;
  onToggle: () => void;
  className?: string;
}

export const FocusModeToggle = ({ isActive, onToggle, className }: FocusModeToggleProps) => {
  return (
    <Button
      variant={isActive ? 'default' : 'outline'}
      size="sm"
      onClick={onToggle}
      className={cn("gap-2", className)}
    >
      {isActive ? (
        <>
          <Minimize2 className="h-4 w-4" />
          <span className="hidden sm:inline">Exit Focus</span>
        </>
      ) : (
        <>
          <Maximize2 className="h-4 w-4" />
          <span className="hidden sm:inline">Focus Mode</span>
        </>
      )}
    </Button>
  );
};

// Ambient Sound Player for Focus Mode
interface AmbientSoundsProps {
  className?: string;
}

export const AmbientSounds = ({ className }: AmbientSoundsProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([0.5]);
  const [currentSound, setCurrentSound] = useState<'rain' | 'cafe' | 'nature' | 'white'>('rain');

  const sounds = [
    { id: 'rain', label: 'Rain', emoji: <CloudRain className="h-5 w-5" /> },
    { id: 'cafe', label: 'Café', emoji: <Coffee className="h-5 w-5" /> },
    { id: 'nature', label: 'Nature', emoji: <Leaf className="h-5 w-5" /> },
    { id: 'white', label: 'White Noise', emoji: <Radio className="h-5 w-5" /> },
  ];

  return (
    <div className={cn("p-4 rounded-xl border bg-card", className)}>
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-medium text-sm">Ambient Sounds</h4>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsPlaying(!isPlaying)}
          className="h-8 w-8"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {sounds.map((sound) => (
          <button
            key={sound.id}
            onClick={() => setCurrentSound(sound.id as typeof currentSound)}
            className={cn(
              "flex flex-col items-center p-2 rounded-lg transition-colors",
              currentSound === sound.id 
                ? "bg-primary/10 text-primary" 
                : "hover:bg-muted"
            )}
          >
            <span className="text-xl mb-1">{sound.emoji}</span>
            <span className="text-xs">{sound.label}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <VolumeX className="h-4 w-4 text-muted-foreground" />
        <Slider
          value={volume}
          onValueChange={setVolume}
          max={1}
          step={0.1}
          className="flex-1"
        />
        <Volume2 className="h-4 w-4 text-muted-foreground" />
      </div>
    </div>
  );
};

// Pomodoro Timer for Focus Mode
interface PomodoroTimerProps {
  className?: string;
}

export const PomodoroTimer = ({ className }: PomodoroTimerProps) => {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const [sessions, setSessions] = useState(0);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (isRunning) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            // Timer complete
            if (mode === 'work') {
              setSessions(s => s + 1);
              setMode('break');
              setMinutes(5);
            } else {
              setMode('work');
              setMinutes(25);
            }
            setIsRunning(false);
          } else {
            setMinutes(m => m - 1);
            setSeconds(59);
          }
        } else {
          setSeconds(s => s - 1);
        }
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, minutes, seconds, mode]);

  const resetTimer = () => {
    setIsRunning(false);
    setMinutes(mode === 'work' ? 25 : 5);
    setSeconds(0);
  };

  const formatTime = (m: number, s: number) => {
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = mode === 'work' 
    ? ((25 * 60 - (minutes * 60 + seconds)) / (25 * 60)) * 100
    : ((5 * 60 - (minutes * 60 + seconds)) / (5 * 60)) * 100;

  return (
    <div className={cn("p-4 rounded-xl border bg-card", className)}>
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-medium text-sm">Pomodoro Timer</h4>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <BookOpen className="h-3 w-3" />
          <span>{sessions} sessions</span>
        </div>
      </div>

      <div className="relative flex items-center justify-center mb-4">
        <svg className="w-32 h-32 transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r="56"
            className="stroke-muted"
            strokeWidth="8"
            fill="none"
          />
          <circle
            cx="64"
            cy="64"
            r="56"
            className={cn(
              "transition-all duration-1000",
              mode === 'work' ? "stroke-primary" : "stroke-success"
            )}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 56}
            strokeDashoffset={2 * Math.PI * 56 * (1 - progress / 100)}
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-3xl font-bold font-mono">{formatTime(minutes, seconds)}</span>
          <span className="text-xs text-muted-foreground capitalize">{mode}</span>
        </div>
      </div>

      <div className="flex items-center justify-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={resetTimer}
        >
          Reset
        </Button>
        <Button
          size="sm"
          onClick={() => setIsRunning(!isRunning)}
          className="gap-2"
        >
          {isRunning ? (
            <>
              <Pause className="h-4 w-4" />
              Pause
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              Start
            </>
          )}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setMode(mode === 'work' ? 'break' : 'work');
            setMinutes(mode === 'work' ? 5 : 25);
            setSeconds(0);
            setIsRunning(false);
          }}
        >
          <SkipForward className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default FocusMode;
