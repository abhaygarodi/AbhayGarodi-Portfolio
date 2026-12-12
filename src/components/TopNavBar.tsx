"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import SocialIcon from "./SocialIcon";
import { isNavActive, navLinks, site, socials } from "@/lib/site";

// Shown below the lg breakpoint; the sidebar takes over on desktop.
export default function TopNavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="lg:hidden fixed top-0 inset-x-0 z-50 h-16 border-b border-line bg-canvas/85 backdrop-blur-md">
        <div className="h-full px-5 sm:px-8 flex items-center justify-between gap-3 sm:gap-4">
          <Link href="/" className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-line shrink-0">
              <Image src={site.photo} alt="" fill sizes="32px" className="object-cover object-top" />
            </div>
            <span className="text-[14px] sm:text-[15px] font-bold tracking-[-0.02em] text-ink truncate">{site.name}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isNavActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
                    active ? "text-ink bg-panel-2 font-medium" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <ThemeToggle />
            <a
              href={site.resume}
              download={site.resumeFileName}
              className="btn-secondary btn-sm px-3 sm:px-3.5"
            >
              <span aria-hidden="true" className="icon text-[16px]">download</span>
              <span className="max-[379px]:sr-only">Résumé</span>
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-ink hover:bg-panel-2 transition-colors"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <span aria-hidden="true" className="icon text-[22px]">{open ? "close" : "menu"}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`md:hidden fixed inset-0 z-40 bg-black/40 transition-opacity duration-200 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <div
        id="mobile-menu"
        className={`md:hidden fixed top-16 inset-x-0 z-40 border-b border-line bg-canvas transition-all duration-200 ${
          open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        }`}
      >
        <nav className="px-5 py-3 flex flex-col" aria-label="Mobile navigation">
          {navLinks.map((link) => {
            const active = isNavActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 h-12 px-2 rounded-lg text-[16px] ${
                  active ? "text-ink font-medium" : "text-ink-muted"
                }`}
              >
                <span aria-hidden="true" className={`icon text-[20px] ${active ? "icon-fill text-accent" : ""}`}>
                  {link.icon}
                </span>
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="px-5 pb-5 pt-2 border-t border-line flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3 pt-3">
            <a href={site.resume} download={site.resumeFileName} className="btn-secondary">
              Résumé
            </a>
            <a href={`mailto:${site.email}`} className="btn-primary">
              Get in touch
            </a>
          </div>
          <div className="flex items-center justify-center gap-2">
            {socials.slice(0, 4).map((s) => (
              <a
                key={s.key}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-10 h-10 rounded-lg flex items-center justify-center text-ink-subtle hover:text-ink"
              >
                <SocialIcon name={s.key} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
