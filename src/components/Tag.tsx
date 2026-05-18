interface TagProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  animated?: boolean;
  muted?: boolean;
}

export function Tag({ 
  children, 
  className = "",
  delay = 0,
  animated = false,
  muted = true
}: TagProps) {
  const animClass = animated ? "animate-fade-in-up" : "";
  const colorClass = muted ? "text-muted" : "text-ink";
  const baseClass = `mono text-[11px] uppercase tracking-[0.3em] ${colorClass} ${animClass} ${className}`;
  
  return (
    <p
      className={baseClass}
      style={animated ? { animationDelay: `${delay}s` } : {}}
    >
      {children}
    </p>
  );
}
