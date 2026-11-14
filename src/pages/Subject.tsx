import SubjectIcon from '@/components/SubjectIcon';
import { useParams, Link, useNavigate } from 'react-router-dom';
import AppLayout from '@/components/layout/AppLayout';
import { courses, subjects } from '@/data/courses';
import { Card, CardContent } from '@/components/ui/card';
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
  ExternalLink,
  Sparkles
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import SubjectHeroImage from '@/components/SubjectHeroImage';
import SEO from '@/components/SEO';

// Import subject-specific hero images
import heroMath from '@/assets/hero-math.jpg';
import heroPhysics from '@/assets/hero-physics.jpg';
import heroChemistry from '@/assets/hero-chemistry.jpg';
import heroBiology from '@/assets/hero-biology.jpg';
import heroCse from '@/assets/hero-cse.jpg';
import heroMae from '@/assets/hero-mae.jpg';
import heroIee from '@/assets/hero-iee.jpg';

// Subject-specific images mapping
const subjectImages: Record<string, string> = {
  math: heroMath,
  physics: heroPhysics,
  chemistry: heroChemistry,
  biology: heroBiology,
  cse: heroCse,
  eee: heroPhysics, // Reuse physics hero for EEE
  mae: heroMae,
  cee: heroMae, // Reuse mae hero for CEE
  iee: heroIee
};

// Study modes
const studyModes = [
  {
    id: 'cram',
    title: 'Cram Mode',
    subtitle: 'Everything',
    icon: Zap,
    color: 'from-accent to-primary',
    description: 'Quick review of all topics'
  },
  {
    id: 'deep-dive',
    title: 'Deep Dive',
    subtitle: 'Chapter Notes',
    icon: BookMarked,
    color: 'from-primary to-primary',
    description: 'In-depth chapter exploration'
  },
  {
    id: 'exam-review',
    title: 'Exam Review',
    subtitle: 'Midterm/Final',
    icon: FileText,
    color: 'from-success to-primary',
    description: 'Focused exam preparation'
  },
  {
    id: 'audio-notes',
    title: 'Audio Notes',
    subtitle: 'Listen & Learn',
    icon: Headphones,
    color: 'from-primary to-primary',
    description: 'Revision lectures on the go'
  }
];

// Syllabus links for ASU courses
const syllabusLinks: Record<string, string> = {
  'math': 'https://math.asu.edu/academics/undergraduate/courses',
  'physics': 'https://physics.asu.edu/academics/courses',
  'chemistry': 'https://chemistry.biochem.asu.edu/academics/courses',
  'biology': 'https://sols.asu.edu/academics/courses',
  'cse': 'https://cidse.engineering.asu.edu/academics/undergraduate/courses',
  'eee': 'https://ecee.engineering.asu.edu/',
  'mae': 'https://semte.engineering.asu.edu/mechanical-engineering/',
  'cee': 'https://ssebe.engineering.asu.edu/civil-environmental-engineering/',
  'iee': 'https://scai.engineering.asu.edu/industrial-engineering/'
};

const Subject = () => {
  const { subjectId } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();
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

  const getSubjectImage = () => {
    return subjectImages[subjectId || 'math'] || heroMath;
  };

  const handleStudyModeClick = (modeId: string) => {
    navigate(`/study/${subjectId}/${modeId}`);
  };

  return (
    <AppLayout>
      <SEO
        title={`${subject.name} Courses & Study Notes`}
        description={`Explore ${subjectCourses.length} ASU ${subject.name} courses with notes, flashcards, practice tests, and study modes built for Sun Devil engineering students.`}
        path={`/subject/${subjectId}`}
      />
      <div className="bg-background">
        {/* Breadcrumb */}
        <div className="border-b bg-card/50 px-4 py-3">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Breadcrumbs items={[{ label: subject.name }]} className="mb-0" />
              <div className="h-6 w-px bg-border" />
              <div className="h-6 w-px bg-border" />
              <div className="flex items-center gap-3">
                <span className="text-3xl"><SubjectIcon icon={subject.icon} /></span>
                <div>
                  <h1 className="text-xl font-bold">{subject.name}</h1>
                  <p className="text-sm text-muted-foreground">{subjectCourses.length} courses available</p>
                </div>
              </div>
            </div>
            <a 
              href={syllabusLinks[subjectId || ''] || '#'} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm" className="gap-2">
                <ExternalLink className="h-4 w-4" />
                <span className="hidden sm:inline">View ASU Syllabus</span>
              </Button>
            </a>
          </div>
        </div>

      <main className="container mx-auto px-4 py-8">
        {/* Subject Hero Image */}
        <SubjectHeroImage 
          subject={subjectId || 'math'} 
          title={subject.name} 
          className="mb-10"
        />

        {/* Study Modes Section */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-6 text-center">Choose Your Study Mode</h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {studyModes.map((mode) => (
              <Card 
                key={mode.id}
                onClick={() => handleStudyModeClick(mode.id)}
                className="group cursor-pointer hover-card-lift overflow-hidden"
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

        {/* Course Cards */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-6 text-center">Available Courses</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {subjectCourses.map((course) => (
              <Link key={course.id} to={`/course/${course.id}`}>
                <Card className="group h-full overflow-hidden hover-card-lift cursor-pointer border-2 border-transparent hover:border-primary/30 bg-card">
                  {/* Course Image */}
                  <div className="aspect-[16/10] relative overflow-hidden">
                    <img 
                      src={getSubjectImage()} 
                      alt={course.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                      <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/90 text-white">
                        {getTotalLessons(course)} lessons
                      </span>
                      <span className="text-xs text-white/80 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {getTotalDuration(course)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Course Info */}
                  <CardContent className="p-4">
                    <div className="font-mono text-sm text-primary font-semibold mb-1">{course.code}</div>
                    <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-2">
                      {course.title}
                    </h3>
                    <div className="flex items-center gap-3 mt-3 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5" />
                        <span>{course.chapters.length} chapters</span>
                      </div>
                    </div>
                    <Button className="w-full mt-4 group-hover:bg-primary group-hover:text-primary-foreground" variant="outline">
                      Start Learning
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Access Section */}
        <Card className="p-6 bg-gradient-to-r from-primary/10 via-card to-accent/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Download Course Materials</h3>
                <p className="text-muted-foreground">Access syllabus, notes, and practice problems offline</p>
              </div>
            </div>
            <div className="flex gap-3">
              <a 
                href={syllabusLinks[subjectId || ''] || '#'} 
                target="_blank" 
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download Syllabus
                </Button>
              </a>
            </div>
          </div>
        </Card>
      </main>
      </div>
    </AppLayout>
  );
};

export default Subject;
