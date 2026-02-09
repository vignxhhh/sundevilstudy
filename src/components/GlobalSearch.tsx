import { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command';
import { 
  Search, 
  BookOpen, 
  Layers, 
  FileText, 
  Play, 
  Calculator,
  ArrowRight,
  Clock,
  Sparkles,
  History,
  TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { courses, subjects } from '@/data/courses';
import { cn } from '@/lib/utils';

interface SearchResult {
  id: string;
  title: string;
  type: 'course' | 'lesson' | 'topic' | 'formula' | 'flashcard' | 'video';
  category: string;
  path: string;
  icon: React.ReactNode;
  preview?: string;
  courseCode?: string;
}

interface GlobalSearchProps {
  className?: string;
}

const GlobalSearch = ({ className }: GlobalSearchProps) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const navigate = useNavigate();

  // Load recent searches
  useEffect(() => {
    const stored = localStorage.getItem('sundevil_recent_searches');
    if (stored) {
      setRecentSearches(JSON.parse(stored).slice(0, 5));
    }
  }, []);

  // Keyboard shortcut to open search
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        e.preventDefault();
        setOpen(true);
      }
    };

    document.addEventListener('keydown', down);
    return () => document.removeEventListener('keydown', down);
  }, []);

  // Build search index
  const searchIndex = useMemo(() => {
    const results: SearchResult[] = [];

    courses.forEach(course => {
      const subject = subjects.find(s => s.id === course.subject);
      
      // Add course
      results.push({
        id: course.id,
        title: course.title,
        type: 'course',
        category: subject?.name || 'Course',
        path: `/course/${course.id}`,
        icon: <BookOpen className="h-4 w-4" />,
        preview: course.description,
        courseCode: course.code
      });

      // Add lessons and formulas
      course.chapters.forEach(chapter => {
        chapter.topics.forEach(topic => {
          // Add topic
          results.push({
            id: topic.id,
            title: `${topic.number} ${topic.title}`,
            type: 'topic',
            category: course.code,
            path: `/course/${course.id}`,
            icon: <Layers className="h-4 w-4" />,
            preview: `Chapter ${chapter.number}: ${chapter.title}`,
            courseCode: course.code
          });

          topic.lessons.forEach(lesson => {
            // Add lesson
            results.push({
              id: lesson.id,
              title: lesson.title,
              type: 'lesson',
              category: `${course.code} - ${topic.title}`,
              path: `/course/${course.id}`,
              icon: <FileText className="h-4 w-4" />,
              preview: lesson.content.substring(0, 100) + '...',
              courseCode: course.code
            });

            // Add video if exists
            if (lesson.video?.url) {
              results.push({
                id: `video-${lesson.id}`,
                title: `Video: ${lesson.title}`,
                type: 'video',
                category: course.code,
                path: `/course/${course.id}`,
                icon: <Play className="h-4 w-4" />,
                preview: lesson.video.description,
                courseCode: course.code
              });
            }

            // Add formulas
            lesson.visualExamples?.forEach((example, idx) => {
              if (example.mainFormula) {
                results.push({
                  id: `formula-${lesson.id}-${idx}`,
                  title: example.title,
                  type: 'formula',
                  category: course.code,
                  path: `/course/${course.id}`,
                  icon: <Calculator className="h-4 w-4" />,
                  preview: example.mainFormula,
                  courseCode: course.code
                });
              }
            });
          });
        });
      });
    });

    return results;
  }, []);

  // Filter results based on query
  const filteredResults = useMemo(() => {
    if (!query.trim()) return [];
    
    const searchTerm = query.toLowerCase();
    
    return searchIndex
      .filter(item => 
        item.title.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm) ||
        item.preview?.toLowerCase().includes(searchTerm) ||
        item.courseCode?.toLowerCase().includes(searchTerm)
      )
      .slice(0, 20);
  }, [query, searchIndex]);

  // Group results by type
  const groupedResults = useMemo(() => {
    const groups: Record<string, SearchResult[]> = {};
    
    filteredResults.forEach(result => {
      if (!groups[result.type]) {
        groups[result.type] = [];
      }
      groups[result.type].push(result);
    });

    return groups;
  }, [filteredResults]);

  const handleSelect = (result: SearchResult) => {
    // Save to recent searches
    const newRecent = [result.title, ...recentSearches.filter(s => s !== result.title)].slice(0, 5);
    setRecentSearches(newRecent);
    localStorage.setItem('sundevil_recent_searches', JSON.stringify(newRecent));

    setOpen(false);
    setQuery('');
    navigate(result.path);
  };

  const typeLabels: Record<string, string> = {
    course: 'Courses',
    lesson: 'Lessons',
    topic: 'Topics',
    formula: 'Formulas',
    video: 'Videos',
    flashcard: 'Flashcards'
  };

  const popularSearches = ['Calculus', 'Derivatives', 'Circuits', 'Physics', 'Linear Algebra'];

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        className={cn(
          "relative h-10 w-full justify-start text-sm text-muted-foreground sm:pr-12 md:w-80",
          className
        )}
      >
        <Search className="mr-2 h-4 w-4" />
        <span className="hidden lg:inline-flex">Search courses, lessons, formulas...</span>
        <span className="inline-flex lg:hidden">Search...</span>
        <kbd className="pointer-events-none absolute right-2 top-2 hidden h-6 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput 
          placeholder="Search courses, lessons, formulas, videos..." 
          value={query}
          onValueChange={setQuery}
        />
        <CommandList>
          <CommandEmpty>
            <div className="py-6 text-center">
              <Sparkles className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm text-muted-foreground">No results found for "{query}"</p>
              <p className="text-xs text-muted-foreground mt-1">Try searching for a course code like "MAT 265"</p>
            </div>
          </CommandEmpty>

          {/* Recent Searches */}
          {!query && recentSearches.length > 0 && (
            <CommandGroup heading="Recent Searches">
              {recentSearches.map((search, i) => (
                <CommandItem
                  key={i}
                  onSelect={() => setQuery(search)}
                  className="cursor-pointer"
                >
                  <History className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>{search}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {/* Popular Searches */}
          {!query && (
            <CommandGroup heading="Popular Searches">
              {popularSearches.map((search, i) => (
                <CommandItem
                  key={i}
                  onSelect={() => setQuery(search)}
                  className="cursor-pointer"
                >
                  <TrendingUp className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>{search}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          )}

          {/* Grouped Results */}
          {Object.entries(groupedResults).map(([type, results]) => (
            <CommandGroup key={type} heading={typeLabels[type] || type}>
              {results.slice(0, 5).map((result) => (
                <CommandItem
                  key={result.id}
                  onSelect={() => handleSelect(result)}
                  className="cursor-pointer"
                >
                  <div className="flex items-center gap-3 w-full">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md border bg-background">
                      {result.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm truncate">{result.title}</div>
                      <div className="text-xs text-muted-foreground truncate">
                        {result.category}
                        {result.preview && ` • ${result.preview.substring(0, 40)}...`}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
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
