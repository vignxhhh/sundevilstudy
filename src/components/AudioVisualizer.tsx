import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface AudioVisualizerProps {
  isPlaying: boolean;
  isPaused: boolean;
  className?: string;
}

const AudioVisualizer = ({ isPlaying, isPaused, className }: AudioVisualizerProps) => {
  const [bars, setBars] = useState<number[]>(Array(20).fill(20));
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    if (isPlaying && !isPaused) {
      const animate = () => {
        setBars(prev => prev.map(() => 
          Math.floor(Math.random() * 60) + 10
        ));
        animationRef.current = requestAnimationFrame(animate);
      };
      
      // Slower animation interval
      const interval = setInterval(() => {
        setBars(prev => prev.map(() => 
          Math.floor(Math.random() * 60) + 10
        ));
      }, 100);

      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
        clearInterval(interval);
      };
    } else if (isPaused) {
      // Keep current state when paused
    } else {
      // Reset when stopped
      setBars(Array(20).fill(20));
    }
  }, [isPlaying, isPaused]);

  return (
    <div className={cn("audio-visualizer flex items-end justify-center gap-1 h-16", className)}>
      {bars.map((height, index) => (
        <div
          key={index}
          className={cn(
            "audio-bar w-1.5 rounded-full transition-all duration-100",
            isPlaying && !isPaused 
              ? "bg-gradient-to-t from-primary to-primary/60" 
              : "bg-muted-foreground/40"
          )}
          style={{
            height: `${isPlaying && !isPaused ? height : 20}%`,
            animationDelay: `${index * 50}ms`
          }}
        />
      ))}
    </div>
  );
};

export default AudioVisualizer;
