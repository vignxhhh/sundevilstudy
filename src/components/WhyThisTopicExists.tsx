import { motion } from 'framer-motion';
import { 
  Compass, 
  Building, 
  Rocket, 
  Cpu, 
  Zap,
  ArrowRight,
  BookOpen,
  Target,
  Layers
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface TopicContext {
  whyItExists: string;
  realWorldApplications: string[];
  industries: string[];
  prerequisiteFor: string[];
  historicalContext?: string;
  engineeringRelevance: string;
}

interface WhyThisTopicExistsProps {
  topicId: string;
  topicTitle: string;
  className?: string;
}

// Context database - in production, this would come from backend/courses data
const topicContexts: Record<string, TopicContext> = {
  'calc1-ch1-t1': {
    whyItExists: 'Limits are the foundation of all calculus. Without understanding limits, you cannot define derivatives (instantaneous rates of change) or integrals (accumulated quantities). Every engineering field relies on rates of change - from velocity in physics to signal processing in EE.',
    realWorldApplications: [
      'Calculating instantaneous velocity from position data',
      'Determining material stress at critical points',
      'Analyzing signal behavior at discontinuities',
      'Modeling population growth near carrying capacity'
    ],
    industries: ['Automotive', 'Aerospace', 'Robotics', 'Finance'],
    prerequisiteFor: ['Derivatives', 'Integrals', 'Differential Equations', 'Control Systems'],
    historicalContext: 'Newton and Leibniz independently developed calculus in the 17th century to solve physics problems. The rigorous definition of limits came later from Cauchy and Weierstrass.',
    engineeringRelevance: 'In ASU engineering, you\'ll use limits in MAT 265-267, PHY 121-131, EEE 202, and virtually every upper-division technical course.'
  },
  'calc1-ch2-t1': {
    whyItExists: 'Derivatives measure how things change. In engineering, we constantly need to know rates: How fast is temperature rising? At what rate is current changing? What\'s the acceleration of this vehicle? Derivatives answer all these questions.',
    realWorldApplications: [
      'Determining maximum stress in beams',
      'Optimizing fuel efficiency in engines',
      'Analyzing signal rates of change in communications',
      'Calculating power from energy functions'
    ],
    industries: ['Civil Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Chemical Engineering'],
    prerequisiteFor: ['Integration', 'Differential Equations', 'Optimization', 'Control Theory'],
    engineeringRelevance: 'Derivatives appear in every engineering discipline. PHY 121 uses them for kinematics, EEE 202 for circuit analysis, and MAE courses for dynamics and thermodynamics.'
  },
  'default': {
    whyItExists: 'This topic provides fundamental knowledge that builds toward more advanced engineering concepts. Understanding it thoroughly will help you succeed in subsequent courses and real-world applications.',
    realWorldApplications: [
      'Problem solving in engineering design',
      'Analysis of complex systems',
      'Technical communication and documentation'
    ],
    industries: ['Engineering', 'Technology', 'Research', 'Manufacturing'],
    prerequisiteFor: ['Advanced coursework', 'Senior design projects', 'Industry applications'],
    engineeringRelevance: 'This material is part of the core engineering curriculum at ASU and will be referenced in multiple upper-division courses.'
  }
};

const WhyThisTopicExists = ({ topicId, topicTitle, className }: WhyThisTopicExistsProps) => {
  const context = topicContexts[topicId] || topicContexts['default'];

  const industryIcons: Record<string, React.ReactNode> = {
    'Automotive': <Zap className="h-4 w-4" />,
    'Aerospace': <Rocket className="h-4 w-4" />,
    'Civil Engineering': <Building className="h-4 w-4" />,
    'Robotics': <Cpu className="h-4 w-4" />,
    'default': <Compass className="h-4 w-4" />
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "rounded-xl border bg-gradient-to-br from-card to-muted/30 overflow-hidden",
        className
      )}
    >
      {/* Header */}
      <div className="p-4 border-b bg-primary/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Compass className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold">Why This Topic Exists</h3>
            <p className="text-sm text-muted-foreground">{topicTitle}</p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-5">
        {/* Main Explanation */}
        <div>
          <p className="text-sm leading-relaxed">{context.whyItExists}</p>
        </div>

        {/* Historical Context (if available) */}
        {context.historicalContext && (
          <div className="p-3 rounded-lg bg-amber-500/5 border border-amber-500/20">
            <h4 className="text-sm font-medium flex items-center gap-2 mb-1">
              <BookOpen className="h-4 w-4 text-amber-600" />
              Historical Context
            </h4>
            <p className="text-xs text-muted-foreground">{context.historicalContext}</p>
          </div>
        )}

        {/* Real-World Applications */}
        <div>
          <h4 className="text-sm font-medium flex items-center gap-2 mb-3">
            <Target className="h-4 w-4 text-primary" />
            Real-World Applications
          </h4>
          <div className="grid gap-2">
            {context.realWorldApplications.map((app, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-2 text-sm text-muted-foreground"
              >
                <ArrowRight className="h-3 w-3 text-primary shrink-0" />
                {app}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Industries */}
        <div>
          <h4 className="text-sm font-medium flex items-center gap-2 mb-3">
            <Building className="h-4 w-4 text-primary" />
            Industries That Use This
          </h4>
          <div className="flex flex-wrap gap-2">
            {context.industries.map((industry, i) => (
              <Badge key={i} variant="secondary" className="flex items-center gap-1">
                {industryIcons[industry] || industryIcons['default']}
                {industry}
              </Badge>
            ))}
          </div>
        </div>

        {/* Prerequisite For */}
        <div>
          <h4 className="text-sm font-medium flex items-center gap-2 mb-3">
            <Layers className="h-4 w-4 text-primary" />
            Foundation For
          </h4>
          <div className="flex flex-wrap gap-2">
            {context.prerequisiteFor.map((topic, i) => (
              <Badge key={i} variant="outline" className="text-xs">
                {topic}
              </Badge>
            ))}
          </div>
        </div>

        {/* ASU Relevance */}
        <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
          <h4 className="text-sm font-medium flex items-center gap-2 mb-1 text-primary">
            🔱 ASU Engineering Relevance
          </h4>
          <p className="text-xs text-muted-foreground">{context.engineeringRelevance}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default WhyThisTopicExists;
