import { cn } from '@/lib/utils';

interface Annotation {
  text: string;
  position?: 'left' | 'right' | 'top' | 'bottom';
  arrow?: boolean;
}

interface FormulaBox {
  formula: string;
  description?: string;
  highlight?: boolean;
}

interface VisualExampleProps {
  title: string;
  mainFormula?: string;
  formulaBoxes?: FormulaBox[];
  annotations?: Annotation[];
  explanation?: string;
  className?: string;
}

const VisualExample = ({
  title,
  mainFormula,
  formulaBoxes = [],
  annotations = [],
  explanation,
  className
}: VisualExampleProps) => {
  return (
    <div className={cn("visual-example bg-card border-2 border-border rounded-xl p-6 my-6", className)}>
      {/* Title Box */}
      <div className="visual-example-title bg-muted border-2 border-foreground px-6 py-3 inline-block rounded-lg mb-6">
        <h3 className="text-xl font-bold text-foreground uppercase tracking-wide">{title}</h3>
      </div>

      {/* Main Formula */}
      {mainFormula && (
        <div className="visual-example-formula text-center my-8">
          <div className="text-2xl md:text-3xl font-serif text-foreground">
            {mainFormula}
          </div>
        </div>
      )}

      {/* Annotations and Formula Boxes Container */}
      <div className="visual-example-content relative mt-6">
        {/* Formula Boxes with Annotations */}
        {formulaBoxes.length > 0 && (
          <div className="space-y-4">
            {formulaBoxes.map((box, index) => (
              <div key={index} className="flex items-start gap-4">
                {/* Arrow indicator */}
                <div className="flex items-center gap-2 text-muted-foreground">
                  <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    className="text-primary"
                  >
                    <path 
                      d="M7 17L17 7M17 7H7M17 7V17" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                {/* Formula box */}
                <div 
                  className={cn(
                    "flex-1 rounded-lg border-2 px-4 py-3 transition-all",
                    box.highlight 
                      ? "border-primary bg-primary/10 shadow-md" 
                      : "border-border bg-muted/50"
                  )}
                >
                  <div className="font-mono text-lg text-foreground">
                    {box.formula}
                  </div>
                  {box.description && (
                    <div className="text-sm text-muted-foreground mt-1 italic">
                      {box.description}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Standalone Annotations */}
        {annotations.length > 0 && (
          <div className="mt-6 space-y-3">
            {annotations.map((annotation, index) => (
              <div 
                key={index} 
                className={cn(
                  "annotation-box relative",
                  "bg-sky-100 dark:bg-sky-900/30 border-2 border-sky-400 dark:border-sky-600",
                  "rounded-lg px-4 py-3 shadow-sm",
                  annotation.position === 'right' && "ml-auto max-w-[80%]",
                  annotation.position === 'left' && "mr-auto max-w-[80%]"
                )}
              >
                {/* Arrow connector */}
                {annotation.arrow && (
                  <div className="absolute -top-4 left-6">
                    <svg width="20" height="16" viewBox="0 0 20 16" className="text-sky-400 dark:text-sky-600">
                      <path d="M10 0 L20 16 L0 16 Z" fill="currentColor" />
                    </svg>
                  </div>
                )}
                <p className="text-sky-800 dark:text-sky-200 font-medium uppercase tracking-wide text-sm">
                  {annotation.text}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Explanation */}
      {explanation && (
        <div className="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 rounded-r-lg">
          <p className="text-amber-800 dark:text-amber-200 text-sm leading-relaxed">
            {explanation}
          </p>
        </div>
      )}
    </div>
  );
};

export default VisualExample;
