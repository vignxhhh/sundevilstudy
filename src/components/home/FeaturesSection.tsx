import { motion } from 'framer-motion';
import { BookOpen, Brain, Volume2, Target, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Detailed Notes',
    description: 'Comprehensive course notes with visual diagrams aligned to ASU syllabi',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Brain,
    title: 'Smart Flashcards',
    description: 'Interactive flashcards with spaced repetition and mastery tracking',
    color: 'bg-accent/20 text-accent-foreground',
  },
  {
    icon: Volume2,
    title: 'Audio Revision',
    description: 'AI-powered voice lectures for studying on the go',
    color: 'bg-success/10 text-success',
  },
  {
    icon: Target,
    title: 'Practice Tests',
    description: 'Exam-style questions with instant feedback and explanations',
    color: 'bg-warning/10 text-warning',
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
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut" as const
    }
  }
};

export default function FeaturesSection() {
  return (
    <section className="section bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-header"
        >
          <h2 className="section-title">Everything You Need to Succeed</h2>
          <p className="section-subtitle">
            Complete study toolkit designed for ASU Sun Devils
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto mb-16"
        >
          {features.map((feature) => (
            <motion.div 
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="feature-card group cursor-pointer"
            >
              <motion.div 
                className={`feature-icon ${feature.color}`}
                whileHover={{ scale: 1.1, rotate: 3 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <feature.icon className="h-7 w-7" />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2 transition-colors group-hover:text-primary">{feature.title}</h3>
              <p className="text-muted-foreground text-sm transition-colors group-hover:text-foreground">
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
            className="text-xl font-semibold text-center mb-8"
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
                whileHover={{ scale: 1.02, x: 5 }}
                className="flex items-center gap-3 p-3 rounded-lg bg-card border transition-all duration-300 hover:border-primary/50 hover:shadow-md cursor-default"
              >
                <CheckCircle className="h-5 w-5 text-success shrink-0" />
                <span className="text-sm font-medium">{benefit}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}