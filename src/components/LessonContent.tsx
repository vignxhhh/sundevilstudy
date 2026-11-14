import { Pin } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lesson, Topic, Chapter } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
  FileQuestion,
  CheckCircle,
  XCircle,
  Layers,
  Video,
  FileText,
  RotateCcw
} from 'lucide-react';
import { cn } from '@/lib/utils';
import VisualExample from './VisualExample';
import VideoPlayer from './VideoPlayer';
import FlashcardViewer from './FlashcardViewer';
import StudyTimer from './StudyTimer';
import BookmarkButton from './BookmarkButton';
import { KeyboardShortcutsHelp } from './KeyboardShortcutsHelp';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import MobileBottomNav from './MobileBottomNav';
import { celebratePracticeComplete } from '@/lib/celebrations';
import EnhancedNotesRenderer from './EnhancedNotesRenderer';
import ExplainStyleSelector, { ExplanationStyle, transformContentByStyle } from './ExplainStyleSelector';
import VoiceLecturePlayer from './VoiceLecturePlayer';
import RealWorldApplications from './RealWorldApplications';
import { ContentQualityBadge, ExamImportanceIndicator } from './ContentQualityBadge';
import LearningObjectives from './LearningObjectives';
import PrerequisitesChecklist from './PrerequisitesChecklist';
import RelatedConcepts from './RelatedConcepts';
import CognitiveScaffolding from './CognitiveScaffolding';
import { addToWorkingMemory } from './WorkingMemoryAssistant';

interface LessonContentProps {
  lesson: Lesson;
  topic: Topic;
  chapter: Chapter;
  courseTitle: string;
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
  allTopics?: { topic: Topic; chapter: Chapter }[];
  onNavigateToTopic?: (topicId: string) => void;
}

// Practice questions for each lesson type
const generatePracticeQuestions = (lesson: Lesson) => {
  const baseQuestions = [
    {
      id: '1',
      question: `Based on the lesson "${lesson.title}", what is the main concept being discussed?`,
      options: [
        'Understanding the fundamental principles',
        'Memorizing formulas without context',
        'Skipping to advanced topics',
        'Ignoring prerequisite knowledge'
      ],
      correctAnswer: 0
    },
    {
      id: '2',
      question: lesson.keyPoints?.[0] 
        ? `Which statement best describes: "${lesson.keyPoints[0]}"?`
        : 'What is the key takeaway from this lesson?',
      options: [
        'This is a fundamental concept that builds understanding',
        'This is optional information',
        'This only applies in rare cases',
        'This can be ignored for exams'
      ],
      correctAnswer: 0
    },
    {
      id: '3',
      question: 'When applying the concepts from this lesson, what should you do first?',
      options: [
        'Understand the underlying principles',
        'Memorize everything without understanding',
        'Skip to the practice problems',
        'Ignore the theory completely'
      ],
      correctAnswer: 0
    }
  ];
  return baseQuestions;
};

// Generate flashcards from lesson content
const generateFlashcards = (lesson: Lesson) => {
  const flashcards = [];
  
  if (lesson.keyPoints) {
    lesson.keyPoints.forEach((point, index) => {
      flashcards.push({
        id: `keypoint-${index}`,
        front: `Key Concept ${index + 1}: What does this mean?`,
        back: point,
        hint: 'Think about the main principles discussed in this lesson.'
      });
    });
  }

  flashcards.push({
    id: 'main-concept',
    front: `What is the main topic of "${lesson.title}"?`,
    back: lesson.content.split('.')[0] + '.',
    hint: 'Consider the lesson title and introduction.'
  });

  if (lesson.visualExamples) {
    lesson.visualExamples.forEach((example, index) => {
      if (example.mainFormula) {
        flashcards.push({
          id: `formula-${index}`,
          front: `What is the formula for: ${example.title}?`,
          back: example.mainFormula,
          hint: example.explanation?.substring(0, 50) + '...'
        });
      }
    });
  }

  return flashcards.length > 0 ? flashcards : [
    {
      id: 'default-1',
      front: 'What is the main concept of this lesson?',
      back: lesson.title,
      hint: 'Review the lesson title'
    },
    {
      id: 'default-2',
      front: 'Why is this topic important?',
      back: 'It builds foundational knowledge for more advanced concepts.',
      hint: 'Think about how topics connect'
    }
  ];
};

const LessonContent = ({ 
  lesson, 
  topic, 
  chapter,
  courseTitle,
  onPrevious, 
  onNext, 
  hasPrevious, 
  hasNext,
  allTopics,
  onNavigateToTopic,
}: LessonContentProps) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [volume, setVolume] = useState([0.8]);
  const [speechRate, setSpeechRate] = useState(1);
  const [currentUtterance, setCurrentUtterance] = useState<SpeechSynthesisUtterance | null>(null);
  const [mode, setMode] = useState<'video' | 'notes' | 'flashcards' | 'practice'>('video');
  const [progress, setProgress] = useState(0);
  const [explanationStyle, setExplanationStyle] = useState<ExplanationStyle>('beginner');
  
  // Practice mode state
  const [practiceQuestions] = useState(() => generatePracticeQuestions(lesson));
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);

  // Flashcards
  const flashcards = lesson.flashcards || generateFlashcards(lesson);

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
      setProgress(0);
    }
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuestionsAnswered(0);

    // Track concept in brain bandwidth
    if ((window as any).__brainBandwidth) {
      (window as any).__brainBandwidth.addConcept(lesson.title);
    }
  }, [lesson.id, lesson.title]);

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

  const generateRevisionLecture = (lesson: Lesson): string => {
    const title = lesson.title;
    const keyPoints = lesson.keyPoints || [];
    const visualExamples = lesson.visualExamples || [];
    
    let lecture = `Welcome to this revision lecture on ${title}. `;
    lecture += `Today, we're going to review the key concepts you need to know for your exam. `;
    lecture += `Let's dive right in. `;
    
    const firstSentence = lesson.content.split('.')[0];
    if (firstSentence) {
      lecture += `The main idea here is that ${firstSentence.toLowerCase()}. `;
    }
    
    if (keyPoints.length > 0) {
      lecture += `There are ${keyPoints.length} key points you should remember. `;
      keyPoints.forEach((point, index) => {
        const cleanPoint = point.replace(/[*#`]/g, '').trim();
        lecture += `Point ${index + 1}: ${cleanPoint}. `;
      });
    }
    
    if (visualExamples.length > 0) {
      lecture += `Now let's talk about the important formulas. `;
      visualExamples.forEach((example) => {
        if (example.mainFormula) {
          const cleanFormula = example.mainFormula.replace(/[\\{}$]/g, ' ').trim();
          lecture += `For ${example.title}, the key formula is ${cleanFormula}. `;
        }
        if (example.explanation) {
          const cleanExplanation = example.explanation.replace(/[*#`]/g, '').substring(0, 100);
          lecture += `${cleanExplanation}. `;
        }
      });
    }
    
    if (lesson.tips && lesson.tips.length > 0) {
      lecture += `Here's an important tip to remember: ${lesson.tips[0].replace(/[*#`]/g, '')}. `;
    }
    
    lecture += `That covers the essential points for ${title}. `;
    lecture += `Make sure to practice these concepts and review the formulas before your exam. Good luck with your studies!`;
    
    return lecture;
  };

  const speakText = (rate?: number) => {
    if ('speechSynthesis' in window) {
      const rateToUse = rate ?? speechRate;
      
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

      const lectureText = generateRevisionLecture(lesson);
      const utterance = new SpeechSynthesisUtterance(lectureText);
      
      const voice = getMaleVoice();
      if (voice) {
        utterance.voice = voice;
      }
      
      utterance.rate = rateToUse;
      utterance.pitch = 1.0;
      utterance.volume = volume[0];

      const words = lectureText.split(' ').length;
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

  const handleRateChange = (newRate: number) => {
    setSpeechRate(newRate);
    if (isSpeaking) {
      stopSpeaking();
      setTimeout(() => speakText(newRate), 100);
    }
  };

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onNext: hasNext ? onNext : undefined,
    onPrevious: hasPrevious ? onPrevious : undefined,
    onPlayPause: speakText,
    onModeChange: setMode,
    enabled: true
  });

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    setShowResult(true);
    setQuestionsAnswered(prev => prev + 1);
    
    const isCorrect = selectedAnswer === practiceQuestions[currentQuestionIndex].correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
    
    if (currentQuestionIndex === practiceQuestions.length - 1) {
      const finalScore = isCorrect ? score + 1 : score;
      setTimeout(() => {
        celebratePracticeComplete(finalScore, practiceQuestions.length);
      }, 500);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < practiceQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const handleRestartPractice = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuestionsAnswered(0);
  };

  const getLessonTypeLabel = () => {
    switch (lesson.type) {
      case 'lesson': return { label: 'Lesson', icon: BookOpen, color: 'text-primary' };
      case 'example': return { label: 'Example', icon: Lightbulb, color: 'text-primary' };
      case 'practice': return { label: 'Practice', icon: FileQuestion, color: 'text-success' };
    }
  };

  const downloadNotes = () => {
    const content = `
${lesson.title}
${'='.repeat(lesson.title.length)}

${lesson.content}

KEY POINTS:
${lesson.keyPoints?.map((p, i) => `${i + 1}. ${p}`).join('\n') || 'No key points available'}

TIPS:
${lesson.tips?.map((t, i) => `${i + 1}. ${t}`).join('\n') || 'No tips available'}

FORMULAS:
${lesson.visualExamples?.map(v => `- ${v.title}: ${v.mainFormula || 'N/A'}`).join('\n') || 'No formulas available'}
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${lesson.title.replace(/[^a-z0-9]/gi, '_')}_notes.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const typeInfo = getLessonTypeLabel();
  const currentQuestion = practiceQuestions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col min-h-0 pb-16 lg:pb-0">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between px-4 lg:px-6 py-3 border-b bg-card">
        <div className="flex items-center gap-4">
          <Tabs value={mode} onValueChange={(v) => setMode(v as typeof mode)}>
            <TabsList className="bg-muted">
              <TabsTrigger value="video" className="gap-2">
                <Video className="h-4 w-4" />
                <span className="hidden sm:inline">Video</span>
              </TabsTrigger>
              <TabsTrigger value="notes" className="gap-2">
                <BookOpen className="h-4 w-4" />
                <span className="hidden sm:inline">Notes</span>
              </TabsTrigger>
              <TabsTrigger value="flashcards" className="gap-2">
                <Layers className="h-4 w-4" />
                <span className="hidden sm:inline">Flashcards</span>
              </TabsTrigger>
              <TabsTrigger value="practice" className="gap-2">
                <FileQuestion className="h-4 w-4" />
                <span className="hidden sm:inline">Practice</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="hidden md:inline">{topic.number} {topic.title} : {lesson.title}</span>
          <BookmarkButton lessonId={lesson.id} lessonTitle={lesson.title} />
        </div>

        <div className="flex items-center gap-2">
          <KeyboardShortcutsHelp />
          <Button
            variant="outline"
            size="sm"
            onClick={downloadNotes}
            className="gap-2 hidden sm:flex"
          >
            <Download className="h-4 w-4" />
            Download
          </Button>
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
          <div className="flex-1 p-6">
            {/* Study Timer - Floating */}
            <div className="fixed bottom-4 right-4 z-50 hidden lg:block">
              <StudyTimer />
            </div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
            
            {mode === 'video' && (
              <div className="space-y-8">
                {/* Video Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Video className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-semibold">Video Lecture</h3>
                    </div>
                    {lesson.video?.description && (
                      <span className="text-sm text-muted-foreground">{lesson.video.description}</span>
                    )}
                  </div>
                  <VideoPlayer
                    video={lesson.video}
                    lessonTitle={lesson.title}
                    isAudioMode={!lesson.video?.url}
                  />
                  {!lesson.video?.url && (
                    <p className="text-sm text-muted-foreground text-center italic">
                      Video content coming soon. Use the Audio Revision Lecture below for now.
                    </p>
                  )}
                </div>

                {/* Audio Revision Lecture Section */}
                <div className="space-y-4 border-t pt-8">
                  <div className="flex items-center gap-2">
                    <Volume2 className="h-5 w-5 text-accent" />
                    <h3 className="text-lg font-semibold">Audio Revision Lecture</h3>
                    <span className="text-xs bg-accent/20 text-accent-foreground px-2 py-0.5 rounded-full">AI Tutor</span>
                  </div>
                  <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "h-3 w-3 rounded-full",
                          isSpeaking && !isPaused ? "bg-destructive animate-pulse" : "bg-white/30"
                        )} />
                        <span className="text-white/80 text-sm font-medium">
                          {isSpeaking ? (isPaused ? "Paused" : "Now Playing") : "Ready to Play"}
                        </span>
                      </div>
                      <span className="text-white/50 text-xs">
                        {Math.round(progress)}% complete
                      </span>
                    </div>
                    <h4 className="text-white text-lg font-semibold mb-4">{lesson.title} - Revision Summary</h4>
                    
                    {/* Audio Visualizer */}
                    <div className="flex items-end justify-center gap-1 h-20 mb-6">
                      {Array(30).fill(0).map((_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "w-1.5 rounded-full transition-all duration-75",
                            isSpeaking ? "bg-gradient-to-t from-primary to-accent" : "bg-white/20"
                          )}
                          style={{ 
                            height: isSpeaking && !isPaused ? `${Math.random() * 80 + 20}%` : '20%',
                          }}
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
                            stopSpeaking();
                            setTimeout(() => speakText(), 100);
                          }}
                          title="Restart"
                        >
                          <RotateCcw className="h-5 w-5" />
                        </Button>
                      </div>
                      
                      <Button
                        size="lg"
                        className="rounded-full h-14 w-14 gradient-bg hover:opacity-90"
                        onClick={() => speakText()}
                      >
                        {isSpeaking && !isPaused ? (
                          <Pause className="h-6 w-6" />
                        ) : (
                          <Play className="h-6 w-6 ml-1" />
                        )}
                      </Button>
                      
                      {/* Volume Control */}
                      <div className="flex items-center gap-2">
                        <button 
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          onClick={() => {
                            const newVol = volume[0] === 0 ? [0.8] : [0];
                            setVolume(newVol);
                          }}
                        >
                          {volume[0] === 0 ? (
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
                          value={volume[0]}
                          onChange={(e) => {
                            const newVol = [parseFloat(e.target.value)];
                            setVolume(newVol);
                          }}
                          className="w-20 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-primary"
                          style={{
                            background: `linear-gradient(to right, hsl(var(--primary)) 0%, hsl(var(--primary)) ${volume[0] * 100}%, rgba(255,255,255,0.2) ${volume[0] * 100}%, rgba(255,255,255,0.2) 100%)`
                          }}
                        />
                        <span className="text-white/60 text-xs w-8">{Math.round(volume[0] * 100)}%</span>
                      </div>
                    </div>
                    
                    {/* Rate Control - Now Functional */}
                    <div className="mt-4 flex items-center justify-center gap-4">
                      <span className="text-white/50 text-xs">Speed:</span>
                      {[0.75, 1, 1.25, 1.5, 2].map((rate) => (
                        <button
                          key={rate}
                          className={cn(
                            "px-3 py-1 rounded-full text-xs font-medium transition-all",
                            speechRate === rate 
                              ? "bg-primary text-white" 
                              : "bg-white/10 text-white/70 hover:bg-white/20"
                          )}
                          onClick={() => handleRateChange(rate)}
                        >
                          {rate}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Visual Examples */}
                {lesson.visualExamples && lesson.visualExamples.length > 0 && (
                  <div className="space-y-4 border-t pt-8">
                    <div className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-warning" />
                      <h3 className="text-lg font-semibold">Visual Examples & Diagrams</h3>
                    </div>
                    <div className="grid gap-6">
                      {lesson.visualExamples.map((example, index) => (
                        <VisualExample key={index} {...example} />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {mode === 'notes' && (
              <div className="max-w-4xl mx-auto space-y-8">
                {/* Header with title and actions */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                      <span className="font-mono">{topic.number}</span>
                      <span>•</span>
                      <span className={typeInfo.color}>{typeInfo.label}</span>
                    </div>
                    <h1 className="text-3xl font-bold mb-2">{lesson.title}</h1>
                    <p className="text-muted-foreground">Duration: {lesson.duration}</p>
                  </div>
                  <Button variant="outline" size="sm" onClick={downloadNotes} className="gap-2">
                    <Download className="h-4 w-4" />
                    Download Notes
                  </Button>
                </div>

                {/* Revision Voice Lecture */}
                <VoiceLecturePlayer
                  storageKey={`lesson-notes-${lesson.id}`}
                  text={generateRevisionLecture(lesson)}
                  title="Revision Voice Lecture"
                  subtitle={`${topic.number} · ${lesson.title}`}
                />

                {/* Learning Objectives */}
                <LearningObjectives lesson={lesson} topicTitle={topic.title} />

                {/* Prerequisites Checklist */}
                {allTopics && (
                  <PrerequisitesChecklist
                    chapter={chapter}
                    topic={topic}
                    allTopics={allTopics}
                    onNavigateToTopic={onNavigateToTopic}
                  />
                )}

                {/* Explain Style Selector */}
                <ExplainStyleSelector 
                  currentStyle={explanationStyle} 
                  onStyleChange={setExplanationStyle} 
                />

                {/* Cognitive Scaffolding */}
                <CognitiveScaffolding 
                  content={lesson.content} 
                  keyPoints={lesson.keyPoints} 
                />

                {/* Enhanced Notes Content */}
                <div className="bg-card rounded-xl border p-6 md:p-8">
                  <EnhancedNotesRenderer 
                    content={transformContentByStyle(lesson.content, explanationStyle)} 
                  />
                </div>

                {/* Key Points */}
                {lesson.keyPoints && lesson.keyPoints.length > 0 && (
                  <div className="bg-primary/5 rounded-xl p-6 border border-primary/20">
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Info className="h-5 w-5 text-primary" />
                      Key Points
                    </h3>
                    <ul className="space-y-3">
                      {lesson.keyPoints.map((point, index) => (
                        <li key={index} className="flex items-start gap-3 group">
                          <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                          <span className="text-foreground leading-relaxed flex-1">{point}</span>
                          <button
                            className="opacity-0 group-hover:opacity-100 text-[10px] text-muted-foreground hover:text-primary transition-all px-1.5 py-0.5 rounded bg-secondary/50"
                            onClick={() => addToWorkingMemory({
                              id: `${lesson.id}-kp-${index}`,
                              text: point,
                              type: 'keypoint',
                              lessonTitle: lesson.title,
                            })}
                            title="Pin to Working Memory"
                          >
                            <Pin className="h-4 w-4" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Study Tips */}
                {lesson.tips && lesson.tips.length > 0 && (
                  <div className="bg-accent/5 rounded-xl p-6 border border-accent/20">
                    <div className="flex items-center gap-2 mb-4">
                      <Lightbulb className="h-5 w-5 text-primary" />
                      <h3 className="text-xl font-bold text-primary dark:text-primary">Study Tips</h3>
                    </div>
                    <ul className="space-y-2">
                      {lesson.tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-2 text-foreground">
                          <span className="text-primary mt-1">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Formulas & Diagrams */}
                {lesson.visualExamples && lesson.visualExamples.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <FileText className="h-5 w-5 text-primary" />
                      Formulas & Diagrams
                    </h3>
                    <div className="grid gap-6">
                      {lesson.visualExamples.map((example, index) => (
                        <VisualExample key={index} {...example} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Real World Applications */}
                <RealWorldApplications topicTitle={topic.title} subject="engineering" />

                {/* Related Concepts */}
                {allTopics && (
                  <RelatedConcepts
                    currentTopic={topic}
                    allTopics={allTopics}
                    onNavigateToTopic={onNavigateToTopic}
                  />
                )}
              </div>
            )}

            {mode === 'flashcards' && (
              <div className="max-w-2xl mx-auto">
                <VoiceLecturePlayer
                  storageKey={`lesson-flashcards-${lesson.id}`}
                  text={
                    `Flashcard revision for ${lesson.title}. ` +
                    flashcards
                      .map(
                        (c, i) =>
                          `Card ${i + 1}. Question: ${c.front.replace(/[*#`$\\]/g, ' ')}. Answer: ${c.back.replace(/[*#`$\\]/g, ' ')}.`,
                      )
                      .join(' ')
                  }
                  title="Flashcard Voice Revision"
                  subtitle={`${flashcards.length} cards · ${lesson.title}`}
                  className="mb-6"
                />
                <FlashcardViewer flashcards={flashcards} lessonTitle={lesson.title} />
              </div>
            )}

            {mode === 'practice' && (
              <div className="max-w-2xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold">Practice Questions</h2>
                    <p className="text-muted-foreground">Test your understanding of {lesson.title}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{score}/{questionsAnswered}</div>
                    <div className="text-sm text-muted-foreground">Score</div>
                  </div>
                </div>

                <div className="bg-card rounded-xl border p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-medium text-muted-foreground">
                      Question {currentQuestionIndex + 1} of {practiceQuestions.length}
                    </span>
                    <div className="flex gap-1">
                      {practiceQuestions.map((_, i) => (
                        <div
                          key={i}
                          className={cn(
                            "w-2 h-2 rounded-full",
                            i === currentQuestionIndex ? "bg-primary" : 
                            i < currentQuestionIndex ? "bg-primary/30" : "bg-muted"
                          )}
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold mb-6">{currentQuestion.question}</h3>

                  <div className="space-y-3">
                    {currentQuestion.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(index)}
                        disabled={showResult}
                        className={cn(
                          "w-full p-4 rounded-lg border-2 text-left transition-all",
                          selectedAnswer === index && !showResult && "border-primary bg-primary/5",
                          showResult && index === currentQuestion.correctAnswer && "border-success bg-success/10",
                          showResult && selectedAnswer === index && index !== currentQuestion.correctAnswer && "border-destructive bg-destructive/10",
                          !showResult && selectedAnswer !== index && "border-border hover:border-primary/50 hover:bg-muted/50"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0",
                            selectedAnswer === index && !showResult && "bg-primary text-primary-foreground",
                            showResult && index === currentQuestion.correctAnswer && "bg-success text-white",
                            showResult && selectedAnswer === index && index !== currentQuestion.correctAnswer && "bg-destructive text-white",
                            !showResult && selectedAnswer !== index && "bg-muted"
                          )}>
                            {showResult && index === currentQuestion.correctAnswer ? (
                              <CheckCircle className="h-4 w-4" />
                            ) : showResult && selectedAnswer === index ? (
                              <XCircle className="h-4 w-4" />
                            ) : (
                              String.fromCharCode(65 + index)
                            )}
                          </div>
                          <span className="text-foreground">{option}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  {!showResult ? (
                    <Button
                      onClick={handleSubmitAnswer}
                      disabled={selectedAnswer === null}
                      className="flex-1"
                    >
                      Submit Answer
                    </Button>
                  ) : currentQuestionIndex < practiceQuestions.length - 1 ? (
                    <Button onClick={handleNextQuestion} className="flex-1">
                      Next Question
                      <ChevronRight className="h-4 w-4 ml-2" />
                    </Button>
                  ) : (
                    <div className="flex-1 text-center p-6 bg-primary/10 rounded-xl">
                      <h3 className="text-xl font-bold mb-2">Practice Complete!</h3>
                      <p className="text-muted-foreground mb-4">
                        You scored {score} out of {practiceQuestions.length}
                      </p>
                      <Button onClick={handleRestartPractice}>
                        Try Again
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            )}
            
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      <MobileBottomNav
        currentMode={mode}
        onModeChange={setMode}
        onPrevious={onPrevious}
        onNext={onNext}
        hasPrevious={hasPrevious}
        hasNext={hasNext}
      />
    </div>
  );
};

export default LessonContent;
