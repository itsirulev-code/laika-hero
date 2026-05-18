import { useState } from "react";
import { Link, NavLink } from "react-router-dom";

const links = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/studio", label: "Studio" },
  { to: "/contact", label: "Contact" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `mono text-[11px] uppercase tracking-wider transition-colors ${
    isActive ? "text-ink" : "text-muted hover:text-ink"
  }`;

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className="flex items-center justify-between px-6 py-4 backdrop-blur-md md:px-12"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,7,11,0.92) 0%, rgba(6,7,11,0) 100%)",
        }}
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="display text-base font-semibold tracking-tight uppercase"
        >
          Laika Studio
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to="/contact"
          className="mono hidden items-center gap-2 border border-line px-5 py-2.5 text-[11px] uppercase text-ink transition-colors hover:border-accent sm:inline-flex"
        >
          Start a project <span>&rarr;</span>
        </Link>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="mono text-[11px] uppercase tracking-wider text-ink md:hidden"
          aria-label="Menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div className="border-b border-line bg-bg px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={linkClass}
              >
                {l.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mono mt-2 inline-flex w-fit items-center gap-2 border border-line px-5 py-2.5 text-[11px] uppercase text-ink"
            >
              Start a project <span>&rarr;</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
