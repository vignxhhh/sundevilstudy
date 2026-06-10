import { useEffect, useRef, useState, useCallback } from 'react';
import { Play, Pause, Square, Volume2, VolumeX, RotateCcw, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

interface VoiceLecturePlayerProps {
  /** Stable id used to persist progress in localStorage */
  storageKey: string;
  /** Full lecture text to read aloud */
  text: string;
  /** Short label shown in the header */
  title?: string;
  /** Optional subtitle (e.g. lesson or topic) */
  subtitle?: string;
  className?: string;
}

interface SavedProgress {
  charIndex: number;
  rate: number;
  volume: number;
  updatedAt: number;
}

const STORAGE_PREFIX = 'sundevil_voice_lecture_';

const pickPreferredVoice = (): SpeechSynthesisVoice | null => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  const preferred = ['Google US English', 'Microsoft David', 'Samantha', 'Alex', 'Daniel'];
  for (const name of preferred) {
    const v = voices.find(vc => vc.name.includes(name));
    if (v) return v;
  }
  return voices.find(v => v.lang.startsWith('en')) || voices[0];
};

const VoiceLecturePlayer = ({
  storageKey,
  text,
  title = 'Revision Voice Lecture',
  subtitle,
  className,
}: VoiceLecturePlayerProps) => {
  const fullKey = `${STORAGE_PREFIX}${storageKey}`;
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const [rate, setRate] = useState(1);
  const [volume, setVolume] = useState(0.85);
  const [muted, setMuted] = useState(false);
  const [supported, setSupported] = useState(true);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const charIndexRef = useRef(0);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load saved progress when the storageKey changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }
    try {
      const raw = localStorage.getItem(fullKey);
      if (raw) {
        const parsed: SavedProgress = JSON.parse(raw);
        setCharIndex(Math.min(parsed.charIndex || 0, Math.max(0, text.length - 1)));
        charIndexRef.current = parsed.charIndex || 0;
        if (typeof parsed.rate === 'number') setRate(parsed.rate);
        if (typeof parsed.volume === 'number') setVolume(parsed.volume);
      } else {
        setCharIndex(0);
        charIndexRef.current = 0;
      }
    } catch {
      // ignore
    }
    // Stop any prior speech when key changes
    return () => {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullKey]);

  // Warm up voices list
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const handler = () => pickPreferredVoice();
    window.speechSynthesis.onvoiceschanged = handler;
    handler();
    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  const persist = useCallback(
    (index: number) => {
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => {
        const payload: SavedProgress = {
          charIndex: index,
          rate,
          volume,
          updatedAt: Date.now(),
        };
        try {
          localStorage.setItem(fullKey, JSON.stringify(payload));
        } catch {
          // ignore quota
        }
      }, 250);
    },
    [fullKey, rate, volume],
  );

  const startSpeaking = useCallback(
    (fromIndex: number) => {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const startAt = Math.min(Math.max(0, fromIndex), Math.max(0, text.length - 1));
      const remaining = text.slice(startAt) || text;
      const utt = new SpeechSynthesisUtterance(remaining);
      const voice = pickPreferredVoice();
      if (voice) utt.voice = voice;
      utt.rate = rate;
      utt.pitch = 1;
      utt.volume = muted ? 0 : volume;

      utt.onstart = () => {
        setIsSpeaking(true);
        setIsPaused(false);
      };
      utt.onboundary = (e) => {
        if (e.name && e.name !== 'word' && e.name !== 'sentence') return;
        const absolute = startAt + (e.charIndex || 0);
        charIndexRef.current = absolute;
        setCharIndex(absolute);
        persist(absolute);
      };
      utt.onpause = () => setIsPaused(true);
      utt.onresume = () => setIsPaused(false);
      utt.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        charIndexRef.current = text.length;
        setCharIndex(text.length);
        persist(text.length);
      };
      utt.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
      };
      utteranceRef.current = utt;
      window.speechSynthesis.speak(utt);
    },
    [text, rate, volume, muted, persist],
  );

  const handlePlayPause = () => {
    if (!('speechSynthesis' in window)) return;
    if (isSpeaking && !isPaused) {
      window.speechSynthesis.pause();
      setIsPaused(true);
      return;
    }
    if (isSpeaking && isPaused) {
      window.speechSynthesis.resume();
      setIsPaused(false);
      return;
    }
    const resumeIndex = charIndexRef.current >= text.length ? 0 : charIndexRef.current;
    startSpeaking(resumeIndex);
  };

  const handleStop = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
  };

  const handleRestart = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    charIndexRef.current = 0;
    setCharIndex(0);
    persist(0);
    startSpeaking(0);
  };

  const handleRateChange = (newRate: number) => {
    setRate(newRate);
    if (isSpeaking) {
      // Restart from current position with new rate
      startSpeaking(charIndexRef.current);
    } else {
      persist(charIndexRef.current);
    }
  };

  const handleVolume = (v: number[]) => {
    const next = v[0] ?? 0;
    setVolume(next);
    setMuted(next === 0);
    if (utteranceRef.current) utteranceRef.current.volume = next;
    persist(charIndexRef.current);
  };

  const handleSeek = (v: number[]) => {
    const pct = v[0] ?? 0;
    const nextIndex = Math.min(
      text.length,
      Math.max(0, Math.round((pct / 100) * text.length)),
    );
    charIndexRef.current = nextIndex;
    setCharIndex(nextIndex);
    persist(nextIndex);
    if (isSpeaking) {
      startSpeaking(nextIndex);
    }
  };

  const formatTime = (index: number) => {
    // Approx 15 chars/sec at rate 1
    const seconds = Math.max(0, Math.round(index / (15 * rate)));
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (saveTimer.current) clearTimeout(saveTimer.current);
    };
  }, []);

  const totalChars = Math.max(1, text.length);
  const progressPct = Math.min(100, (charIndex / totalChars) * 100);
  const elapsedLabel = isSpeaking
    ? isPaused
      ? 'Paused'
      : 'Playing'
    : charIndex > 0 && charIndex < text.length
    ? 'Saved · Resume where you left off'
    : charIndex >= text.length && text.length > 0
    ? 'Completed · Replay'
    : 'Ready to play';

  if (!supported) {
    return (
      <div
        className={cn(
          'rounded-xl border bg-muted/40 p-4 text-sm text-muted-foreground',
          className,
        )}
      >
        Voice lecture playback is not supported in this browser.
      </div>
    );
  }

  return (
    <div
      className={cn(
        'rounded-xl border bg-gradient-to-br from-primary/5 via-card to-accent/5 p-4 shadow-sm',
        className,
      )}
      role="region"
      aria-label="Revision voice lecture player"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="h-9 w-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <Headphones className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-sm truncate">{title}</h3>
            {subtitle && (
              <p className="text-xs text-muted-foreground truncate">{subtitle}</p>
            )}
          </div>
        </div>
        <span
          className={cn(
            'text-[10px] uppercase tracking-wider px-2 py-1 rounded-full font-medium shrink-0',
            isSpeaking && !isPaused
              ? 'bg-primary/15 text-primary'
              : 'bg-muted text-muted-foreground',
          )}
          aria-live="polite"
        >
          {elapsedLabel}
        </span>
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <Slider
          value={[progressPct]}
          onValueChange={handleSeek}
          max={100}
          step={0.1}
          aria-label="Seek lecture position"
          className="w-full"
        />
        <div className="mt-1 flex justify-between text-[10px] tabular-nums text-muted-foreground">
          <span>{formatTime(charIndex)}</span>
          <span>{formatTime(text.length)}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          onClick={handlePlayPause}
          className="gap-2"
          aria-label={isSpeaking && !isPaused ? 'Pause' : 'Play'}
        >
          {isSpeaking && !isPaused ? (
            <Pause className="h-4 w-4" />
          ) : (
            <Play className="h-4 w-4" />
          )}
          {isSpeaking && !isPaused ? 'Pause' : charIndex > 0 && charIndex < text.length ? 'Resume' : 'Play'}
        </Button>

        <Button
          size="sm"
          variant="outline"
          onClick={handleStop}
          disabled={!isSpeaking}
          aria-label="Stop"
        >
          <Square className="h-4 w-4" />
        </Button>

        <Button
          size="sm"
          variant="ghost"
          onClick={handleRestart}
          aria-label="Restart from beginning"
          title="Restart"
        >
          <RotateCcw className="h-4 w-4" />
        </Button>

        <div className="flex items-center gap-2 ml-auto">
          <button
            type="button"
            onClick={() => handleVolume([muted || volume === 0 ? 0.85 : 0])}
            className="p-1.5 rounded hover:bg-muted text-muted-foreground"
            aria-label={muted || volume === 0 ? 'Unmute' : 'Mute'}
          >
            {muted || volume === 0 ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>
          <Slider
            value={[muted ? 0 : volume]}
            onValueChange={handleVolume}
            max={1}
            step={0.05}
            className="w-24"
            aria-label="Volume"
          />
        </div>
      </div>

      <div className="mt-3 flex items-center gap-1.5 flex-wrap">
        <span className="text-[11px] text-muted-foreground mr-1">Speed</span>
        {[0.75, 1, 1.25, 1.5, 2].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => handleRateChange(r)}
            className={cn(
              'px-2 py-0.5 rounded-full text-[11px] font-medium transition-colors',
              rate === r
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80',
            )}
            aria-pressed={rate === r}
          >
            {r}x
          </button>
        ))}
      </div>
    </div>
  );
};

export default VoiceLecturePlayer;