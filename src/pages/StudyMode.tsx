import { useParams, Link, useNavigate } from 'react-router-dom';
import { useState, useMemo, useEffect, useRef } from 'react';
import { courses, subjects } from '@/data/courses';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft, Zap, BookMarked, FileText, Headphones, ChevronRight, Check, Play, Pause, Square, RotateCcw, Volume2, VolumeX, SkipBack, SkipForward } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { ThemeToggle } from '@/components/ThemeToggle';
import FlashcardViewer from '@/components/FlashcardViewer';
import { cn } from '@/lib/utils';
import { Lesson } from '@/types/course';
import SEO from '@/components/SEO';

const StudyMode = () => {
  const { subjectId, mode } = useParams<{ subjectId: string; mode: string }>();
  const navigate = useNavigate();
  const subject = subjects.find(s => s.id === subjectId);
  const subjectCourses = courses.filter(c => c.subject === subjectId);
  
  const [currentCourseIndex, setCurrentCourseIndex] = useState(0);
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  
  // Audio state
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [speechRate, setSpeechRate] = useState(1);
  const [progress, setProgress] = useState(0);
  const [currentAudioLesson, setCurrentAudioLesson] = useState<number | null>(null);
  const [audioVisualBars, setAudioVisualBars] = useState<number[]>(Array(30).fill(20));

  // Flatten all lessons for this subject
  const allLessons = useMemo(() => {
    const lessons: { lesson: Lesson; course: any; chapter: any; topic: any }[] = [];
    subjectCourses.forEach(course => {
      course.chapters.forEach(chapter => {
        chapter.topics.forEach(topic => {
          topic.lessons.forEach(lesson => {
            lessons.push({ lesson, course, chapter, topic });
          });
        });
      });
    });
    return lessons;
  }, [subjectCourses]);

  // Generate flashcards for cram mode
  const cramFlashcards = useMemo(() => {
    return allLessons.slice(0, 30).map((item, i) => ({
      id: `cram-${i}`,
      front: item.lesson.keyPoints?.[0] || `What is the key concept of "${item.lesson.title}"?`,
      back: item.lesson.content.split('.').slice(0, 3).join('.') + '.',
      hint: `From ${item.topic.title} in ${item.course.code}`
    }));
  }, [allLessons]);

  // Audio visualization animation
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isSpeaking && !isPaused) {
      interval = setInterval(() => {
        setAudioVisualBars(prev => prev.map(() => Math.random() * 80 + 20));
      }, 100);
    } else {
      setAudioVisualBars(Array(30).fill(isSpeaking ? 30 : 20));
    }
    return () => clearInterval(interval);
  }, [isSpeaking, isPaused]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speechSessionRef = useRef(0);

  const getMaleVoice = (): SpeechSynthesisVoice | null => {
    const voices = window.speechSynthesis.getVoices();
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

  const generateRevisionLecture = (lesson: Lesson, topic: any, course: any): string => {
    const title = lesson.title;
    const keyPoints = lesson.keyPoints || [];
    const visualExamples = lesson.visualExamples || [];
    
    let lecture = `Welcome to this revision lecture on ${title} from ${course.code}. `;
    lecture += `This is part of the ${topic.title} topic. `;
    lecture += `Let's review the key concepts you need to know for your exam. `;
    
    const firstSentences = lesson.content.split('.').slice(0, 2).join('.');
    if (firstSentences) {
      lecture += `${firstSentences}. `;
    }
    
    if (keyPoints.length > 0) {
      lecture += `There are ${keyPoints.length} key points you should remember. `;
      keyPoints.forEach((point, index) => {
        const cleanPoint = point.replace(/[*#`]/g, '').trim();
        lecture += `Point ${index + 1}: ${cleanPoint}. `;
      });
    }
    
    if (visualExamples.length > 0) {
      lecture += `Now let's talk about the important formulas and concepts. `;
      visualExamples.forEach((example) => {
        if (example.mainFormula) {
          const cleanFormula = example.mainFormula.replace(/[\\{}$]/g, ' ').replace(/→/g, 'approaches').trim();
          lecture += `For ${example.title}, the key formula is ${cleanFormula}. `;
        }
        if (example.explanation) {
          const cleanExplanation = example.explanation.replace(/[*#`]/g, '').substring(0, 150);
          lecture += `${cleanExplanation}. `;
        }
      });
    }
    
    if (lesson.tips && lesson.tips.length > 0) {
      lecture += `Here's an important study tip: ${lesson.tips[0].replace(/[*#`]/g, '')}. `;
    }
    
    lecture += `That covers the essential points for ${title}. `;
    lecture += `Make sure to practice these concepts and review before your exam. Good luck with your studies!`;
    
    return lecture;
  };

  const speakLesson = (lessonIndex: number, rate?: number) => {
    if (!('speechSynthesis' in window)) return;
    
    const item = allLessons[lessonIndex];
    if (!item) return;
    
    const rateToUse = rate ?? speechRate;
    
    // If speaking the same lesson, toggle pause/resume
    if (currentAudioLesson === lessonIndex) {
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
    }
    
    // Stop any current speech and start new
    window.speechSynthesis.cancel();
    setCurrentAudioLesson(lessonIndex);
    
    const lectureText = generateRevisionLecture(item.lesson, item.topic, item.course);
    // Chrome silently stops long utterances (~15s), so speak sentence chunks in sequence.
    const chunks = lectureText.match(/[^.!?]+[.!?]+\s*/g) || [lectureText];
    const total = lectureText.length;
    const session = ++speechSessionRef.current;
    const voice = getMaleVoice();
    let spoken = 0;

    const speakChunk = (i: number) => {
      if (session !== speechSessionRef.current) return;
      if (i >= chunks.length) {
        setIsSpeaking(false);
        setIsPaused(false);
        setProgress(100);
        if (lessonIndex < allLessons.length - 1) {
          setTimeout(() => {
            if (session === speechSessionRef.current) speakLesson(lessonIndex + 1, rateToUse);
          }, 1500);
        }
        return;
      }
      const utterance = new SpeechSynthesisUtterance(chunks[i]);
      if (voice) utterance.voice = voice;
      utterance.rate = rateToUse;
      utterance.pitch = 1.0;
      utterance.volume = volume;
      const offset = spoken;
      utterance.onboundary = (event) => {
        if (session === speechSessionRef.current) setProgress(((offset + event.charIndex) / total) * 100);
      };
      utterance.onend = () => {
        spoken += chunks[i].length;
        if (session === speechSessionRef.current) setProgress((spoken / total) * 100);
        speakChunk(i + 1);
      };
      utterance.onerror = (e) => {
        if (e.error === 'interrupted' || e.error === 'canceled') return;
        setIsSpeaking(false);
        setIsPaused(false);
      };
      window.speechSynthesis.speak(utterance);
    };

    setIsSpeaking(true);
    setIsPaused(false);
    setProgress(0);
    speakChunk(0);
  };

  const stopSpeaking = () => {
    speechSessionRef.current++;
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
      setProgress(0);
      setCurrentAudioLesson(null);
    }
  };

  const handleRateChange = (newRate: number) => {
    setSpeechRate(newRate);
    if (isSpeaking && currentAudioLesson !== null) {
      stopSpeaking();
      setTimeout(() => speakLesson(currentAudioLesson, newRate), 100);
    }
  };

  if (!subject) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Subject not found</h2>
          <Link to="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const getModeConfig = () => {
    switch (mode) {
      case 'cram':
        return {
          title: 'Cram Mode',
          subtitle: 'Quick review of all key concepts',
          icon: Zap,
          color: 'from-orange-400 to-rose-500'
        };
      case 'deep-dive':
        return {
          title: 'Deep Dive',
          subtitle: 'In-depth chapter exploration',
          icon: BookMarked,
          color: 'from-blue-400 to-indigo-500'
        };
      case 'exam-review':
        return {
          title: 'Exam Review',
          subtitle: 'Focused exam preparation',
          icon: FileText,
          color: 'from-emerald-400 to-teal-500'
        };
      case 'audio-notes':
        return {
          title: 'Audio Notes',
          subtitle: 'Listen & Learn on the go',
          icon: Headphones,
          color: 'from-purple-400 to-violet-500'
        };
      default:
        return {
          title: 'Study Mode',
          subtitle: 'Learn at your own pace',
          icon: BookMarked,
          color: 'from-primary to-accent'
        };
    }
  };

  const modeConfig = getModeConfig();
  const currentLesson = allLessons[currentLessonIndex];

  const handleNext = () => {
    if (currentLessonIndex < allLessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`${subject.name} ${modeConfig.title}`}
        description={`${modeConfig.title}: ${modeConfig.subtitle} for ASU ${subject.name} courses with ${allLessons.length} lessons.`}
        path={`/study/${subjectId}/${mode}`}
      />
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-xl border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 sm:gap-6 min-w-0">
              <Breadcrumbs
                items={[
                  { label: subject.name, href: `/subject/${subjectId}` },
                  { label: modeConfig.title },
                ]}
              />
              <div className="flex items-center gap-3 min-w-0">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${modeConfig.color} flex items-center justify-center shadow-sm shrink-0`}>
                  <modeConfig.icon className="h-5 w-5 text-white" />
                </div>
                <div className="min-w-0">
                  <h1 className="font-bold text-base sm:text-lg leading-tight tracking-tight truncate">{modeConfig.title}</h1>
                  <p className="text-xs sm:text-sm text-muted-foreground truncate">{subject.name}</p>
                </div>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {mode === 'cram' && (
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight">Quick Review Flashcards</h2>
              <p className="text-base text-muted-foreground leading-relaxed">Review all key concepts at a glance ({cramFlashcards.length} cards)</p>
            </div>
            <FlashcardViewer flashcards={cramFlashcards} lessonTitle={`${subject.name} Quick Review`} />
          </div>
        )}

        {mode === 'deep-dive' && currentLesson && (
          <div className="max-w-4xl mx-auto">
            {/* Progress bar */}
            <div className="mb-8">
              <div className="flex items-center justify-between text-sm mb-2.5">
                <span className="text-muted-foreground font-medium">Progress</span>
                <span className="font-semibold tabular-nums">{currentLessonIndex + 1} / {allLessons.length}</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 ease-out"
                  style={{ width: `${((currentLessonIndex + 1) / allLessons.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Current lesson */}
            <Card className="mb-8 shadow-sm">
              <CardContent className="p-6 sm:p-10">
                <div className="text-xs sm:text-sm uppercase tracking-wider font-semibold text-primary/80 mb-3">
                  {currentLesson.course.code} • {currentLesson.topic.title}
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-6 tracking-tight leading-tight">{currentLesson.lesson.title}</h2>
                
                <div className="prose dark:prose-invert max-w-none prose-p:leading-[1.75]">
                  {currentLesson.lesson.content.split('\n\n').map((p: string, i: number) => (
                    <p key={i} className="text-foreground text-[15px] sm:text-base leading-[1.75] mb-5">{p}</p>
                  ))}
                </div>

                {currentLesson.lesson.keyPoints && (
                  <div className="mt-8 p-5 sm:p-6 bg-primary/5 border border-primary/10 rounded-xl">
                    <h3 className="font-semibold text-lg mb-4 tracking-tight">Key Points</h3>
                    <ul className="space-y-3">
                      {currentLesson.lesson.keyPoints.map((point: string, i: number) => (
                        <li key={i} className="flex items-start gap-3">
                          <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex items-center justify-between gap-3">
              <Button 
                variant="outline" 
                size="lg"
                onClick={handlePrevious}
                disabled={currentLessonIndex === 0}
                className="font-medium"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              <Button 
                size="lg"
                onClick={handleNext}
                disabled={currentLessonIndex === allLessons.length - 1}
                className="font-medium shadow-sm"
              >
                Next Lesson
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        )}

        {mode === 'exam-review' && (
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight">Exam Review</h2>
              <p className="text-base text-muted-foreground leading-relaxed">Focus on the most important topics for your exam</p>
            </div>

            <div className="grid gap-5">
              {subjectCourses.map(course => (
                <Card key={course.id} className="hover-card-lift transition-all">
                  <CardContent className="p-6 sm:p-7">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="min-w-0">
                        <div className="text-xs uppercase tracking-wider font-semibold text-primary mb-1">{course.code}</div>
                        <h3 className="text-lg sm:text-xl font-bold tracking-tight leading-snug">{course.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1.5">
                          {course.chapters.length} chapters • {course.chapters.reduce((acc, ch) => 
                            acc + ch.topics.reduce((a, t) => a + t.lessons.length, 0), 0)} lessons
                        </p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <Button variant="outline" size="sm" className="font-medium" onClick={() => navigate(`/practice-tests/${course.id}`)}>
                          Practice Tests
                        </Button>
                        <Button size="sm" className="font-medium shadow-sm" onClick={() => navigate(`/course/${course.id}`)}>
                          Start Review
                          <ChevronRight className="h-4 w-4 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {mode === 'audio-notes' && (
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight">Audio Revision Lectures</h2>
              <p className="text-base text-muted-foreground leading-relaxed">Listen and learn on the go — AI-powered revision summaries</p>
            </div>

            {/* Global Audio Controls */}
            {isSpeaking && (
              <Card className="mb-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 border-0">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "h-3 w-3 rounded-full",
                        isSpeaking && !isPaused ? "bg-red-500 animate-pulse" : "bg-white/30"
                      )} />
                      <span className="text-white/80 text-sm font-medium">
                        {isPaused ? "Paused" : "Now Playing"}
                      </span>
                    </div>
                    <span className="text-white/50 text-xs">{Math.round(progress)}% complete</span>
                  </div>
                  
                  {currentAudioLesson !== null && allLessons[currentAudioLesson] && (
                    <h4 className="text-white text-lg font-semibold mb-4">
                      {allLessons[currentAudioLesson].lesson.title}
                    </h4>
                  )}
                  
                  {/* Audio Visualizer */}
                  <div className="flex items-end justify-center gap-1 h-16 mb-4">
                    {audioVisualBars.map((height, i) => (
                      <div
                        key={i}
                        className={cn(
                          "w-1.5 rounded-full transition-all duration-75",
                          isSpeaking ? "bg-gradient-to-t from-primary to-accent" : "bg-white/20"
                        )}
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-white/20 rounded-full h-2 mb-4">
                    <div 
                      className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  
                  {/* Controls */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20"
                        onClick={stopSpeaking}
                        title="Stop"
                      >
                        <Square className="h-5 w-5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20"
                        onClick={() => {
                          if (currentAudioLesson !== null && currentAudioLesson > 0) {
                            stopSpeaking();
                            setTimeout(() => speakLesson(currentAudioLesson - 1), 100);
                          }
                        }}
                        disabled={currentAudioLesson === null || currentAudioLesson === 0}
                        title="Previous"
                      >
                        <SkipBack className="h-5 w-5" />
                      </Button>
                    </div>
                    
                    <Button
                      size="lg"
                      className="rounded-full h-14 w-14 gradient-bg hover:opacity-90"
                      onClick={() => currentAudioLesson !== null && speakLesson(currentAudioLesson)}
                    >
                      {isSpeaking && !isPaused ? (
                        <Pause className="h-6 w-6" />
                      ) : (
                        <Play className="h-6 w-6 ml-1" />
                      )}
                    </Button>
                    
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20"
                        onClick={() => {
                          if (currentAudioLesson !== null && currentAudioLesson < allLessons.length - 1) {
                            stopSpeaking();
                            setTimeout(() => speakLesson(currentAudioLesson + 1), 100);
                          }
                        }}
                        disabled={currentAudioLesson === null || currentAudioLesson >= allLessons.length - 1}
                        title="Next"
                      >
                        <SkipForward className="h-5 w-5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20"
                        onClick={() => {
                          stopSpeaking();
                          if (currentAudioLesson !== null) {
                            setTimeout(() => speakLesson(currentAudioLesson), 100);
                          }
                        }}
                        title="Restart"
                      >
                        <RotateCcw className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                  
                  {/* Volume & Speed Controls */}
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 p-4 bg-white/5 rounded-xl">
                    {/* Volume Control */}
                    <div className="flex items-center gap-3">
                      <button 
                        className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                        onClick={() => setVolume(v => v === 0 ? 0.8 : 0)}
                      >
                        {volume === 0 ? (
                          <VolumeX className="h-5 w-5 text-white" />
                        ) : (
                          <Volume2 className="h-5 w-5 text-white" />
                        )}
                      </button>
                      <input 
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={volume}
                        onChange={(e) => setVolume(parseFloat(e.target.value))}
                        className="w-24 h-2 bg-white/20 rounded-lg appearance-none cursor-pointer"
                        style={{
                          background: `linear-gradient(to right, hsl(var(--primary)) 0%, hsl(var(--primary)) ${volume * 100}%, rgba(255,255,255,0.2) ${volume * 100}%, rgba(255,255,255,0.2) 100%)`
                        }}
                      />
                      <span className="text-white/60 text-sm w-10">{Math.round(volume * 100)}%</span>
                    </div>
                    
                    {/* Speed Control */}
                    <div className="flex items-center gap-2">
                      <span className="text-white/50 text-sm mr-2">Speed:</span>
                      {[0.75, 1, 1.25, 1.5, 2].map((rate) => (
                        <button
                          key={rate}
                          className={cn(
                            "px-3 py-1.5 rounded-full text-sm font-medium transition-all",
                            speechRate === rate 
                              ? "bg-primary text-white shadow-lg" 
                              : "bg-white/10 text-white/70 hover:bg-white/20"
                          )}
                          onClick={() => handleRateChange(rate)}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Lesson List */}
            <div className="space-y-4">
              {allLessons.slice(0, 20).map((item, i) => (
                <Card 
                  key={i} 
                  className={cn(
                    "overflow-hidden transition-all",
                    currentAudioLesson === i && isSpeaking && "ring-2 ring-primary"
                  )}
                >
                  <CardContent className="p-0">
                    <div className="p-4 border-b">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-muted-foreground">{item.course.code} • {item.topic.title}</div>
                          <h3 className="font-semibold">{item.lesson.title}</h3>
                        </div>
                        <span className="text-xs text-muted-foreground">{item.lesson.duration}</span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-4">
                      <div className="flex items-center gap-4">
                        <Button 
                          size="icon" 
                          className={cn(
                            "rounded-full h-12 w-12 shrink-0 transition-all",
                            currentAudioLesson === i && isSpeaking 
                              ? "gradient-bg" 
                              : "bg-white/10 hover:bg-white/20"
                          )}
                          onClick={() => speakLesson(i)}
                        >
                          {currentAudioLesson === i && isSpeaking && !isPaused ? (
                            <Pause className="h-5 w-5" />
                          ) : (
                            <Play className="h-5 w-5 ml-0.5" />
                          )}
                        </Button>
                        <div className="flex-1">
                          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary rounded-full transition-all duration-300" 
                              style={{ width: currentAudioLesson === i ? `${progress}%` : '0%' }}
                            />
                          </div>
                          <div className="flex justify-between text-xs text-white/60 mt-1">
                            <span>{currentAudioLesson === i ? `${Math.round(progress)}%` : '0:00'}</span>
                            <span>{item.lesson.duration}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Preview of key points */}
                      {item.lesson.keyPoints && item.lesson.keyPoints.length > 0 && (
                        <div className="mt-3 text-xs text-white/50">
                          Key topics: {item.lesson.keyPoints.slice(0, 2).join(' • ')}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            {allLessons.length > 20 && (
              <p className="text-center text-muted-foreground mt-6">
                Showing first 20 lessons. Access more through individual courses.
              </p>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default StudyMode;