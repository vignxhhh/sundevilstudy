import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  GraduationCap, 
  Rocket, 
  Calculator, 
  Lightbulb, 
  Image as ImageIcon, 
  Factory,
  Sparkles
} from 'lucide-react';

export type ExplanationStyle = 
  | 'beginner' 
  | 'exam-focused' 
  | 'mathematical' 
  | 'intuitive' 
  | 'visual' 
  | 'real-world';

interface ExplainStyleSelectorProps {
  currentStyle: ExplanationStyle;
  onStyleChange: (style: ExplanationStyle) => void;
  className?: string;
}

const styles: { id: ExplanationStyle; label: string; icon: React.ReactNode; description: string }[] = [
  { 
    id: 'beginner', 
    label: 'Like I\'m New', 
    icon: <GraduationCap className="h-4 w-4" />,
    description: 'Simple language, step-by-step explanations'
  },
  { 
    id: 'exam-focused', 
    label: 'Exam Review', 
    icon: <Rocket className="h-4 w-4" />,
    description: 'Focus on what\'s tested, key formulas'
  },
  { 
    id: 'mathematical', 
    label: 'Mathematical', 
    icon: <Calculator className="h-4 w-4" />,
    description: 'Rigorous proofs and derivations'
  },
  { 
    id: 'intuitive', 
    label: 'Intuitive', 
    icon: <Lightbulb className="h-4 w-4" />,
    description: 'Conceptual understanding, analogies'
  },
  { 
    id: 'visual', 
    label: 'Visual', 
    icon: <ImageIcon className="h-4 w-4" />,
    description: 'Diagrams, graphs, visual explanations'
  },
  { 
    id: 'real-world', 
    label: 'Real-World', 
    icon: <Factory className="h-4 w-4" />,
    description: 'Practical applications and examples'
  },
];

const ExplainStyleSelector = ({ currentStyle, onStyleChange, className }: ExplainStyleSelectorProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={cn("bg-card border rounded-lg", className)}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-3 hover:bg-muted/50 transition-colors rounded-lg"
      >
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="font-medium text-sm">Explain It My Way</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">
            {styles.find(s => s.id === currentStyle)?.label}
          </span>
          <svg 
            className={cn(
              "h-4 w-4 text-muted-foreground transition-transform",
              isExpanded && "rotate-180"
            )} 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {isExpanded && (
        <div className="p-3 pt-0 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {styles.map((style) => (
            <button
              key={style.id}
              onClick={() => {
                onStyleChange(style.id);
                setIsExpanded(false);
              }}
              className={cn(
                "flex flex-col items-start p-3 rounded-lg border-2 transition-all text-left",
                currentStyle === style.id
                  ? "border-primary bg-primary/5"
                  : "border-transparent bg-muted/50 hover:bg-muted hover:border-border"
              )}
            >
              <div className={cn(
                "p-1.5 rounded-md mb-2",
                currentStyle === style.id ? "bg-primary text-primary-foreground" : "bg-background"
              )}>
                {style.icon}
              </div>
              <span className="font-medium text-sm">{style.label}</span>
              <span className="text-xs text-muted-foreground line-clamp-2">{style.description}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ExplainStyleSelector;

// Helper function to transform content based on style
export const transformContentByStyle = (content: string, style: ExplanationStyle): string => {
  // In a real app with AI, this would call an API
  // For now, we'll add style-specific prefixes/formatting
  
  switch (style) {
    case 'beginner':
      return `**Let's break this down simply:**\n\n${content}\n\n**Key Takeaway:** Focus on understanding the main idea before diving into details.`;
    
    case 'exam-focused':
      return `**📋 EXAM ESSENTIALS:**\n\n${content}\n\n**🎯 High-Yield Points:**\n• This topic appears frequently on exams\n• Focus on the formulas and their applications\n• Practice similar problems under timed conditions`;
    
    case 'mathematical':
      return `**Mathematical Treatment:**\n\n${content}\n\n**Derivation Notes:**\nThe above can be derived from first principles using the fundamental axioms.`;
    
    case 'intuitive':
      return `**Think of it this way:**\n\n${content}\n\n**Analogy:** Just like how water flows from high to low, this concept follows a natural progression.`;
    
    case 'visual':
      return `**Visual Explanation:**\n\n${content}\n\n**Visualization Tip:** Sketch a diagram showing the key relationships.`;
    
    case 'real-world':
      return `**Real-World Application:**\n\n${content}\n\n**Industry Example:** Engineers use this concept daily when designing systems.`;
    
    default:
      return content;
  }
};
