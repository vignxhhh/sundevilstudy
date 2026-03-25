import { Link, useLocation } from 'react-router-dom';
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
import { subjects } from '@/data/courses';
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
} from 'lucide-react';
import { cn } from '@/lib/utils';

const mainNav = [
  { title: 'Home', url: '/', icon: Home },
  { title: 'Study Hub', url: '/study-hub', icon: BarChart3 },
];

const studyTools = [
  { title: 'Flashcards', url: '/study/math/cram', icon: Brain },
  { title: 'Practice Tests', url: '/practice-tests/mat-265', icon: FileText },
  { title: 'Audio Notes', url: '/study/math/audio-notes', icon: Volume2 },
];

const subjectIcons: Record<string, string> = {};
subjects.forEach(s => { subjectIcons[s.id] = s.icon; });

export default function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === 'collapsed';
  const location = useLocation();

  const isActive = (url: string) => {
    if (url === '/') return location.pathname === '/';
    return location.pathname.startsWith(url.split('#')[0]);
  };

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="p-4">
        <Link to="/" className="flex items-center gap-3">
          <DevilLogo size="sm" />
          {!collapsed && (
            <div className="flex flex-col">
              <span className="font-bold text-sm tracking-tight">SunDevilStudy</span>
              <span className="text-[10px] text-muted-foreground -mt-0.5">For ASU Students</span>
            </div>
          )}
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-2">
        {/* Main Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Navigate</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainNav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <Link to={item.url} className={cn("flex items-center gap-3", isActive(item.url) && "text-primary font-medium")}>
                      <item.icon className="h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        {/* Subjects */}
        <SidebarGroup>
          <SidebarGroupLabel>
            <Compass className="h-3.5 w-3.5 mr-1.5" />
            Subjects
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {subjects.map((subject) => (
                <SidebarMenuItem key={subject.id}>
                  <SidebarMenuButton asChild isActive={isActive(`/subject/${subject.id}`)}>
                    <Link to={`/subject/${subject.id}`} className={cn("flex items-center gap-3", isActive(`/subject/${subject.id}`) && "text-primary font-medium")}>
                      <span className="text-base w-5 text-center shrink-0">{subject.icon}</span>
                      {!collapsed && <span className="truncate text-sm">{subject.name}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        {/* Study Tools */}
        <SidebarGroup>
          <SidebarGroupLabel>
            <Zap className="h-3.5 w-3.5 mr-1.5" />
            Study Tools
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {studyTools.map((tool) => (
                <SidebarMenuItem key={tool.title}>
                  <SidebarMenuButton asChild isActive={isActive(tool.url)}>
                    <Link to={tool.url} className={cn("flex items-center gap-3", isActive(tool.url) && "text-primary font-medium")}>
                      <tool.icon className="h-4 w-4" />
                      {!collapsed && <span>{tool.title}</span>}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        {!collapsed && (
          <div className="text-[10px] text-muted-foreground text-center leading-tight">
            <GraduationCap className="h-3 w-3 inline mr-1" />
            Unofficial ASU study resource
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
