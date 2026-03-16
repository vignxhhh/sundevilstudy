import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StickyNote, X, Pin, ChevronDown, ChevronUp } from 'lucide-react';

interface MemoryItem {
  id: string;
  text: string;
  type: 'formula' | 'keypoint' | 'definition';
  lessonTitle: string;
  timestamp: number;
}

const STORAGE_KEY = 'sundevil-working-memory';
const MAX_ITEMS = 5;

export default function WorkingMemoryAssistant({ className }: { className?: string }) {
  const [items, setItems] = useState<MemoryItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // Listen for new items from other components
  useEffect(() => {
    const handler = (e: CustomEvent<MemoryItem>) => {
      setItems(prev => {
        const exists = prev.some(i => i.id === e.detail.id);
        if (exists) return prev;
        const updated = [e.detail, ...prev].slice(0, MAX_ITEMS);
        return updated;
      });
    };
    window.addEventListener('add-to-working-memory' as any, handler);
    return () => window.removeEventListener('add-to-working-memory' as any, handler);
  }, []);

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const clearAll = () => setItems([]);

  if (items.length === 0) return null;

  const getTypeColor = (type: MemoryItem['type']) => {
    switch (type) {
      case 'formula': return 'bg-primary/10 text-primary border-primary/20';
      case 'keypoint': return 'bg-success/10 text-success border-success/20';
      case 'definition': return 'bg-warning/10 text-warning border-warning/20';
    }
  };

  const getTypeLabel = (type: MemoryItem['type']) => {
    switch (type) {
      case 'formula': return '∫ Formula';
      case 'keypoint': return '💡 Key Point';
      case 'definition': return '📖 Definition';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`fixed right-4 top-1/3 z-40 ${className}`}
    >
      {isMinimized ? (
        <Button
          size="icon"
          variant="outline"
          className="rounded-full shadow-lg bg-card"
          onClick={() => setIsMinimized(false)}
          title="Working Memory"
        >
          <StickyNote className="h-4 w-4 text-primary" />
          {items.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
              {items.length}
            </span>
          )}
        </Button>
      ) : (
        <Card className="w-64 shadow-xl overflow-hidden">
          <div className="flex items-center justify-between px-3 py-2 bg-secondary/50 border-b">
            <div className="flex items-center gap-1.5">
              <StickyNote className="h-3.5 w-3.5 text-primary" />
              <span className="text-xs font-semibold">Working Memory</span>
              <span className="text-[10px] text-muted-foreground">({items.length})</span>
            </div>
            <div className="flex items-center gap-0.5">
              <Button variant="ghost" size="icon" className="h-5 w-5" onClick={() => setIsMinimized(true)}>
                <ChevronDown className="h-3 w-3" />
              </Button>
              <Button variant="ghost" size="icon" className="h-5 w-5" onClick={clearAll}>
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>

          <div className="max-h-64 overflow-y-auto">
            <AnimatePresence>
              {items.slice(0, isExpanded ? MAX_ITEMS : 3).map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="border-b last:border-b-0"
                >
                  <div className="px-3 py-2 group hover:bg-secondary/30 transition-colors">
                    <div className="flex items-start justify-between gap-1">
                      <span className={`text-[9px] px-1.5 py-0.5 rounded-full border ${getTypeColor(item.type)}`}>
                        {getTypeLabel(item.type)}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeItem(item.id)}
                      >
                        <X className="h-2.5 w-2.5" />
                      </Button>
                    </div>
                    <p className="text-[11px] mt-1 leading-relaxed">{item.text}</p>
                    <p className="text-[9px] text-muted-foreground mt-0.5 truncate">{item.lessonTitle}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {items.length > 3 && (
            <button
              className="w-full text-[10px] text-muted-foreground py-1.5 hover:bg-secondary/30 transition-colors flex items-center justify-center gap-1"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
              {isExpanded ? 'Show less' : `+${items.length - 3} more`}
            </button>
          )}
        </Card>
      )}
    </motion.div>
  );
}

// Helper to add items from anywhere
export function addToWorkingMemory(item: Omit<MemoryItem, 'timestamp'>) {
  window.dispatchEvent(new CustomEvent('add-to-working-memory', {
    detail: { ...item, timestamp: Date.now() }
  }));
}
