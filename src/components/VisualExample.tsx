import { Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Zap, Eye } from 'lucide-react';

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
  image?: string;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { 
    opacity: 1, x: 0,
    transition: { duration: 0.4, ease: "easeOut" as const }
  }
};

const VisualExample = ({
  title,
  mainFormula,
  formulaBoxes = [],
  annotations = [],
  explanation,
  className,
  image
}: VisualExampleProps) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "visual-example relative overflow-hidden bg-card border-2 border-border rounded-2xl p-6 my-6 group",
        "hover:border-primary/30 hover:shadow-lg transition-all duration-500",
        className
      )}
    >
      {/* Decorative gradient corner */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Title Box */}
      <motion.div 
        initial={{ opacity: 0, x: -15 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="flex items-center gap-3 mb-6"
      >
        <motion.div 
          whileHover={{ rotate: 15, scale: 1.1 }}
          className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shrink-0"
        >
          <Eye className="h-5 w-5 text-white" />
        </motion.div>
        <div>
          <h3 className="text-lg font-bold text-foreground tracking-tight">{title}</h3>
          <p className="text-xs text-muted-foreground">Visual Breakdown</p>
        </div>
      </motion.div>

      {/* Optional Image */}
      {image && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-xl overflow-hidden mb-6 aspect-video"
        >
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </motion.div>
      )}

      {/* Main Formula */}
      {mainFormula && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1, type: "spring", stiffness: 200 }}
          className="text-center my-8 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5 rounded-xl blur-sm" />
          <div className="relative px-6 py-5 bg-card/80 backdrop-blur-sm rounded-xl border border-border/60">
            <motion.div 
              className="text-2xl md:text-3xl font-semibold text-foreground"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              {mainFormula}
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Formula Boxes with Stagger */}
      {formulaBoxes.length > 0 && (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-3"
        >
          {formulaBoxes.map((box, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              whileHover={{ x: 6, transition: { duration: 0.2 } }}
              className="flex items-start gap-4 group/item"
            >
              {/* Animated indicator */}
              <motion.div 
                className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10 text-primary shrink-0 mt-1"
                whileHover={{ scale: 1.2, rotate: 90 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Zap className="h-4 w-4" />
              </motion.div>

              {/* Formula box */}
              <div 
                className={cn(
                  "flex-1 rounded-xl border-2 px-5 py-4 transition-all duration-300",
                  box.highlight 
                    ? "border-primary bg-primary/5 shadow-md shadow-primary/10" 
                    : "border-border bg-muted/30 group-hover/item:border-primary/40 group-hover/item:bg-primary/5"
                )}
              >
                <div className="font-mono text-base md:text-lg text-foreground leading-relaxed">
                  {box.formula}
                </div>
                {box.description && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-muted-foreground mt-2 italic border-t border-border/40 pt-2"
                  >
                    {box.description}
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Annotations */}
      {annotations.length > 0 && (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-6 space-y-3"
        >
          {annotations.map((annotation, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              className={cn(
                "relative rounded-xl px-5 py-4 shadow-sm transition-all duration-300",
                "bg-primary/10 dark:bg-primary/20 border border-primary/20 dark:border-primary/50",
                "hover:shadow-md hover:border-primary/20 dark:hover:border-primary",
                annotation.position === 'right' && "ml-auto max-w-[80%]",
                annotation.position === 'left' && "mr-auto max-w-[80%]"
              )}
            >
              {annotation.arrow && (
                <div className="absolute -top-3 left-6">
                  <svg width="16" height="12" viewBox="0 0 16 12" className="text-primary dark:text-primary/50">
                    <path d="M8 0 L16 12 L0 12 Z" fill="currentColor" />
                  </svg>
                </div>
              )}
              <p className="text-primary dark:text-primary font-medium text-sm leading-relaxed">
                {annotation.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Explanation */}
      {explanation && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-6 p-5 bg-accent/5 border border-accent/20 rounded-xl"
        >
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center shrink-0 mt-0.5">
              <Lightbulb className="h-3.5 w-3.5 text-accent-foreground" />
            </div>
            <p className="text-sm text-foreground/85 leading-relaxed">
              {explanation}
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default VisualExample;
