import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

import eduCalculus from '@/assets/edu-calculus.jpg';
import eduPhysics from '@/assets/edu-physics.jpg';
import eduCse from '@/assets/edu-cse.jpg';
import eduChemistry from '@/assets/edu-chemistry.jpg';

const subjectEduImages: Record<string, string> = {
  math: eduCalculus,
  physics: eduPhysics,
  cse: eduCse,
  chemistry: eduChemistry,
  eee: eduPhysics,
  mae: eduPhysics,
  biology: eduChemistry,
};

interface SubjectHeroImageProps {
  subject: string;
  title: string;
  className?: string;
}

export default function SubjectHeroImage({ subject, title, className }: SubjectHeroImageProps) {
  const image = subjectEduImages[subject] || eduCalculus;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={cn("relative rounded-2xl overflow-hidden aspect-[21/9] group", className)}
    >
      <img 
        src={image} 
        alt={`${title} educational illustration`}
        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="absolute bottom-6 left-6 right-6"
      >
        <h2 className="text-white text-2xl md:text-3xl font-bold drop-shadow-lg">{title}</h2>
        <p className="text-white/70 text-sm mt-1">Interactive study materials & visual examples</p>
      </motion.div>
    </motion.div>
  );
}
