import { useInViewAnimation } from "../hooks/useInViewAnimation";
import { MuxVideo } from "./MuxVideo";

const MUX =
  "https://stream.mux.com/4IMYGcL01xjs7ek5ANO17JC4VQVUTsojZlnw4fXzwSxc.m3u8";

export function HeroCentered() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();
  const f = inView ? "animate-fade-in-up" : "opacity-0";

  return (
    <section
      ref={ref}
      className="relative flex min-h-screen flex-col overflow-hidden"
    >
      <MuxVideo
        src={MUX}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 95% 85% at 50% 45%, rgba(6,7,11,0.55) 0%, rgba(6,7,11,0.92) 100%)",
        }}
      />

      <div className="pointer-events-none absolute inset-5 z-20 hidden md:block">
        <span className="absolute top-0 left-0 h-5 w-5 border-t border-l border-accent/55" />
        <span className="absolute top-0 right-0 h-5 w-5 border-t border-r border-accent/55" />
        <span className="absolute bottom-0 left-0 h-5 w-5 border-b border-l border-accent/55" />
        <span className="absolute right-0 bottom-0 h-5 w-5 border-r border-b border-accent/55" />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col">
        <nav className="flex items-center justify-between px-6 py-6 md:px-12">
          <span className="display text-base font-semibold tracking-tight">
            LAIKA STUDIO
          </span>
          <span className="mono hidden text-[11px] uppercase text-muted sm:block">
            New York — 40.71&deg;N
          </span>
        </nav>

        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <p
            className={`${f} mono mb-7 flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-muted`}
            style={{ animationDelay: "0.1s" }}
          >
            <span className="inline-block h-1.5 w-1.5 bg-accent" />
            Creative digital marketing
          </p>
          <h1
            className={`${f} display text-[clamp(2.8rem,8vw,7rem)] uppercase`}
            style={{ animationDelay: "0.22s" }}
          >
            We won&rsquo;t promise
            <br />
            you the <span className="text-iris">moon</span>
          </h1>
          <p
            className={`${f} mt-7 max-w-lg text-base leading-relaxed text-muted md:text-lg`}
            style={{ animationDelay: "0.36s" }}
          >
            We chart the route instead — full-funnel digital marketing for
            brands that move. Engineered as a system, measured by real numbers.
          </p>
          <div
            className={`${f} mt-9 flex flex-col gap-3 sm:flex-row`}
            style={{ animationDelay: "0.5s" }}
          >
            <a
              href="#services"
              className="mono inline-flex items-center justify-center gap-2 bg-ink px-7 py-4 text-xs uppercase text-bg transition-colors hover:bg-accent"
            >
              See our work <span>&rarr;</span>
            </a>
            <a
              href="#services"
              className="mono inline-flex items-center justify-center gap-2 border border-line px-7 py-4 text-xs uppercase text-ink transition-colors hover:border-accent"
            >
              Start a project <span>&rarr;</span>
            </a>
          </div>
        </div>

        <div className="mono flex items-center justify-between border-t border-line/60 px-6 py-3 text-[10.5px] uppercase text-muted md:px-12">
          <span>&darr; Scroll — our expertise</span>
          <span>Est. New York · 2026</span>
        </div>
      </div>
    </section>
  );
}
