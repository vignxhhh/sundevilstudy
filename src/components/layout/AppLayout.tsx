import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from './AppSidebar';
import { ThemeToggle } from '@/components/ThemeToggle';
import GlobalSearch from '@/components/GlobalSearch';
import DevilLogo from '@/components/DevilLogo';
import { Link } from 'react-router-dom';

interface AppLayoutProps {
  children: React.ReactNode;
  showSearch?: boolean;
}

export default function AppLayout({ children, showSearch = true }: AppLayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top bar - glassmorphism */}
          <header className="sticky top-0 z-50 h-14 flex items-center gap-3 border-b bg-background/70 backdrop-blur-xl px-4 shadow-sm">
            <SidebarTrigger className="shrink-0 hover:scale-105 transition-transform" />
            
            <Link to="/" className="flex items-center gap-2 shrink-0 lg:hidden">
              <DevilLogo size="sm" />
              <span className="font-bold text-sm tracking-tight">SunDevilStudy</span>
            </Link>

            {showSearch && (
              <div className="flex-1 max-w-xl mx-auto hidden md:block">
                <GlobalSearch className="w-full" />
              </div>
            )}

            <div className="ml-auto flex items-center gap-2">
              {/* Mobile search trigger */}
              {showSearch && (
                <div className="md:hidden">
                  <GlobalSearch className="w-auto" />
                </div>
              )}
              <ThemeToggle />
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
