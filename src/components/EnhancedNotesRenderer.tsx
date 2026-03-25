import { cn } from '@/lib/utils';

interface EnhancedNotesRendererProps {
  content: string;
  className?: string;
}

/**
 * Enhanced Notes Renderer
 * Parses structured content and renders it with proper math notation and clean formatting.
 */
const EnhancedNotesRenderer = ({ content, className }: EnhancedNotesRendererProps) => {
  
  const formatMathText = (text: string): string => {
    // Properly render common math expressions
    return text
      // Superscripts: x^2 → x²  x^3 → x³  x^n → xⁿ
      .replace(/\^2(?![0-9])/g, '²')
      .replace(/\^3(?![0-9])/g, '³')
      .replace(/\^n/g, 'ⁿ')
      .replace(/\^0/g, '⁰')
      .replace(/\^1(?![0-9])/g, '¹')
      .replace(/\^4/g, '⁴')
      .replace(/\^5/g, '⁵')
      .replace(/\^6/g, '⁶')
      .replace(/\^7/g, '⁷')
      .replace(/\^8/g, '⁸')
      .replace(/\^9/g, '⁹')
      // Common math symbols
      .replace(/\bsqrt\b/gi, '√')
      .replace(/\binfinity\b/gi, '∞')
      .replace(/\bpi\b/g, 'π')
      .replace(/\btheta\b/gi, 'θ')
      .replace(/\bdelta\b/gi, 'Δ')
      .replace(/\bsigma\b/gi, 'Σ')
      .replace(/\balpha\b/gi, 'α')
      .replace(/\bbeta\b/gi, 'β')
      .replace(/\bgamma\b/gi, 'γ')
      .replace(/\blambda\b/gi, 'λ')
      .replace(/\bmu\b/gi, 'μ')
      .replace(/\bomega\b/gi, 'ω')
      .replace(/\bepsilon\b/gi, 'ε')
      // Arrows
      .replace(/->/g, '→')
      .replace(/<-/g, '←')
      .replace(/=>/g, '⇒')
      // Comparison
      .replace(/!=/g, '≠')
      .replace(/<=/g, '≤')
      .replace(/>=/g, '≥')
      .replace(/~=/g, '≈');
  };

  const parseContent = (text: string) => {
    const lines = text.split('\n');
    const elements: JSX.Element[] = [];
    let currentList: string[] = [];
    let listKey = 0;

    const flushList = () => {
      if (currentList.length > 0) {
        elements.push(
          <ul key={`list-${listKey++}`} className="space-y-2.5 my-4 pl-1">
            {currentList.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-foreground/90">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                <span className="leading-relaxed">{renderInline(item)}</span>
              </li>
            ))}
          </ul>
        );
        currentList = [];
      }
    };

    const renderInline = (text: string): JSX.Element => {
      const processed = formatMathText(text);
      // Split on bold markers **text**
      const parts = processed.split(/(\*\*[^*]+\*\*)/g);
      return (
        <>
          {parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
            }
            // Detect inline code/formulas between backticks
            const codeParts = part.split(/(`[^`]+`)/g);
            if (codeParts.length > 1) {
              return (
                <span key={i}>
                  {codeParts.map((cp, j) => {
                    if (cp.startsWith('`') && cp.endsWith('`')) {
                      return (
                        <code key={j} className="px-1.5 py-0.5 rounded bg-primary/10 text-primary font-mono text-[0.9em]">
                          {cp.slice(1, -1)}
                        </code>
                      );
                    }
                    return <span key={j}>{cp}</span>;
                  })}
                </span>
              );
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

      // Main headings ## or ###
      if (line.startsWith('## ') || line.startsWith('### ')) {
        flushList();
        const level = line.startsWith('### ') ? 3 : 2;
        const headingText = line.replace(/^#{2,3}\s+/, '');
        elements.push(
          <h2 
            key={`h-${i}`} 
            className={cn(
              "font-bold text-foreground mt-8 mb-3 first:mt-0 border-b border-border/50 pb-2",
              level === 2 ? "text-xl" : "text-lg"
            )}
          >
            {formatMathText(headingText)}
          </h2>
        );
        continue;
      }

      // Bold section headers **HEADER**
      if (line.startsWith('**') && line.endsWith('**') && !line.slice(2, -2).includes('**')) {
        flushList();
        elements.push(
          <h3 key={`sh-${i}`} className="text-lg font-bold text-foreground mt-6 mb-2 flex items-center gap-2">
            <span className="w-1 h-5 bg-primary rounded-full" />
            {formatMathText(line.slice(2, -2))}
          </h3>
        );
        continue;
      }

      // Formula/equation blocks (lines with = and math-like content)
      if (
        (line.includes('=') && (line.includes('∫') || line.includes('Σ') || line.includes('→') || 
        line.includes('lim') || line.includes('dx') || line.includes('dy') ||
        /^[A-Z][a-z]?\s*=/.test(line) || /^[a-z]\s*=/.test(line) || /\w+\(\w+\)\s*=/.test(line))) ||
        line.startsWith('lim(') || line.startsWith('∫') || line.startsWith('Σ') || line.startsWith('d/dx')
      ) {
        flushList();
        elements.push(
          <div key={`formula-${i}`} className="my-4 px-5 py-4 bg-muted/60 rounded-xl border border-border/60 font-mono text-center">
            <span className="text-base text-foreground tracking-wide">{formatMathText(line)}</span>
          </div>
        );
        continue;
      }

      // "Where" clauses
      if (line.toLowerCase().startsWith('where ') || line.toLowerCase() === 'where:') {
        flushList();
        elements.push(
          <p key={`where-${i}`} className="text-muted-foreground text-sm mt-1 mb-3 italic pl-5 border-l-2 border-muted">
            {formatMathText(line)}
          </p>
        );
        continue;
      }

      // Numbered items (1. 2. 3.)
      if (/^\d+\.\s/.test(line)) {
        flushList();
        const itemText = line.replace(/^\d+\.\s*/, '');
        const num = line.match(/^(\d+)\./)?.[1];
        elements.push(
          <div key={`num-${i}`} className="flex items-start gap-3 my-2">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold shrink-0 mt-0.5">
              {num}
            </span>
            <span className="leading-relaxed text-foreground/90">{renderInline(itemText)}</span>
          </div>
        );
        continue;
      }

      // Bullet points
      if (line.startsWith('•') || line.startsWith('-') || line.startsWith('*')) {
        const itemText = line.replace(/^[•\-\*]\s*/, '');
        currentList.push(itemText);
        continue;
      }

      // Regular paragraphs
      flushList();
      elements.push(
        <p key={`p-${i}`} className="text-foreground/90 leading-[1.8] my-3 text-[0.95rem]">
          {renderInline(line)}
        </p>
      );
    }

    flushList();
    return elements;
  };

  return (
    <div className={cn("notes-content max-w-none", className)}>
      {parseContent(content)}
    </div>
  );
};

export default EnhancedNotesRenderer;
