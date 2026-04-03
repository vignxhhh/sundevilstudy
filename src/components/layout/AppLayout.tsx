import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from './AppSidebar';
import { ThemeToggle } from '@/components/ThemeToggle';
import GlobalSearch from '@/components/GlobalSearch';
import DevilLogo from '@/components/DevilLogo';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { BookOpen, Layers, BarChart3, Zap, LogIn, UserPlus, Bell } from 'lucide-react';
import SettingsPanel from '@/components/SettingsPanel';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useState } from 'react';
import { toast } from 'sonner';

const topNavItems = [
  { label: 'Home', href: '/', icon: BookOpen },
  { label: 'Courses', href: '/#subjects-section', icon: Layers },
  { label: 'Study Hub', href: '/study-hub', icon: BarChart3 },
  { label: 'Practice', href: '/practice-tests/mat-265', icon: Zap },
];

interface AppLayoutProps {
  children: React.ReactNode;
  showSearch?: boolean;
}

export default function AppLayout({ children, showSearch = true }: AppLayoutProps) {
  const location = useLocation();
  const [notifOpen, setNotifOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href.split('#')[0]);
  };

  const handleLoginClick = () => {
    toast.info('Login functionality coming soon! We\'re building authentication.');
  };

  const handleSignupClick = () => {
    toast.info('Sign up functionality coming soon! Stay tuned.');
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Navigation Bar */}
          <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 shadow-sm">
            <div className="flex h-14 items-center gap-2 px-4">
              {/* Sidebar trigger */}
              <SidebarTrigger className="shrink-0 hover:scale-105 transition-transform" />

              {/* Logo - visible on mobile & when sidebar collapsed */}
              <Link to="/" className="flex items-center gap-2 shrink-0 lg:hidden">
                <DevilLogo size="sm" />
                <span className="font-bold text-sm tracking-tight">SunDevilStudy</span>
              </Link>

              {/* Desktop Nav Links */}
              <nav className="hidden lg:flex items-center gap-1 ml-2">
                {topNavItems.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={cn(
                      "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                      isActive(item.href)
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                    )}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                ))}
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
                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-full relative">
                      <Bell className="h-4 w-4" />
                      <span className="absolute -top-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-accent text-[9px] font-bold flex items-center justify-center text-accent-foreground">
                        3
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-72">
                    <div className="px-3 py-2 font-semibold text-sm">Notifications</div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="flex flex-col items-start gap-1 py-2.5">
                      <span className="text-sm font-medium">🔥 Study Streak!</span>
                      <span className="text-xs text-muted-foreground">You're on a 3-day streak. Keep it up!</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="flex flex-col items-start gap-1 py-2.5">
                      <span className="text-sm font-medium">📚 New Content Added</span>
                      <span className="text-xs text-muted-foreground">CSE 230 Computer Organization is now available</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="flex flex-col items-start gap-1 py-2.5">
                      <span className="text-sm font-medium">🏆 Badge Unlocked</span>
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
                  className="hidden sm:inline-flex gap-1.5 text-muted-foreground hover:text-foreground"
                  onClick={handleLoginClick}
                >
                  <LogIn className="h-4 w-4" />
                  Log in
                </Button>
                <Button
                  size="sm"
                  className="hidden sm:inline-flex gap-1.5 rounded-full"
                  onClick={handleSignupClick}
                >
                  <UserPlus className="h-4 w-4" />
                  Sign up
                </Button>

                {/* Mobile: single user icon */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-9 w-9 sm:hidden rounded-full"
                  onClick={handleLoginClick}
                >
                  <LogIn className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </header>

          {/* Main content */}
          <main className="flex-1">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
