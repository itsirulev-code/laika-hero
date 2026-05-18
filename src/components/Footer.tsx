import { CTA } from "./CTA";

const footerLinks = {
  Services: [
    { label: "Social & Content", href: "#services" },
    { label: "Production", href: "#services" },
    { label: "Paid Media", href: "#services" },
    { label: "Growth & Strategy", href: "#services" },
  ],
  Company: [
    { label: "About", href: "#" },
    { label: "Work", href: "#portfolio" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  Socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "TikTok", href: "https://tiktok.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Email", href: "mailto:hello@laika.studio" },
  ],
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-line px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        {/* CTA Section */}
        <div className="mb-20 border-b border-line pb-20">
          <h2 className="display text-3xl md:text-4xl uppercase mb-8">
            Ready to move?
          </h2>
          <p className="text-muted max-w-md mb-8">
            Let's build something that works. Full-funnel strategy, real results.
          </p>
          <CTA 
            label="Start a conversation" 
            href="mailto:hello@laika.studio"
            variant="primary"
          />
        </div>

        {/* Links Grid */}
        <div className="grid gap-12 md:grid-cols-4 mb-16">
          {/* Logo / Brand */}
          <div>
            <span className="display text-base font-semibold">LAIKA</span>
            <p className="mono text-xs text-muted mt-4 leading-relaxed">
              Creative digital marketing<br/>
              built for brands that move.
            </p>
          </div>

          {/* Services Links */}
          <div>
            <p className="mono text-xs text-accent uppercase tracking-[0.3em] mb-4">Services</p>
            <ul className="space-y-2">
              {footerLinks.Services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-ink transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <p className="mono text-xs text-accent uppercase tracking-[0.3em] mb-4">Company</p>
            <ul className="space-y-2">
              {footerLinks.Company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-ink transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <p className="mono text-xs text-accent uppercase tracking-[0.3em] mb-4">Follow</p>
            <ul className="space-y-2">
              {footerLinks.Socials.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-iris transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-line/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="mono text-xs text-muted">
            © {currentYear} LAIKA STUDIO. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="mono text-xs text-muted hover:text-ink transition-colors">Privacy</a>
            <a href="#" className="mono text-xs text-muted hover:text-ink transition-colors">Terms</a>
            <a href="#" className="mono text-xs text-muted hover:text-iris transition-colors">Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
