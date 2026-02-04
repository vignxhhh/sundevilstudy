import { useState, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Course } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  Clock, 
  CheckCircle, 
  ChevronRight,
  Play,
  FileText,
  AlertTriangle,
  Target,
  Brain
} from 'lucide-react';

interface ExamCramModeProps {
  course: Course;
  onStartCram?: () => void;
  className?: string;
}

interface CramItem {
  type: 'formula' | 'concept' | 'trap' | 'problem';
  title: string;
  content: string;
  priority: 'must-know' | 'high-yield' | 'common-trap';
  timeEstimate: number; // minutes
}

const ExamCramMode = ({ course, onStartCram, className }: ExamCramModeProps) => {
  const [selectedHours, setSelectedHours] = useState(4);
  const [currentPhase, setCurrentPhase] = useState<'setup' | 'cram' | 'complete'>('setup');
  const [cramProgress, setCramProgress] = useState(0);
  const [currentItemIndex, setCurrentItemIndex] = useState(0);

  // Generate cram items from course content
  const cramItems = useMemo((): CramItem[] => {
    const items: CramItem[] = [];

    course.chapters.forEach((chapter) => {
      chapter.topics.forEach((topic) => {
        topic.lessons.forEach((lesson) => {
          // Extract formulas
          if (lesson.visualExamples) {
            lesson.visualExamples.forEach((ve) => {
              if (ve.mainFormula) {
                items.push({
                  type: 'formula',
                  title: ve.title,
                  content: ve.mainFormula,
                  priority: 'must-know',
                  timeEstimate: 2
                });
              }
            });
          }

          // Extract key concepts
          if (lesson.keyPoints) {
            lesson.keyPoints.forEach((kp) => {
              items.push({
                type: 'concept',
                title: `${topic.title}: Key Concept`,
                content: kp,
                priority: 'high-yield',
                timeEstimate: 3
              });
            });
          }

          // Add study tips as common traps
          if (lesson.tips) {
            lesson.tips.forEach((tip) => {
              items.push({
                type: 'trap',
                title: `Watch Out: ${topic.title}`,
                content: tip,
                priority: 'common-trap',
                timeEstimate: 2
              });
            });
          }
        });
      });
    });

    // Limit based on time available
    const maxItems = Math.floor((selectedHours * 60) / 3); // ~3 min per item
    return items.slice(0, maxItems);
  }, [course, selectedHours]);

  const totalTime = cramItems.reduce((acc, item) => acc + item.timeEstimate, 0);

  const getPriorityColor = (priority: CramItem['priority']) => {
    switch (priority) {
      case 'must-know': return 'bg-red-500/10 text-red-500 border-red-500/20';
      case 'high-yield': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'common-trap': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
    }
  };

  const getTypeIcon = (type: CramItem['type']) => {
    switch (type) {
      case 'formula': return <Target className="h-4 w-4" />;
      case 'concept': return <Brain className="h-4 w-4" />;
      case 'trap': return <AlertTriangle className="h-4 w-4" />;
      case 'problem': return <FileText className="h-4 w-4" />;
    }
  };

  const handleStartCram = () => {
    setCurrentPhase('cram');
    setCramProgress(0);
    setCurrentItemIndex(0);
    onStartCram?.();
  };

  const handleNextItem = () => {
    if (currentItemIndex < cramItems.length - 1) {
      setCurrentItemIndex(prev => prev + 1);
      setCramProgress(((currentItemIndex + 1) / cramItems.length) * 100);
    } else {
      setCurrentPhase('complete');
      setCramProgress(100);
    }
  };

  return (
    <div className={cn("bg-card rounded-xl border overflow-hidden", className)}>
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500/10 via-amber-500/10 to-orange-500/10 p-6 border-b">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-red-500/20 rounded-lg">
            <Zap className="h-6 w-6 text-red-500" />
          </div>
          <div>
            <h2 className="text-xl font-bold">One-Night-Before-Exam Mode</h2>
            <p className="text-sm text-muted-foreground">Ultra-efficient cram system</p>
          </div>
        </div>
      </div>

      {currentPhase === 'setup' && (
        <div className="p-6 space-y-6">
          {/* Time Selection */}
          <div>
            <label className="block text-sm font-medium mb-3">How much time do you have?</label>
            <div className="flex gap-2 flex-wrap">
              {[2, 4, 6, 8].map((hours) => (
                <Button
                  key={hours}
                  variant={selectedHours === hours ? 'default' : 'outline'}
                  onClick={() => setSelectedHours(hours)}
                  className="flex-1 min-w-[80px]"
                >
                  <Clock className="h-4 w-4 mr-1" />
                  {hours}h
                </Button>
              ))}
            </div>
          </div>

          {/* What's Included */}
          <div className="space-y-3">
            <h4 className="font-medium">Your {selectedHours}-hour plan includes:</h4>
            
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-red-500/5 rounded-lg border border-red-500/20 text-center">
                <Target className="h-5 w-5 text-red-500 mx-auto mb-1" />
                <div className="text-2xl font-bold text-red-500">
                  {cramItems.filter(i => i.type === 'formula').length}
                </div>
                <div className="text-xs text-muted-foreground">Must-Know Formulas</div>
              </div>
              
              <div className="p-3 bg-amber-500/5 rounded-lg border border-amber-500/20 text-center">
                <Brain className="h-5 w-5 text-amber-500 mx-auto mb-1" />
                <div className="text-2xl font-bold text-amber-500">
                  {cramItems.filter(i => i.type === 'concept').length}
                </div>
                <div className="text-xs text-muted-foreground">Key Concepts</div>
              </div>
              
              <div className="p-3 bg-purple-500/5 rounded-lg border border-purple-500/20 text-center">
                <AlertTriangle className="h-5 w-5 text-purple-500 mx-auto mb-1" />
                <div className="text-2xl font-bold text-purple-500">
                  {cramItems.filter(i => i.type === 'trap').length}
                </div>
                <div className="text-xs text-muted-foreground">Common Traps</div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>Prioritized by exam frequency</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>Audio mode available for hands-free review</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>Quick quizzes to test retention</span>
            </div>
          </div>

          <Button onClick={handleStartCram} className="w-full" size="lg">
            <Play className="h-5 w-5 mr-2" />
            Start {selectedHours}-Hour Cram Session
          </Button>
        </div>
      )}

      {currentPhase === 'cram' && cramItems[currentItemIndex] && (
        <div className="p-6 space-y-6">
          {/* Progress */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{currentItemIndex + 1} / {cramItems.length}</span>
            </div>
            <Progress value={cramProgress} className="h-2" />
          </div>

          {/* Current Item */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Badge className={getPriorityColor(cramItems[currentItemIndex].priority)}>
                {cramItems[currentItemIndex].priority.replace('-', ' ')}
              </Badge>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                {getTypeIcon(cramItems[currentItemIndex].type)}
                <span className="capitalize">{cramItems[currentItemIndex].type}</span>
              </div>
            </div>

            <div className="bg-muted/50 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">{cramItems[currentItemIndex].title}</h3>
              <div className="text-lg font-mono bg-background p-4 rounded-lg border">
                {cramItems[currentItemIndex].content}
              </div>
            </div>

            <div className="text-sm text-muted-foreground text-center">
              <Clock className="h-4 w-4 inline mr-1" />
              ~{cramItems[currentItemIndex].timeEstimate} min to master
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setCurrentPhase('setup')}>
              Exit Cram
            </Button>
            <Button className="flex-1" onClick={handleNextItem}>
              {currentItemIndex < cramItems.length - 1 ? (
                <>
                  Next <ChevronRight className="h-4 w-4 ml-1" />
                </>
              ) : (
                <>
                  Finish <CheckCircle className="h-4 w-4 ml-1" />
                </>
              )}
            </Button>
          </div>
        </div>
      )}

      {currentPhase === 'complete' && (
        <div className="p-6 text-center space-y-4">
          <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle className="h-8 w-8 text-emerald-500" />
          </div>
          <h3 className="text-xl font-bold">Cram Session Complete!</h3>
          <p className="text-muted-foreground">
            You reviewed {cramItems.length} key items. Good luck on your exam!
          </p>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => setCurrentPhase('setup')}>
              Review Again
            </Button>
            <Button onClick={() => setCurrentPhase('setup')}>
              Start New Session
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExamCramMode;
