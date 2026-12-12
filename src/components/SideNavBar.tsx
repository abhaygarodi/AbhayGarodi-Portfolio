"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import SocialIcon from "./SocialIcon";
import { isNavActive, navLinks, site, socials } from "@/lib/site";

export default function SideNavBar() {
  const pathname = usePathname();

  return (
    <aside
      className="hidden lg:flex fixed inset-y-0 left-0 w-64 flex-col border-r border-line bg-panel z-40"
      aria-label="Sidebar"
    >
      {/* Profile */}
      <div className="px-6 pt-8 pb-6">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-11 h-11 rounded-full overflow-hidden ring-1 ring-line shrink-0">
            <Image
              src={site.photo}
              alt={site.name}
              fill
              sizes="44px"
              className="object-cover object-top"
            />
          </div>
          <div className="min-w-0">
            <div className="font-display text-[15px] font-bold text-ink leading-tight group-hover:text-accent transition-colors">
              {site.name}
            </div>
            <div className="text-[13px] text-ink-subtle leading-tight mt-0.5">{site.role}</div>
          </div>
        </Link>
        <div className="mt-4 inline-flex items-center gap-2 text-xs text-ink-muted">
          <span className="dot" />
          Open to opportunities
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3" aria-label="Main navigation">
        <ul className="flex flex-col gap-0.5">
          {navLinks.map((link) => {
            const active = isNavActive(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 h-10 px-3 rounded-lg text-[15px] transition-colors duration-150 ${
                    active
                      ? "bg-panel-2 text-ink font-medium"
                      : "text-ink-muted hover:text-ink hover:bg-panel-2/60"
                  }`}
                >
                  <span aria-hidden="true" className={`icon text-[20px] ${active ? "icon-fill text-accent" : ""}`}>
                    {link.icon}
                  </span>
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Actions */}
      <div className="px-6 pb-6 flex flex-col gap-3">
        <a href={`mailto:${site.email}`} className="btn-primary w-full">
          <span aria-hidden="true" className="icon text-[18px]">mail</span>
          Get in touch
        </a>
        <a href={site.resume} download={site.resumeFileName} className="btn-secondary w-full">
          <span aria-hidden="true" className="icon text-[18px]">download</span>
          Résumé
        </a>

        <div className="mt-2 pt-4 border-t border-line flex items-center justify-between">
          <div className="flex items-center gap-1">
            {socials.slice(0, 4).map((s) => (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-ink-subtle hover:text-ink hover:bg-panel-2 transition-colors"
              >
                <SocialIcon name={s.key} />
              </a>
            ))}
          </div>
          <ThemeToggle />
        </div>
      </div>
    </aside>
  );
}
