import { useState, useEffect } from 'react';
import { Lesson, Topic, Chapter } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { 
  Play, 
  Pause, 
  Square,
  Volume2, 
  VolumeX, 
  ChevronLeft, 
  ChevronRight,
  Download,
  Info,
  BookOpen,
  Lightbulb,
  FileQuestion
} from 'lucide-react';
import { cn } from '@/lib/utils';
import VisualExample from './VisualExample';
import AudioVisualizer from './AudioVisualizer';

interface LessonContentProps {
  lesson: Lesson;
  topic: Topic;
  chapter: Chapter;
  courseTitle: string;
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
}

const LessonContent = ({ 
  lesson, 
  topic, 
  chapter,
  courseTitle,
  onPrevious, 
  onNext, 
  hasPrevious, 
  hasNext 
}: LessonContentProps) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [volume, setVolume] = useState([0.8]);
  const [currentUtterance, setCurrentUtterance] = useState<SpeechSynthesisUtterance | null>(null);
  const [mode, setMode] = useState<'learn' | 'practice'>('learn');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    // Stop speaking when lesson changes
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
      setProgress(0);
    }
  }, [lesson.id]);

  const getMaleVoice = (): SpeechSynthesisVoice | null => {
    const voices = window.speechSynthesis.getVoices();
    // Prefer natural-sounding male voices
    const preferredVoices = [
      'Google US English',
      'Microsoft David',
      'Alex',
      'Daniel',
      'Samantha'
    ];
    
    for (const name of preferredVoices) {
      const voice = voices.find(v => v.name.includes(name));
      if (voice) return voice;
    }
    
    const maleVoices = voices.filter(voice => 
      voice.name.includes('Male') || 
      voice.name.includes('David') || 
      voice.name.includes('Mark') ||
      voice.lang.startsWith('en')
    );
    return maleVoices[0] || voices[0] || null;
  };

  const speakText = () => {
    if ('speechSynthesis' in window) {
      if (isSpeaking && !isPaused) {
        window.speechSynthesis.pause();
        setIsPaused(true);
        return;
      }

      if (isPaused) {
        window.speechSynthesis.resume();
        setIsPaused(false);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(lesson.content);
      
      const voice = getMaleVoice();
      if (voice) {
        utterance.voice = voice;
      }
      
      utterance.rate = 0.9;
      utterance.pitch = 0.95;
      utterance.volume = volume[0];

      // Track progress
      const words = lesson.content.split(' ').length;
      let wordIndex = 0;
      
      utterance.onboundary = (event) => {
        if (event.name === 'word') {
          wordIndex++;
          setProgress((wordIndex / words) * 100);
        }
      };

      utterance.onstart = () => {
        setIsSpeaking(true);
        setIsPaused(false);
        setProgress(0);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setCurrentUtterance(null);
        setProgress(100);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setIsPaused(false);
        setCurrentUtterance(null);
      };

      setCurrentUtterance(utterance);
      window.speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
      setCurrentUtterance(null);
      setProgress(0);
    }
  };

  const handleVolumeChange = (newVolume: number[]) => {
    setVolume(newVolume);
    if (currentUtterance) {
      currentUtterance.volume = newVolume[0];
    }
  };

  const getLessonTypeLabel = () => {
    switch (lesson.type) {
      case 'lesson': return { label: 'Lesson', icon: BookOpen, color: 'text-primary' };
      case 'example': return { label: 'Example', icon: Lightbulb, color: 'text-amber-500' };
      case 'practice': return { label: 'Practice', icon: FileQuestion, color: 'text-emerald-500' };
    }
  };

  const typeInfo = getLessonTypeLabel();
  const TypeIcon = typeInfo.icon;

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b bg-card">
        <div className="flex items-center gap-4">
          {/* Mode Toggle */}
          <div className="flex bg-muted rounded-full p-1">
            <button
              className={cn("mode-toggle", mode === 'learn' && "active")}
              onClick={() => setMode('learn')}
            >
              Learn Mode
            </button>
            <button
              className={cn("mode-toggle", mode === 'practice' && "active")}
              onClick={() => setMode('practice')}
            >
              Practice Mode
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>{topic.number} {topic.title} : {lesson.title}</span>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onPrevious}
            disabled={!hasPrevious}
            className="nav-button"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={onNext}
            disabled={!hasNext}
            className="nav-button"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="flex min-h-full">
          {/* Video/Audio Section */}
          <div className="flex-1 p-6">
            {/* Video Placeholder with Audio Controls */}
            <div className="video-placeholder mb-6 relative overflow-hidden">
              {/* Animated background when playing */}
              {isSpeaking && (
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-transparent to-primary/30 animate-pulse" />
                </div>
              )}
              
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                  <div className={cn(
                    "p-3 rounded-full",
                    lesson.type === 'lesson' && "bg-primary/20",
                    lesson.type === 'example' && "bg-amber-500/20",
                    lesson.type === 'practice' && "bg-emerald-500/20"
                  )}>
                    <TypeIcon className={cn("h-8 w-8", typeInfo.color)} />
                  </div>
                  <span className={cn(
                    "text-sm font-medium px-3 py-1 rounded-full",
                    lesson.type === 'lesson' && "bg-primary/20 text-primary",
                    lesson.type === 'example' && "bg-amber-500/20 text-amber-300",
                    lesson.type === 'practice' && "bg-emerald-500/20 text-emerald-300"
                  )}>
                    {typeInfo.label}
                  </span>
                </div>
                
                <div className="text-2xl font-semibold mb-2">{lesson.title}</div>
                <div className="text-white/80 mb-4">{lesson.duration}</div>
                
                {/* Audio Visualizer */}
                <div className="mb-6">
                  <AudioVisualizer isPlaying={isSpeaking} isPaused={isPaused} />
                </div>

                {/* Progress Bar */}
                {isSpeaking && (
                  <div className="w-full bg-white/20 rounded-full h-1.5 mb-4">
                    <div 
                      className="bg-white h-1.5 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}
                
                {/* Audio Controls */}
                <div className="flex items-center gap-4">
                  <Button
                    onClick={speakText}
                    variant="secondary"
                    size="lg"
                    className="bg-white/20 hover:bg-white/30 text-white border-0"
                  >
                    {isSpeaking && !isPaused ? (
                      <>
                        <Pause className="mr-2 h-5 w-5" />
                        Pause
                      </>
                    ) : isPaused ? (
                      <>
                        <Play className="mr-2 h-5 w-5" />
                        Resume
                      </>
                    ) : (
                      <>
                        <Play className="mr-2 h-5 w-5" />
                        Play Lecture
                      </>
                    )}
                  </Button>
                  
                  {isSpeaking && (
                    <Button
                      onClick={stopSpeaking}
                      variant="secondary"
                      size="lg"
                      className="bg-white/10 hover:bg-white/20 text-white border-0"
                    >
                      <Square className="mr-2 h-5 w-5" />
                      Stop
                    </Button>
                  )}
                </div>

                {/* Volume Controls - Always visible */}
                <div className="flex items-center gap-3 mt-4 bg-white/10 rounded-full px-4 py-2 w-fit">
                  {volume[0] === 0 ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                  <Slider
                    value={volume}
                    onValueChange={handleVolumeChange}
                    max={1}
                    step={0.1}
                    className="w-32"
                  />
                  <span className="text-sm min-w-[3rem]">
                    {Math.round(volume[0] * 100)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Visual Examples */}
            {lesson.visualExamples && lesson.visualExamples.length > 0 && (
              <div className="space-y-6 mb-6">
                {lesson.visualExamples.map((example, index) => (
                  <VisualExample
                    key={index}
                    title={example.title}
                    mainFormula={example.mainFormula}
                    formulaBoxes={example.formulaBoxes}
                    annotations={example.annotations}
                    explanation={example.explanation}
                  />
                ))}
              </div>
            )}

            {/* Ask a Question Section */}
            <div className="content-card text-center">
              <h3 className="text-xl font-semibold mb-2">Ask a Question</h3>
              <p className="text-muted-foreground mb-4">
                Have a question about this topic? Get help from our study community.
              </p>
              <div className="flex justify-center gap-3">
                <Button variant="outline">Learn More</Button>
                <Button>Ask Question</Button>
              </div>
            </div>
          </div>

          {/* Notes Panel */}
          <div className="w-96 lg:w-[420px] border-l bg-card overflow-y-auto">
            <div className="p-6">
              {/* Download Notes Button */}
              <div className="flex justify-end mb-4">
                <Button variant="outline" size="sm" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download Notes
                </Button>
              </div>

              {/* Topic Title */}
              <h2 className="text-2xl font-bold text-primary mb-6">{lesson.title}</h2>

              {/* Content */}
              <div className="prose prose-slate dark:prose-invert max-w-none mb-6">
                {lesson.content.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-foreground leading-relaxed mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Key Points */}
              {lesson.keyPoints && lesson.keyPoints.length > 0 && (
                <div className="space-y-2 mb-6">
                  {lesson.keyPoints.map((point, index) => (
                    <div key={index} className="key-point">
                      <span className="text-foreground">{point}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tip Box */}
              {lesson.tips && lesson.tips.length > 0 && (
                <div className="tip-box">
                  <div className="tip-box-header">
                    <Info className="h-4 w-4" />
                    <span>STUDY TIP</span>
                  </div>
                  {lesson.tips.map((tip, index) => (
                    <p key={index} className="text-sm" style={{ color: 'hsl(var(--tip-text))' }}>
                      {tip}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonContent;