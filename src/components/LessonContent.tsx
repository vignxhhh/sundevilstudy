import { useState, useEffect } from 'react';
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
  HelpCircle,
  Layers,
  Video
} from 'lucide-react';
import { cn } from '@/lib/utils';
import VisualExample from './VisualExample';
import VideoPlayer from './VideoPlayer';
import FlashcardViewer from './FlashcardViewer';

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
  
  // Create flashcards from key points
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

  // Add concept flashcards based on lesson type
  flashcards.push({
    id: 'main-concept',
    front: `What is the main topic of "${lesson.title}"?`,
    back: lesson.content.split('.')[0] + '.',
    hint: 'Consider the lesson title and introduction.'
  });

  // Add formula flashcards from visual examples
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
  hasNext 
}: LessonContentProps) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [volume, setVolume] = useState([0.8]);
  const [currentUtterance, setCurrentUtterance] = useState<SpeechSynthesisUtterance | null>(null);
  const [mode, setMode] = useState<'video' | 'notes' | 'flashcards' | 'practice'>('video');
  const [progress, setProgress] = useState(0);
  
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
    // Stop speaking when lesson changes
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
      setProgress(0);
    }
    // Reset practice mode state
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuestionsAnswered(0);
  }, [lesson.id]);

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

  // Generate a revision-style lecture summary
  const generateRevisionLecture = (lesson: Lesson): string => {
    const title = lesson.title;
    const keyPoints = lesson.keyPoints || [];
    const visualExamples = lesson.visualExamples || [];
    
    let lecture = `Welcome to this revision lecture on ${title}. `;
    lecture += `Today, we're going to review the key concepts you need to know for your exam. `;
    lecture += `Let's dive right in. `;
    
    // Main concept overview
    const firstSentence = lesson.content.split('.')[0];
    if (firstSentence) {
      lecture += `The main idea here is that ${firstSentence.toLowerCase()}. `;
    }
    
    // Key points summary
    if (keyPoints.length > 0) {
      lecture += `There are ${keyPoints.length} key points you should remember. `;
      keyPoints.forEach((point, index) => {
        const cleanPoint = point.replace(/[*#`]/g, '').trim();
        lecture += `Point ${index + 1}: ${cleanPoint}. `;
      });
    }
    
    // Formula highlights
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
    
    // Tips if available
    if (lesson.tips && lesson.tips.length > 0) {
      lecture += `Here's an important tip to remember: ${lesson.tips[0].replace(/[*#`]/g, '')}. `;
    }
    
    lecture += `That covers the essential points for ${title}. `;
    lecture += `Make sure to practice these concepts and review the formulas before your exam. Good luck with your studies!`;
    
    return lecture;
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

      // Generate revision-style lecture instead of reading notes verbatim
      const lectureText = generateRevisionLecture(lesson);
      const utterance = new SpeechSynthesisUtterance(lectureText);
      
      const voice = getMaleVoice();
      if (voice) {
        utterance.voice = voice;
      }
      
      utterance.rate = 0.95;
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

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer === null) return;
    setShowResult(true);
    setQuestionsAnswered(prev => prev + 1);
    if (selectedAnswer === practiceQuestions[currentQuestionIndex].correctAnswer) {
      setScore(prev => prev + 1);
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
      case 'example': return { label: 'Example', icon: Lightbulb, color: 'text-amber-500' };
      case 'practice': return { label: 'Practice', icon: FileQuestion, color: 'text-emerald-500' };
    }
  };

  const typeInfo = getLessonTypeLabel();
  const currentQuestion = practiceQuestions[currentQuestionIndex];

  return (
    <div className="flex-1 flex flex-col min-h-0">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b bg-card">
        <div className="flex items-center gap-4">
          {/* Mode Tabs */}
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
          {/* Main Content */}
          <div className="flex-1 p-6">
            {mode === 'video' && (
              <div className="space-y-8">
                {/* Video Section */}
                {lesson.video?.url && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Video className="h-5 w-5 text-primary" />
                      <h3 className="text-lg font-semibold">Video Lecture</h3>
                    </div>
                    <VideoPlayer
                      video={lesson.video}
                      lessonTitle={lesson.title}
                      isAudioMode={false}
                    />
                  </div>
                )}

                {/* Audio Revision Lecture Section - Separate from Video */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Volume2 className="h-5 w-5 text-accent" />
                    <h3 className="text-lg font-semibold">Audio Revision Lecture</h3>
                  </div>
                  <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <div className={cn(
                        "h-3 w-3 rounded-full",
                        isSpeaking && !isPaused ? "bg-red-500 animate-pulse" : "bg-white/30"
                      )} />
                      <span className="text-white/80 text-sm font-medium">
                        {isSpeaking ? (isPaused ? "Paused" : "Now Playing") : "Ready to Play"}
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
                    <div className="w-full bg-white/20 rounded-full h-1.5 mb-4">
                      <div 
                        className="bg-primary h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      />
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-center gap-4">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20"
                        onClick={stopSpeaking}
                      >
                        <Square className="h-5 w-5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-white hover:bg-white/20 h-14 w-14 rounded-full bg-primary/80"
                        onClick={speakText}
                      >
                        {isSpeaking && !isPaused ? (
                          <Pause className="h-6 w-6" />
                        ) : (
                          <Play className="h-6 w-6 ml-1" />
                        )}
                      </Button>
                      <div className="flex items-center gap-2 text-white/80">
                        <Volume2 className="h-5 w-5" />
                        <span className="text-sm">Vol</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Visual Examples */}
                {lesson.visualExamples && lesson.visualExamples.length > 0 && (
                  <div className="space-y-6">
                    <div className="flex items-center gap-2">
                      <Lightbulb className="h-5 w-5 text-amber-500" />
                      <h3 className="text-lg font-semibold">Visual Examples</h3>
                    </div>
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

                {/* Study Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="content-card hover:border-primary/50 transition-colors cursor-pointer" onClick={() => setMode('notes')}>
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-primary/10">
                        <BookOpen className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-semibold">View Notes</h4>
                        <p className="text-sm text-muted-foreground">Read detailed lesson content</p>
                      </div>
                    </div>
                  </div>
                  <div className="content-card hover:border-accent/50 transition-colors cursor-pointer" onClick={() => setMode('flashcards')}>
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-accent/10">
                        <Layers className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h4 className="font-semibold">Study Flashcards</h4>
                        <p className="text-sm text-muted-foreground">Review key concepts</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {mode === 'notes' && (
              <div className="max-w-3xl mx-auto space-y-6">
                {/* Lesson Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={cn(
                    "p-3 rounded-full",
                    lesson.type === 'lesson' && "bg-primary/20",
                    lesson.type === 'example' && "bg-amber-500/20",
                    lesson.type === 'practice' && "bg-emerald-500/20"
                  )}>
                    {lesson.type === 'lesson' && <BookOpen className={cn("h-6 w-6", typeInfo.color)} />}
                    {lesson.type === 'example' && <Lightbulb className={cn("h-6 w-6", typeInfo.color)} />}
                    {lesson.type === 'practice' && <FileQuestion className={cn("h-6 w-6", typeInfo.color)} />}
                  </div>
                  <div>
                    <span className={cn(
                      "text-xs font-medium px-2 py-1 rounded-full",
                      lesson.type === 'lesson' && "bg-primary/20 text-primary",
                      lesson.type === 'example' && "bg-amber-500/20 text-amber-600",
                      lesson.type === 'practice' && "bg-emerald-500/20 text-emerald-600"
                    )}>
                      {typeInfo.label}
                    </span>
                    <h1 className="text-2xl font-bold mt-1">{lesson.title}</h1>
                    <p className="text-muted-foreground">{lesson.duration}</p>
                  </div>
                </div>

                {/* Notes Content */}
                <div className="content-card">
                  <div className="prose prose-slate dark:prose-invert max-w-none">
                    {lesson.content.split('\n\n').map((paragraph, index) => (
                      <p key={index} className="text-foreground leading-relaxed mb-4">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Key Points */}
                {lesson.keyPoints && lesson.keyPoints.length > 0 && (
                  <div className="content-card">
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <CheckCircle className="h-5 w-5 text-primary" />
                      Key Points
                    </h3>
                    <div className="space-y-3">
                      {lesson.keyPoints.map((point, index) => (
                        <div key={index} className="key-point">
                          <span className="text-foreground">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Visual Examples in Notes */}
                {lesson.visualExamples && lesson.visualExamples.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Formulas & Examples</h3>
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

                {/* Tips */}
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

                {/* Download Button */}
                <div className="flex justify-center">
                  <Button variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Download Notes as PDF
                  </Button>
                </div>
              </div>
            )}

            {mode === 'flashcards' && (
              <div className="max-w-2xl mx-auto">
                <FlashcardViewer
                  flashcards={flashcards}
                  lessonTitle={lesson.title}
                />
              </div>
            )}

            {mode === 'practice' && (
              <div className="max-w-2xl mx-auto space-y-6">
                {/* Score Header */}
                <div className="content-card flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <FileQuestion className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Practice Mode</h3>
                      <p className="text-sm text-muted-foreground">Test your understanding of {lesson.title}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">{score}/{questionsAnswered}</div>
                    <div className="text-sm text-muted-foreground">Score</div>
                  </div>
                </div>

                {/* Question Card */}
                {questionsAnswered < practiceQuestions.length ? (
                  <div className="content-card">
                    <div className="flex items-center gap-2 mb-4">
                      <span className="bg-primary/10 text-primary text-sm font-medium px-3 py-1 rounded-full">
                        Question {currentQuestionIndex + 1} of {practiceQuestions.length}
                      </span>
                    </div>

                    <h4 className="text-lg font-medium mb-6">{currentQuestion.question}</h4>

                    <div className="space-y-3">
                      {currentQuestion.options.map((option, index) => {
                        const isSelected = selectedAnswer === index;
                        const isCorrect = index === currentQuestion.correctAnswer;
                        const showCorrectness = showResult;

                        return (
                          <button
                            key={index}
                            onClick={() => handleAnswerSelect(index)}
                            disabled={showResult}
                            className={cn(
                              "w-full text-left p-4 rounded-lg border-2 transition-all",
                              !showResult && isSelected && "border-primary bg-primary/5",
                              !showResult && !isSelected && "border-border hover:border-primary/50",
                              showResult && isCorrect && "border-emerald-500 bg-emerald-500/10",
                              showResult && isSelected && !isCorrect && "border-destructive bg-destructive/10"
                            )}
                          >
                            <div className="flex items-center gap-3">
                              <div className={cn(
                                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium border-2",
                                !showResult && isSelected && "border-primary bg-primary text-primary-foreground",
                                !showResult && !isSelected && "border-muted-foreground/30",
                                showResult && isCorrect && "border-emerald-500 bg-emerald-500 text-white",
                                showResult && isSelected && !isCorrect && "border-destructive bg-destructive text-destructive-foreground"
                              )}>
                                {showCorrectness ? (
                                  isCorrect ? <CheckCircle className="h-4 w-4" /> : 
                                  isSelected ? <XCircle className="h-4 w-4" /> : 
                                  String.fromCharCode(65 + index)
                                ) : (
                                  String.fromCharCode(65 + index)
                                )}
                              </div>
                              <span className={cn(
                                showResult && isCorrect && "text-emerald-600 font-medium",
                                showResult && isSelected && !isCorrect && "text-destructive"
                              )}>
                                {option}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex justify-end gap-3 mt-6">
                      {!showResult ? (
                        <Button 
                          onClick={handleSubmitAnswer}
                          disabled={selectedAnswer === null}
                        >
                          Submit Answer
                        </Button>
                      ) : currentQuestionIndex < practiceQuestions.length - 1 ? (
                        <Button onClick={handleNextQuestion}>
                          Next Question
                          <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                      ) : (
                        <Button onClick={handleRestartPractice} variant="outline">
                          Restart Practice
                        </Button>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Results Card */
                  <div className="content-card text-center">
                    <div className="p-4 rounded-full bg-primary/10 w-fit mx-auto mb-4">
                      <CheckCircle className="h-12 w-12 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Practice Complete!</h3>
                    <p className="text-muted-foreground mb-4">
                      You scored {score} out of {practiceQuestions.length} questions correctly.
                    </p>
                    <div className="flex justify-center gap-3">
                      <Button variant="outline" onClick={handleRestartPractice}>
                        Try Again
                      </Button>
                      <Button onClick={() => setMode('notes')}>
                        Review Notes
                      </Button>
                    </div>
                  </div>
                )}

                {/* Tip Box */}
                <div className="tip-box flex items-start gap-3">
                  <HelpCircle className="h-5 w-5 shrink-0 mt-0.5" style={{ color: 'hsl(var(--tip-text))' }} />
                  <div>
                    <div className="font-medium mb-1" style={{ color: 'hsl(var(--tip-text))' }}>Practice Tip</div>
                    <p className="text-sm" style={{ color: 'hsl(var(--tip-text))' }}>
                      Review the lesson content in Notes before attempting practice questions. 
                      Understanding the concepts will help you answer more accurately.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar - Quick Info */}
          {mode !== 'flashcards' && mode !== 'practice' && (
            <div className="w-80 border-l bg-card overflow-y-auto hidden lg:block">
              <div className="p-6">
                {/* Topic Info */}
                <div className="mb-6">
                  <div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">Current Topic</div>
                  <h3 className="font-semibold text-primary">{topic.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">Chapter {chapter.number}: {chapter.title}</p>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-primary">{lesson.duration}</div>
                    <div className="text-xs text-muted-foreground">Duration</div>
                  </div>
                  <div className="bg-muted/50 rounded-lg p-3 text-center">
                    <div className="text-2xl font-bold text-primary">{flashcards.length}</div>
                    <div className="text-xs text-muted-foreground">Flashcards</div>
                  </div>
                </div>

                {/* Key Points Preview */}
                {lesson.keyPoints && lesson.keyPoints.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-sm font-medium mb-3">Key Points</h4>
                    <div className="space-y-2">
                      {lesson.keyPoints.slice(0, 3).map((point, index) => (
                        <div key={index} className="text-sm text-muted-foreground flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                          <span className="line-clamp-2">{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Quick Actions */}
                <div className="space-y-2">
                  <Button variant="outline" className="w-full justify-start gap-2" onClick={() => setMode('flashcards')}>
                    <Layers className="h-4 w-4" />
                    Study Flashcards
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2" onClick={() => setMode('practice')}>
                    <FileQuestion className="h-4 w-4" />
                    Take Practice Quiz
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Download className="h-4 w-4" />
                    Download Notes
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LessonContent;
