import { PageHeader } from "../components/PageHeader";
import { Badge } from "../components/Badge";
import { Heading } from "../components/Heading";
import { Description } from "../components/Description";
import { Corners } from "../components/Corners";

const values = [
  {
    n: "01",
    t: "Honesty first",
    d: "No vanity metrics, no hype. We show you the numbers that actually move the business.",
  },
  {
    n: "02",
    t: "System over luck",
    d: "Every result is engineered — strategy, testing, iteration. Repeatable, not random.",
  },
  {
    n: "03",
    t: "Founder-led",
    d: "You work directly with the people doing the thinking. Small team, full ownership.",
  },
];

export function StudioPage() {
  return (
    <>
      <PageHeader
        badge="Studio"
        title={
          <>
            Run by someone who{" "}
            <span className="text-iris">reads the fine print</span>
          </>
        }
        intro="Laika is a small, founder-led studio. Before marketing, our founder practiced law — which is why we don't trade in hype."
      />

      <section className="border-t border-line px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <Badge label="Approach" className="mb-5" />
          <Heading level={2} className="mb-14 max-w-3xl">
            How we <span className="text-iris">work</span>
          </Heading>

          <div className="grid gap-px border border-line bg-line md:grid-cols-3">
            {values.map((v) => (
              <div key={v.n} className="relative bg-bg p-8 md:p-10">
                <Corners size="sm" />
                <Badge label={v.n} className="!mb-5" />
                <Heading level={3} className="mt-5">
                  {v.t}
                </Heading>
                <Description size="sm" className="mt-3">
                  {v.d}
                </Description>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
