import {
  Sigma, Atom, FlaskConical, Dna, Braces, Zap, Cog, Building2, BarChart3,
  HeartPulse, Microscope, BookOpen, FileText, PlayCircle, Calculator, Library, type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/** Maps legacy emoji/glyph icons stored in data to one consistent lucide outline icon. */
const MAP: Record<string, LucideIcon> = {
  '∑': Sigma, '⚛': Atom, '⚗': FlaskConical, '🧬': Dna, '{ }': Braces, '⚡': Zap,
  '⚙': Cog, '🏗': Building2, '📊': BarChart3, '🫀': HeartPulse, '🔬': Microscope,
  '📖': BookOpen, '📝': FileText, '🎬': PlayCircle, '🧮': Calculator, '📚': Library,
};

export default function SubjectIcon({ icon, className }: { icon?: string; className?: string }) {
  const Icon = (icon && MAP[icon]) || Library;
  return <Icon className={cn('h-[1em] w-[1em] shrink-0', className)} aria-hidden="true" />;
}
