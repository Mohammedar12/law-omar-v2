"use client";

import { useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const t = useTranslations("hero");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const containerRef = useRef<HTMLElement>(null);
  const goldLineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ delay: 0.4 });

      tl.from(".hero-eyebrow", {
        opacity: 0,
        y: 20,
        duration: 0.7,
        ease: "power3.out",
      })
        .from(
          ".hero-title",
          { opacity: 0, y: 40, duration: 1, ease: "power3.out" },
          "-=0.3",
        )
        .from(
          goldLineRef.current,
          {
            scaleX: 0,
            duration: 0.9,
            ease: "power3.out",
            transformOrigin: isRTL ? "right" : "left",
          },
          "-=0.4",
        )
        .from(
          ".hero-tagline",
          { opacity: 0, y: 20, duration: 0.7, ease: "power3.out" },
          "-=0.5",
        )
        .from(
          ".hero-ctas",
          { opacity: 0, y: 20, duration: 0.6, ease: "power3.out" },
          "-=0.4",
        )
        .from(
          ".hero-scroll",
          { opacity: 0, duration: 0.5, ease: "power3.out" },
          "-=0.2",
        );
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1800&q=80"
          alt="Law firm background"
          fill
          className="object-cover object-center"
          priority
          crossOrigin="anonymous"
        />
        {/* Dark overlay — two layers for depth */}
        <div className="absolute inset-0 bg-[var(--color-bg)]/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg)] via-transparent to-[var(--color-bg)]/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10  py-32">
        {/* Eyebrow */}
        <p className="hero-eyebrow text-primary text-sm tracking-[0.25em] uppercase mb-8 font-sans">
          {isRTL ? "جدة، المملكة العربية السعودية" : "Jeddah, Saudi Arabia"}
        </p>

        {/* Firm name */}
        <h1
          className={`hero-title text-hero text-text text-balance mb-6 ${
            isRTL ? "font-sans leading-tight" : "font-serif"
          }`}
        >
          {t("firm_name")}
        </h1>

        {/* Animated gold line */}
        <div
          ref={goldLineRef}
          className="  mb-8"
          style={{
            height: "1px",
            width: "120px",
            backgroundColor: "var(--color-primary)",
            opacity: 0.7,
          }}
        />

        {/* Tagline */}
        <p
          className={`hero-tagline text-lg-fluid text-text mb-14 max-w-2xl text-balance ${
            isRTL ? "font-sans" : "font-serif italic"
          }`}
        >
          {t("tagline")}
        </p>

        {/* CTAs */}
        <div className="hero-ctas flex flex-wrap gap-4 ">
          <a
            href={`/${locale}#contact`}
            className="bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-bg)] font-medium px-8 py-4 rounded-sm tracking-wide transition-colors duration-180 text-sm"
          >
            {t("cta_book")}
          </a>
          <a
            href={`/${locale}#about`}
            className="border border-[var(--color-primary)]/40 hover:border-[var(--color-primary)] text-[var(--color-text)] hover:text-[var(--color-primary)] font-medium px-8 py-4 rounded-sm tracking-wide transition-colors duration-180 text-sm"
          >
            {t("cta_learn")}
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--color-text-muted)] z-10">
        <span className="text-xs tracking-widest uppercase">{t("scroll")}</span>
        <ChevronDown size={18} className="animate-bounce" />
      </div>
    </section>
  );
}
