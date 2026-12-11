import Link from "next/link";

const sections = [
  { href: "/work", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "Experience" },
  { href: "/playground", label: "Playground" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader({ current }: { current?: string }) {
  return (
    <header className="site-header site-container">
      <Link className="wordmark" href="/#index" aria-label="Nguyen Van Dung, home">vd</Link>
      <nav className="main-nav" aria-label="Main navigation">
        {sections.map(({ href, label }, index) => (
          <Link aria-current={current === href ? "page" : undefined} href={href} key={href}>
            <span>{String(index + 1).padStart(2, "0")}</span>{label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter({ name = "Nguyen Van Dung", compact = false }: { name?: string; compact?: boolean }) {
  return (
    <footer className={`site-footer site-container${compact ? " site-footer-compact" : ""}`}>
      <span>{name}, Da Nang</span>
      <div>
        <a href="https://github.com/vandungz">GitHub</a>
        <a href="https://linkedin.com/in/vandungz">LinkedIn</a>
        <a href="mailto:dungz.work@gmail.com">Email</a>
      </div>
    </footer>
  );
}
