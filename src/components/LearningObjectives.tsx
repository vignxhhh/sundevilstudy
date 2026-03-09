import { motion } from 'framer-motion';
import { Target, CheckCircle2 } from 'lucide-react';
import { Lesson } from '@/types/course';

interface LearningObjectivesProps {
  lesson: Lesson;
  topicTitle: string;
}

/**
 * Auto-generates learning objectives from lesson content, key points, and title.
 */
const LearningObjectives = ({ lesson, topicTitle }: LearningObjectivesProps) => {
  const objectives = generateObjectives(lesson, topicTitle);

  if (objectives.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-primary/5 border border-primary/20 rounded-xl p-5"
    >
      <div className="flex items-center gap-2 mb-3">
        <Target className="h-5 w-5 text-primary" />
        <h3 className="font-bold text-lg">Learning Objectives</h3>
      </div>
      <p className="text-sm text-muted-foreground mb-3">
        By the end of this lesson, you will be able to:
      </p>
      <ul className="space-y-2">
        {objectives.map((obj, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
            <span className="text-sm leading-relaxed">{obj}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

function generateObjectives(lesson: Lesson, topicTitle: string): string[] {
  const objectives: string[] = [];

  // From key points — rephrase as objectives
  if (lesson.keyPoints) {
    lesson.keyPoints.slice(0, 3).forEach(point => {
      objectives.push(`Understand and explain: ${point}`);
    });
  }

  // From lesson type
  if (lesson.type === 'example') {
    objectives.push(`Apply ${topicTitle} concepts to solve worked examples`);
  } else if (lesson.type === 'practice') {
    objectives.push(`Solve practice problems related to ${topicTitle}`);
  }

  // From visual examples (formulas)
  if (lesson.visualExamples?.length) {
    objectives.push(`Identify and use key formulas for ${topicTitle}`);
  }

  // From flashcards
  if (lesson.flashcards?.length) {
    objectives.push(`Recall essential definitions and terminology`);
  }

  // Fallback
  if (objectives.length === 0) {
    objectives.push(`Develop a solid understanding of ${topicTitle}`);
  }

  return objectives.slice(0, 5);
}

export default LearningObjectives;
