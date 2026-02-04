import { cn } from '@/lib/utils';

interface EnhancedNotesRendererProps {
  content: string;
  className?: string;
}

/**
 * Enhanced Notes Renderer
 * Parses structured content with markdown-like syntax and renders it beautifully
 * Supports: headings (##), bold (**), bullet points (•/-/*), formulas, code blocks
 */
const EnhancedNotesRenderer = ({ content, className }: EnhancedNotesRendererProps) => {
  const parseContent = (text: string) => {
    const lines = text.split('\n');
    const elements: JSX.Element[] = [];
    let currentList: string[] = [];
    let currentSubList: string[] = [];
    let inSubList = false;
    let listKey = 0;

    const flushSubList = () => {
      if (currentSubList.length > 0) {
        elements.push(
          <ul key={`sublist-${listKey++}`} className="ml-6 mt-2 space-y-1.5">
            {currentSubList.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-muted-foreground">
                <span className="text-primary/60 mt-1.5 text-xs">○</span>
                <span className="leading-relaxed">{formatInlineText(item)}</span>
              </li>
            ))}
          </ul>
        );
        currentSubList = [];
      }
    };

    const flushList = () => {
      flushSubList();
      if (currentList.length > 0) {
        elements.push(
          <ul key={`list-${listKey++}`} className="space-y-2 my-4">
            {currentList.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-primary font-bold mt-1">•</span>
                <span className="leading-relaxed text-foreground">{formatInlineText(item)}</span>
              </li>
            ))}
          </ul>
        );
        currentList = [];
      }
    };

    const formatInlineText = (text: string): JSX.Element => {
      // Handle bold text with **text**
      const parts = text.split(/(\*\*[^*]+\*\*)/g);
      return (
        <>
          {parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
            }
            // Handle inline formulas/variables
            if (part.includes('=') || /[A-Z]_?\{?[a-z0-9]*\}?/.test(part)) {
              return <span key={i} className="font-mono">{part}</span>;
            }
            return <span key={i}>{part}</span>;
          })}
        </>
      );
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      if (!line) {
        flushList();
        continue;
      }

      // Main headings (## Heading or **HEADING**)
      if (line.startsWith('## ') || line.startsWith('### ')) {
        flushList();
        const headingLevel = line.startsWith('### ') ? 3 : 2;
        const headingText = line.replace(/^#{2,3}\s+/, '');
        elements.push(
          <h2 
            key={`h${headingLevel}-${i}`} 
            className={cn(
              "font-bold text-foreground mt-8 mb-4 first:mt-0",
              headingLevel === 2 ? "text-2xl" : "text-xl"
            )}
          >
            {headingText}
          </h2>
        );
        continue;
      }

      // Bold section headers (**SECTION NAME**)
      if (line.startsWith('**') && line.endsWith('**') && !line.slice(2, -2).includes('**')) {
        flushList();
        const headerText = line.slice(2, -2);
        elements.push(
          <h3 key={`header-${i}`} className="text-xl font-bold text-foreground mt-6 mb-3">
            {headerText}
          </h3>
        );
        continue;
      }

      // Sub-bullet points (indented with spaces, tabs, or ○)
      if (line.startsWith('  ') || line.startsWith('\t') || line.startsWith('○')) {
        const itemText = line.replace(/^[\s\t]*[○•\-\*]?\s*/, '');
        if (itemText) {
          inSubList = true;
          currentSubList.push(itemText);
        }
        continue;
      }

      // Main bullet points
      if (line.startsWith('•') || line.startsWith('-') || line.startsWith('*') || line.match(/^\d+\./)) {
        if (inSubList) {
          flushSubList();
          inSubList = false;
        }
        const itemText = line.replace(/^[•\-\*]\s*/, '').replace(/^\d+\.\s*/, '');
        currentList.push(itemText);
        continue;
      }

      // Formula blocks (lines with = or mathematical notation)
      if (line.includes('=') && (line.includes('∫') || line.includes('Σ') || line.includes('→') || 
          /^[A-Z][a-z]?\s*=/.test(line) || /\w+\s*=\s*\w+/.test(line))) {
        flushList();
        elements.push(
          <div key={`formula-${i}`} className="my-4 p-4 bg-muted/50 rounded-lg border border-border font-mono text-center">
            <span className="text-lg text-foreground">{line}</span>
          </div>
        );
        continue;
      }

      // Where clauses (lines starting with "where")
      if (line.toLowerCase().startsWith('where')) {
        flushList();
        elements.push(
          <p key={`where-${i}`} className="text-muted-foreground text-sm mt-2 italic">
            {line}
          </p>
        );
        continue;
      }

      // Regular paragraphs
      flushList();
      elements.push(
        <p key={`p-${i}`} className="text-foreground leading-relaxed my-3">
          {formatInlineText(line)}
        </p>
      );
    }

    flushList();
    return elements;
  };

  return (
    <div className={cn("notes-content", className)}>
      {parseContent(content)}
    </div>
  );
};

export default EnhancedNotesRenderer;
