import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { AlertTriangle, Lightbulb, CheckCircle2, BookOpen, Calculator } from 'lucide-react';

interface EnhancedNotesRendererProps {
  content: string;
  className?: string;
}

const SUPERSCRIPTS: Record<string, string> = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  'n': 'ⁿ', 'i': 'ⁱ', 'x': 'ˣ', 'y': 'ʸ',
};

const SUBSCRIPTS: Record<string, string> = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  'n': 'ₙ', 'i': 'ᵢ', 'x': 'ₓ',
};

const GREEK: Record<string, string> = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'Δ', epsilon: 'ε',
  zeta: 'ζ', eta: 'η', theta: 'θ', iota: 'ι', kappa: 'κ',
  lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π',
  rho: 'ρ', sigma: 'Σ', tau: 'τ', upsilon: 'υ', phi: 'φ',
  chi: 'χ', psi: 'ψ', omega: 'ω',
};

const formatMathText = (text: string): string => {
  let result = text;
  result = result.replace(/\^{([^}]+)}/g, (_, g) =>
    [...g].map(c => SUPERSCRIPTS[c] || c).join('')
  );
  result = result.replace(/\^([0-9nixya-z])/gi, (_, c) => SUPERSCRIPTS[c.toLowerCase()] || `^${c}`);
  result = result.replace(/_{([^}]+)}/g, (_, g) =>
    [...g].map(c => SUBSCRIPTS[c] || c).join('')
  );
  result = result.replace(/_([0-9nix])/gi, (_, c) => SUBSCRIPTS[c.toLowerCase()] || `_${c}`);
  Object.entries(GREEK).forEach(([word, sym]) => {
    result = result.replace(new RegExp(`\\b${word}\\b`, 'gi'), sym);
  });
  result = result
    .replace(/\bsqrt\b/gi, '√')
    .replace(/\binfinity\b/gi, '∞')
    .replace(/\bpartial\b/gi, '∂')
    .replace(/\bnabla\b/gi, '∇')
    .replace(/\bintegral\b/gi, '∫')
    .replace(/\bprod\b/gi, '∏')
    .replace(/\bforall\b/gi, '∀')
    .replace(/\bexists\b/gi, '∃')
    .replace(/\bin\b/g, '∈')
    .replace(/->/g, '→')
    .replace(/<-/g, '←')
    .replace(/=>/g, '⇒')
    .replace(/<=>/g, '⇔')
    .replace(/!=/g, '≠')
    .replace(/<=/g, '≤')
    .replace(/>=/g, '≥')
    .replace(/~=/g, '≈')
    .replace(/\+-/g, '±')
    .replace(/\.\.\./g, '…');
  return result;
};

type BlockType = 'heading' | 'subheading' | 'formula' | 'where' | 'numbered' | 'bullet' | 'tip' | 'warning' | 'example' | 'definition' | 'note' | 'paragraph';

interface Block {
  type: BlockType;
  content: string;
  level?: number;
  items?: string[];
  num?: string;
}

const blockAnimation = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" as const } }
};

const EnhancedNotesRenderer = ({ content, className }: EnhancedNotesRendererProps) => {

  const renderInline = (text: string): JSX.Element => {
    const processed = formatMathText(text);
    const parts = processed.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return (
      <>
        {parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={i} className="font-semibold text-foreground">{part.slice(2, -2)}</strong>;
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code key={i} className="px-1.5 py-0.5 rounded-md bg-primary/8 text-primary font-mono text-[0.88em] border border-primary/10">
                {part.slice(1, -1)}
              </code>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </>
    );
  };

  const parseBlocks = (text: string): Block[] => {
    const lines = text.split('\n');
    const blocks: Block[] = [];
    let i = 0;

    while (i < lines.length) {
      const line = lines[i].trim();
      if (!line) { i++; continue; }

      if (/^>\s*(TIP|WARNING|NOTE|EXAMPLE|DEFINITION):?\s*/i.test(line)) {
        const match = line.match(/^>\s*(TIP|WARNING|NOTE|EXAMPLE|DEFINITION):?\s*(.*)/i)!;
        const type = match[1].toLowerCase() as BlockType;
        const items: string[] = [match[2]];
        i++;
        while (i < lines.length && lines[i].trim().startsWith('>')) {
          items.push(lines[i].trim().replace(/^>\s*/, ''));
          i++;
        }
        blocks.push({ type: type === 'note' ? 'tip' : type, content: items.join('\n') });
        continue;
      }

      if (line.startsWith('### ')) { blocks.push({ type: 'subheading', content: line.slice(4) }); i++; continue; }
      if (line.startsWith('## ')) { blocks.push({ type: 'heading', content: line.slice(3) }); i++; continue; }
      if (line.startsWith('**') && line.endsWith('**') && !line.slice(2, -2).includes('**')) {
        blocks.push({ type: 'subheading', content: line.slice(2, -2) }); i++; continue;
      }

      if (isFormula(line)) {
        const formulaLines = [line];
        i++;
        while (i < lines.length) {
          const next = lines[i].trim();
          if (!next) break;
          if (next.toLowerCase().startsWith('where') || isFormula(next)) { formulaLines.push(next); i++; }
          else break;
        }
        blocks.push({ type: 'formula', content: formulaLines.join('\n') });
        continue;
      }

      if (/^where\b/i.test(line)) { blocks.push({ type: 'where', content: line }); i++; continue; }

      if (/^\d+\.\s/.test(line)) {
        const items: { num: string; text: string }[] = [];
        while (i < lines.length && /^\d+\.\s/.test(lines[i].trim())) {
          const l = lines[i].trim();
          const m = l.match(/^(\d+)\.\s*(.*)/)!;
          items.push({ num: m[1], text: m[2] });
          i++;
        }
        items.forEach(item => blocks.push({ type: 'numbered', content: item.text, num: item.num }));
        continue;
      }

      if (/^[•\-\*]\s/.test(line)) {
        const items: string[] = [];
        while (i < lines.length && /^[•\-\*]\s/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^[•\-\*]\s*/, ''));
          i++;
        }
        blocks.push({ type: 'bullet', content: '', items });
        continue;
      }

      blocks.push({ type: 'paragraph', content: line });
      i++;
    }
    return blocks;
  };

  const isFormula = (line: string): boolean => {
    return (
      (line.includes('=') && (/[∫Σ→←∂∇]/.test(line) || /\b(lim|dx|dy|dt|sin|cos|tan|log|ln)\b/.test(line) ||
        /^[A-Za-z_]\s*[=(]/.test(line) || /\w+\(\w+\)\s*=/.test(line))) ||
      /^(lim|∫|Σ|d\/d[xyz])/.test(line) ||
      /^[A-Z]\s*=\s*.+/.test(line)
    );
  };

  const renderBlock = (block: Block, idx: number) => {
    switch (block.type) {
      case 'heading':
        return (
          <motion.h2 
            key={idx} 
            variants={blockAnimation}
            className="text-xl font-bold text-foreground mt-10 mb-4 first:mt-0 flex items-center gap-3 border-b border-border/50 pb-3"
          >
            <div className="w-1.5 h-7 rounded-full bg-gradient-to-b from-primary to-accent shrink-0" />
            {formatMathText(block.content)}
          </motion.h2>
        );

      case 'subheading':
        return (
          <motion.h3 
            key={idx} 
            variants={blockAnimation}
            className="text-lg font-semibold text-foreground mt-8 mb-3 flex items-center gap-2.5"
          >
            <span className="w-1 h-5 bg-primary/60 rounded-full" />
            {formatMathText(block.content)}
          </motion.h3>
        );

      case 'formula':
        return (
          <motion.div 
            key={idx} 
            variants={blockAnimation}
            whileHover={{ scale: 1.01 }}
            className="my-5 relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            <div className="relative px-6 py-5 bg-card rounded-xl border border-border/60 shadow-sm group-hover:shadow-md group-hover:border-primary/20 transition-all duration-300">
              <div className="absolute top-3 right-3">
                <Calculator className="h-3.5 w-3.5 text-muted-foreground/40 group-hover:text-primary/40 transition-colors" />
              </div>
              {block.content.split('\n').map((line, i) => {
                if (/^where\b/i.test(line.trim())) {
                  return (
                    <p key={i} className="text-sm text-muted-foreground mt-3 pt-3 border-t border-border/40 italic">
                      {formatMathText(line)}
                    </p>
                  );
                }
                return (
                  <div key={i} className="font-mono text-center text-base md:text-lg tracking-wide text-foreground py-1">
                    {formatMathText(line)}
                  </div>
                );
              })}
            </div>
          </motion.div>
        );

      case 'where':
        return (
          <motion.p key={idx} variants={blockAnimation} className="text-sm text-muted-foreground mt-1 mb-4 italic pl-6 border-l-2 border-primary/20">
            {renderInline(block.content)}
          </motion.p>
        );

      case 'numbered':
        return (
          <motion.div 
            key={idx} 
            variants={blockAnimation}
            whileHover={{ x: 4 }}
            transition={{ duration: 0.15 }}
            className="flex items-start gap-3 my-2.5 group"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-primary/10 text-primary text-xs font-bold shrink-0 mt-0.5 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
              {block.num}
            </span>
            <span className="leading-relaxed text-foreground/90 pt-0.5">{renderInline(block.content)}</span>
          </motion.div>
        );

      case 'bullet':
        return (
          <motion.ul key={idx} variants={blockAnimation} className="space-y-2.5 my-4 pl-1">
            {block.items!.map((item, i) => (
              <motion.li 
                key={i} 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.3 }}
                className="flex items-start gap-3 text-foreground/90 group"
              >
                <span className="inline-block w-2 h-2 rounded-full bg-primary/50 mt-2 shrink-0 group-hover:bg-primary group-hover:scale-125 transition-all duration-200" />
                <span className="leading-relaxed">{renderInline(item)}</span>
              </motion.li>
            ))}
          </motion.ul>
        );

      case 'tip':
        return (
          <motion.div 
            key={idx} 
            variants={blockAnimation}
            whileHover={{ scale: 1.01 }}
            className="my-5 p-5 rounded-xl border-l-4 border-accent bg-accent/5 hover:bg-accent/8 transition-colors duration-300"
          >
            <div className="flex items-center gap-2 font-semibold text-sm mb-2 text-accent-foreground">
              <Lightbulb className="h-4 w-4 text-accent" />
              Tip
            </div>
            <p className="text-sm text-foreground/85 leading-relaxed">{renderInline(block.content)}</p>
          </motion.div>
        );

      case 'warning':
        return (
          <motion.div 
            key={idx} 
            variants={blockAnimation}
            whileHover={{ scale: 1.01 }}
            className="my-5 p-5 rounded-xl border-l-4 border-destructive bg-destructive/5 hover:bg-destructive/8 transition-colors duration-300"
          >
            <div className="flex items-center gap-2 font-semibold text-sm mb-2 text-destructive">
              <AlertTriangle className="h-4 w-4" />
              Common Mistake
            </div>
            <p className="text-sm text-foreground/85 leading-relaxed">{renderInline(block.content)}</p>
          </motion.div>
        );

      case 'example':
        return (
          <motion.div 
            key={idx} 
            variants={blockAnimation}
            whileHover={{ scale: 1.01 }}
            className="my-5 p-5 rounded-xl border border-success/30 bg-success/5 hover:bg-success/8 transition-colors duration-300"
          >
            <div className="flex items-center gap-2 font-semibold text-sm mb-2 text-success">
              <CheckCircle2 className="h-4 w-4" />
              Worked Example
            </div>
            <p className="text-sm text-foreground/85 leading-relaxed">{renderInline(block.content)}</p>
          </motion.div>
        );

      case 'definition':
        return (
          <motion.div 
            key={idx} 
            variants={blockAnimation}
            whileHover={{ scale: 1.01 }}
            className="my-5 p-5 rounded-xl border border-primary/20 bg-primary/5 hover:bg-primary/8 transition-colors duration-300"
          >
            <div className="flex items-center gap-2 font-semibold text-sm mb-2 text-primary">
              <BookOpen className="h-4 w-4" />
              Definition
            </div>
            <p className="text-sm text-foreground/85 leading-relaxed">{renderInline(block.content)}</p>
          </motion.div>
        );

      case 'paragraph':
      default:
        return (
          <motion.p 
            key={idx} 
            variants={blockAnimation}
            className="text-foreground/90 leading-[1.85] my-3 text-[0.95rem]"
          >
            {renderInline(block.content)}
          </motion.p>
        );
    }
  };

  const blocks = parseBlocks(content);

  return (
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-20px" }}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.04 } }
      }}
      className={cn("notes-content max-w-none", className)}
    >
      {blocks.map((block, idx) => renderBlock(block, idx))}
    </motion.div>
  );
};

export default EnhancedNotesRenderer;
