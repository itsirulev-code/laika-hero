import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useInViewAnimation } from "../hooks/useInViewAnimation";
import { Badge } from "./Badge";
import { Heading } from "./Heading";
import { Description } from "./Description";
import { CTA } from "./CTA";
import { Corners } from "./Corners";

gsap.registerPlugin(ScrollTrigger);

// Screen 2 — animated slogan with parallax on scroll
export function SloganScreen() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();
  const headingRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLDivElement>(null);
  
  const f = inView ? "animate-fade-in-up" : "opacity-0";

  // Parallax effect for heading and description
  useEffect(() => {
    if (!headingRef.current || !descRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    gsap.timeline({
      scrollTrigger: {
        trigger: ref.current,
        start: "top center",
        end: "bottom center",
        scrub: 1.5,
        markers: false,
      },
    })
      .to(headingRef.current, { y: -40, opacity: 1 }, 0)
      .to(descRef.current, { y: 20, opacity: 1 }, 0);
  }, [ref]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden border-t border-line px-6 py-24 md:px-12"
    >
      {/* faint HUD grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          opacity: 0.32,
          maskImage:
            "radial-gradient(ellipse 72% 62% at 38% 50%, #000 0%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 62% at 38% 50%, #000 0%, transparent 80%)",
        }}
      />

      <div className="pointer-events-none absolute inset-5 z-20 hidden md:block">
        <Corners size="lg" opacity={0.55} />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <Badge 
          label="01 — Our promise"
          animated={inView}
          delay={0.05}
          className="mb-8"
        />

        <div ref={headingRef} className="will-change-transform">
          <Heading 
            level={2}
            className={`${f} mb-8`}
            style={{ animationDelay: "0.18s" }}
          >
            We won&rsquo;t promise
            <br />
            you the <span className="text-iris">moon</span>
          </Heading>
        </div>

        <div ref={descRef} className="will-change-transform">
          <Description 
            size="md"
            className={`${f} mb-9 max-w-md`}
            style={{ animationDelay: "0.34s" }}
          >
            We chart the route instead — full-funnel digital marketing for brands
            that move. Engineered as a system, measured by real numbers.
          </Description>
        </div>

        <div
          className={`${f} flex flex-col gap-3 sm:flex-row`}
          style={{ animationDelay: "0.5s" }}
        >
          <CTA 
            label="See our work" 
            href="#services"
            variant="primary"
          />
          <CTA 
            label="Start a project" 
            href="#services"
            variant="secondary"
          />
        </div>
      </div>
    </section>
  );
}
