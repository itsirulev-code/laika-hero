import { PageHeader } from "../components/PageHeader";
import { Badge } from "../components/Badge";
import { Corners } from "../components/Corners";

function Field({
  label,
  placeholder,
  type = "text",
}: {
  label: string;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mono mb-2 block text-[11px] uppercase tracking-wider text-muted">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full border border-line bg-transparent px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-accent"
      />
    </div>
  );
}

function ContactRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div>
      <p className="mono mb-1.5 text-[11px] uppercase tracking-wider text-muted">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className="text-lg text-ink transition-colors hover:text-iris"
        >
          {value}
        </a>
      ) : (
        <p className="text-lg text-ink">{value}</p>
      )}
    </div>
  );
}

export function ContactPage() {
  return (
    <>
      <PageHeader
        badge="Contact"
        title={
          <>
            Ready for <span className="text-iris">launch</span>
          </>
        }
        intro="Tell us where your brand is headed. We'll map the route."
      />

      <section className="border-t border-line px-6 pb-24 md:px-12">
        <div className="mx-auto grid max-w-6xl gap-px border border-line bg-line lg:grid-cols-[1.2fr_0.8fr]">
          {/* form */}
          <div className="relative bg-bg p-8 md:p-12">
            <Corners size="sm" />
            <Badge label="Mission brief" className="mb-8" />
            <form
              className="flex flex-col gap-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <Field label="Name" placeholder="Your name" />
              <Field label="Email" placeholder="you@company.com" type="email" />
              <Field label="Company" placeholder="Brand / company" />
              <div>
                <label className="mono mb-2 block text-[11px] uppercase tracking-wider text-muted">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="What are you building?"
                  className="w-full resize-none border border-line bg-transparent px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-accent"
                />
              </div>
              <button
                type="submit"
                className="mono mt-2 inline-flex w-fit items-center gap-2 bg-ink px-7 py-4 text-xs uppercase text-bg transition-colors hover:bg-accent"
              >
                Send brief <span>&rarr;</span>
              </button>
            </form>
          </div>

          {/* direct contact */}
          <div className="relative bg-bg p-8 md:p-12">
            <Corners size="sm" />
            <Badge label="Direct" className="mb-8" />
            <div className="flex flex-col gap-8">
              <ContactRow
                label="Email"
                value="hello@laika.studio"
                href="mailto:hello@laika.studio"
              />
              <ContactRow label="Location" value="New York, USA" />
              <ContactRow
                label="Availability"
                value="Open for missions — 2026"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
