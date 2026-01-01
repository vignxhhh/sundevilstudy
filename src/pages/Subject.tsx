import { useParams, Link } from 'react-router-dom';
import { courses, subjects } from '@/data/courses';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  ArrowLeft, 
  Clock, 
  ChevronRight, 
  Zap, 
  BookMarked, 
  FileText, 
  Headphones,
  Download,
  ExternalLink
} from 'lucide-react';

// Import subject-specific hero images
import heroMath from '@/assets/hero-math.jpg';
import heroPhysics from '@/assets/hero-physics.jpg';
import heroChemistry from '@/assets/hero-chemistry.jpg';
import heroBiology from '@/assets/hero-biology.jpg';
import heroCse from '@/assets/hero-cse.jpg';

// Subject-specific images mapping
const subjectImages: Record<string, string> = {
  math: heroMath,
  physics: heroPhysics,
  chemistry: heroChemistry,
  biology: heroBiology,
  cse: heroCse
};

// Study modes inspired by Note Ninja
const studyModes = [
  {
    id: 'cram',
    title: 'Cram Mode',
    subtitle: 'Everything',
    icon: Zap,
    color: 'from-orange-400 to-rose-500',
    description: 'Quick review of all topics'
  },
  {
    id: 'deep-dive',
    title: 'Deep Dive',
    subtitle: 'Chapter Notes',
    icon: BookMarked,
    color: 'from-blue-400 to-indigo-500',
    description: 'In-depth chapter exploration'
  },
  {
    id: 'exam-review',
    title: 'Exam Review',
    subtitle: 'Midterm/Final',
    icon: FileText,
    color: 'from-emerald-400 to-teal-500',
    description: 'Focused exam preparation'
  },
  {
    id: 'audio-notes',
    title: 'Audio Notes',
    subtitle: 'Listen & Learn',
    icon: Headphones,
    color: 'from-purple-400 to-violet-500',
    description: 'Revision lectures on the go'
  }
];

// Syllabus links for ASU courses
const syllabusLinks: Record<string, string> = {
  'math': 'https://math.asu.edu/academics/undergraduate/courses',
  'physics': 'https://physics.asu.edu/academics/courses',
  'chemistry': 'https://chemistry.biochem.asu.edu/academics/courses',
  'biology': 'https://sols.asu.edu/academics/courses',
  'cse': 'https://cidse.engineering.asu.edu/academics/undergraduate/courses'
};

const Subject = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const subject = subjects.find(s => s.id === subjectId);
  const subjectCourses = courses.filter(c => c.subject === subjectId);

  if (!subject) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Subject not found</h2>
          <Link to="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const getTotalDuration = (course: typeof courses[0]) => {
    let totalMinutes = 0;
    course.chapters.forEach(chapter => {
      chapter.topics.forEach(topic => {
        topic.lessons.forEach(lesson => {
          const match = lesson.duration.match(/(\d+)/);
          if (match) {
            totalMinutes += parseInt(match[1]);
          }
        });
      });
    });
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return hours > 0 ? `${hours}h ${minutes}min` : `${minutes}min`;
  };

  const getTotalLessons = (course: typeof courses[0]) => {
    let count = 0;
    course.chapters.forEach(chapter => {
      chapter.topics.forEach(topic => {
        count += topic.lessons.length;
      });
    });
    return count;
  };

  // Get subject-specific image
  const getSubjectImage = () => {
    return subjectImages[subjectId || 'math'] || heroMath;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" size="sm" className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
              </Link>
              <div className="h-6 w-px bg-border" />
              <div className="flex items-center gap-3">
                <span className="text-3xl">{subject.icon}</span>
                <div>
                  <h1 className="text-xl font-bold">{subject.name}</h1>
                  <p className="text-sm text-muted-foreground">{subjectCourses.length} courses available</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <a 
                href={syllabusLinks[subjectId || ''] || '#'} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  View ASU Syllabus
                </Button>
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Title Section */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold mb-2">{subject.name}</h2>
          <p className="text-muted-foreground text-lg">Today's top study guides...</p>
        </div>

        {/* Course Cards - Note Ninja Style */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
          {subjectCourses.map((course, index) => (
            <Link key={course.id} to={`/course/${course.id}`}>
              <Card className="group h-full overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer border-2 border-transparent hover:border-primary/30 bg-card">
                {/* Course Image */}
                <div className="aspect-[4/3] relative overflow-hidden">
                  <img 
                    src={getSubjectImage()} 
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/90 text-primary-foreground">
                      {getTotalLessons(course)} lessons
                    </span>
                  </div>
                </div>
                
                {/* Course Info */}
                <CardContent className="p-4 bg-gradient-to-b from-card to-muted/30">
                  <div className="font-mono text-sm text-primary font-semibold mb-1">{course.code}</div>
                  <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-2">
                    {course.title}
                  </h3>
                  <div className="flex items-center gap-3 mt-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>{course.chapters.length} ch</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      <span>{getTotalDuration(course)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Study Modes Section */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-6 text-center">Choose Your Study Mode</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {studyModes.map((mode) => (
              <Card 
                key={mode.id}
                className="group cursor-pointer hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <CardContent className="p-5">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${mode.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <mode.icon className="h-8 w-8 text-white" />
                  </div>
                  <h4 className="font-bold text-lg">{mode.title}</h4>
                  <p className="text-muted-foreground text-sm">{mode.subtitle}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Access Section */}
        <Card className="p-6 bg-gradient-to-r from-primary/10 via-card to-accent/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold mb-1">Download Course Materials</h3>
              <p className="text-muted-foreground">Access syllabus, notes, and practice problems offline</p>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Download Syllabus
              </Button>
              <Button className="gap-2">
                <Download className="h-4 w-4" />
                Download All Notes
              </Button>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
};

export default Subject;