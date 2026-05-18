interface HeadingProps {
  children: React.ReactNode;
  level?: 1 | 2 | 3;
  className?: string;
  delay?: number;
  animated?: boolean;
  highlight?: string; // части текста для голографического эффекта
}

export function Heading({ 
  children, 
  level = 1, 
  className = "",
  delay = 0,
  animated = false,
  highlight
}: HeadingProps) {
  const Tag = level === 1 ? 'h1' : level === 2 ? 'h2' : 'h3';
  
  const sizeMap = {
    1: "text-[clamp(3rem,11vw,9rem)]",
    2: "text-[clamp(2.6rem,8vw,7rem)]",
    3: "text-2xl md:text-3xl"
  };
  
  const animClass = animated ? "animate-fade-in-up" : "";
  const baseClass = `display uppercase leading-[1.0] ${sizeMap[level]} ${animClass} ${className}`;
  
  return (
    <Tag
      className={baseClass}
      style={animated ? { animationDelay: `${delay}s` } : {}}
    >
      {children}
    </Tag>
  );
}
