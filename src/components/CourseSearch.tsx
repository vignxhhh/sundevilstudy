import SubjectIcon from '@/components/SubjectIcon';
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, BookOpen, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { courses, subjects } from '@/data/courses';
import { cn } from '@/lib/utils';

interface CourseSearchProps {
  className?: string;
}

const CourseSearch = ({ className }: CourseSearchProps) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const navigate = useNavigate();

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    
    const searchTerm = query.toLowerCase();
    
    return courses
      .filter(course => 
        course.title.toLowerCase().includes(searchTerm) ||
        course.code.toLowerCase().includes(searchTerm) ||
        course.description.toLowerCase().includes(searchTerm)
      )
      .slice(0, 5)
      .map(course => {
        const subject = subjects.find(s => s.id === course.subject);
        return {
          ...course,
          subjectName: subject?.name || '',
          subjectIcon: subject?.icon || '📚'
        };
      });
  }, [query]);

  const handleSelect = (courseId: string) => {
    setQuery('');
    setIsFocused(false);
    navigate(`/course/${courseId}`);
  };

  return (
    <div className={cn("relative w-full max-w-md", className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search courses by name or code..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          className="pl-10 pr-4 h-11 bg-card border-2 border-transparent focus:border-primary/50"
        />
      </div>
      
      {/* Results Dropdown */}
      {isFocused && searchResults.length > 0 && (
        <div className="absolute top-full mt-2 w-full bg-card rounded-xl border shadow-xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
          {searchResults.map((course) => (
            <button
              key={course.id}
              onClick={() => handleSelect(course.id)}
              className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted transition-colors text-left"
            >
              <span className="text-2xl"><SubjectIcon icon={course.subjectIcon} /></span>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{course.title}</div>
                <div className="text-xs text-muted-foreground flex items-center gap-2">
                  <span className="font-mono">{course.code}</span>
                  <span>•</span>
                  <span>{course.subjectName}</span>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0" />
            </button>
          ))}
        </div>
      )}
      
      {/* No results message */}
      {isFocused && query.trim() && searchResults.length === 0 && (
        <div className="absolute top-full mt-2 w-full bg-card rounded-xl border shadow-xl z-50 p-4 text-center">
          <BookOpen className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No courses found for "{query}"</p>
        </div>
      )}
    </div>
  );
};

export default CourseSearch;
