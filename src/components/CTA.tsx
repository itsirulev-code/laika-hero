import { useRef, useEffect } from "react";
import gsap from "gsap";

interface CTAProps {
  label: string;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
  delay?: number;
  animated?: boolean;
  onClick?: () => void;
}

export function CTA({ 
  label, 
  href = "#services",
  variant = "primary",
  className = "",
  delay = 0,
  animated = false,
  onClick
}: CTAProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const animClass = animated ? "animate-fade-in-up" : "";
  
  const variantClass = variant === "primary" 
    ? "bg-ink text-bg hover:bg-accent" 
    : "border border-line text-ink hover:border-accent";
  
  const baseClass = `mono inline-flex items-center justify-center gap-2 px-7 py-4 text-xs uppercase transition-all ${variantClass} ${animClass} ${className}`;
  
  // Hover animations
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tl = gsap.timeline({ paused: true });
    
    // Arrow animation
    tl.to(el.querySelector("span"), {
      x: 4,
      duration: 0.3,
      ease: "power2.out",
    }, 0);

    const handleMouseEnter = () => tl.play();
    const handleMouseLeave = () => tl.reverse();

    el.addEventListener("mouseenter", handleMouseEnter);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mouseenter", handleMouseEnter);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);
  
  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      className={baseClass}
      style={animated ? { animationDelay: `${delay}s` } : {}}
    >
      {label} <span className="will-change-transform">→</span>
    </a>
  );
}
