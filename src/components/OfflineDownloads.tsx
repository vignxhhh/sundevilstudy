import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, FileText, Headphones, BookOpen, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from '@/hooks/use-toast';

interface DownloadableContent {
  id: string;
  title: string;
  type: 'notes' | 'flashcards' | 'audio';
  size: string;
  lessonCount: number;
}

interface OfflineDownloadsProps {
  courseId: string;
  courseTitle: string;
}

const OfflineDownloads = ({ courseId, courseTitle }: OfflineDownloadsProps) => {
  const [downloadedItems, setDownloadedItems] = useState<Set<string>>(new Set());
  const [downloading, setDownloading] = useState<string | null>(null);

  const downloadableContent: DownloadableContent[] = [
    { id: 'notes', title: 'Course Notes', type: 'notes', size: '2.4 MB', lessonCount: 24 },
    { id: 'flashcards', title: 'Flashcard Deck', type: 'flashcards', size: '0.8 MB', lessonCount: 150 },
    { id: 'audio', title: 'Audio Summaries', type: 'audio', size: '45 MB', lessonCount: 24 },
  ];

  const handleDownload = async (item: DownloadableContent) => {
    setDownloading(item.id);
    
    // Simulate download
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setDownloadedItems(prev => new Set([...prev, item.id]));
    setDownloading(null);
    
    toast({
      title: "Download Complete",
      description: `${item.title} is now available offline.`,
    });
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'notes': return FileText;
      case 'flashcards': return BookOpen;
      case 'audio': return Headphones;
      default: return FileText;
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold">Offline Downloads</h3>
          <p className="text-sm text-muted-foreground">Download content for offline study</p>
        </div>
        <Badge variant="outline">
          {downloadedItems.size} / {downloadableContent.length} downloaded
        </Badge>
      </div>

      <div className="space-y-4">
        {downloadableContent.map((item, index) => {
          const Icon = getIcon(item.type);
          const isDownloaded = downloadedItems.has(item.id);
          const isDownloading = downloading === item.id;
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "flex items-center justify-between p-4 rounded-lg border transition-all",
                isDownloaded ? "bg-success/5 border-success/30" : "bg-muted/30"
              )}
            >
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-10 h-10 rounded-lg flex items-center justify-center",
                  isDownloaded ? "bg-success/20" : "bg-muted"
                )}>
                  <Icon className={cn(
                    "h-5 w-5",
                    isDownloaded ? "text-success" : "text-muted-foreground"
                  )} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{item.title}</span>
                    {isDownloaded && (
                      <CheckCircle2 className="h-4 w-4 text-success" />
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {item.lessonCount} items • {item.size}
                  </div>
                </div>
              </div>
              
              <Button
                variant={isDownloaded ? "outline" : "default"}
                size="sm"
                disabled={isDownloading}
                onClick={() => handleDownload(item)}
              >
                {isDownloading ? (
                  <motion.div
                    className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                ) : isDownloaded ? (
                  "Downloaded"
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </>
                )}
              </Button>
            </motion.div>
          );
        })}
      </div>

      {downloadedItems.size > 0 && (
        <div className="mt-6 p-4 rounded-lg bg-primary/5 text-center">
          <p className="text-sm text-muted-foreground">
            ✓ You can now study {courseTitle} offline!
          </p>
        </div>
      )}
    </Card>
  );
};

export default OfflineDownloads;
