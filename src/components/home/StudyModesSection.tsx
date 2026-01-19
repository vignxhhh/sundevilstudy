import { Link } from 'react-router-dom';
import { Zap, BookOpen, FileText, Volume2, Timer, Brain } from 'lucide-react';

const studyModes = [
  {
    id: 'cram',
    title: 'Flashcards',
    subtitle: 'Quick Review',
    icon: Brain,
    gradient: 'from-orange-400 to-rose-500',
    description: 'Rapid-fire flashcard review before exams',
    href: '/study/math/cram',
  },
  {
    id: 'deep-dive',
    title: 'Notes',
    subtitle: 'Deep Dive',
    icon: BookOpen,
    gradient: 'from-blue-400 to-indigo-500',
    description: 'In-depth chapter exploration with visual diagrams',
    href: '/subject/math',
  },
  {
    id: 'exam-review',
    title: 'Practice',
    subtitle: 'Quizzes',
    icon: FileText,
    gradient: 'from-emerald-400 to-teal-500',
    description: 'Timed practice tests with detailed explanations',
    href: '/practice-tests/mat-265',
  },
  {
    id: 'audio-notes',
    title: 'Audio',
    subtitle: 'Listen & Learn',
    icon: Volume2,
    gradient: 'from-purple-400 to-violet-500',
    description: 'AI-powered voice revision for on-the-go study',
    href: '/study/math/audio-notes',
  },
];

export default function StudyModesSection() {
  return (
    <section className="section">
      <div className="container mx-auto px-4">
        <div className="section-header">
          <h2 className="section-title">Study Modes</h2>
          <p className="section-subtitle">
            Choose how you want to learn based on your goals
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-5xl mx-auto">
          {studyModes.map((mode) => (
            <Link
              key={mode.id}
              to={mode.href}
              className="group relative overflow-hidden rounded-2xl border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-lg focus-ring"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${mode.gradient} flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110`}>
                <mode.icon className="h-7 w-7 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-1">{mode.title}</h3>
              <p className="text-sm text-primary font-medium mb-2">{mode.subtitle}</p>
              <p className="text-sm text-muted-foreground">{mode.description}</p>
              
              {/* Hover gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}