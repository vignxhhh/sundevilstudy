import { Link } from 'react-router-dom';
import { useState } from 'react';
import DevilLogo from '@/components/DevilLogo';
import { ExternalLink, Mail, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { subjects } from '@/data/courses';

const footerLinks = {
  subjects: subjects.map(s => ({ label: s.name, href: `/subject/${s.id}`, icon: s.icon })),
  studyTools: [
    { label: 'Practice Tests', href: '/practice-tests/mat-265' },
    { label: 'Flashcards', href: '/study/math/cram' },
    { label: 'Study Hub', href: '/study-hub' },
    { label: 'Audio Notes', href: '/study/math/audio-notes' },
    { label: 'Formula Sheets', href: '/study-hub' },
    { label: 'Study Timer', href: '/study-hub' },
  ],
  community: [
    { label: 'Q&A Forum', href: '#' },
    { label: 'Study Groups', href: '#' },
    { label: 'Discord', href: '#' },
    { label: 'Share Notes', href: '#' },
    { label: 'Leaderboard', href: '/study-hub' },
  ],
  asuLinks: [
    { label: 'ASU Course Catalog', href: 'https://catalog.asu.edu/' },
    { label: 'ASU Engineering', href: 'https://engineering.asu.edu/' },
    { label: 'ASU Tutoring', href: 'https://tutoring.asu.edu/' },
    { label: 'ASU Math Dept', href: 'https://math.asu.edu/' },
    { label: 'ASU Library', href: 'https://lib.asu.edu/' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Use', href: '#' },
    { label: 'Accessibility', href: '#' },
    { label: 'Report an Issue', href: '#' },
  ],
};

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success('Thanks for subscribing! 📬');
      setEmail('');
    }
  };

  return (
    <footer style={{ background: 'hsl(340, 77%, 28%)', color: 'white' }}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
          {/* Brand & Newsletter */}
          <div className="sm:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <DevilLogo size="md" />
              <div className="flex flex-col">
                <span className="font-bold text-lg text-white">SunDevilStudy</span>
                <span className="text-xs text-white/60">For ASU Students</span>
              </div>
            </Link>
            <p className="text-sm text-white/70 mb-4">
              Your complete study companion for ASU Engineering & STEM courses. Notes, flashcards, practice tests—all free.
            </p>
            <form onSubmit={handleNewsletter} className="flex gap-2 mb-4">
              <Input
                type="email"
                placeholder="Get study tips via email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="h-9 text-sm bg-white/10 border-white/30 text-white placeholder:text-white/70 focus:border-[hsl(42,100%,50%)]"
              />
              <Button type="submit" size="sm" className="shrink-0 h-9" style={{ background: 'hsl(42, 100%, 50%)', color: 'hsl(0, 0%, 12%)' }}>
                <Mail className="h-3.5 w-3.5" />
              </Button>
            </form>
            <p className="text-xs text-white/80 italic">
              Made with <Heart className="h-3 w-3 inline text-red-400" /> for Sun Devils 😈
            </p>
          </div>

          {/* Subjects */}
          <div>
            <h4 className="font-semibold mb-3 text-sm text-white">Subjects</h4>
            <ul className="space-y-1.5">
              {footerLinks.subjects.map(link => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-white/60 hover:text-[hsl(42,100%,50%)] transition-colors flex items-center gap-1.5">
                    <span className="text-xs">{link.icon}</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Study Tools */}
          <div>
            <h4 className="font-semibold mb-3 text-sm text-white">Study Tools</h4>
            <ul className="space-y-1.5">
              {footerLinks.studyTools.map(link => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-white/60 hover:text-[hsl(42,100%,50%)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="font-semibold mb-3 text-sm text-white">Community</h4>
            <ul className="space-y-1.5">
              {footerLinks.community.map(link => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm text-white/60 hover:text-[hsl(42,100%,50%)] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ASU Resources */}
          <div>
            <h4 className="font-semibold mb-3 text-sm text-white">ASU Resources</h4>
            <ul className="space-y-1.5">
              {footerLinks.asuLinks.map(link => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer"
                    className="text-sm text-white/60 hover:text-[hsl(42,100%,50%)] transition-colors inline-flex items-center gap-1">
                    {link.label}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/15 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/85">© 2025 SunDevilStudy. Fear the Fork! 🔱</p>
          <div className="flex items-center gap-3">
            {footerLinks.legal.map(link => (
              <Link key={link.label} to={link.href} className="text-xs text-white/80 hover:text-[hsl(42,100%,50%)] transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
          <p className="text-xs text-white/75 text-center md:text-right">
            Unofficial study resource — not affiliated with Arizona State University
          </p>
        </div>
      </div>
    </footer>
  );
}
