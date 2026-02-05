import { Layers, BookOpen, CheckCircle, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: 1,
    title: 'Choose Course',
    description: 'Browse subjects and pick a course that matches your classes',
    icon: Layers,
    color: 'bg-primary/10 text-primary',
  },
  {
    step: 2,
    title: 'Pick Lesson',
    description: 'Select a chapter or topic to start studying right away',
    icon: BookOpen,
    color: 'bg-accent/20 text-accent-foreground',
  },
  {
    step: 3,
    title: 'Practice',
    description: 'Take quizzes and flashcards to test your knowledge',
    icon: CheckCircle,
    color: 'bg-success/10 text-success',
  },
];

export default function OnboardingSection() {
  return (
    <section className="section bg-secondary/20">
      <div className="container mx-auto px-4">
        <div className="section-header">
          <h2 className="section-title">Start Here</h2>
          <p className="section-subtitle">
            Get studying in just 3 simple steps
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6 relative">
            {/* Connecting lines for desktop */}
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-primary via-accent to-success" />
            
            {steps.map((step, index) => (
              <div 
                key={step.step} 
                className="relative animate-fade-in"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="flex flex-col items-center text-center group cursor-default">
                  {/* Step number */}
                  <div className="relative z-10 mb-4">
                    <div className={`w-20 h-20 rounded-2xl ${step.color} flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:rotate-3`}>
                      <step.icon className="h-10 w-10" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-card border-2 border-primary flex items-center justify-center text-sm font-bold text-primary transition-all duration-300 group-hover:scale-125 group-hover:bg-primary group-hover:text-primary-foreground">
                      {step.step}
                    </div>
                  </div>
                  
                  <h3 className="font-bold text-lg mb-2 transition-colors group-hover:text-primary">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
                
                {/* Arrow for mobile */}
                {index < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-4">
                    <ArrowRight className="h-6 w-6 text-primary rotate-90 animate-bounce" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}