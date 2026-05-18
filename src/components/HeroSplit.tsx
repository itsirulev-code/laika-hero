import { useInViewAnimation } from "../hooks/useInViewAnimation";
import { MuxVideo } from "./MuxVideo";

const MUX =
  "https://stream.mux.com/4IMYGcL01xjs7ek5ANO17JC4VQVUTsojZlnw4fXzwSxc.m3u8";

export function HeroSplit() {
  const { ref, inView } = useInViewAnimation<HTMLElement>();
  const f = inView ? "animate-fade-in-up" : "opacity-0";

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* LEFT — text */}
        <div className="flex flex-col justify-between px-6 py-7 md:px-12">
          <nav className="flex items-center justify-between">
            <span className="display text-base font-semibold tracking-tight">
              LAIKA STUDIO
            </span>
            <span className="mono hidden text-[11px] uppercase text-muted sm:block">
              40.71&deg;N
            </span>
          </nav>

          <div className="py-16">
            <p
              className={`${f} mono mb-7 flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] text-muted`}
              style={{ animationDelay: "0.1s" }}
            >
              <span className="inline-block h-1.5 w-1.5 bg-accent" />
              Creative digital marketing — New York
            </p>
            <h1
              className={`${f} display text-[clamp(2.4rem,5.5vw,4.6rem)] uppercase`}
              style={{ animationDelay: "0.22s" }}
            >
              We won&rsquo;t promise
              <br />
              you the <span className="text-iris">moon</span>
            </h1>
            <p
              className={`${f} mt-6 max-w-md text-base leading-relaxed text-muted`}
              style={{ animationDelay: "0.36s" }}
            >
              We chart the route instead — full-funnel digital marketing for
              brands that move. Engineered as a system, measured by real
              numbers.
            </p>
            <div
              className={`${f} mt-8 flex flex-col gap-3 sm:flex-row`}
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

          <div className="mono flex items-center justify-between text-[10.5px] uppercase text-muted">
            <span>[ 01 — Mission brief ]</span>
            <span>Est. 2026</span>
          </div>
        </div>

        {/* RIGHT — framed video panel */}
        <div className="relative p-6 md:p-10">
          <div className="relative h-full min-h-[55vh] overflow-hidden border border-line lg:min-h-0">
            <MuxVideo
              src={MUX}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(0deg, rgba(6,7,11,0.6) 0%, rgba(6,7,11,0) 45%)",
              }}
            />
            <span className="absolute top-0 left-0 h-4 w-4 border-t border-l border-accent" />
            <span className="absolute top-0 right-0 h-4 w-4 border-t border-r border-accent" />
            <span className="absolute bottom-0 left-0 h-4 w-4 border-b border-l border-accent" />
            <span className="absolute right-0 bottom-0 h-4 w-4 border-r border-b border-accent" />
            <div className="mono absolute right-0 bottom-0 left-0 flex items-center justify-between px-4 py-2.5 text-[10px] uppercase text-muted">
              <span className="flex items-center gap-1.5">
                <span className="inline-block h-1.5 w-1.5 bg-accent" />
                Live feed
              </span>
              <span>Signal · ON</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
