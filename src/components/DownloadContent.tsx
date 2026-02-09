import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  FileText, 
  Layers, 
  Calculator, 
  CheckCircle,
  Loader2,
  File,
  Printer
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';
import { Course, Lesson } from '@/types/course';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface DownloadContentProps {
  course?: Course;
  lesson?: Lesson;
  className?: string;
}

type ContentType = 'notes' | 'formulas' | 'flashcards' | 'practice';

const DownloadContent = ({ course, lesson, className }: DownloadContentProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTypes, setSelectedTypes] = useState<Set<ContentType>>(new Set(['notes']));
  const [isGenerating, setIsGenerating] = useState(false);
  const [downloadComplete, setDownloadComplete] = useState(false);

  const contentTypes: { id: ContentType; label: string; icon: React.ReactNode; description: string }[] = [
    { id: 'notes', label: 'Study Notes', icon: <FileText className="h-4 w-4" />, description: 'Formatted lesson content with key points' },
    { id: 'formulas', label: 'Formula Sheet', icon: <Calculator className="h-4 w-4" />, description: 'All formulas in one reference sheet' },
    { id: 'flashcards', label: 'Flashcards', icon: <Layers className="h-4 w-4" />, description: 'Printable flashcard format' },
    { id: 'practice', label: 'Practice Problems', icon: <File className="h-4 w-4" />, description: 'Practice questions with solutions' },
  ];

  const toggleType = (type: ContentType) => {
    const newSet = new Set(selectedTypes);
    if (newSet.has(type)) {
      newSet.delete(type);
    } else {
      newSet.add(type);
    }
    setSelectedTypes(newSet);
  };

  const generateContent = useCallback(() => {
    const content: string[] = [];
    const title = lesson?.title || course?.title || 'Study Materials';
    const code = course?.code || '';

    content.push('═'.repeat(60));
    content.push(`${title}`);
    content.push(code ? `Course: ${code}` : '');
    content.push('═'.repeat(60));
    content.push(`Generated: ${new Date().toLocaleDateString()}`);
    content.push('');

    if (selectedTypes.has('notes') && lesson) {
      content.push('');
      content.push('📚 STUDY NOTES');
      content.push('─'.repeat(40));
      content.push('');
      content.push(lesson.content);
      content.push('');

      if (lesson.keyPoints?.length) {
        content.push('KEY POINTS:');
        lesson.keyPoints.forEach((point, i) => {
          content.push(`  ${i + 1}. ${point}`);
        });
        content.push('');
      }

      if (lesson.tips?.length) {
        content.push('💡 STUDY TIPS:');
        lesson.tips.forEach((tip, i) => {
          content.push(`  • ${tip}`);
        });
        content.push('');
      }
    }

    if (selectedTypes.has('formulas') && lesson?.visualExamples) {
      content.push('');
      content.push('📐 FORMULA SHEET');
      content.push('─'.repeat(40));
      content.push('');

      lesson.visualExamples.forEach((example) => {
        if (example.mainFormula) {
          content.push(`▸ ${example.title}`);
          content.push(`  Formula: ${example.mainFormula}`);
          if (example.explanation) {
            content.push(`  Note: ${example.explanation.substring(0, 100)}...`);
          }
          content.push('');
        }
      });
    }

    if (selectedTypes.has('flashcards') && lesson) {
      content.push('');
      content.push('🎴 FLASHCARDS (Print & Cut)');
      content.push('─'.repeat(40));
      content.push('');

      if (lesson.keyPoints) {
        lesson.keyPoints.forEach((point, i) => {
          content.push(`┌${'─'.repeat(38)}┐`);
          content.push(`│ Q${i + 1}: What is the key concept?`);
          content.push(`│`);
          content.push(`│ A: ${point.substring(0, 50)}...`);
          content.push(`└${'─'.repeat(38)}┘`);
          content.push('');
        });
      }

      if (lesson.visualExamples) {
        lesson.visualExamples.forEach((example, i) => {
          if (example.mainFormula) {
            content.push(`┌${'─'.repeat(38)}┐`);
            content.push(`│ Q: ${example.title}`);
            content.push(`│`);
            content.push(`│ A: ${example.mainFormula}`);
            content.push(`└${'─'.repeat(38)}┘`);
            content.push('');
          }
        });
      }
    }

    if (selectedTypes.has('practice')) {
      content.push('');
      content.push('✏️ PRACTICE PROBLEMS');
      content.push('─'.repeat(40));
      content.push('');

      if (lesson?.practiceQuestions) {
        lesson.practiceQuestions.forEach((q, i) => {
          content.push(`${i + 1}. ${q.question}`);
          q.options.forEach((opt, j) => {
            content.push(`   ${String.fromCharCode(65 + j)}. ${opt}`);
          });
          content.push('');
        });

        content.push('');
        content.push('ANSWER KEY:');
        lesson.practiceQuestions.forEach((q, i) => {
          content.push(`${i + 1}. ${String.fromCharCode(65 + q.correctAnswer)}${q.explanation ? ` - ${q.explanation}` : ''}`);
        });
      } else {
        content.push('Practice problems based on this lesson:');
        content.push('');
        content.push('1. Explain the main concept in your own words.');
        content.push('2. List three key points from this lesson.');
        content.push('3. How would you apply this concept in a real-world scenario?');
        content.push('4. What are the common mistakes to avoid?');
        content.push('5. Create a study question for a peer.');
      }
    }

    content.push('');
    content.push('═'.repeat(60));
    content.push('Generated by SunDevilStudy - sundevilstudy.lovable.app');
    content.push('═'.repeat(60));

    return content.join('\n');
  }, [selectedTypes, lesson, course]);

  const handleDownload = async () => {
    setIsGenerating(true);
    
    // Simulate generation time
    await new Promise(resolve => setTimeout(resolve, 1000));

    const content = generateContent();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    
    const filename = `${(lesson?.title || course?.title || 'study-materials').replace(/[^a-z0-9]/gi, '_')}_${Array.from(selectedTypes).join('_')}.txt`;
    a.download = filename;
    a.click();
    
    URL.revokeObjectURL(url);
    setIsGenerating(false);
    setDownloadComplete(true);
    
    setTimeout(() => setDownloadComplete(false), 3000);
  };

  const handlePrint = () => {
    const content = generateContent();
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Print - ${lesson?.title || course?.title || 'Study Materials'}</title>
            <style>
              body { font-family: 'Courier New', monospace; padding: 20px; white-space: pre-wrap; }
            </style>
          </head>
          <body>${content.replace(/\n/g, '<br>')}</body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className={cn("gap-2", className)}>
          <Download className="h-4 w-4" />
          Download
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Download Study Materials
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <p className="text-sm text-muted-foreground">
            Select the content types you want to download:
          </p>

          <div className="space-y-3">
            {contentTypes.map((type) => (
              <motion.div
                key={type.id}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors",
                  selectedTypes.has(type.id) 
                    ? "border-primary bg-primary/5" 
                    : "hover:bg-muted/50"
                )}
                onClick={() => toggleType(type.id)}
              >
                <Checkbox
                  id={type.id}
                  checked={selectedTypes.has(type.id)}
                  onCheckedChange={() => toggleType(type.id)}
                />
                <div className="flex-1">
                  <Label 
                    htmlFor={type.id} 
                    className="flex items-center gap-2 cursor-pointer font-medium"
                  >
                    {type.icon}
                    {type.label}
                  </Label>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {type.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={handlePrint}
            disabled={selectedTypes.size === 0 || isGenerating}
            className="flex-1 gap-2"
          >
            <Printer className="h-4 w-4" />
            Print
          </Button>
          <Button
            onClick={handleDownload}
            disabled={selectedTypes.size === 0 || isGenerating}
            className="flex-1 gap-2"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : downloadComplete ? (
              <>
                <CheckCircle className="h-4 w-4" />
                Downloaded!
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                Download
              </>
            )}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DownloadContent;
