interface CornersProps {
  size?: "sm" | "md" | "lg";
  color?: "accent" | "line";
  opacity?: number;
}

export function Corners({ size = "md", color = "accent", opacity = 1 }: CornersProps) {
  const sizeMap = {
    sm: "h-2.5 w-2.5",
    md: "h-4 w-4",
    lg: "h-5 w-5"
  };
  
  const colorClass = color === "accent" ? "border-accent" : "border-line";
  const baseClass = `pointer-events-none absolute ${sizeMap[size]} ${colorClass}`;
  const opacityStyle = { opacity };
  
  return (
    <>
      <span className={`${baseClass} top-0 left-0 border-t border-l`} style={opacityStyle} />
      <span className={`${baseClass} top-0 right-0 border-t border-r`} style={opacityStyle} />
      <span className={`${baseClass} bottom-0 left-0 border-b border-l`} style={opacityStyle} />
      <span className={`${baseClass} right-0 bottom-0 border-r border-b`} style={opacityStyle} />
    </>
  );
}
