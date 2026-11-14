import SubjectIcon from '@/components/SubjectIcon';
import { useState, useMemo, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList,
} from '@/components/ui/command';
import {
  Search, BookOpen, Layers, FileText, Play, Calculator,
  ArrowRight, Sparkles, History, TrendingUp, Filter, X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { courses, subjects } from '@/data/courses';
import { cn } from '@/lib/utils';
import Fuse from 'fuse.js';

interface SearchResult {
  id: string;
  title: string;
  type: 'course' | 'lesson' | 'topic' | 'formula' | 'video';
  category: string;
  path: string;
  iconEmoji: string;
  preview?: string;
  courseCode?: string;
}

interface GlobalSearchProps {
  className?: string;
}

const SYNONYMS: Record<string, string[]> = {
  'slope': ['derivative', 'tangent', 'rate of change', 'gradient'],
  'area': ['integral', 'integration', 'area under curve', 'antiderivative'],
  'speed': ['velocity', 'rate', 'kinematics'],
  'force': ['newton', 'dynamics', 'mechanics', 'F=ma'],
  'voltage': ['potential', 'emf', 'circuit', 'ohm'],
  'matrix': ['matrices', 'linear algebra', 'determinant', 'eigenvalue'],
  'limit': ['limits', 'continuity', 'epsilon-delta', 'approaches'],
  'series': ['sequence', 'convergence', 'taylor', 'power series'],
  'derivative': ['slope', 'differentiation', 'tangent line', 'dy/dx'],
  'integral': ['area', 'antiderivative', 'integration', 'accumulation'],
  'probability': ['chance', 'likelihood', 'statistics', 'distribution'],
  'logarithm': ['log', 'ln', 'exponential', 'natural log'],
};

const FILTER_TYPES = [
  { id: 'course', label: 'Courses', icon: BookOpen },
  { id: 'topic', label: 'Topics', icon: Layers },
  { id: 'lesson', label: 'Lessons', icon: FileText },
  { id: 'formula', label: 'Formulas', icon: Calculator },
  { id: 'video', label: 'Videos', icon: Play },
] as const;

const POPULAR_SEARCHES = ['Derivatives', 'Integration', "Newton's Laws", 'Matrices', "Ohm's Law", 'Thermodynamics'];

const GlobalSearch = ({ className }: GlobalSearchProps) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const stored = localStorage.getItem('sundevil_recent_searches');
      if (stored) setRecentSearches(JSON.parse(stored).slice(0, 8));
    } catch {}
  }, []);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setOpen(o => !o); }
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) { e.preventDefault(); setOpen(true); }
    };
    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  const searchIndex = useMemo(() => {
    const results: SearchResult[] = [];
    courses.forEach(course => {
      const subject = subjects.find(s => s.id === course.subject);
      results.push({
        id: course.id, title: `${course.code} - ${course.title}`, type: 'course',
        category: subject?.name || 'Course', path: `/course/${course.id}`,
        iconEmoji: subject?.icon || '📚', preview: course.description, courseCode: course.code
      });
      course.chapters.forEach(chapter => {
        chapter.topics.forEach(topic => {
          results.push({
            id: topic.id, title: `${topic.number} ${topic.title}`, type: 'topic',
            category: `${course.code} > ${chapter.title}`, path: `/course/${course.id}`,
            iconEmoji: '📖', courseCode: course.code
          });
          topic.lessons.forEach(lesson => {
            results.push({
              id: lesson.id, title: lesson.title, type: 'lesson',
              category: `${course.code} > ${topic.title}`, path: `/course/${course.id}`,
              iconEmoji: '📝',
              preview: lesson.content?.substring(0, 80), courseCode: course.code
            });
            if (lesson.video?.url) {
              results.push({
                id: `video-${lesson.id}`, title: `Video: ${lesson.title}`, type: 'video',
                category: course.code, path: `/course/${course.id}`,
                iconEmoji: '🎬', preview: lesson.video.description, courseCode: course.code
              });
            }
            lesson.keyPoints?.forEach((kp, idx) => {
              if (kp.includes('=') || kp.includes('∫') || kp.includes('d/dx') || kp.includes('Σ')) {
                results.push({
                  id: `formula-${lesson.id}-${idx}`, title: kp, type: 'formula',
                  category: `${course.code} > ${lesson.title}`, path: `/course/${course.id}`,
                  iconEmoji: '🧮', courseCode: course.code
                });
              }
            });
          });
        });
      });
    });
    return results;
  }, []);

  const fuse = useMemo(() => new Fuse(searchIndex, {
    keys: [
      { name: 'title', weight: 0.5 },
      { name: 'preview', weight: 0.2 },
      { name: 'category', weight: 0.15 },
      { name: 'courseCode', weight: 0.15 },
    ],
    threshold: 0.4,
    includeScore: true,
    minMatchCharLength: 2,
  }), [searchIndex]);

  const filteredResults = useMemo(() => {
    if (!query.trim()) return [];
    const searchTerm = query.toLowerCase();

    // Expand synonyms
    const expandedTerms = [searchTerm];
    Object.entries(SYNONYMS).forEach(([key, values]) => {
      if (searchTerm.includes(key)) expandedTerms.push(...values);
      values.forEach(v => { if (searchTerm.includes(v)) expandedTerms.push(key); });
    });

    // Use Fuse.js for fuzzy matching across all expanded terms
    const allResults = new Map<string, SearchResult & { score: number }>();
    expandedTerms.forEach(term => {
      fuse.search(term, { limit: 20 }).forEach(r => {
        if (!allResults.has(r.item.id) || (r.score || 1) < (allResults.get(r.item.id)?.score || 1)) {
          allResults.set(r.item.id, { ...r.item, score: r.score || 1 });
        }
      });
    });

    let results = Array.from(allResults.values()).sort((a, b) => a.score - b.score);
    if (activeFilter) results = results.filter(r => r.type === activeFilter);
    return results.slice(0, 20);
  }, [query, fuse, activeFilter]);

  const groupedResults = useMemo(() => {
    const groups: Record<string, (SearchResult & { score: number })[]> = {};
    filteredResults.forEach(r => { (groups[r.type] ??= []).push(r); });
    return groups;
  }, [filteredResults]);

  const handleSelect = useCallback((result: SearchResult & { score: number }) => {
    const newRecent = [result.title, ...recentSearches.filter(s => s !== result.title)].slice(0, 8);
    setRecentSearches(newRecent);
    localStorage.setItem('sundevil_recent_searches', JSON.stringify(newRecent));
    setOpen(false); setQuery(''); setActiveFilter(null);
    navigate(result.path);
  }, [navigate, recentSearches]);

  const typeLabels: Record<string, string> = {
    course: 'Courses', lesson: 'Lessons', topic: 'Topics', formula: 'Formulas', video: 'Videos'
  };

  const resultCount = filteredResults.length;

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}
        className={cn(
          "relative h-10 w-full justify-start text-sm text-muted-foreground sm:pr-12 md:w-80 rounded-xl border-border/60 hover:border-primary/40 transition-all",
          className
        )}>
        <Search className="mr-2 h-4 w-4" />
        <span className="hidden lg:inline-flex">Search courses, lessons, formulas…</span>
        <span className="inline-flex lg:hidden">Search…</span>
        <kbd className="pointer-events-none absolute right-2 top-2 hidden h-6 select-none items-center gap-1 rounded-md border bg-muted px-1.5 font-mono text-[10px] font-medium sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput
          placeholder="Search anything… (try 'slope', 'MAT 265', 'intgration')"
          value={query}
          onValueChange={setQuery}
        />

        {/* Filter chips */}
        <div className="flex items-center gap-1.5 px-3 py-2 border-b overflow-x-auto hide-scrollbar">
          <Filter className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
          {FILTER_TYPES.map(f => (
            <Badge key={f.id}
              variant={activeFilter === f.id ? "default" : "outline"}
              className="cursor-pointer text-[11px] px-2.5 py-0.5 shrink-0 hover:bg-primary/10 transition-colors gap-1"
              onClick={() => setActiveFilter(activeFilter === f.id ? null : f.id)}>
              <f.icon className="h-3 w-3" />{f.label}
            </Badge>
          ))}
          {query && resultCount > 0 && (
            <span className="text-[11px] text-muted-foreground ml-auto shrink-0">
              {resultCount} result{resultCount !== 1 ? 's' : ''}
            </span>
          )}
        </div>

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
              {POPULAR_SEARCHES.map((search, i) => (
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
                    <span className="text-lg shrink-0"><SubjectIcon icon={result.iconEmoji} /></span>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{result.title}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {result.category}
                        {result.preview && ` · ${result.preview.substring(0, 40)}…`}
                      </div>
                    </div>
                    {result.courseCode && (
                      <Badge variant="secondary" className="text-[10px] shrink-0">{result.courseCode}</Badge>
                    )}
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
