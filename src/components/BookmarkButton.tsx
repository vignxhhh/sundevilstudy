import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface BookmarkButtonProps {
  lessonId: string;
  lessonTitle: string;
  className?: string;
}

const BookmarkButton = ({ lessonId, lessonTitle, className }: BookmarkButtonProps) => {
  const [isBookmarked, setIsBookmarked] = useState(false);

  useEffect(() => {
    // Check if lesson is bookmarked from localStorage
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    setIsBookmarked(bookmarks.includes(lessonId));
  }, [lessonId]);

  const toggleBookmark = () => {
    const bookmarks = JSON.parse(localStorage.getItem('bookmarks') || '[]');
    
    if (isBookmarked) {
      const newBookmarks = bookmarks.filter((id: string) => id !== lessonId);
      localStorage.setItem('bookmarks', JSON.stringify(newBookmarks));
      setIsBookmarked(false);
      toast.success('Bookmark removed');
    } else {
      bookmarks.push(lessonId);
      localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
      setIsBookmarked(true);
      toast.success(`Bookmarked: ${lessonTitle}`);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleBookmark}
      className={cn(
        "transition-colors",
        isBookmarked && "text-accent",
        className
      )}
      title={isBookmarked ? "Remove bookmark" : "Bookmark this lesson"}
    >
      {isBookmarked ? (
        <BookmarkCheck className="h-5 w-5 fill-current" />
      ) : (
        <Bookmark className="h-5 w-5" />
      )}
    </Button>
  );
};

export default BookmarkButton;