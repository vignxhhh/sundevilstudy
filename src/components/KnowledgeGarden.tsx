import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sprout, Flower2, TreePine, Trophy, Leaf } from 'lucide-react';
import { courses } from '@/data/courses';
import { useStudyProgress } from '@/hooks/useStudyProgress';

const growthStages = [
  { min: 0, icon: Sprout, label: 'Seed', color: 'text-muted-foreground' },
  { min: 1, icon: Leaf, label: 'Sprout', color: 'text-emerald-400' },
  { min: 3, icon: Sprout, label: 'Growing', color: 'text-emerald-500' },
  { min: 6, icon: Flower2, label: 'Blooming', color: 'text-primary' },
  { min: 10, icon: TreePine, label: 'Mastered', color: 'text-success' },
];

export default function KnowledgeGarden() {
  const { progress } = useStudyProgress();

  const subjectProgress = useMemo(() => {
    const subjectMap: Record<string, { name: string; completed: number; total: number; icon: string }> = {};
    
    courses.forEach(course => {
      if (!subjectMap[course.subject]) {
        subjectMap[course.subject] = { name: course.subject, completed: 0, total: 0, icon: '' };
      }
      course.chapters.forEach(ch => {
        ch.topics.forEach(topic => {
          topic.lessons.forEach(lesson => {
            subjectMap[course.subject].total++;
            if (progress.completedLessons.includes(lesson.id)) {
              subjectMap[course.subject].completed++;
            }
          });
        });
      });
    });

    return Object.entries(subjectMap).map(([id, data]) => ({
      id,
      ...data,
      stage: growthStages.reduce((best, stage) => 
        data.completed >= stage.min ? stage : best, growthStages[0])
    }));
  }, [progress.completedLessons]);

  return (
    <Card className="p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
          <Flower2 className="h-5 w-5 text-success" />
        </div>
        <div>
          <h3 className="font-bold text-lg">Knowledge Garden</h3>
          <p className="text-xs text-muted-foreground">Watch your knowledge grow as you learn</p>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
        {subjectProgress.map((subject) => (
          <motion.div
            key={subject.id}
            whileHover={{ scale: 1.1, y: -4 }}
            className="flex flex-col items-center gap-2 p-3 rounded-xl bg-secondary/50 border cursor-default"
          >
            <motion.div
              animate={subject.completed > 0 ? { 
                scale: [1, 1.1, 1],
              } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <subject.stage.icon className={`h-8 w-8 ${subject.stage.color}`} />
            </motion.div>
            <span className="text-[10px] font-medium text-center capitalize">{subject.id}</span>
            <span className="text-[9px] text-muted-foreground">{subject.completed}/{subject.total}</span>
            <span className="text-[9px] font-medium text-primary">{subject.stage.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-4 mt-4 pt-4 border-t">
        {growthStages.slice(0, 4).map(stage => (
          <div key={stage.label} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
            <stage.icon className={`h-3.5 w-3.5 ${stage.color}`} />
            {stage.label}
          </div>
        ))}
      </div>
    </Card>
  );
}
