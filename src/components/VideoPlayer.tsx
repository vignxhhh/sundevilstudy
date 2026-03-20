import { useState, useRef, useEffect, useCallback } from 'react';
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
  onVolumeChange?: (volume: number) => void;
  onSeek?: (progress: number) => void;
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
  onStop,
  onVolumeChange,
  onSeek
}: VideoPlayerProps) => {
  const [volume, setVolume] = useState([0.8]);
  const [showControls, setShowControls] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(300); // Default 5 minutes
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Audio visualization bars
  const [bars, setBars] = useState<number[]>(Array(40).fill(0));

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isSpeaking && !isPaused) {
      interval = setInterval(() => {
        setBars(prev => prev.map(() => Math.random() * 100));
      }, 100);
    } else {
      setBars(Array(40).fill(isSpeaking ? 20 : 0));
    }
    return () => clearInterval(interval);
  }, [isSpeaking, isPaused]);

  // Handle volume changes
  const handleVolumeChange = useCallback((newVolume: number[]) => {
    setVolume(newVolume);
    onVolumeChange?.(newVolume[0]);
    
    // Apply volume to speech synthesis if available
    if (window.speechSynthesis) {
      // Volume is handled by the utterance
    }
  }, [onVolumeChange]);

  // Handle progress bar click for seeking
  const handleProgressClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current) return;
    
    const rect = progressRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newProgress = (clickX / rect.width) * 100;
    
    onSeek?.(Math.max(0, Math.min(100, newProgress)));
  }, [onSeek]);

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

  const handleSkipBack = () => {
    const newProgress = Math.max(0, progress - 10);
    onSeek?.(newProgress);
  };

  const handleSkipForward = () => {
    const newProgress = Math.min(100, progress + 10);
    onSeek?.(newProgress);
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
          {/* Progress Bar - Clickable for seeking */}
          <div 
            ref={progressRef}
            className="w-full bg-white/20 rounded-full h-2 mb-4 cursor-pointer group hover:h-3 transition-all"
            onClick={handleProgressClick}
          >
            <div 
              className="bg-primary h-full rounded-full transition-all duration-150 relative"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity cursor-grab" />
            </div>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
                onClick={handleSkipBack}
                title="Skip back 10%"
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
                onClick={handleSkipForward}
                title="Skip forward 10%"
              >
                <SkipForward className="h-5 w-5" />
              </Button>

              {/* Volume Control */}
              <div className="flex items-center gap-2 ml-2">
                <button 
                  className="p-1 hover:bg-white/10 rounded"
                  onClick={() => handleVolumeChange(volume[0] === 0 ? [0.8] : [0])}
                >
                  {volume[0] === 0 ? (
                    <VolumeX className="h-5 w-5 text-white" />
                  ) : (
                    <Volume2 className="h-5 w-5 text-white" />
                  )}
                </button>
                <Slider
                  value={volume}
                  onValueChange={handleVolumeChange}
                  max={1}
                  step={0.05}
                  className="w-24 [&_[role=slider]]:bg-white [&_[role=slider]]:border-0 [&_.bg-primary]:bg-primary"
                />
                <span className="text-white/60 text-xs w-8">{Math.round(volume[0] * 100)}%</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-white/80 text-sm">
                {formatTime((progress / 100) * duration)} / {formatTime(duration)}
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
          src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
          title={lessonTitle}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }

  // Local video mode with full controls
  return (
    <div 
      ref={containerRef}
      className="relative w-full aspect-video bg-black rounded-xl overflow-hidden group"
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      <video
        ref={videoRef}
        src={video.url}
        className="w-full h-full object-contain"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        onPlay={() => onPlay?.()}
        onPause={() => onPause?.()}
      />
      
      {/* Controls overlay for local video */}
      <div className={cn(
        "absolute bottom-0 left-0 right-0 p-4 transition-opacity duration-300",
        "bg-gradient-to-t from-black/80 via-black/40 to-transparent",
        showControls ? "opacity-100" : "opacity-0"
      )}>
        <div 
          className="w-full bg-white/20 rounded-full h-2 mb-4 cursor-pointer group/progress hover:h-3 transition-all"
          onClick={(e) => {
            if (!videoRef.current) return;
            const rect = e.currentTarget.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const newTime = (clickX / rect.width) * duration;
            videoRef.current.currentTime = newTime;
          }}
        >
          <div 
            className="bg-primary h-full rounded-full relative"
            style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
          >
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg opacity-0 group-hover/progress:opacity-100 transition-opacity" />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.currentTime = Math.max(0, videoRef.current.currentTime - 10);
                }
              }}
            >
              <SkipBack className="h-5 w-5" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20 h-12 w-12"
              onClick={() => {
                if (videoRef.current) {
                  if (videoRef.current.paused) {
                    videoRef.current.play();
                  } else {
                    videoRef.current.pause();
                  }
                }
              }}
            >
              {videoRef.current?.paused !== false ? (
                <Play className="h-6 w-6 ml-1" />
              ) : (
                <Pause className="h-6 w-6" />
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={() => {
                if (videoRef.current) {
                  videoRef.current.currentTime = Math.min(duration, videoRef.current.currentTime + 10);
                }
              }}
            >
              <SkipForward className="h-5 w-5" />
            </Button>

            <div className="flex items-center gap-2 ml-2">
              <button 
                className="p-1 hover:bg-white/10 rounded"
                onClick={() => {
                  if (videoRef.current) {
                    videoRef.current.muted = !videoRef.current.muted;
                    handleVolumeChange(videoRef.current.muted ? [0] : [0.8]);
                  }
                }}
              >
                {volume[0] === 0 ? (
                  <VolumeX className="h-5 w-5 text-white" />
                ) : (
                  <Volume2 className="h-5 w-5 text-white" />
                )}
              </button>
              <Slider
                value={volume}
                onValueChange={(v) => {
                  handleVolumeChange(v);
                  if (videoRef.current) {
                    videoRef.current.volume = v[0];
                  }
                }}
                max={1}
                step={0.05}
                className="w-24 [&_[role=slider]]:bg-white [&_[role=slider]]:border-0"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-white/80 text-sm">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-white/20"
              onClick={() => {
                if (containerRef.current) {
                  if (document.fullscreenElement) {
                    document.exitFullscreen();
                  } else {
                    containerRef.current.requestFullscreen();
                  }
                }
              }}
            >
              <Maximize2 className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;