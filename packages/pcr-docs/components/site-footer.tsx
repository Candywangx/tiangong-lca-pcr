import { familyFooterCopy, familySites } from '@/lib/family-sites';

/**
 * Static server-rendered footer exposing direct HTML links to all sibling TianGong sites.
 * Kept concise and CSS-classed so every exported page stays within tight payload budgets
 * while exposing full ecosystem crawl paths without requiring JavaScript.
 */
export function SiteFooter({
  locale,
  variant = 'docs',
}: {
  locale: string;
  variant?: 'home' | 'docs';
}) {
  const sites = familySites(locale);
  const copy = familyFooterCopy(locale);

  return (
    <footer
      className={
        variant === 'home'
          ? 'pcr-site-footer pcr-site-footer--home'
          : 'pcr-site-footer not-prose'
      }
    >
      <div className={variant === 'home' ? 'pcr-shell pcr-site-footer-inner' : 'pcr-site-footer-inner'}>
        <nav className="pcr-site-footer-nav" aria-label={copy.navLabel}>
          <span className="pcr-site-footer-heading">{copy.heading}</span>
          <ul className="pcr-site-footer-links">
            {sites.map((site) => (
              <li key={site.id}>
                <a href={site.url}>{site.name}</a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="pcr-site-footer-note">{copy.attribution}</p>
      </div>
    </footer>
  );
}
