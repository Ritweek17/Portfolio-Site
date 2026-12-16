import { portfolioService } from "../../services/portfolioService";
import { getBrandIcon } from "../../utils/iconMap";

function Footer({ onNavigate }) {
  const profile = portfolioService.getProfile();
  const socialLinks = portfolioService.getFooterSocialLinks();
  const { primary, secondary } = portfolioService.getNavigation();

  const handleLinkClick = (event, href) => {
    if (onNavigate && href.startsWith("#")) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer
      className="theme-surface-transition relative z-10 border-t border-hairline backdrop-blur-md"
      style={{ backgroundColor: "var(--surface-panel)" }}
    >
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, "#home")}
              className="font-display text-2xl font-bold tracking-[0.14em] text-ink hover:text-accent transition-colors"
            >
              {profile.brandWordmark}
              <span className="text-accent">.</span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {profile.fullName} — {profile.role}
            </p>
            <p className="mt-1 font-mono text-xs text-ink-muted">
              {profile.location} · {profile.educationSummary.institution}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-14">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Navigation
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {primary.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => handleLinkClick(e, item.href)}
                      className="text-ink-muted hover:text-ink transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                Sections
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                {secondary
                  .filter((item) => item.id !== "services" && item.id !== "blog")
                  .map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href)}
                        className="text-ink-muted hover:text-ink transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
          </div>

          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              Connect
            </p>
            <div className="mt-3 flex items-center gap-3">
              {socialLinks
                .filter((social) => Boolean(social.url))
                .map((social) => {
                  const Icon = getBrandIcon(social.iconKey);
                  return (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${profile.firstName}'s ${social.name}`}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-elevated text-lg text-ink-muted transition-colors hover:border-hairline-strong hover:text-ink"
                    >
                      <Icon />
                    </a>
                  );
                })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>Built with React, Vite &amp; Tailwind CSS</p>
          <p>
            © {profile.copyrightYear} {profile.fullName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
