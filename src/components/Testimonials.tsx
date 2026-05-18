import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useInViewAnimation } from "../hooks/useInViewAnimation";
import { Badge } from "./Badge";
import { Heading } from "./Heading";
import { Description } from "./Description";

const testimonials = [
  {
    quote: "They didn't just run our ads — they understood our business and built a system that actually worked.",
    author: "Sarah Chen",
    role: "Founder, TechFlow",
  },
  {
    quote: "The most professional team we've worked with. Results speak louder than words.",
    author: "Marcus Rodriguez",
    role: "CMO, GrowthCo",
  },
  {
    quote: "Worth every penny. Our ROAS went from 0.8x to 3.2x in 4 months.",
    author: "Emma Thompson",
    role: "CEO, E-Vital",
  },
];

function TestimonialCard({
  quote,
  author,
  role,
  inView,
  delay,
}: {
  quote: string;
  author: string;
  role: string;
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
      y: -6,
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
      className={`${f} relative border border-line bg-bg p-8 md:p-10 transition-all will-change-transform`}
      style={{ animationDelay: `${delay}s` }}
    >
      <p className="text-lg leading-relaxed text-ink mb-6 italic">&ldquo;{quote}&rdquo;</p>
      <div>
        <p className="display text-base font-semibold">{author}</p>
        <p className="mono text-xs text-accent mt-1">{role}</p>
      </div>
    </div>
  );
}

export function Testimonials() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();
  const f = inView ? "animate-fade-in-up" : "opacity-0";

  return (
    <section
      id="testimonials"
      ref={ref}
      className="border-t border-line px-6 py-24 md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <Badge 
          label="04 — Social proof"
          animated={inView}
          delay={0.05}
          className="mb-5"
        />

        <Heading 
          level={2}
          className={`${f} mb-14 max-w-3xl`}
          style={{ animationDelay: "0.12s" }}
        >
          Trusted by <span className="text-iris">ambitious founders</span>
        </Heading>

        <div className="grid gap-px border border-line bg-line md:grid-cols-3">
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={i}
              quote={t.quote}
              author={t.author}
              role={t.role}
              inView={inView}
              delay={0.28 + i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
