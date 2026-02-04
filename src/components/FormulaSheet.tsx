import { useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { Course } from '@/types/course';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Download, 
  Copy, 
  Check, 
  ChevronDown,
  ChevronUp,
  FileText,
  Star
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface FormulaSheetProps {
  course: Course;
  className?: string;
}

interface Formula {
  title: string;
  formula: string;
  chapter: string;
  description?: string;
  isStarred?: boolean;
}

const FormulaSheet = ({ course, className }: FormulaSheetProps) => {
  const { toast } = useToast();
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(new Set());
  const [starredFormulas, setStarredFormulas] = useState<Set<string>>(new Set());
  const [copiedFormula, setCopiedFormula] = useState<string | null>(null);

  // Extract all formulas from course
  const formulas = useMemo(() => {
    const extractedFormulas: Formula[] = [];

    course.chapters.forEach((chapter) => {
      chapter.topics.forEach((topic) => {
        topic.lessons.forEach((lesson) => {
          if (lesson.visualExamples) {
            lesson.visualExamples.forEach((ve) => {
              if (ve.mainFormula) {
                extractedFormulas.push({
                  title: ve.title,
                  formula: ve.mainFormula,
                  chapter: chapter.title,
                  description: ve.explanation
                });
              }
              // Also extract from formula boxes
              if (ve.formulaBoxes) {
                ve.formulaBoxes.forEach((fb) => {
                  if (fb.formula && fb.formula !== ve.mainFormula) {
                    extractedFormulas.push({
                      title: fb.description || ve.title,
                      formula: fb.formula,
                      chapter: chapter.title,
                      description: fb.description
                    });
                  }
                });
              }
            });
          }
        });
      });
    });

    return extractedFormulas;
  }, [course]);

  // Group formulas by chapter
  const formulasByChapter = useMemo(() => {
    const groups: Map<string, Formula[]> = new Map();
    formulas.forEach((f) => {
      const existing = groups.get(f.chapter) || [];
      existing.push(f);
      groups.set(f.chapter, existing);
    });
    return groups;
  }, [formulas]);

  const toggleChapter = (chapter: string) => {
    setExpandedChapters((prev) => {
      const next = new Set(prev);
      if (next.has(chapter)) {
        next.delete(chapter);
      } else {
        next.add(chapter);
      }
      return next;
    });
  };

  const toggleStar = (formulaKey: string) => {
    setStarredFormulas((prev) => {
      const next = new Set(prev);
      if (next.has(formulaKey)) {
        next.delete(formulaKey);
      } else {
        next.add(formulaKey);
      }
      return next;
    });
  };

  const copyFormula = async (formula: string, title: string) => {
    try {
      await navigator.clipboard.writeText(formula);
      setCopiedFormula(title);
      setTimeout(() => setCopiedFormula(null), 2000);
      toast({
        title: "Copied!",
        description: `${title} formula copied to clipboard`,
      });
    } catch {
      toast({
        title: "Failed to copy",
        description: "Please try again",
        variant: "destructive"
      });
    }
  };

  const downloadSheet = () => {
    let content = `# ${course.title} - Formula Sheet\n`;
    content += `# ${course.code}\n\n`;

    Array.from(formulasByChapter.entries()).forEach(([chapter, chapterFormulas]) => {
      content += `## ${chapter}\n\n`;
      chapterFormulas.forEach((f) => {
        content += `### ${f.title}\n`;
        content += `${f.formula}\n`;
        if (f.description) {
          content += `Note: ${f.description}\n`;
        }
        content += '\n';
      });
    });

    const blob = new Blob([content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${course.code.replace(/\s+/g, '_')}_formula_sheet.md`;
    a.click();
    URL.revokeObjectURL(url);

    toast({
      title: "Downloaded!",
      description: "Formula sheet saved to your device",
    });
  };

  const starredList = formulas.filter((f) => starredFormulas.has(f.title));

  return (
    <div className={cn("bg-card rounded-xl border", className)}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">Formula Sheet</h3>
            <p className="text-sm text-muted-foreground">{formulas.length} formulas</p>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={downloadSheet}>
          <Download className="h-4 w-4 mr-2" />
          Download
        </Button>
      </div>

      {/* Starred formulas */}
      {starredList.length > 0 && (
        <div className="p-4 bg-amber-500/5 border-b">
          <div className="flex items-center gap-2 mb-3">
            <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
            <span className="font-medium text-sm">Your Quick Reference</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {starredList.map((f) => (
              <Badge key={f.title} variant="outline" className="font-mono">
                {f.formula}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Formula list by chapter */}
      <div className="divide-y">
        {Array.from(formulasByChapter.entries()).map(([chapter, chapterFormulas]) => (
          <div key={chapter}>
            <button
              onClick={() => toggleChapter(chapter)}
              className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-center gap-2">
                <span className="font-medium">{chapter}</span>
                <Badge variant="secondary">{chapterFormulas.length}</Badge>
              </div>
              {expandedChapters.has(chapter) ? (
                <ChevronUp className="h-4 w-4 text-muted-foreground" />
              ) : (
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              )}
            </button>

            {expandedChapters.has(chapter) && (
              <div className="px-4 pb-4 space-y-3">
                {chapterFormulas.map((f, i) => (
                  <div
                    key={`${f.title}-${i}`}
                    className="flex items-start justify-between p-3 bg-muted/50 rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-medium text-sm">{f.title}</span>
                        <button
                          onClick={() => toggleStar(f.title)}
                          className="p-0.5 hover:bg-muted rounded"
                        >
                          <Star
                            className={cn(
                              "h-3 w-3",
                              starredFormulas.has(f.title)
                                ? "text-amber-500 fill-amber-500"
                                : "text-muted-foreground"
                            )}
                          />
                        </button>
                      </div>
                      <div className="font-mono text-lg bg-background p-2 rounded border">
                        {f.formula}
                      </div>
                      {f.description && (
                        <p className="text-xs text-muted-foreground mt-1">
                          {f.description}
                        </p>
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => copyFormula(f.formula, f.title)}
                      className="ml-2"
                    >
                      {copiedFormula === f.title ? (
                        <Check className="h-4 w-4 text-emerald-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {formulas.length === 0 && (
        <div className="p-8 text-center text-muted-foreground">
          <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
          <p>No formulas found in this course yet.</p>
        </div>
      )}
    </div>
  );
};

export default FormulaSheet;
