import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Target, BookOpen, AlertTriangle, Lightbulb, 
  CheckCircle2, FileText, Calculator, Info
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StandardizedNotesProps {
  content: string;
  objectives?: string[];
  definitions?: { term: string; definition: string }[];
  formulas?: { formula: string; description: string; units?: string }[];
  commonMistakes?: string[];
  examTips?: string[];
  keyTakeaways?: string[];
}

const StandardizedNotes = ({
  content,
  objectives = [],
  definitions = [],
  formulas = [],
  commonMistakes = [],
  examTips = [],
  keyTakeaways = []
}: StandardizedNotesProps) => {
  
  // Parse content for structure
  const sections = content.split('\n\n').filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Learning Objectives */}
      {objectives.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-4 bg-gradient-to-r from-primary/5 to-transparent border-l-4 border-l-primary">
            <div className="flex items-start gap-3">
              <Target className="h-5 w-5 text-primary mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-primary mb-2">Learning Objectives</h3>
                <ul className="space-y-1">
                  {objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Key Definitions */}
      {definitions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="h-5 w-5 text-accent" />
              <h3 className="font-semibold">Key Definitions</h3>
            </div>
            <div className="space-y-3">
              {definitions.map((def, i) => (
                <div key={i} className="bg-muted/50 rounded-lg p-3">
                  <div className="font-medium text-accent">{def.term}</div>
                  <div className="text-sm text-muted-foreground mt-1">{def.definition}</div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Formula Table */}
      {formulas.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <Card className="p-4 overflow-hidden">
            <div className="flex items-center gap-2 mb-4">
              <Calculator className="h-5 w-5 text-success" />
              <h3 className="font-semibold">Formulas & Equations</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 px-3 font-semibold">Formula</th>
                    <th className="text-left py-2 px-3 font-semibold">Description</th>
                    <th className="text-left py-2 px-3 font-semibold">Units</th>
                  </tr>
                </thead>
                <tbody>
                  {formulas.map((f, i) => (
                    <tr key={i} className={cn("border-b last:border-0", i % 2 === 0 && "bg-muted/30")}>
                      <td className="py-3 px-3">
                        <code className="bg-primary/10 text-primary px-2 py-1 rounded font-mono text-sm">
                          {f.formula}
                        </code>
                      </td>
                      <td className="py-3 px-3 text-muted-foreground">{f.description}</td>
                      <td className="py-3 px-3 text-muted-foreground font-mono text-xs">{f.units || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="p-6">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="h-5 w-5 text-foreground" />
            <h3 className="font-semibold">Lesson Content</h3>
          </div>
          <div className="prose prose-sm dark:prose-invert max-w-none">
            {sections.map((section, i) => (
              <p key={i} className="mb-4 last:mb-0 leading-relaxed text-foreground/90">
                {section}
              </p>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Common Mistakes */}
      {commonMistakes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Card className="p-4 bg-destructive/5 border-destructive/20">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-destructive mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-destructive mb-2">Common Mistakes to Avoid</h3>
                <ul className="space-y-2">
                  {commonMistakes.map((mistake, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <X className="h-4 w-4 mt-0.5 shrink-0 text-destructive" />
                      <span>{mistake}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Exam Tips */}
      {examTips.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-4 bg-warning/5 border-warning/20">
            <div className="flex items-start gap-3">
              <Lightbulb className="h-5 w-5 text-warning mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-warning">Exam Tips</h3>
                  <Badge variant="outline" className="text-xs border-warning/30 text-warning">
                    High Yield
                  </Badge>
                </div>
                <ul className="space-y-2">
                  {examTips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <Lightbulb className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Key Takeaways */}
      {keyTakeaways.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <Card className="p-4 bg-success/5 border-success/20">
            <div className="flex items-start gap-3">
              <Info className="h-5 w-5 text-success mt-0.5" />
              <div className="flex-1">
                <h3 className="font-semibold text-success mb-2">Key Takeaways</h3>
                <ul className="space-y-2">
                  {keyTakeaways.map((takeaway, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

export default StandardizedNotes;
