import { cn } from '@/lib/utils';

interface DevilLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const DevilLogo = ({ className, size = 'md' }: DevilLogoProps) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
    xl: 'w-20 h-20'
  };

  const iconSizes = {
    sm: 20,
    md: 26,
    lg: 36,
    xl: 52
  };

  return (
    <div 
      className={cn(
        "rounded-xl gradient-bg flex items-center justify-center shadow-lg relative overflow-hidden",
        sizeClasses[size],
        className
      )}
    >
      {/* Devil with Book icon */}
      <svg 
        width={iconSizes[size]} 
        height={iconSizes[size]} 
        viewBox="0 0 32 32" 
        fill="none"
        className="text-white z-10"
      >
        {/* Devil horns */}
        <path 
          d="M8 8L6 2M24 8L26 2" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round"
        />
        {/* Devil head (circle) */}
        <circle 
          cx="16" 
          cy="10" 
          r="6" 
          stroke="currentColor" 
          strokeWidth="2"
          fill="none"
        />
        {/* Eyes */}
        <circle cx="14" cy="9" r="1" fill="currentColor" />
        <circle cx="18" cy="9" r="1" fill="currentColor" />
        {/* Smile */}
        <path 
          d="M13 12C13.5 13 14.5 13.5 16 13.5C17.5 13.5 18.5 13 19 12" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeLinecap="round"
        />
        {/* Body */}
        <path 
          d="M16 16V20" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round"
        />
        {/* Arms holding book */}
        <path 
          d="M16 18L10 20M16 18L22 20" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round"
        />
        {/* Open Book */}
        <path 
          d="M8 22L16 20L24 22V28L16 26L8 28V22Z" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinejoin="round"
          fill="none"
        />
        {/* Book center line */}
        <path 
          d="M16 20V26" 
          stroke="currentColor" 
          strokeWidth="1.5"
        />
        {/* Book pages lines */}
        <path 
          d="M10 24L14 23.5M18 23.5L22 24" 
          stroke="currentColor" 
          strokeWidth="1" 
          strokeLinecap="round"
        />
      </svg>
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
    </div>
  );
};

export default DevilLogo;
