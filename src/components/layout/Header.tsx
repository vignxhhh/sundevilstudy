import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ThemeToggle';
import DevilLogo from '@/components/DevilLogo';
import CourseSearch from '@/components/CourseSearch';
import { Menu, X, Search, BookOpen, FileQuestion, Layers, BarChart3, Timer, Users, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const navItems = [
  { label: 'Home', href: '/', icon: BookOpen },
  { label: 'Courses', href: '/#subjects-section', icon: Layers },
  { label: 'Practice', href: '/subject/math', icon: FileQuestion },
  { label: 'Flashcards', href: '/study/math/cram', icon: Timer },
  { label: 'Progress', href: '/#progress', icon: BarChart3 },
];

interface HeaderProps {
  variant?: 'default' | 'minimal';
  showSearch?: boolean;
}

export default function Header({ variant = 'default', showSearch = false }: HeaderProps) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href.split('#')[0]);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0">
            <DevilLogo size="md" />
            <div className="flex flex-col">
              <span className="font-bold text-lg tracking-tight">SunDevilStudy</span>
              <span className="text-[10px] text-muted-foreground -mt-0.5 hidden sm:block">For ASU Students</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={cn(
                  "nav-link",
                  isActive(item.href) && "active"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            {/* Search toggle for desktop */}
            {showSearch && (
              <Button
                variant="ghost"
                size="icon"
                className="hidden md:flex"
                onClick={() => setSearchOpen(!searchOpen)}
              >
                <Search className="h-5 w-5" />
              </Button>
            )}
            
            <ThemeToggle />
            
            {variant === 'default' && (
              <Link to="/subject/math" className="hidden sm:block">
                <Button className="rounded-full gradient-bg hover:opacity-90 transition-opacity">
                  Start Learning
                </Button>
              </Link>
            )}

            {/* Mobile menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <SheetHeader>
                  <SheetTitle className="flex items-center gap-3">
                    <DevilLogo size="sm" />
                    <span>SunDevilStudy</span>
                  </SheetTitle>
                </SheetHeader>
                <nav className="mt-8 flex flex-col gap-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors",
                        isActive(item.href) 
                          ? "bg-primary/10 text-primary font-medium" 
                          : "hover:bg-secondary text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.label}
                    </Link>
                  ))}
                  <div className="h-px bg-border my-4" />
                  <Link
                    to="/subject/math"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg bg-primary text-primary-foreground font-medium"
                  >
                    <BookOpen className="h-5 w-5" />
                    Start Learning
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Search bar (expandable) */}
        {searchOpen && (
          <div className="pb-4 animate-fade-in-up">
            <CourseSearch className="max-w-2xl mx-auto" />
          </div>
        )}
      </div>
    </header>
  );
}