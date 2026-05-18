interface DescriptionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  animated?: boolean;
  size?: "sm" | "md" | "lg";
}

export function Description({ 
  children, 
  className = "",
  delay = 0,
  animated = false,
  size = "md"
}: DescriptionProps) {
  const sizeMap = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg"
  };
  
  const animClass = animated ? "animate-fade-in-up" : "";
  const baseClass = `${sizeMap[size]} leading-relaxed text-muted ${animClass} ${className}`;
  
  return (
    <p
      className={baseClass}
      style={animated ? { animationDelay: `${delay}s` } : {}}
    >
      {children}
    </p>
  );
}
