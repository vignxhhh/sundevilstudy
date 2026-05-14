import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  ArrowLeft, 
  Clock, 
  Trophy, 
  FileQuestion,
  Target,
  BookOpen
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getTestsByCourse, getTestById } from '@/data/practiceTests';
import { courses } from '@/data/courses';
import PracticeTestViewer from '@/components/PracticeTestViewer';
import Breadcrumbs from '@/components/Breadcrumbs';
import AppLayout from '@/components/layout/AppLayout';
import SEO from '@/components/SEO';

const PracticeTests = () => {
  const { courseId, testId } = useParams();
  const navigate = useNavigate();
  const [activeTestId, setActiveTestId] = useState<string | null>(testId || null);
  const [completedTests, setCompletedTests] = useState<Record<string, number>>({});

  const course = courses.find(c => c.id === courseId);
  const tests = courseId ? getTestsByCourse(courseId) : [];
  const activeTest = activeTestId ? getTestById(activeTestId) : null;

  const handleTestComplete = (score: number) => {
    if (activeTestId) {
      setCompletedTests(prev => ({ ...prev, [activeTestId]: score }));
    }
  };

  const handleExitTest = () => {
    setActiveTestId(null);
    navigate(`/practice-tests/${courseId}`);
  };

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Course Not Found</h1>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  if (activeTest) {
    return (
      <div className="min-h-screen bg-background">
        <SEO
          title={`${activeTest.title} — ${course.code} Practice Test`}
          description={`Take the ${activeTest.title} practice test for ${course.code} ${course.title}. Timed exam with instant scoring and explanations.`}
          path={`/practice-tests/${courseId}/${activeTestId}`}
        />
        <PracticeTestViewer
          test={activeTest}
          onComplete={handleTestComplete}
          onExit={handleExitTest}
        />
      </div>
    );
  }

  return (
    <AppLayout>
    <SEO
      title={`${course.code} Practice Tests — ${course.title}`}
      description={`Free timed practice tests for ${course.code} ${course.title} at ASU. ${tests.length} tests with instant scoring, explanations, and topic breakdowns.`}
      path={`/practice-tests/${courseId}`}
    />
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <Breadcrumbs
            items={[
              { label: course.title, href: `/course/${courseId}` },
              { label: 'Practice Tests' },
            ]}
            className="mb-4"
          />
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Practice Tests</h1>
              <p className="text-lg text-muted-foreground">
                {course.code} - {course.title}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">{tests.length}</div>
                <div className="text-sm text-muted-foreground">Available Tests</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tests Grid */}
      <div className="container mx-auto px-4 py-8">
        {tests.length === 0 ? (
          <div className="text-center py-16">
            <FileQuestion className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
            <h2 className="text-xl font-semibold mb-2">No Practice Tests Available</h2>
            <p className="text-muted-foreground mb-4">
              Practice tests for this course are coming soon!
            </p>
            <Button onClick={() => navigate(`/course/${courseId}`)}>
              Continue Learning
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tests.map((test) => {
              const completed = completedTests[test.id] !== undefined;
              const score = completedTests[test.id];
              const passed = score !== undefined && score >= test.passingScore;

              return (
                <Card
                  key={test.id}
                  className={cn(
                    "p-6 hover:shadow-lg transition-all cursor-pointer group",
                    completed && passed && "border-emerald-500/50 bg-emerald-500/5",
                    completed && !passed && "border-amber-500/50 bg-amber-500/5"
                  )}
                  onClick={() => {
                    setActiveTestId(test.id);
                    navigate(`/practice-tests/${courseId}/${test.id}`);
                  }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className={cn(
                      "p-3 rounded-xl",
                      completed && passed && "bg-emerald-500/20",
                      completed && !passed && "bg-amber-500/20",
                      !completed && "bg-primary/10"
                    )}>
                      {completed && passed ? (
                        <Trophy className="h-6 w-6 text-emerald-500" />
                      ) : completed ? (
                        <Target className="h-6 w-6 text-amber-500" />
                      ) : (
                        <FileQuestion className="h-6 w-6 text-primary" />
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Clock className="h-4 w-4" />
                      <span className="text-sm">{test.duration} min</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                    {test.title}
                  </h3>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      {test.questions.length} questions
                    </div>
                    <div className="flex items-center gap-1">
                      <Target className="h-4 w-4" />
                      Pass: {test.passingScore}/{test.questions.length}
                    </div>
                  </div>

                  {completed ? (
                    <div className={cn(
                      "px-3 py-2 rounded-lg text-sm font-medium",
                      passed ? "bg-emerald-500/20 text-emerald-600" : "bg-amber-500/20 text-amber-600"
                    )}>
                      {passed ? "✓ Passed" : "Try Again"} - Score: {score}/{test.questions.length}
                    </div>
                  ) : (
                    <Button className="w-full group-hover:bg-primary/90">
                      Start Test
                    </Button>
                  )}
                </Card>
              );
            })}
          </div>
        )}

        {/* Study Tips */}
        <div className="mt-12 bg-card rounded-xl border p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Exam Preparation Tips
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs font-bold text-primary">1</span>
              </div>
              <p>Review all lesson notes and key points before taking the practice test.</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs font-bold text-primary">2</span>
              </div>
              <p>Use flashcards to memorize important formulas and concepts.</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs font-bold text-primary">3</span>
              </div>
              <p>Time yourself to simulate real exam conditions.</p>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs font-bold text-primary">4</span>
              </div>
              <p>Review incorrect answers and understand why they were wrong.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </AppLayout>
  );
};

export default PracticeTests;
