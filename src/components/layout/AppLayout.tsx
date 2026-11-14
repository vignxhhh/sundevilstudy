import { Trophy } from 'lucide-react';
import { Flame } from 'lucide-react';
import SubjectIcon from '@/components/SubjectIcon';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from './AppSidebar';
import { ThemeToggle } from '@/components/ThemeToggle';
import GlobalSearch from '@/components/GlobalSearch';
import ReadingProgressBar from '@/components/ReadingProgressBar';
import DevilLogo from '@/components/DevilLogo';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BookOpen, BarChart3, Zap, LogIn, UserPlus, Bell, ChevronDown, Home } from 'lucide-react';
import SettingsPanel from '@/components/SettingsPanel';
import QuickActionsFab from '@/components/QuickActionsFab';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useState, useRef, useEffect } from 'react';
import { courses, subjects } from '@/data/courses';

// Mega menu course data organized by subject
const megaMenuData = subjects.slice(0, 5).map(subject => ({
  ...subject,
  courses: courses.filter(c => c.subject === subject.id).slice(0, 6),
}));

interface AppLayoutProps {
  children: React.ReactNode;
  showSearch?: boolean;
}

export default function AppLayout({ children, showSearch = true }: AppLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [notifOpen, setNotifOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const megaTimeout = useRef<ReturnType<typeof setTimeout>>();

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href.split('#')[0]);
  };

  const handleLoginClick = () => navigate('/login');
  const handleSignupClick = () => navigate('/signup');

  const openMega = () => { clearTimeout(megaTimeout.current); setMegaOpen(true); };
  const closeMega = () => { megaTimeout.current = setTimeout(() => setMegaOpen(false), 200); };

  useEffect(() => () => clearTimeout(megaTimeout.current), []);

  return (
    <SidebarProvider>
      <a href="#main-content" className="skip-to-main">Skip to main content</a>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          {/* ASU Maroon Header */}
          <header className="sticky top-0 z-50 shadow-md" style={{ background: 'hsl(340, 77%, 33%)' }}>
            <div className="flex h-14 items-center gap-2 px-4">
              {/* Sidebar trigger */}
              <SidebarTrigger className="shrink-0 h-10 w-10 md:h-9 md:w-9 hover:scale-105 transition-transform text-white/80 hover:text-white" aria-label="Open navigation menu" />

              {/* Logo */}
              <Link to="/" className="flex items-center gap-2 shrink-0">
                <DevilLogo size="sm" />
                <span className="font-bold text-sm tracking-tight text-white hidden sm:inline">SunDevilStudy</span>
              </Link>

              {/* Desktop Nav Links */}
              <nav className="hidden lg:flex items-center gap-1 ml-4">
                <Link
                  to="/"
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                    isActive('/') ? "bg-white/20 text-white" : "text-white/70 hover:text-white hover:bg-white/10"
                  )}
                >
                  <Home className="h-4 w-4" />
                  Home
                </Link>

                {/* Courses mega dropdown */}
                <div
                  className="relative"
                  onMouseEnter={openMega}
                  onMouseLeave={closeMega}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                      megaOpen ? "bg-white/20 text-white" : "text-white/70 hover:text-white hover:bg-white/10"
                    )}
                  >
                    <BookOpen className="h-4 w-4" />
                    Courses
                    <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", megaOpen && "rotate-180")} />
                  </button>

                  {/* Mega Menu */}
                  {megaOpen && (
                    <div
                      className="absolute top-full left-0 mt-1 w-[700px] bg-popover border rounded-xl shadow-2xl p-5 grid grid-cols-3 gap-5 z-[100]"
                      onMouseEnter={openMega}
                      onMouseLeave={closeMega}
                    >
                      {megaMenuData.map(subject => (
                        <div key={subject.id}>
                          <Link
                            to={`/subject/${subject.id}`}
                            className="flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary transition-colors mb-2"
                          >
                            <span className="text-base"><SubjectIcon icon={subject.icon} /></span>
                            {subject.name}
                          </Link>
                          <ul className="space-y-1">
                            {subject.courses.map(course => (
                              <li key={course.id}>
                                <Link
                                  to={`/course/${course.id}`}
                                  className="text-xs text-muted-foreground hover:text-primary transition-colors block py-0.5 pl-6"
                                >
                                  {course.code} — {course.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <div className="col-span-3 pt-3 border-t mt-1">
                        <Link to="/#subjects-section" className="text-xs font-medium text-primary hover:underline">
                          View all subjects →
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

                <Link
                  to="/study-hub"
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                    isActive('/study-hub') ? "bg-white/20 text-white" : "text-white/70 hover:text-white hover:bg-white/10"
                  )}
                >
                  <BarChart3 className="h-4 w-4" />
                  Study Hub
                </Link>

                <Link
                  to="/practice-tests/mat-265"
                  className={cn(
                    "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                    isActive('/practice-tests') ? "bg-white/20 text-white" : "text-white/70 hover:text-white hover:bg-white/10"
                  )}
                >
                  <Zap className="h-4 w-4" />
                  Practice
                </Link>
              </nav>

              {/* Center Search */}
              {showSearch && (
                <div className="flex-1 max-w-md mx-auto hidden md:block">
                  <GlobalSearch className="w-full" />
                </div>
              )}

              {/* Right side actions */}
              <div className="ml-auto flex items-center gap-1.5">
                {/* Mobile search */}
                {showSearch && (
                  <div className="md:hidden">
                    <GlobalSearch className="w-auto" />
                  </div>
                )}

                {/* Notifications */}
                <DropdownMenu open={notifOpen} onOpenChange={setNotifOpen}>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full relative text-white/80 hover:text-white hover:bg-white/10">
                      <Bell className="h-4 w-4" />
                      <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full text-[9px] font-bold flex items-center justify-center" style={{ background: 'hsl(42, 100%, 50%)', color: 'hsl(0, 0%, 12%)' }}>
                        3
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-72">
                    <div className="px-3 py-2 font-semibold text-sm">Notifications</div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="flex flex-col items-start gap-1 py-2.5">
                      <span className="text-sm font-medium flex items-center gap-1.5"><Flame className="h-4 w-4 text-primary" />Study Streak!</span>
                      <span className="text-xs text-muted-foreground">You're on a 3-day streak. Keep it up!</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="flex flex-col items-start gap-1 py-2.5">
                      <span className="text-sm font-medium flex items-center gap-1.5"><BookOpen className="h-4 w-4 text-primary" />New Content Added</span>
                      <span className="text-xs text-muted-foreground">CSE 230 Computer Organization is now available</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="flex flex-col items-start gap-1 py-2.5">
                      <span className="text-sm font-medium flex items-center gap-1.5"><Trophy className="h-4 w-4 text-accent" />Badge Unlocked</span>
                      <span className="text-xs text-muted-foreground">You earned the "First Steps" badge!</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-center text-sm text-primary justify-center">
                      View all notifications
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <SettingsPanel />
                <ThemeToggle />

                {/* Login / Sign Up */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden sm:inline-flex gap-1.5 text-white/70 hover:text-white hover:bg-white/10"
                  onClick={handleLoginClick}
                >
                  <LogIn className="h-4 w-4" />
                  Log in
                </Button>
                <Button
                  size="sm"
                  className="hidden sm:inline-flex gap-1.5 rounded-full font-semibold"
                  style={{ background: 'hsl(42, 100%, 50%)', color: 'hsl(0, 0%, 12%)' }}
                  onClick={handleSignupClick}
                >
                  <UserPlus className="h-4 w-4" />
                  Sign up
                </Button>

                {/* Mobile: single user icon */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 sm:hidden rounded-full text-white/80 hover:text-white hover:bg-white/10"
                  onClick={handleLoginClick}
                >
                  <LogIn className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </header>
          <ReadingProgressBar />

          {/* Main content */}
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <QuickActionsFab />
        </div>
      </div>
    </SidebarProvider>
  );
}
