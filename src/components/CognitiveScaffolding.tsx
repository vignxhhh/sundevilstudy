import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Layers, ChevronRight, Eye, EyeOff, Sparkles } from 'lucide-react';

type ComplexityLevel = 0 | 1 | 2 | 3;

interface CognitiveScaffoldingProps {
  content: string;
  keyPoints?: string[];
  className?: string;
}

const levelLabels: Record<ComplexityLevel, { label: string; description: string; color: string }> = {
  0: { label: 'Simplified', description: 'Core idea only', color: 'bg-success/20 text-success border-success/30' },
  1: { label: 'Standard', description: 'Key details added', color: 'bg-primary/20 text-primary border-primary/30' },
  2: { label: 'Detailed', description: 'Full explanation', color: 'bg-warning/20 text-warning border-warning/30' },
  3: { label: 'Complete', description: 'All nuances', color: 'bg-destructive/20 text-destructive border-destructive/30' },
};

function generateLayers(content: string, keyPoints?: string[]) {
  const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 10);
  const totalSentences = sentences.length;

  if (totalSentences <= 3) {
    return {
      0: content,
      1: content,
      2: content,
      3: content,
    };
  }

  const simplified = sentences.slice(0, Math.ceil(totalSentences * 0.3)).join('. ') + '.';

  const standard = sentences.slice(0, Math.ceil(totalSentences * 0.55)).join('. ') + '.';

  const detailed = sentences.slice(0, Math.ceil(totalSentences * 0.8)).join('. ') + '.';

  const complete = content;

  return {
    0: simplified + (keyPoints?.length ? `\n\n**Key takeaway:** ${keyPoints[0]}` : ''),
    1: standard + (keyPoints?.length ? `\n\n**Key points:**\n${keyPoints.slice(0, 2).map(k => `• ${k}`).join('\n')}` : ''),
    2: detailed + (keyPoints?.length ? `\n\n**Key points:**\n${keyPoints.slice(0, 4).map(k => `• ${k}`).join('\n')}` : ''),
    3: complete + (keyPoints?.length ? `\n\n**All key points:**\n${keyPoints.map(k => `• ${k}`).join('\n')}` : ''),
  };
}

export default function CognitiveScaffolding({ content, keyPoints, className }: CognitiveScaffoldingProps) {
  const [level, setLevel] = useState<ComplexityLevel>(1);
  const [isEnabled, setIsEnabled] = useState(false);
  const layers = generateLayers(content, keyPoints);

  if (!isEnabled) {
    return (
      <Button
        variant="outline"
        size="sm"
        className={`gap-2 text-xs ${className}`}
        onClick={() => setIsEnabled(true)}
      >
        <Layers className="h-3.5 w-3.5" />
        Progressive Complexity
      </Button>
    );
  }

  const currentLevel = levelLabels[level];

  return (
    <Card className={`p-3 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold">Complexity Level</span>
        </div>
        <Button variant="ghost" size="sm" className="text-xs h-6" onClick={() => setIsEnabled(false)}>
          <EyeOff className="h-3 w-3 mr-1" />
          Off
        </Button>
      </div>

      {/* Level selector */}
      <div className="flex gap-1 mb-3">
        {([0, 1, 2, 3] as ComplexityLevel[]).map((l) => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`flex-1 py-1.5 px-2 rounded-md text-[10px] font-medium border transition-all ${
              level === l
                ? levelLabels[l].color
                : 'border-transparent bg-secondary/50 text-muted-foreground hover:bg-secondary'
            }`}
          >
            {levelLabels[l].label}
          </button>
        ))}
      </div>

      {/* Progress dots */}
      <div className="flex items-center gap-1 mb-3">
        {([0, 1, 2, 3] as ComplexityLevel[]).map((l) => (
          <div
            key={l}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              l <= level ? 'bg-primary' : 'bg-secondary'
            }`}
          />
        ))}
      </div>

      {/* Content display */}
      <motion.div
        key={level}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="text-sm leading-relaxed whitespace-pre-line"
      >
        {layers[level]}
      </motion.div>

      <p className="text-[10px] text-muted-foreground mt-2 flex items-center gap-1">
        <Sparkles className="h-3 w-3" />
        {currentLevel.description} — {level < 3 ? 'Increase level for more detail' : 'Showing full content'}
      </p>
    </Card>
  );
}
