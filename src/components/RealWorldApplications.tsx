import { cn } from '@/lib/utils';
import { 
  Factory, 
  Cpu, 
  Building2, 
  Rocket, 
  Stethoscope, 
  Car,
  Zap,
  Droplets
} from 'lucide-react';

interface ApplicationExample {
  industry: string;
  icon: React.ReactNode;
  example: string;
  whyItMatters: string;
}

interface RealWorldApplicationsProps {
  topicTitle: string;
  subject: string;
  className?: string;
}

// Map topics to real-world applications
const getApplications = (topicTitle: string, subject: string): ApplicationExample[] => {
  const topicLower = topicTitle.toLowerCase();
  
  // Calculus applications
  if (topicLower.includes('derivative') || topicLower.includes('rate')) {
    return [
      {
        industry: 'Aerospace',
        icon: <Rocket className="h-5 w-5" />,
        example: 'Calculating rocket velocity and acceleration during launch',
        whyItMatters: 'Mission-critical trajectory calculations depend on derivatives'
      },
      {
        industry: 'Finance',
        icon: <Building2 className="h-5 w-5" />,
        example: 'Modeling stock price changes and risk assessment',
        whyItMatters: 'Derivatives (the financial kind!) are named after this concept'
      },
      {
        industry: 'Medicine',
        icon: <Stethoscope className="h-5 w-5" />,
        example: 'Drug concentration rates in bloodstream over time',
        whyItMatters: 'Dosage timing relies on rate of change calculations'
      }
    ];
  }

  // Integral applications
  if (topicLower.includes('integral') || topicLower.includes('integration')) {
    return [
      {
        industry: 'Civil Engineering',
        icon: <Building2 className="h-5 w-5" />,
        example: 'Calculating total load on bridge structures',
        whyItMatters: 'Distributed loads require integration to find total force'
      },
      {
        industry: 'Electrical',
        icon: <Zap className="h-5 w-5" />,
        example: 'Energy consumption over time from power curves',
        whyItMatters: 'Your electricity bill is an integral of power over time'
      }
    ];
  }

  // Statics applications
  if (topicLower.includes('force') || topicLower.includes('equilibrium') || topicLower.includes('statics')) {
    return [
      {
        industry: 'Structural Engineering',
        icon: <Building2 className="h-5 w-5" />,
        example: 'Designing bridges, buildings, and towers',
        whyItMatters: 'Every structure must be in static equilibrium to stand'
      },
      {
        industry: 'Automotive',
        icon: <Car className="h-5 w-5" />,
        example: 'Suspension design and chassis load analysis',
        whyItMatters: 'Vehicle safety depends on proper force distribution'
      }
    ];
  }

  // Thermodynamics applications
  if (topicLower.includes('thermo') || topicLower.includes('heat') || topicLower.includes('energy')) {
    return [
      {
        industry: 'Power Plants',
        icon: <Factory className="h-5 w-5" />,
        example: 'Optimizing steam turbine efficiency',
        whyItMatters: 'Every 1% efficiency gain saves millions in fuel costs'
      },
      {
        industry: 'HVAC',
        icon: <Droplets className="h-5 w-5" />,
        example: 'Designing heating and cooling systems',
        whyItMatters: 'Building comfort and energy efficiency depend on these principles'
      }
    ];
  }

  // Circuit applications
  if (topicLower.includes('circuit') || topicLower.includes('voltage') || topicLower.includes('resistance')) {
    return [
      {
        industry: 'Electronics',
        icon: <Cpu className="h-5 w-5" />,
        example: 'Designing smartphone charging circuits',
        whyItMatters: 'Every electronic device uses these fundamental principles'
      },
      {
        industry: 'Power Systems',
        icon: <Zap className="h-5 w-5" />,
        example: 'Electric grid design and power distribution',
        whyItMatters: 'Modern society runs on electricity - literally'
      }
    ];
  }

  // Default applications for other topics
  return [
    {
      industry: 'Engineering',
      icon: <Factory className="h-5 w-5" />,
      example: `Engineers apply ${topicTitle} concepts daily in design and analysis`,
      whyItMatters: 'This is a foundational concept used across multiple industries'
    },
    {
      industry: 'Technology',
      icon: <Cpu className="h-5 w-5" />,
      example: 'Software and hardware systems rely on these principles',
      whyItMatters: 'Understanding fundamentals enables innovation'
    }
  ];
};

const RealWorldApplications = ({ topicTitle, subject, className }: RealWorldApplicationsProps) => {
  const applications = getApplications(topicTitle, subject);

  return (
    <div className={cn("bg-gradient-to-br from-emerald-500/5 to-teal-500/5 rounded-xl border border-emerald-500/20 p-5", className)}>
      <div className="flex items-center gap-2 mb-4">
        <Factory className="h-5 w-5 text-emerald-500" />
        <h3 className="font-semibold text-emerald-700 dark:text-emerald-400">Why This Matters</h3>
      </div>

      <div className="space-y-4">
        {applications.map((app, index) => (
          <div key={index} className="flex gap-4">
            <div className="p-2 bg-emerald-500/10 rounded-lg h-fit">
              <span className="text-emerald-600 dark:text-emerald-400">{app.icon}</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-foreground">{app.industry}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-1">{app.example}</p>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 italic">
                → {app.whyItMatters}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RealWorldApplications;
