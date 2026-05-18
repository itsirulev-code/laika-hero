import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useInViewAnimation } from "../hooks/useInViewAnimation";
import { Badge } from "./Badge";
import { Heading } from "./Heading";
import { Description } from "./Description";
import { Corners } from "./Corners";

const portfolio = [
  {
    n: "01",
    title: "Full-Funnel Campaign",
    brand: "Tech Startup",
    result: "3.2x ROAS",
    description: "Integrated social, paid, and email strategy that scaled from 0 to 10k MRR.",
  },
  {
    n: "02",
    title: "Content System",
    brand: "Beauty Brand",
    result: "2.8M views",
    description: "Designed and executed 12-month content calendar across TikTok and Instagram.",
  },
  {
    n: "03",
    title: "Product Launch",
    brand: "SaaS Platform",
    result: "5k waitlist",
    description: "Orchestrated launch campaign with video content and influencer partnerships.",
  },
  {
    n: "04",
    title: "Rebranding",
    brand: "E-commerce",
    result: "45% growth",
    description: "Complete visual identity and campaign refresh that increased brand recognition.",
  },
];

function PortfolioCard({
  n,
  title,
  brand,
  result,
  description,
  inView,
  delay,
}: {
  n: string;
  title: string;
  brand: string;
  result: string;
  description: string;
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
      boxShadow: "0 20px 40px rgba(154, 140, 255, 0.15)",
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
      className={`${f} relative border border-line bg-bg p-8 transition-all will-change-transform hover:bg-surface cursor-pointer lg:col-span-2 md:col-span-1`}
      style={{ animationDelay: `${delay}s` }}
    >
      <Corners size="sm" />
      <div className="flex items-start justify-between gap-4 mb-5">
        <Badge label={n} className="!mb-0" />
        <span className="mono text-xs text-iris font-medium">{result}</span>
      </div>
      <Heading level={3} className="mb-2">
        {title}
      </Heading>
      <p className="mono text-xs text-muted mb-4">— {brand}</p>
      <Description size="sm">
        {description}
      </Description>
    </div>
  );
}

export function Portfolio() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();
  const f = inView ? "animate-fade-in-up" : "opacity-0";

  return (
    <section
      id="portfolio"
      ref={ref}
      className="border-t border-line px-6 py-24 md:px-12"
    >
      <div className="mx-auto max-w-6xl">
        <Badge 
          label="03 — Work"
          animated={inView}
          delay={0.05}
          className="mb-5"
        />

        <Heading 
          level={2}
          className={`${f} mb-5 max-w-3xl`}
          style={{ animationDelay: "0.12s" }}
        >
          Projects that <span className="text-iris">moved the needle</span>
        </Heading>

        <Description 
          size="md"
          className={`${f} mb-14 max-w-md`}
          style={{ animationDelay: "0.2s" }}
        >
          From 0 to revenue. Strategy that sticks. Work that matters.
        </Description>

        <div className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-2">
          {portfolio.map((p, i) => (
            <PortfolioCard
              key={p.n}
              n={p.n}
              title={p.title}
              brand={p.brand}
              result={p.result}
              description={p.description}
              inView={inView}
              delay={0.28 + i * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
