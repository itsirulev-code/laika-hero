import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useInViewAnimation } from "../hooks/useInViewAnimation";
import { Badge } from "./Badge";
import { Heading } from "./Heading";
import { Description } from "./Description";
import { Corners } from "./Corners";

const services = [
  {
    n: "01",
    t: "Social & Content",
    d: "Strategy, content and community across TikTok, Instagram and YouTube.",
  },
  {
    n: "02",
    t: "Production",
    d: "In-house video and creative — the part most agencies outsource and we obsess over.",
  },
  {
    n: "03",
    t: "Paid Media",
    d: "Google and social ad accounts, built and optimized to a real number.",
  },
  {
    n: "04",
    t: "Growth & Strategy",
    d: "Funnels, testing and the reporting that shows what actually works.",
  },
];

// Service card with hover animation
function ServiceCard({ 
  n, 
  t, 
  d, 
  inView, 
  delay 
}: { 
  n: string; 
  t: string; 
  d: string; 
  inView: boolean; 
  delay: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const f = inView ? "animate-fade-in-up" : "opacity-0";

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const tl = gsap.timeline({ paused: true });
    tl.to(card, {
      y: -8,
      boxShadow: "0 20px 40px rgba(154, 140, 255, 0.2)",
      duration: 0.3,
      ease: "power2.out",
    }, 0);

    const handleMouseEnter = () => tl.play();
    const handleMouseLeave = () => tl.reverse();

    card.addEventListener("mouseenter", handleMouseEnter);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mouseenter", handleMouseEnter);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`${f} relative bg-bg p-8 md:p-10 transition-colors cursor-pointer will-change-transform hover:bg-surface`}
      style={{ animationDelay: `${delay}s` }}
    >
      <Corners size="sm" />
      <Badge label={n} className="!mb-5" />
      <Heading 
        level={3}
        className="mt-5"
      >
        {t}
      </Heading>
      <Description size="sm" className="mt-3">
        {d}
      </Description>
    </div>
  );
}

export function Services() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();
  const f = inView ? "animate-fade-in-up" : "opacity-0";

  return (
    <section
      id="services"
      ref={ref}
      className="border-t border-line px-6 py-24 md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <Badge 
          label="02 — Expertise"
          animated={inView}
          delay={0.05}
          className="mb-5"
        />

        <Heading 
          level={2}
          className={`${f} mb-5 max-w-3xl`}
          style={{ animationDelay: "0.12s" }}
        >
          Four disciplines. <span className="text-iris">One system.</span>
        </Heading>

        <Description 
          size="md"
          className={`${f} mb-14 max-w-md`}
          style={{ animationDelay: "0.2s" }}
        >
          We don&rsquo;t sell channels. We run the whole engine — and make the
          parts pull together.
        </Description>

        <div className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2">
          {services.map((s, i) => (
            <ServiceCard
              key={s.n}
              n={s.n}
              t={s.t}
              d={s.d}
              inView={inView}
              delay={0.28 + i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
