import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command';
import { 
  Search, BookOpen, Layers, FileText, Play, Calculator,
  ArrowRight, Sparkles, History, TrendingUp, Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { courses, subjects } from '@/data/courses';
import { cn } from '@/lib/utils';

interface SearchResult {
  id: string;
  title: string;
  type: 'course' | 'lesson' | 'topic' | 'formula' | 'video';
  category: string;
  path: string;
  icon: React.ReactNode;
  preview?: string;
  courseCode?: string;
  difficulty?: string;
}

interface GlobalSearchProps {
  className?: string;
}

// Synonym map for natural language search
const SYNONYMS: Record<string, string[]> = {
  'slope': ['derivative', 'tangent', 'rate of change'],
  'area': ['integral', 'integration', 'area under curve'],
  'speed': ['velocity', 'rate', 'kinematics'],
  'force': ['newton', 'dynamics', 'mechanics'],
  'voltage': ['potential', 'emf', 'circuit'],
  'matrix': ['matrices', 'linear algebra', 'determinant'],
  'limit': ['limits', 'continuity', 'epsilon-delta'],
  'series': ['sequence', 'convergence', 'taylor', 'power series'],
};

const GlobalSearch = ({ className }: GlobalSearchProps) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('sundevil_recent_searches');
    if (stored) setRecentSearches(JSON.parse(stored).slice(0, 5));
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen(o => !o);
      }
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const searchIndex = useMemo(() => {
    const results: SearchResult[] = [];
    courses.forEach(course => {
      const subject = subjects.find(s => s.id === course.subject);
      results.push({
        id: course.id, title: course.title, type: 'course',
        category: subject?.name || 'Course', path: `/course/${course.id}`,
        icon: <BookOpen className="h-4 w-4" />, preview: course.description,
        courseCode: course.code, difficulty: course.difficulty
      });
      course.chapters.forEach(chapter => {
        chapter.topics.forEach(topic => {
          results.push({
            id: topic.id, title: `${topic.number} ${topic.title}`, type: 'topic',
            category: course.code, path: `/course/${course.id}`,
            icon: <Layers className="h-4 w-4" />,
            preview: `Chapter ${chapter.number}: ${chapter.title}`, courseCode: course.code
          });
          topic.lessons.forEach(lesson => {
            results.push({
              id: lesson.id, title: lesson.title, type: 'lesson',
              category: `${course.code} – ${topic.title}`, path: `/course/${course.id}`,
              icon: <FileText className="h-4 w-4" />,
              preview: lesson.content.substring(0, 80) + '…', courseCode: course.code
            });
            if (lesson.video?.url) {
              results.push({
                id: `video-${lesson.id}`, title: `Video: ${lesson.title}`, type: 'video',
                category: course.code, path: `/course/${course.id}`,
                icon: <Play className="h-4 w-4" />, preview: lesson.video.description, courseCode: course.code
              });
            }
            lesson.visualExamples?.forEach((ex, idx) => {
              if (ex.mainFormula) {
                results.push({
                  id: `formula-${lesson.id}-${idx}`, title: ex.title, type: 'formula',
                  category: course.code, path: `/course/${course.id}`,
                  icon: <Calculator className="h-4 w-4" />, preview: ex.mainFormula, courseCode: course.code
                });
              }
            });
          });
        });
      });
    });
    return results;
  }, []);

  const filteredResults = useMemo(() => {
    if (!query.trim()) return [];
    const searchTerm = query.toLowerCase();

    // Expand synonyms
    const expandedTerms = [searchTerm];
    Object.entries(SYNONYMS).forEach(([key, values]) => {
      if (searchTerm.includes(key)) expandedTerms.push(...values);
      values.forEach(v => { if (searchTerm.includes(v)) expandedTerms.push(key); });
    });

    return searchIndex
      .filter(item => {
        if (activeFilter && item.type !== activeFilter) return false;
        return expandedTerms.some(term =>
          item.title.toLowerCase().includes(term) ||
          item.category.toLowerCase().includes(term) ||
          item.preview?.toLowerCase().includes(term) ||
          item.courseCode?.toLowerCase().includes(term)
        );
      })
      .sort((a, b) => {
        // Exact title match first
        const aExact = a.title.toLowerCase().includes(searchTerm) ? 1 : 0;
        const bExact = b.title.toLowerCase().includes(searchTerm) ? 1 : 0;
        if (aExact !== bExact) return bExact - aExact;
        // Courses first, then topics, then lessons
        const typeOrder = { course: 0, topic: 1, lesson: 2, formula: 3, video: 4 };
        return (typeOrder[a.type] || 5) - (typeOrder[b.type] || 5);
      })
      .slice(0, 25);
  }, [query, searchIndex, activeFilter]);

  const groupedResults = useMemo(() => {
    const groups: Record<string, SearchResult[]> = {};
    filteredResults.forEach(r => {
      (groups[r.type] ??= []).push(r);
    });
    return groups;
  }, [filteredResults]);

  const handleSelect = (result: SearchResult) => {
    const newRecent = [result.title, ...recentSearches.filter(s => s !== result.title)].slice(0, 5);
    setRecentSearches(newRecent);
    localStorage.setItem('sundevil_recent_searches', JSON.stringify(newRecent));
    setOpen(false);
    setQuery('');
    setActiveFilter(null);
    navigate(result.path);
  };

  const typeLabels: Record<string, string> = {
    course: 'Courses', lesson: 'Lessons', topic: 'Topics', formula: 'Formulas', video: 'Videos'
  };

  const filterTypes = ['course', 'topic', 'lesson', 'formula', 'video'];
  const popularSearches = ['Calculus', 'Derivatives', 'Circuits', 'Physics', 'Linear Algebra'];

  const resultCount = filteredResults.length;

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className={cn(
          "relative h-10 w-full justify-start text-sm text-muted-foreground sm:pr-12 md:w-80 rounded-xl border-border/60 hover:border-primary/40 transition-all",
          className
        )}
      >
        <Search className="mr-2 h-4 w-4" />
        <span className="hidden lg:inline-flex">Search courses, lessons, formulas…</span>
        <span className="inline-flex lg:hidden">Search…</span>
        <kbd className="pointer-events-none absolute right-2 top-2 hidden h-6 select-none items-center gap-1 rounded-md border bg-muted px-1.5 font-mono text-[10px] font-medium sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="Search anything… (try 'slope', 'MAT 265', 'integration')"
          value={query}
          onValueChange={setQuery}
        />

        {/* Filter chips */}
        {query && (
          <div className="flex items-center gap-1.5 px-3 py-2 border-b overflow-x-auto hide-scrollbar">
            <Filter className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
            {filterTypes.map(type => (
              <Badge
                key={type}
                variant={activeFilter === type ? "default" : "outline"}
                className="cursor-pointer text-[11px] px-2.5 py-0.5 shrink-0 hover:bg-primary/10 transition-colors"
                onClick={() => setActiveFilter(activeFilter === type ? null : type)}
              >
                {typeLabels[type]}
              </Badge>
            ))}
            {resultCount > 0 && (
              <span className="text-[11px] text-muted-foreground ml-auto shrink-0">
                {resultCount} result{resultCount !== 1 ? 's' : ''}
              </span>
            )}
          </div>
        )}

        <CommandList>
          <CommandEmpty>
            <div className="py-8 text-center">
              <Sparkles className="h-8 w-8 mx-auto mb-3 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">No results for "{query}"</p>
              <p className="text-xs text-muted-foreground/70 mt-1.5">Try a course code like "MAT 265" or a concept like "derivatives"</p>
            </div>
          </CommandEmpty>

          {!query && recentSearches.length > 0 && (
            <CommandGroup heading="Recent">
              {recentSearches.map((search, i) => (
                <CommandItem key={i} onSelect={() => setQuery(search)} className="cursor-pointer">
                  <History className="mr-2 h-4 w-4 text-muted-foreground/60" />
                  <span>{search}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {!query && (
            <CommandGroup heading="Popular">
              {popularSearches.map((search, i) => (
                <CommandItem key={i} onSelect={() => setQuery(search)} className="cursor-pointer">
                  <TrendingUp className="mr-2 h-4 w-4 text-muted-foreground/60" />
                  <span>{search}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {Object.entries(groupedResults).map(([type, results]) => (
            <CommandGroup key={type} heading={typeLabels[type] || type}>
              {results.slice(0, 6).map((result) => (
                <CommandItem key={result.id} onSelect={() => handleSelect(result)} className="cursor-pointer">
                  <div className="flex items-center gap-3 w-full">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border bg-card shadow-sm">
                      {result.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{result.title}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {result.category}
                        {result.preview && ` · ${result.preview.substring(0, 40)}…`}
                      </div>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground/40 shrink-0" />
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          ))}
        </CommandList>
      </CommandDialog>
    </>
  );
};

export default GlobalSearch;
