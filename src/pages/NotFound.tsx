import { Link, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Home, Search, BookOpen } from 'lucide-react';
import DevilLogo from '@/components/DevilLogo';

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center max-w-md px-6">
        <DevilLogo size="lg" className="mx-auto mb-6" />
        <h1 className="text-7xl font-bold gradient-text mb-2">404</h1>
        <h2 className="text-xl font-semibold mb-2">Page Not Found</h2>
        <p className="text-muted-foreground mb-8">
          Looks like this page went to a different lecture. Let's get you back on track!
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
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
      </div>
    </div>
  );
};

export default NotFound;
