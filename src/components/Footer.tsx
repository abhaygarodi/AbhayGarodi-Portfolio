import Link from "next/link";
import SocialIcon from "./SocialIcon";
import { navLinks, site, socials } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page py-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-[15px] font-semibold text-ink">{site.name}</div>
          <div className="text-sm text-ink-subtle mt-1">
            {site.role} · {site.location}
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Footer">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-ink-muted hover:text-ink transition-colors">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1 -ml-2 md:ml-0">
          {socials.slice(0, 4).map((s) => (
            <a
              key={s.key}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-ink-subtle hover:text-ink hover:bg-panel-2 transition-colors"
            >
              <SocialIcon name={s.key} />
            </a>
          ))}
          <a
            href={`mailto:${site.email}`}
            aria-label="Email"
            className="w-9 h-9 rounded-lg flex items-center justify-center text-ink-subtle hover:text-ink hover:bg-panel-2 transition-colors"
          >
            <span aria-hidden="true" className="icon text-[20px]">mail</span>
          </a>
        </div>
      </div>
      <div className="page pb-8">
        <p className="text-xs text-ink-subtle">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
