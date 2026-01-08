import { useState, useEffect } from 'react';
import { PracticeTest, PracticeQuestion } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  ChevronLeft, 
  ChevronRight,
  Flag,
  RotateCcw,
  Trophy,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { celebratePracticeComplete } from '@/lib/celebrations';

interface PracticeTestViewerProps {
  test: PracticeTest;
  onComplete: (score: number) => void;
  onExit: () => void;
}

const PracticeTestViewer = ({ test, onComplete, onExit }: PracticeTestViewerProps) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set());
  const [showResults, setShowResults] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(() => {
    const minutes = parseInt(test.duration) || 30;
    return minutes * 60;
  });
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  useEffect(() => {
    if (!isTimerRunning || showResults) return;
    
    const interval = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          setShowResults(true);
          setIsTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isTimerRunning, showResults]);

  const currentQuestion = test.questions[currentQuestionIndex];
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / test.questions.length) * 100;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (questionId: string, answerIndex: number) => {
    setAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
  };

  const toggleFlag = (questionId: string) => {
    setFlaggedQuestions(prev => {
      const newSet = new Set(prev);
      if (newSet.has(questionId)) {
        newSet.delete(questionId);
      } else {
        newSet.add(questionId);
      }
      return newSet;
    });
  };

  const calculateScore = () => {
    let correct = 0;
    test.questions.forEach(q => {
      if (answers[q.id] === q.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  const handleSubmit = () => {
    setShowResults(true);
    setIsTimerRunning(false);
    const score = calculateScore();
    onComplete(score);
    if (score >= test.passingScore) {
      celebratePracticeComplete(score, test.questions.length);
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setFlaggedQuestions(new Set());
    setCurrentQuestionIndex(0);
    setShowResults(false);
    setTimeRemaining(parseInt(test.duration) * 60 || 30 * 60);
    setIsTimerRunning(true);
  };

  if (showResults) {
    const score = calculateScore();
    const percentage = Math.round((score / test.questions.length) * 100);
    const passed = score >= test.passingScore;

    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="bg-card rounded-2xl border p-8 text-center">
          <div className={cn(
            "w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center",
            passed ? "bg-emerald-500/20" : "bg-destructive/20"
          )}>
            {passed ? (
              <Trophy className="h-12 w-12 text-emerald-500" />
            ) : (
              <AlertCircle className="h-12 w-12 text-destructive" />
            )}
          </div>
          
          <h2 className="text-3xl font-bold mb-2">
            {passed ? "Congratulations!" : "Keep Practicing!"}
          </h2>
          <p className="text-muted-foreground mb-6">
            {passed 
              ? "You passed the practice test!" 
              : `You need ${test.passingScore} correct answers to pass.`
            }
          </p>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="bg-muted/50 rounded-xl p-4">
              <div className="text-3xl font-bold text-primary">{score}</div>
              <div className="text-sm text-muted-foreground">Correct</div>
            </div>
            <div className="bg-muted/50 rounded-xl p-4">
              <div className="text-3xl font-bold">{test.questions.length - score}</div>
              <div className="text-sm text-muted-foreground">Incorrect</div>
            </div>
            <div className="bg-muted/50 rounded-xl p-4">
              <div className="text-3xl font-bold text-accent">{percentage}%</div>
              <div className="text-sm text-muted-foreground">Score</div>
            </div>
          </div>

          {/* Review answers */}
          <div className="text-left mb-8">
            <h3 className="text-lg font-semibold mb-4">Review Your Answers</h3>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {test.questions.map((q, i) => {
                const userAnswer = answers[q.id];
                const isCorrect = userAnswer === q.correctAnswer;
                
                return (
                  <div key={q.id} className={cn(
                    "p-4 rounded-lg border",
                    isCorrect ? "border-emerald-500/50 bg-emerald-500/5" : "border-destructive/50 bg-destructive/5"
                  )}>
                    <div className="flex items-start gap-3">
                      <div className={cn(
                        "w-6 h-6 rounded-full flex items-center justify-center shrink-0",
                        isCorrect ? "bg-emerald-500" : "bg-destructive"
                      )}>
                        {isCorrect ? (
                          <CheckCircle className="h-4 w-4 text-white" />
                        ) : (
                          <XCircle className="h-4 w-4 text-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium mb-2">Q{i + 1}: {q.question}</p>
                        <p className="text-sm text-muted-foreground">
                          Your answer: {userAnswer !== undefined ? q.options[userAnswer] : "Not answered"}
                        </p>
                        {!isCorrect && (
                          <p className="text-sm text-emerald-600 mt-1">
                            Correct answer: {q.options[q.correctAnswer]}
                          </p>
                        )}
                        {q.explanation && (
                          <p className="text-sm text-muted-foreground mt-2 italic">
                            {q.explanation}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex gap-4">
            <Button variant="outline" onClick={onExit} className="flex-1">
              Back to Course
            </Button>
            <Button onClick={handleRetake} className="flex-1 gap-2">
              <RotateCcw className="h-4 w-4" />
              Retake Test
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold">{test.title}</h2>
          <p className="text-muted-foreground">
            {answeredCount} of {test.questions.length} answered
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg font-mono text-lg",
            timeRemaining < 300 ? "bg-destructive/20 text-destructive" : "bg-muted"
          )}>
            <Clock className="h-5 w-5" />
            {formatTime(timeRemaining)}
          </div>
          <Button variant="outline" onClick={onExit}>
            Exit
          </Button>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <Progress value={progress} className="h-2" />
      </div>

      {/* Question Navigator */}
      <div className="flex flex-wrap gap-2 mb-6">
        {test.questions.map((q, i) => (
          <button
            key={q.id}
            onClick={() => setCurrentQuestionIndex(i)}
            className={cn(
              "w-10 h-10 rounded-lg text-sm font-medium transition-all",
              i === currentQuestionIndex && "ring-2 ring-primary",
              answers[q.id] !== undefined && "bg-primary text-primary-foreground",
              answers[q.id] === undefined && i !== currentQuestionIndex && "bg-muted hover:bg-muted/80",
              flaggedQuestions.has(q.id) && "ring-2 ring-amber-500"
            )}
          >
            {i + 1}
          </button>
        ))}
      </div>

      {/* Question Card */}
      <div className="bg-card rounded-xl border p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">
              Question {currentQuestionIndex + 1}
            </span>
            {currentQuestion.difficulty && (
              <span className={cn(
                "px-2 py-0.5 rounded-full text-xs",
                currentQuestion.difficulty === 'easy' && "bg-emerald-500/20 text-emerald-600",
                currentQuestion.difficulty === 'medium' && "bg-amber-500/20 text-amber-600",
                currentQuestion.difficulty === 'hard' && "bg-destructive/20 text-destructive"
              )}>
                {currentQuestion.difficulty}
              </span>
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => toggleFlag(currentQuestion.id)}
            className={cn(
              "gap-2",
              flaggedQuestions.has(currentQuestion.id) && "text-amber-500"
            )}
          >
            <Flag className="h-4 w-4" />
            {flaggedQuestions.has(currentQuestion.id) ? "Flagged" : "Flag"}
          </Button>
        </div>

        <h3 className="text-xl font-semibold mb-6">{currentQuestion.question}</h3>

        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(currentQuestion.id, index)}
              className={cn(
                "w-full p-4 rounded-lg border-2 text-left transition-all",
                answers[currentQuestion.id] === index 
                  ? "border-primary bg-primary/5" 
                  : "border-border hover:border-primary/50"
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium shrink-0",
                  answers[currentQuestion.id] === index 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted"
                )}>
                  {String.fromCharCode(65 + index)}
                </div>
                <span>{option}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
          disabled={currentQuestionIndex === 0}
          className="gap-2"
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>

        {currentQuestionIndex === test.questions.length - 1 ? (
          <Button 
            onClick={handleSubmit}
            className="gap-2"
            disabled={answeredCount < test.questions.length}
          >
            Submit Test
            <CheckCircle className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            onClick={() => setCurrentQuestionIndex(prev => Math.min(test.questions.length - 1, prev + 1))}
            className="gap-2"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>

      {answeredCount < test.questions.length && currentQuestionIndex === test.questions.length - 1 && (
        <p className="text-center text-sm text-muted-foreground mt-4">
          Answer all questions to submit ({test.questions.length - answeredCount} remaining)
        </p>
      )}
    </div>
  );
};

export default PracticeTestViewer;
