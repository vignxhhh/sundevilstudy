import { motion } from 'framer-motion';
import { Layers, BookOpen, CheckCircle, ArrowRight, ArrowDown } from 'lucide-react';

const steps = [
  {
    step: 1,
    title: 'Choose Course',
    description: 'Browse 9 subjects and 30+ courses matched to your ASU classes',
    icon: Layers,
    color: 'bg-primary/10 text-primary',
  },
  {
    step: 2,
    title: 'Pick Lesson',
    description: 'Select any chapter or topic and start learning with rich, visual notes',
    icon: BookOpen,
    color: 'bg-accent/20 text-accent-foreground',
  },
  {
    step: 3,
    title: 'Practice & Master',
    description: 'Test yourself with flashcards, quizzes, and track your progress over time',
    icon: CheckCircle,
    color: 'bg-success/10 text-success',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.9 },
  visible: { 
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const }
  }
};

export default function OnboardingSection() {
  return (
    <section className="section bg-secondary/20">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-header"
        >
          <h2 className="section-title">Get Started in Seconds</h2>
          <p className="section-subtitle">
            Three simple steps to ace your next exam
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid md:grid-cols-3 gap-8 relative"
          >
            {/* Connecting line for desktop */}
            <div className="hidden md:block absolute top-14 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-primary via-accent to-success z-0" />
            
            {steps.map((step, index) => (
              <motion.div 
                key={step.step} 
                variants={itemVariants}
                className="relative z-10"
              >
                <motion.div 
                  className="flex flex-col items-center text-center group cursor-default"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Step icon */}
                  <div className="relative mb-6">
                    <motion.div 
                      className={`w-24 h-24 rounded-3xl ${step.color} flex items-center justify-center shadow-lg transition-all duration-300 group-hover:shadow-xl`}
                      whileHover={{ scale: 1.1, rotate: 3 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      <step.icon className="h-12 w-12" />
                    </motion.div>
                    <motion.div 
                      className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-card border-2 border-primary flex items-center justify-center text-base font-bold text-primary shadow-md"
                      whileHover={{ scale: 1.3, backgroundColor: "hsl(var(--primary))", color: "white" }}
                    >
                      {step.step}
                    </motion.div>
                  </div>
                  
                  <h3 className="font-bold text-xl mb-3 transition-colors group-hover:text-primary">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-[240px]">{step.description}</p>
                </motion.div>
                
                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-6">
                    <motion.div
                      animate={{ y: [0, 8, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ArrowDown className="h-6 w-6 text-primary" />
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
