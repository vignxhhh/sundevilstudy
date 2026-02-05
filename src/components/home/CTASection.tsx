import { Button } from '@/components/ui/button';
import { ChevronRight, Sparkles } from 'lucide-react';

interface CTASectionProps {
  onStartLearning: () => void;
}

export default function CTASection({ onStartLearning }: CTASectionProps) {
  return (
    <section className="section">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center relative overflow-hidden rounded-3xl p-12 md:p-16 animate-fade-in group">
          {/* Gradient background */}
          <div className="absolute inset-0 gradient-bg opacity-95 transition-opacity duration-500 group-hover:opacity-100" />
          
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 transition-all duration-700 group-hover:scale-150 group-hover:bg-white/20" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 transition-all duration-700 group-hover:scale-150" />
          
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 text-white text-sm font-medium mb-6 transition-all duration-300 hover:bg-white/30 hover:scale-105">
              <Sparkles className="h-4 w-4 animate-pulse" />
              <span>Ready to ace your exams?</span>
            </div>
            
            <div className="text-6xl mb-6 transition-transform duration-300 hover:scale-125 cursor-default animate-bounce" style={{ animationDuration: '2s' }}>🔱</div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white">
              Join Sun Devils Using SunDevilStudy
            </h2>
            
            <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
              Start studying smarter today. Access all courses, flashcards, and practice tests for free.
            </p>
            
            <Button 
              size="lg" 
              onClick={onStartLearning} 
              className="group/btn rounded-full bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Start Learning Free
              <ChevronRight className="h-5 w-5 ml-1 transition-transform group-hover/btn:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}