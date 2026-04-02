import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Heart, Users, TrendingUp, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';

interface StruggleData {
  topic: string;
  studentsStruggled: number;
  avgAttempts: number;
  avgTimeToMaster: string;
  encouragement: string;
  studentQuotes: string[];
}

const STRUGGLE_DATA: StruggleData[] = [
  {
    topic: 'Chain Rule',
    studentsStruggled: 1247,
    avgAttempts: 8,
    avgTimeToMaster: '2.3 weeks',
    encouragement: 'The chain rule clicked for most students after practicing 8-10 composite function problems.',
    studentQuotes: [
      "\"I thought I'd never get this, then one day it just made sense.\"",
      "\"Drawing out the nested functions helped me visualize the chain.\"",
    ],
  },
  {
    topic: 'Integration by Parts',
    studentsStruggled: 983,
    avgAttempts: 11,
    avgTimeToMaster: '3 weeks',
    encouragement: 'This is one of the hardest topics in Calc II. Average students need 11 attempts before mastery.',
    studentQuotes: [
      '"LIATE rule changed everything for me."',
      '"Practice with tabular method — it\'s way faster."',
    ],
  },
  {
    topic: 'Eigenvectors & Eigenvalues',
    studentsStruggled: 1532,
    avgAttempts: 14,
    avgTimeToMaster: '4 weeks',
    encouragement: 'Linear algebra concepts often take multiple passes. Geometric intuition helps more than computation.',
    studentQuotes: [
      '"3Blue1Brown\'s video on this topic was my breakthrough moment."',
      '"Don\'t memorize — understand what eigenvectors actually represent physically."',
    ],
  },
  {
    topic: 'Partial Derivatives',
    studentsStruggled: 876,
    avgAttempts: 6,
    avgTimeToMaster: '1.5 weeks',
    encouragement: 'If you already know regular derivatives, you\'re 70% there. Just treat other variables as constants.',
    studentQuotes: [
      '"It\'s literally just derivatives but you ignore the other variables."',
      '"Visualization with 3D graphs helped so much."',
    ],
  },
  {
    topic: "Newton's Laws Applications",
    studentsStruggled: 1104,
    avgAttempts: 9,
    avgTimeToMaster: '2 weeks',
    encouragement: 'Free body diagrams are the secret weapon. Draw them for every problem, even simple ones.',
    studentQuotes: [
      '"Once I started drawing FBDs religiously, everything fell into place."',
      '"The hard part isn\'t the physics, it\'s setting up the equations."',
    ],
  },
];

interface StruggleNormalizerProps {
  topicName?: string;
  className?: string;
}

const StruggleNormalizer = ({ topicName, className }: StruggleNormalizerProps) => {
  const [expanded, setExpanded] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const matchedTopic = useMemo(() => {
    if (!topicName) return null;
    const lower = topicName.toLowerCase();
    return STRUGGLE_DATA.find(d => lower.includes(d.topic.toLowerCase()) || d.topic.toLowerCase().includes(lower));
  }, [topicName]);

  const displayData = matchedTopic ? [matchedTopic] : showAll ? STRUGGLE_DATA : STRUGGLE_DATA.slice(0, 3);

  return (
    <Card className={`p-4 border-primary/20 bg-primary/5 ${className}`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-3 text-left"
      >
        <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
          <Heart className="h-4 w-4 text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm">You're Not Alone</h4>
          <p className="text-xs text-muted-foreground truncate">
            {matchedTopic
              ? `${matchedTopic.studentsStruggled.toLocaleString()} students struggled with ${matchedTopic.topic}`
              : 'Struggling is a normal part of learning'}
          </p>
        </div>
        {expanded ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4 space-y-4">
              {displayData.map((data, i) => (
                <motion.div
                  key={data.topic}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="p-3 rounded-lg bg-background border"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-[10px]">{data.topic}</Badge>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-3">
                    <div className="text-center p-2 rounded bg-muted/50">
                      <Users className="h-3.5 w-3.5 mx-auto mb-1 text-muted-foreground" />
                      <p className="text-sm font-bold">{data.studentsStruggled.toLocaleString()}</p>
                      <p className="text-[9px] text-muted-foreground">struggled</p>
                    </div>
                    <div className="text-center p-2 rounded bg-muted/50">
                      <TrendingUp className="h-3.5 w-3.5 mx-auto mb-1 text-muted-foreground" />
                      <p className="text-sm font-bold">{data.avgAttempts}</p>
                      <p className="text-[9px] text-muted-foreground">avg attempts</p>
                    </div>
                    <div className="text-center p-2 rounded bg-muted/50">
                      <TrendingUp className="h-3.5 w-3.5 mx-auto mb-1 text-muted-foreground" />
                      <p className="text-sm font-bold">{data.avgTimeToMaster}</p>
                      <p className="text-[9px] text-muted-foreground">to master</p>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground mb-2">{data.encouragement}</p>

                  {data.studentQuotes.map((q, qi) => (
                    <div key={qi} className="flex items-start gap-1.5 text-xs text-muted-foreground italic mt-1.5">
                      <MessageCircle className="h-3 w-3 shrink-0 mt-0.5" />
                      <span>{q}</span>
                    </div>
                  ))}
                </motion.div>
              ))}

              {!matchedTopic && !showAll && (
                <Button variant="ghost" size="sm" className="w-full text-xs" onClick={() => setShowAll(true)}>
                  Show more topics
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  );
};

export default StruggleNormalizer;
