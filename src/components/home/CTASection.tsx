import { GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ChevronRight, Sparkles, Zap } from 'lucide-react';

interface CTASectionProps {
  onStartLearning: () => void;
}

export default function CTASection({ onStartLearning }: CTASectionProps) {
  return (
    <section className="section">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center relative overflow-hidden rounded-3xl p-12 md:p-20 group noise-overlay"
        >
          {/* Gradient background */}
          <div className="absolute inset-0 gradient-bg opacity-95 transition-opacity duration-500 group-hover:opacity-100" />
          
          {/* Animated mesh */}
          <motion.div 
            className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"
            animate={{ scale: [1, 1.4, 1], opacity: [0.1, 0.2, 0.1], x: [0, 30, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div 
            className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 10, repeat: Infinity, delay: 3 }}
          />
          {/* Floating geometric shapes */}
          <motion.div
            className="absolute top-10 right-16 w-12 h-12 border-2 border-white/15 rounded-lg"
            animate={{ rotate: 360, scale: [1, 1.2, 1] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute bottom-12 left-12 w-8 h-8 border-2 border-white/10 rounded-full"
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          
          <div className="relative z-10">
            <motion.div 
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/20 text-white text-sm font-semibold mb-8 border border-white/20 backdrop-blur-sm"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.3)" }}
            >
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span>Ready to ace your exams?</span>
            </motion.div>
            
            <motion.div 
              className="text-7xl mb-8 cursor-default"
              animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <GraduationCap className="h-16 w-16 mx-auto" />
            </motion.div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-5 text-white leading-tight">
              Join Sun Devils Using
              <br />
              SunDevilStudy
            </h2>
            
            <p className="text-white/90 text-lg md:text-xl mb-10 max-w-xl mx-auto leading-relaxed">
              Start studying smarter today. Access all courses, flashcards, and practice tests — completely free.
            </p>
            
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                size="lg" 
                onClick={onStartLearning} 
                className="group/btn rounded-full bg-white text-primary hover:bg-white/90 text-lg px-10 py-7 shadow-2xl font-bold"
              >
                <Zap className="h-5 w-5 mr-1" />
                Start Learning Free
                <ChevronRight className="h-5 w-5 ml-1 transition-transform group-hover/btn:translate-x-1" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
