import type { ReactNode } from "react";
import { Badge } from "./Badge";
import { Heading } from "./Heading";
import { Description } from "./Description";

export function PageHeader({
  badge,
  title,
  intro,
}: {
  badge: string;
  title: ReactNode;
  intro?: string;
}) {
  return (
    <section className="px-6 pt-36 pb-14 md:px-12 md:pt-48">
      <div className="mx-auto max-w-6xl">
        <Badge label={badge} animated delay={0.05} className="mb-5" />
        <Heading level={2} animated delay={0.14} className="max-w-4xl">
          {title}
        </Heading>
        {intro && (
          <Description animated delay={0.24} size="md" className="mt-7 max-w-md">
            {intro}
          </Description>
        )}
      </div>
    </section>
  );
}
