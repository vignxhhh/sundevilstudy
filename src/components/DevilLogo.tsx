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
    sm: 16,
    md: 20,
    lg: 28,
    xl: 40
  };

  return (
    <div 
      className={cn(
        "rounded-xl gradient-bg flex items-center justify-center shadow-lg relative overflow-hidden",
        sizeClasses[size],
        className
      )}
    >
      {/* Devil pitchfork icon */}
      <svg 
        width={iconSizes[size]} 
        height={iconSizes[size]} 
        viewBox="0 0 24 24" 
        fill="none"
        className="text-white z-10"
      >
        {/* Pitchfork/Trident - ASU Devil Symbol */}
        <path 
          d="M12 2L12 22M12 2L8 6M12 2L16 6M8 6L8 10M16 6L16 10M4 6L4 10M20 6L20 10M4 6L8 6M16 6L20 6" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
      </svg>
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" />
    </div>
  );
};

export default DevilLogo;
