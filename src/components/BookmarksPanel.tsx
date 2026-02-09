import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Bookmark, 
  BookmarkCheck, 
  Folder, 
  FolderOpen,
  Trash2,
  ChevronRight,
  Search,
  Calculator,
  FileText,
  Layers,
  Clock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { courses } from '@/data/courses';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useNavigate } from 'react-router-dom';

interface BookmarkedItem {
  id: string;
  type: 'lesson' | 'formula' | 'flashcard' | 'video';
  title: string;
  courseId: string;
  courseTitle: string;
  courseCode: string;
  topicTitle?: string;
  savedAt: number;
  formula?: string;
}

const BOOKMARKS_KEY = 'sundevil_bookmarks_v2';

// Hook for managing bookmarks
export const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState<BookmarkedItem[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(BOOKMARKS_KEY);
    if (stored) {
      setBookmarks(JSON.parse(stored));
    }
  }, []);

  const addBookmark = (item: Omit<BookmarkedItem, 'savedAt'>) => {
    const newBookmark: BookmarkedItem = {
      ...item,
      savedAt: Date.now()
    };
    
    const updated = [newBookmark, ...bookmarks.filter(b => b.id !== item.id)];
    setBookmarks(updated);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
  };

  const removeBookmark = (id: string) => {
    const updated = bookmarks.filter(b => b.id !== id);
    setBookmarks(updated);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(updated));
  };

  const isBookmarked = (id: string) => {
    return bookmarks.some(b => b.id === id);
  };

  const getBookmarksByType = (type: BookmarkedItem['type']) => {
    return bookmarks.filter(b => b.type === type);
  };

  return { bookmarks, addBookmark, removeBookmark, isBookmarked, getBookmarksByType };
};

// Bookmark button component
interface BookmarkToggleProps {
  item: Omit<BookmarkedItem, 'savedAt'>;
  className?: string;
  showLabel?: boolean;
}

export const BookmarkToggle = ({ item, className, showLabel = false }: BookmarkToggleProps) => {
  const { isBookmarked, addBookmark, removeBookmark } = useBookmarks();
  const saved = isBookmarked(item.id);

  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (saved) {
      removeBookmark(item.id);
    } else {
      addBookmark(item);
    }
  };

  return (
    <Button
      variant="ghost"
      size={showLabel ? 'sm' : 'icon'}
      onClick={handleToggle}
      className={cn(
        "transition-all",
        saved && "text-primary",
        className
      )}
    >
      {saved ? (
        <BookmarkCheck className="h-4 w-4 fill-current" />
      ) : (
        <Bookmark className="h-4 w-4" />
      )}
      {showLabel && (
        <span className="ml-2">{saved ? 'Saved' : 'Save'}</span>
      )}
    </Button>
  );
};

// Bookmarks panel component
interface BookmarksPanelProps {
  className?: string;
}

const BookmarksPanel = ({ className }: BookmarksPanelProps) => {
  const { bookmarks, removeBookmark } = useBookmarks();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<BookmarkedItem['type'] | 'all'>('all');
  const navigate = useNavigate();

  const filteredBookmarks = useMemo(() => {
    let filtered = bookmarks;
    
    if (activeTab !== 'all') {
      filtered = filtered.filter(b => b.type === activeTab);
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(b => 
        b.title.toLowerCase().includes(query) ||
        b.courseTitle.toLowerCase().includes(query) ||
        b.courseCode.toLowerCase().includes(query)
      );
    }
    
    return filtered;
  }, [bookmarks, activeTab, searchQuery]);

  // Group by course
  const groupedBookmarks = useMemo(() => {
    const groups: Record<string, BookmarkedItem[]> = {};
    filteredBookmarks.forEach(bookmark => {
      if (!groups[bookmark.courseId]) {
        groups[bookmark.courseId] = [];
      }
      groups[bookmark.courseId].push(bookmark);
    });
    return groups;
  }, [filteredBookmarks]);

  const getTypeIcon = (type: BookmarkedItem['type']) => {
    switch (type) {
      case 'lesson': return <FileText className="h-4 w-4" />;
      case 'formula': return <Calculator className="h-4 w-4" />;
      case 'flashcard': return <Layers className="h-4 w-4" />;
      case 'video': return <Clock className="h-4 w-4" />;
    }
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - timestamp;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Bookmark className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="font-semibold">Bookmarks</h2>
          <p className="text-sm text-muted-foreground">{bookmarks.length} items saved</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search bookmarks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as typeof activeTab)}>
        <TabsList className="w-full grid grid-cols-5">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="lesson">Lessons</TabsTrigger>
          <TabsTrigger value="formula">Formulas</TabsTrigger>
          <TabsTrigger value="flashcard">Cards</TabsTrigger>
          <TabsTrigger value="video">Videos</TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Bookmarks List */}
      <div className="space-y-4">
        {Object.entries(groupedBookmarks).map(([courseId, items]) => (
          <motion.div
            key={courseId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-lg border bg-card overflow-hidden"
          >
            <button
              onClick={() => navigate(`/course/${courseId}`)}
              className="w-full flex items-center gap-3 p-3 hover:bg-muted/50 transition-colors text-left"
            >
              <FolderOpen className="h-5 w-5 text-primary" />
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{items[0].courseTitle}</div>
                <div className="text-xs text-muted-foreground">{items[0].courseCode} • {items.length} items</div>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </button>
            
            <div className="border-t">
              {items.map((bookmark) => (
                <div
                  key={bookmark.id}
                  className="flex items-center gap-3 p-3 hover:bg-muted/30 transition-colors"
                >
                  <div className="w-8 h-8 rounded bg-muted flex items-center justify-center shrink-0">
                    {getTypeIcon(bookmark.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm truncate">{bookmark.title}</div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                        {bookmark.type}
                      </Badge>
                      <span>{formatDate(bookmark.savedAt)}</span>
                    </div>
                    {bookmark.formula && (
                      <code className="text-xs text-primary mt-1 block truncate">
                        {bookmark.formula}
                      </code>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeBookmark(bookmark.id)}
                    className="shrink-0 h-8 w-8 text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </motion.div>
        ))}

        {filteredBookmarks.length === 0 && (
          <div className="text-center py-12">
            <Bookmark className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-medium mb-2">No bookmarks yet</h3>
            <p className="text-sm text-muted-foreground">
              {searchQuery 
                ? 'No bookmarks match your search'
                : 'Save lessons, formulas, and flashcards for quick access'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookmarksPanel;
