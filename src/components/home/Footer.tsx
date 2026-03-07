import { Link } from 'react-router-dom';
import DevilLogo from '@/components/DevilLogo';
import { ExternalLink } from 'lucide-react';

const footerLinks = {
  subjects: [
    { label: 'Mathematics', href: '/subject/math' },
    { label: 'Physics', href: '/subject/physics' },
    { label: 'Chemistry', href: '/subject/chemistry' },
    { label: 'Computer Science', href: '/subject/cse' },
    { label: 'Biology', href: '/subject/biology' },
  ],
  resources: [
    { label: 'Practice Tests', href: '/practice-tests/mat-265' },
    { label: 'Flashcards', href: '/study/math/cram' },
    { label: 'Study Hub', href: '/study-hub' },
    { label: 'Audio Notes', href: '/study/math/audio-notes' },
  ],
  asuLinks: [
    { label: 'ASU Course Catalog', href: 'https://catalog.asu.edu/', external: true },
    { label: 'ASU Engineering', href: 'https://engineering.asu.edu/', external: true },
    { label: 'ASU Tutoring Services', href: 'https://tutoring.asu.edu/', external: true },
    { label: 'ASU Math Department', href: 'https://math.asu.edu/', external: true },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <DevilLogo size="md" />
              <div className="flex flex-col">
                <span className="font-bold text-lg">SunDevilStudy</span>
                <span className="text-xs text-muted-foreground">For ASU Students</span>
              </div>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              Your complete study companion for ASU Engineering courses. Notes, flashcards, practice tests—all in one place.
            </p>
            <p className="text-sm text-muted-foreground italic">
              Made for Sun Devils, by Sun Devils 😈
            </p>
          </div>

          {/* Subjects */}
          <div>
            <h4 className="font-semibold mb-4">Subjects</h4>
            <ul className="space-y-2">
              {footerLinks.subjects.map((link) => (
                <li key={link.href}>
                  <Link 
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold mb-4">Study Tools</h4>
            <ul className="space-y-2">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <Link 
                    to={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ASU Links */}
          <div>
            <h4 className="font-semibold mb-4">ASU Resources</h4>
            <ul className="space-y-2">
              {footerLinks.asuLinks.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1"
                  >
                    {link.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t mt-10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground text-center md:text-left">
            © 2025 SunDevilStudy. Fear the Fork! 🔱
          </p>
          <p className="text-xs text-muted-foreground/60 text-center md:text-right">
            Unofficial study resource — not affiliated with Arizona State University
          </p>
        </div>
      </div>
    </footer>
  );
}
