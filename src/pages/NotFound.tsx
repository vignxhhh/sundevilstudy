import SubjectIcon from '@/components/SubjectIcon';
import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Home, Search, BookOpen, ArrowRight, Compass } from 'lucide-react';
import DevilLogo from '@/components/DevilLogo';
import { courses, subjects } from '@/data/courses';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const NotFound = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  const popularCourses = courses.slice(0, 4);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Helmet>
        <title>Page Not Found — SunDevilStudy</title>
        <meta name="description" content="The page you were looking for does not exist. Browse popular ASU courses or search the study hub." />
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="text-center max-w-lg w-full">
        <DevilLogo size="lg" className="mx-auto mb-6" />
        <h1 className="text-8xl font-bold gradient-text mb-2">404</h1>
        <h2 className="text-xl font-semibold mb-2">Page Not Found</h2>
        <p className="text-muted-foreground mb-6">
          Looks like this page went to a different lecture. Let's get you back on track!
        </p>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-8 max-w-sm mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search courses..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button type="submit">Search</Button>
        </form>

        {/* Quick links */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-8">
          <Link to="/">
            <Button className="gradient-bg text-primary-foreground rounded-full gap-2 w-full">
              <Home className="h-4 w-4" /> Go Home
            </Button>
          </Link>
          <Link to="/study-hub">
            <Button variant="outline" className="rounded-full gap-2 w-full">
              <BookOpen className="h-4 w-4" /> Study Hub
            </Button>
          </Link>
        </div>

        {/* Popular courses */}
        <div className="border rounded-xl p-4 bg-card text-left">
          <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
            <Compass className="h-4 w-4 text-primary" /> Popular Courses
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {popularCourses.map(course => {
              const subj = subjects.find(s => s.id === course.subject);
              return (
                <Link key={course.id} to={`/course/${course.id}`}
                  className="flex items-center gap-2 p-2 rounded-lg hover:bg-secondary transition-colors group">
                  <span className="text-lg"><SubjectIcon icon={subj?.icon} /></span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{course.title}</div>
                    <div className="text-xs text-muted-foreground">{course.code}</div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
