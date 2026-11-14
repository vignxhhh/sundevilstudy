import SubjectIcon from '@/components/SubjectIcon';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarHeader,
  SidebarFooter,
  SidebarSeparator,
  useSidebar,
} from '@/components/ui/sidebar';
import { subjects, courses } from '@/data/courses';
import DevilLogo from '@/components/DevilLogo';
import {
  Home,
  BookOpen,
  Brain,
  FileText,
  Volume2,
  BarChart3,
  Compass,
  Zap,
  GraduationCap,
  Flame,
  ChevronDown,
  Sparkles,
  BookMarked,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const mainNav = [
  { title: 'Home', url: '/', icon: Home },
  { title: 'Study Hub', url: '/study-hub', icon: BarChart3 },
];

const studyTools = [
  { title: 'Flashcards', url: '/study/math/cram', icon: Brain, hue: 'text-primary' },
  { title: 'Practice Tests', url: '/practice-tests/mat-265', icon: FileText, hue: 'text-success' },
  { title: 'Audio Notes', url: '/study/math/audio-notes', icon: Volume2, hue: 'text-primary' },
];

export default function AppSidebar() {
  const { state, isMobile, setOpenMobile } = useSidebar();
  const collapsed = state === 'collapsed';
  const location = useLocation();
  const [subjectsOpen, setSubjectsOpen] = useState(true);
  const prefersReducedMotion = useReducedMotion();
  const spring = prefersReducedMotion
    ? { duration: 0 }
    : { type: 'spring' as const, stiffness: 380, damping: 32 };

  // Auto-close mobile drawer on route change for touch-friendly nav
  useEffect(() => {
    if (isMobile) setOpenMobile(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  const isActive = (url: string) => {
    if (url === '/') return location.pathname === '/';
    return location.pathname.startsWith(url.split('#')[0]);
  };

  // Detect current course / subject from URL so the sidebar reflects what the user is studying.
  const { activeCourse, activeSubjectId } = useMemo(() => {
    const courseMatch = location.pathname.match(/^\/(?:course|study|practice-tests)\/([^/]+)/);
    const subjectMatch = location.pathname.match(/^\/subject\/([^/]+)/);
    let course = courseMatch ? courses.find(c => c.id === courseMatch[1]) : undefined;
    const subjectId = subjectMatch?.[1] ?? course?.subject;
    return { activeCourse: course, activeSubjectId: subjectId };
  }, [location.pathname]);

  // Auto-expand Subjects group when one is active
  useEffect(() => {
    if (activeSubjectId) setSubjectsOpen(true);
  }, [activeSubjectId]);

  // Read streak from localStorage (no SSR concern in Vite)
  const streak = (() => {
    try { return parseInt(localStorage.getItem('study_streak') || '0', 10) || 0; } catch { return 0; }
  })();

  const renderItem = (
    key: string,
    url: string,
    icon: React.ReactNode,
    label: string,
    accent?: string,
  ) => {
    const active = isActive(url);
    return (
      <SidebarMenuItem key={key}>
        <SidebarMenuButton asChild isActive={active} tooltip={collapsed ? label : undefined} className="md:h-8 h-11">
          <Link
            to={url}
            aria-current={active ? 'page' : undefined}
            aria-label={label}
            className="relative flex items-center gap-3 group/item touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar rounded-md"
          >
            {active && (
              <motion.span
                layoutId="sidebar-active-pill"
                className="absolute inset-0 rounded-md bg-primary/10 ring-1 ring-primary/20"
                transition={spring}
              />
            )}
            {active && (
              <motion.span
                layoutId="sidebar-active-bar"
                className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-primary"
                transition={spring}
              />
            )}
            <span className={cn(
              "relative z-10 inline-flex items-center justify-center transition-transform motion-reduce:transition-none motion-reduce:group-hover/item:scale-100 motion-reduce:group-hover/item:rotate-0 group-hover/item:scale-110 group-hover/item:rotate-[-4deg]",
              accent,
              active && "text-primary",
            )}>
              {icon}
            </span>
            {!collapsed && (
              <span className={cn(
                "relative z-10 truncate text-base md:text-sm transition-colors",
                active ? "font-semibold text-primary" : "group-hover/item:text-foreground"
              )}>
                {label}
              </span>
            )}
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    );
  };

  return (
    <Sidebar collapsible="icon" className="border-r bg-gradient-to-b from-sidebar to-sidebar/95">
      <SidebarHeader className="p-4 border-b bg-gradient-to-br from-primary/5 via-transparent to-accent/5">
        <Link to="/" className="flex items-center gap-3">
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { rotate: -8, scale: 1.08 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
          >
            <DevilLogo size="sm" />
          </motion.div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                SunDevilStudy
              </span>
              <span className="text-[10px] text-muted-foreground -mt-0.5">For ASU Students</span>
            </div>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2">
        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-1.5">
            <Sparkles className="h-3 w-3" /> Navigate
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) =>
                renderItem(item.title, item.url, <item.icon className="h-4 w-4" />, item.title)
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        {/* Subjects */}
        <SidebarGroup>
          <button
            onClick={() => !collapsed && setSubjectsOpen(o => !o)}
            aria-expanded={collapsed ? undefined : subjectsOpen}
            aria-controls="sidebar-subjects-list"
            aria-label={subjectsOpen ? 'Collapse subjects list' : 'Expand subjects list'}
            className="w-full flex items-center justify-between px-2 py-1.5 text-xs font-medium text-sidebar-foreground/70 hover:text-sidebar-foreground transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar"
          >
            <span className="flex items-center gap-1.5">
              <Compass className="h-3.5 w-3.5" />
              {!collapsed && 'Subjects'}
            </span>
            {!collapsed && (
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform motion-reduce:transition-none", !subjectsOpen && "-rotate-90")} />
            )}
          </button>
          <SidebarGroupContent id="sidebar-subjects-list">
            <AnimatePresence initial={false}>
              {(subjectsOpen || collapsed) && (
                <motion.div
                  initial={prefersReducedMotion ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <SidebarMenu>
                    {subjects.map((subject, i) => {
                      const active = activeSubjectId === subject.id || isActive(`/subject/${subject.id}`);
                      const isCurrentStudy = activeSubjectId === subject.id && !!activeCourse;
                      return (
                        <motion.div
                          key={subject.id}
                          initial={prefersReducedMotion ? false : { x: -8, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: prefersReducedMotion ? 0 : i * 0.025, duration: prefersReducedMotion ? 0 : undefined }}
                        >
                          <SidebarMenuItem>
                            <SidebarMenuButton asChild isActive={active} tooltip={collapsed ? subject.name : undefined} className="md:h-8 h-11">
                              <Link
                                to={`/subject/${subject.id}`}
                                aria-current={active ? 'page' : undefined}
                                aria-label={
                                  isCurrentStudy && activeCourse
                                    ? `${subject.name} — currently studying ${activeCourse.code}`
                                    : active
                                      ? `${subject.name} (current section)`
                                      : subject.name
                                }
                                className="relative flex items-center gap-3 group/sub touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar rounded-md"
                              >
                                {active && (
                                  <motion.span
                                    layoutId="sidebar-active-pill"
                                    className="absolute inset-0 rounded-md bg-gradient-to-r from-primary/15 to-accent/10 ring-1 ring-primary/30 shadow-sm"
                                    transition={spring}
                                  />
                                )}
                                {active && (
                                  <motion.span
                                    layoutId="sidebar-active-bar"
                                    className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-[3px] rounded-r-full bg-gradient-to-b from-primary to-accent"
                                    transition={spring}
                                  />
                                )}
                                <span className="relative z-10 text-base w-5 text-center shrink-0 transition-transform motion-reduce:transition-none motion-reduce:group-hover/sub:scale-100 group-hover/sub:scale-125">
                                  <SubjectIcon icon={subject.icon} />
                                </span>
                                {!collapsed && (
                                  <span className={cn(
                                    "relative z-10 truncate text-base md:text-sm flex-1",
                                    active && "font-semibold text-primary"
                                  )}>
                                    {subject.name}
                                  </span>
                                )}
                                {!collapsed && isCurrentStudy && (
                                  <motion.span
                                    initial={prefersReducedMotion ? false : { scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="relative z-10 h-2 w-2 rounded-full bg-accent shadow-[0_0_0_3px_hsl(var(--accent)/0.25)] animate-pulse motion-reduce:animate-none"
                                    role="img"
                                    aria-label="Currently studying indicator"
                                  />
                                )}
                              </Link>
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                          {/* Nested active course indicator */}
                          {!collapsed && isCurrentStudy && activeCourse && (
                            <motion.div
                              initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                              transition={{ duration: prefersReducedMotion ? 0 : undefined }}
                              className="ml-7 mr-1 mb-1 overflow-hidden"
                            >
                              <Link
                                to={`/course/${activeCourse.id}`}
                                aria-current="page"
                                aria-label={`Currently studying ${activeCourse.code} ${activeCourse.title}`}
                                className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs bg-primary/5 border border-primary/20 text-primary hover:bg-primary/10 transition-colors motion-reduce:transition-none touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar"
                              >
                                <BookMarked className="h-3 w-3 shrink-0" />
                                <span className="truncate font-medium">
                                  {activeCourse.code}
                                </span>
                                <span aria-hidden="true" className="ml-auto text-[9px] uppercase tracking-wider font-bold text-accent-foreground bg-accent/80 px-1.5 py-0.5 rounded">
                                  Now
                                </span>
                              </Link>
                            </motion.div>
                          )}
                        </motion.div>
                      );
                    })}
                  </SidebarMenu>
                </motion.div>
              )}
            </AnimatePresence>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        {/* Study Tools */}
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center">
            <Zap className="h-3.5 w-3.5 mr-1.5" />
            {!collapsed && 'Study Tools'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {studyTools.map((tool) =>
                renderItem(tool.title, tool.url, <tool.icon className="h-4 w-4" />, tool.title, tool.hue)
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-3 border-t">
        {!collapsed ? (
          <div className="space-y-2">
            <motion.div
              initial={prefersReducedMotion ? false : { scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 bg-gradient-to-r from-accent/10 to-accent/10 border border-accent/20"
            >
              <div className="flex items-center gap-2">
                <motion.div
                  animate={prefersReducedMotion ? undefined : { rotate: [0, -8, 8, -4, 0] }}
                  transition={prefersReducedMotion ? undefined : { duration: 1.6, repeat: Infinity, repeatDelay: 2 }}
                >
                  <Flame className="h-4 w-4 text-primary" />
                </motion.div>
                <span className="text-xs font-semibold">{streak}-day streak</span>
              </div>
              <span className="text-[10px] text-muted-foreground">Keep going!</span>
            </motion.div>
            <div className="text-[10px] text-muted-foreground text-center leading-tight">
              <GraduationCap className="h-3 w-3 inline mr-1" />
              Unofficial ASU study resource
            </div>
          </div>
        ) : (
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex justify-center">
                <Flame className="h-4 w-4 text-primary" />
              </div>
            </TooltipTrigger>
            <TooltipContent side="right">{streak}-day streak</TooltipContent>
          </Tooltip>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
