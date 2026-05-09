"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const isRTL = locale === "ar";

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      gsap.from(navRef.current, {
        y: -20,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.2,
      });
    },
    { scope: navRef },
  );

  const toggleLocale = () => {
    const next = locale === "ar" ? "en" : "ar";
    // Replace locale segment in pathname
    const segments = pathname.split("/");
    segments[1] = next;
    router.push(segments.join("/"));
  };

  const navLinks = [
    { key: "home", href: `/${locale}#home` },
    { key: "about", href: `/${locale}#about` },
    { key: "services", href: `/${locale}#services` },
    { key: "experience", href: `/${locale}#experience` },
    { key: "contact", href: `/${locale}#contact` },
  ];

  return (
    <header
      ref={navRef}
      className={`fixed top-0 py-3 backdrop-blur-md inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/75  border-b border-border"
          : "bg-background/20"
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-20"
        dir={isRTL ? "rtl" : "ltr"}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <Link href={`/${locale}`} className="flex flex-col leading-tight group">
          <span className={`text-white   text-sm tracking-widest uppercase  `}>
            {isRTL ? "مكتب د. عمر باخشب" : "Dr. Omar Bakhashab"}
          </span>
          <span className="text-[var(--color-text-muted)] text-xs tracking-wider">
            {isRTL ? "للمحاماة والتحكيم" : "Law Firm · Jeddah"}
          </span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {navLinks.map((link) => (
            <li key={link.key}>
              <a
                href={link.href}
                className="text-text hover:text-white text-sm tracking-wide transition-colors duration-180"
              >
                {t(link.key)}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleLocale}
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-bg)] text-sm font-medium px-5 py-2.5 rounded-sm tracking-wide transition-colors duration-180"
            aria-label="Switch language"
          >
            {t("language")}
          </button>
          <a
            href="https://wa.me/966503375000"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-bg)] text-sm font-medium px-5 py-2.5 rounded-sm tracking-wide transition-colors duration-180"
          >
            {t("whatsapp")}
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-[var(--color-text)] p-2"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          ref={mobileMenuRef}
          className="md:hidden bg-[var(--color-surface)] border-t border-[var(--color-border)] px-6 py-6 flex flex-col gap-5"
          dir={isRTL ? "rtl" : "ltr"}
        >
          {navLinks.map((link) => (
            <a
              key={link.key}
              href={link.href}
              className="text-[var(--color-text-muted)] hover:text-[var(--color-text)] text-base transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {t(link.key)}
            </a>
          ))}
          <div className="gold-divider" />
          <button
            onClick={() => {
              toggleLocale();
              setMenuOpen(false);
            }}
            className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] text-sm text-start transition-colors"
          >
            {t("language")}
          </button>
          <a
            href="https://wa.me/966503375000"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-bg)] text-sm font-medium px-5 py-2.5 rounded-sm text-center tracking-wide transition-colors"
          >
            {t("whatsapp")}
          </a>
        </div>
      )}
    </header>
  );
}
