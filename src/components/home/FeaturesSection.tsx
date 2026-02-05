import { BookOpen, Brain, Volume2, Target, FileText, Timer, Sparkles, CheckCircle } from 'lucide-react';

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

export default function FeaturesSection() {
  return (
    <section className="section bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="section-header">
          <h2 className="section-title">Everything You Need to Succeed</h2>
          <p className="section-subtitle">
            Complete study toolkit designed for ASU Sun Devils
          </p>
        </div>

        {/* Feature Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto mb-16">
          {features.map((feature, index) => (
            <div 
              key={feature.title} 
              className="feature-card group cursor-pointer animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`feature-icon ${feature.color} transition-all duration-300 group-hover:scale-110 group-hover:rotate-3`}>
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="text-xl font-semibold mb-2 transition-colors group-hover:text-primary">{feature.title}</h3>
              <p className="text-muted-foreground text-sm transition-colors group-hover:text-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Benefits List */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-xl font-semibold text-center mb-8">What students get</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <div 
                key={benefit} 
                className="flex items-center gap-3 p-3 rounded-lg bg-card border transition-all duration-300 hover:border-primary/50 hover:shadow-md hover:scale-[1.02] cursor-default animate-fade-in"
                style={{ animationDelay: `${0.4 + index * 0.05}s` }}
              >
                <CheckCircle className="h-5 w-5 text-success shrink-0 transition-transform duration-300 hover:scale-110" />
                <span className="text-sm font-medium">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}