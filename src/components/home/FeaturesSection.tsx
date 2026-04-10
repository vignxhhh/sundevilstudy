import { motion } from 'framer-motion';
import { BookOpen, Brain, Volume2, Target, CheckCircle, Cpu, LineChart, Shield } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Detailed Notes',
    description: 'Comprehensive course notes with visual diagrams, formulas, and exam tips aligned to ASU syllabi',
    color: 'bg-primary/10 text-primary',
    glow: 'group-hover:shadow-[0_0_30px_-8px_hsl(var(--primary)/0.3)]',
  },
  {
    icon: Brain,
    title: 'Smart Flashcards',
    description: 'SM-2 spaced repetition algorithm adapts to your mastery level for optimal retention',
    color: 'bg-accent/20 text-accent-foreground',
    glow: 'group-hover:shadow-[0_0_30px_-8px_hsl(var(--accent)/0.3)]',
  },
  {
    icon: Volume2,
    title: 'Audio Revision',
    description: 'AI-powered voice lectures for studying while commuting, exercising, or relaxing',
    color: 'bg-success/10 text-success',
    glow: 'group-hover:shadow-[0_0_30px_-8px_hsl(var(--success)/0.3)]',
  },
  {
    icon: Target,
    title: 'Practice Tests',
    description: 'Exam-style questions with instant feedback, explanations, and score tracking',
    color: 'bg-warning/10 text-warning',
    glow: 'group-hover:shadow-[0_0_30px_-8px_hsl(var(--warning)/0.3)]',
  },
  {
    icon: Cpu,
    title: 'Interactive Simulators',
    description: 'Physics, circuit, and math visualizers to build deep conceptual understanding',
    color: 'bg-primary/10 text-primary',
    glow: 'group-hover:shadow-[0_0_30px_-8px_hsl(var(--primary)/0.3)]',
  },
  {
    icon: LineChart,
    title: 'Progress Tracking',
    description: 'XP, streaks, achievements, and study analytics to keep you motivated',
    color: 'bg-success/10 text-success',
    glow: 'group-hover:shadow-[0_0_30px_-8px_hsl(var(--success)/0.3)]',
  },
];

const benefits = [
  'Aligned with official ASU course syllabi',
  'Study modes for every learning style',
  'Track your progress and streaks',
  'Access from any device, anytime',
  'No account required to start',
  'Regular content updates',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.95 },
  visible: { 
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const }
  }
};

export default function FeaturesSection() {
  return (
    <section className="section bg-secondary/30 relative overflow-hidden">
      {/* Subtle mesh gradient backdrop */}
      <div className="absolute inset-0 mesh-gradient opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4 border border-primary/15">
            <Shield className="h-4 w-4" />
            Built for Sun Devils
          </div>
          <h2 className="section-title">Everything You Need to Succeed</h2>
          <p className="section-subtitle">
            A complete study toolkit designed specifically for ASU engineering students
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto mb-16"
        >
          {features.map((feature) => (
            <motion.div 
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className={`feature-card group cursor-default card-shine glow-border ${feature.glow}`}
            >
              <motion.div 
                className={`feature-icon ${feature.color}`}
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <feature.icon className="h-7 w-7" />
              </motion.div>
              <h3 className="text-xl font-bold mb-2 transition-colors group-hover:text-primary">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed transition-colors group-hover:text-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Benefits List */}
        <div className="max-w-4xl mx-auto">
          <motion.h3 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl font-bold text-center mb-8"
          >
            What students get
          </motion.h3>
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {benefits.map((benefit) => (
              <motion.div 
                key={benefit}
                variants={itemVariants}
                whileHover={{ scale: 1.03, x: 5 }}
                className="flex items-center gap-3 p-4 rounded-xl glass-card transition-all duration-300 hover:border-primary/50 cursor-default"
              >
                <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center shrink-0">
                  <CheckCircle className="h-4 w-4 text-success" />
                </div>
                <span className="text-sm font-medium">{benefit}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
