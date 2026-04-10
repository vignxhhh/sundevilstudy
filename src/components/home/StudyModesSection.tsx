import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, BookOpen, FileText, Volume2, ArrowRight } from 'lucide-react';

const studyModes = [
  {
    id: 'cram',
    title: 'Flashcards',
    subtitle: 'Quick Review',
    icon: Brain,
    gradient: 'from-primary to-primary/70',
    bgGlow: 'bg-primary/8',
    description: 'SM-2 powered spaced repetition flashcards that adapt to your learning pace',
    href: '/study/math/cram',
    stat: '500+ cards',
  },
  {
    id: 'deep-dive',
    title: 'Notes',
    subtitle: 'Deep Dive',
    icon: BookOpen,
    gradient: 'from-accent to-accent/70',
    bgGlow: 'bg-accent/8',
    description: 'In-depth lessons with visual diagrams, formulas, and worked examples',
    href: '/subject/math',
    stat: '30+ courses',
  },
  {
    id: 'exam-review',
    title: 'Practice',
    subtitle: 'Quizzes',
    icon: FileText,
    gradient: 'from-success to-success/70',
    bgGlow: 'bg-success/8',
    description: 'Timed practice tests with detailed step-by-step explanations',
    href: '/practice-tests/mat-265',
    stat: 'Instant feedback',
  },
  {
    id: 'audio-notes',
    title: 'Audio',
    subtitle: 'Listen & Learn',
    icon: Volume2,
    gradient: 'from-primary/80 to-accent/80',
    bgGlow: 'bg-primary/5',
    description: 'AI-powered voice revision lectures for studying on the go',
    href: '/study/math/audio-notes',
    stat: 'Any lesson',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { 
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const }
  }
};

export default function StudyModesSection() {
  return (
    <section className="section">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2 className="section-title">Study Your Way</h2>
          <p className="section-subtitle">
            Choose how you want to learn — visual, audio, or test-based
          </p>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto"
        >
          {studyModes.map((mode) => (
            <motion.div key={mode.id} variants={itemVariants}>
              <Link
                to={mode.href}
                className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all duration-500 hover:border-primary/30 hover:shadow-xl focus-ring block h-full glow-border card-shine"
              >
                {/* Background glow */}
                <div className={`absolute inset-0 ${mode.bgGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                <div className="relative z-10">
                  <motion.div 
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${mode.gradient} flex items-center justify-center mb-5 shadow-lg`}
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 200 }}
                  >
                    <mode.icon className="h-8 w-8 text-white" />
                  </motion.div>
                  <h3 className="font-bold text-xl mb-1 group-hover:text-primary transition-colors">{mode.title}</h3>
                  <p className="text-sm text-primary font-semibold mb-3">{mode.subtitle}</p>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{mode.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center text-xs font-medium px-3 py-1 rounded-full bg-secondary text-muted-foreground">
                      {mode.stat}
                    </span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
