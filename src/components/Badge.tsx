interface BadgeProps {
  label: string;
  className?: string;
  delay?: number;
  animated?: boolean;
}

export function Badge({ label, className = "", delay = 0, animated = false }: BadgeProps) {
  const baseClass = "mono text-[11px] uppercase tracking-[0.28em] text-accent";
  const animClass = animated ? "animate-fade-in-up" : "";
  
  return (
    <p 
      className={`${baseClass} ${animClass} ${className}`}
      style={animated ? { animationDelay: `${delay}s` } : {}}
    >
      [ {label} ]
    </p>
  );
}
