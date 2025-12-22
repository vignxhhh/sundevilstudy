import { useState, useRef, useEffect } from 'react';
import { VideoContent } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize2,
  SkipBack,
  SkipForward,
  Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface VideoPlayerProps {
  video?: VideoContent;
  lessonTitle: string;
  isAudioMode?: boolean;
  isSpeaking?: boolean;
  isPaused?: boolean;
  progress?: number;
  onPlay?: () => void;
  onPause?: () => void;
  onStop?: () => void;
}

const VideoPlayer = ({ 
  video, 
  lessonTitle,
  isAudioMode = true,
  isSpeaking = false,
  isPaused = false,
  progress = 0,
  onPlay,
  onPause,
  onStop
}: VideoPlayerProps) => {
  const [volume, setVolume] = useState([0.8]);
  const [showControls, setShowControls] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Audio visualization bars
  const [bars, setBars] = useState<number[]>(Array(40).fill(0));

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSpeaking && !isPaused) {
      interval = setInterval(() => {
        setBars(prev => prev.map(() => Math.random() * 100));
      }, 100);
    } else {
      setBars(Array(40).fill(isSpeaking ? 20 : 0));
    }
    return () => clearInterval(interval);
  }, [isSpeaking, isPaused]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    if (isSpeaking && !isPaused) {
      onPause?.();
    } else {
      onPlay?.();
    }
  };

  // If no video URL, show audio visualization mode
  if (isAudioMode || !video?.url) {
    return (
      <div 
        ref={containerRef}
        className="relative w-full aspect-video bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl overflow-hidden"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(true)}
      >
        {/* Background Effects */}
        <div className="absolute inset-0">
          {/* Gradient Orbs */}
          <div className={cn(
            "absolute top-1/4 left-1/4 w-64 h-64 rounded-full blur-3xl transition-all duration-1000",
            isSpeaking ? "bg-primary/30 animate-pulse" : "bg-primary/10"
          )} />
          <div className={cn(
            "absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full blur-3xl transition-all duration-1000 delay-150",
            isSpeaking ? "bg-accent/30 animate-pulse" : "bg-accent/10"
          )} />
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        {/* Audio Visualizer */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex items-end gap-1 h-32">
            {bars.map((height, i) => (
              <div
                key={i}
                className={cn(
                  "w-2 rounded-full transition-all duration-75",
                  isSpeaking ? "bg-gradient-to-t from-primary via-primary to-primary/50" : "bg-white/20"
                )}
                style={{ 
                  height: `${Math.max(10, height)}%`,
                  opacity: isSpeaking ? 0.8 + (height / 500) : 0.3
                }}
              />
            ))}
          </div>
        </div>

        {/* Lesson Info Overlay */}
        <div className="absolute top-4 left-4 right-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "h-3 w-3 rounded-full",
              isSpeaking && !isPaused ? "bg-red-500 animate-pulse" : "bg-white/30"
            )} />
            <span className="text-white/80 text-sm font-medium">
              {isSpeaking ? (isPaused ? "Paused" : "Now Playing") : "Ready to Play"}
            </span>
          </div>
          <h3 className="text-white text-lg font-semibold mt-2 line-clamp-2">{lessonTitle}</h3>
        </div>

        {/* Bottom Controls */}
        <div className={cn(
          "absolute bottom-0 left-0 right-0 p-4 transition-opacity duration-300",
          "bg-gradient-to-t from-black/80 via-black/40 to-transparent",
          showControls ? "opacity-100" : "opacity-0"
        )}>
          {/* Progress Bar */}
          <div className="w-full bg-white/20 rounded-full h-1.5 mb-4 cursor-pointer group">
            <div 
              className="bg-primary h-1.5 rounded-full transition-all duration-300 relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={() => onStop?.()}
              >
                <SkipBack className="h-5 w-5" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20 h-12 w-12"
                onClick={handlePlayPause}
              >
                {isSpeaking && !isPaused ? (
                  <Pause className="h-6 w-6" />
                ) : (
                  <Play className="h-6 w-6 ml-1" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
              >
                <SkipForward className="h-5 w-5" />
              </Button>

              {/* Volume */}
              <div className="flex items-center gap-2 ml-2">
                {volume[0] === 0 ? (
                  <VolumeX className="h-5 w-5 text-white" />
                ) : (
                  <Volume2 className="h-5 w-5 text-white" />
                )}
                <Slider
                  value={volume}
                  onValueChange={setVolume}
                  max={1}
                  step={0.1}
                  className="w-24"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-white/80 text-sm">
                {formatTime((progress / 100) * 300)} / 5:00
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
              >
                <Settings className="h-5 w-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
              >
                <Maximize2 className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // YouTube embed mode
  if (video.embedType === 'youtube' && video.url) {
    const videoId = video.url.includes('youtu.be/') 
      ? video.url.split('youtu.be/')[1]?.split('?')[0]
      : video.url.includes('v=') 
        ? video.url.split('v=')[1]?.split('&')[0]
        : video.url;

    return (
      <div className="relative w-full aspect-video rounded-xl overflow-hidden">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={lessonTitle}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }

  // Local video mode
  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-video bg-black rounded-xl overflow-hidden"
    >
      <video
        ref={videoRef}
        src={video.url}
        className="w-full h-full object-contain"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
      />
      
      {/* Controls would be similar to audio mode */}
    </div>
  );
};

export default VideoPlayer;
