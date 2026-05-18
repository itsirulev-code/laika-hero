import { useRef, useEffect } from "react";
import gsap from "gsap";
import { Tag } from "./Tag";
import { Heading } from "./Heading";
import { Corners } from "./Corners";

const VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4";

// Screen 1 — studio name presentation with parallax
export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      
      gsap.to(videoRef.current, {
        x: (x - 0.5) * 20,
        y: (y - 0.5) * 20,
        duration: 0.8,
        ease: "power2.out"
      });
    };

    document.addEventListener("mousemove", handleMouseMove);
    return () => document.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section ref={containerRef} className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
        >
          <source src={VIDEO} type="video/mp4" />
        </video>
      </div>
      
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 90% at 50% 50%, rgba(6,7,11,0.6) 0%, rgba(6,7,11,0.95) 100%)",
        }}
      />

      <div className="pointer-events-none absolute inset-5 z-20 hidden md:block">
        <Corners size="lg" opacity={0.55} />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center">
        <Tag 
          animated 
          delay={0.15}
        >
          Creative digital marketing — New York
        </Tag>

        <Heading 
          level={1}
          animated 
          delay={0.35}
          className="mt-4"
        >
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="block animate-rise" style={{ animationDelay: "0.35s" }}>
              Laika
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.08em]">
            <span className="block animate-rise" style={{ animationDelay: "0.48s" }}>
              Studio
            </span>
          </span>
        </Heading>

        <div
          className="animate-fade-in-up mt-9 h-px w-40"
          style={{
            animationDelay: "0.95s",
            background: "linear-gradient(90deg, transparent, #6ad7ff, transparent)",
          }}
        />
      </div>

      <div
        className="animate-fade-in-up mono absolute right-0 bottom-0 left-0 z-10 flex items-center justify-between border-t border-line/50 px-6 py-3 text-[10.5px] uppercase text-muted md:px-12"
        style={{ animationDelay: "1.15s" }}
      >
        <span>&darr; Scroll to begin</span>
        <span>Est. New York · 2026</span>
      </div>
    </section>
  );
}
