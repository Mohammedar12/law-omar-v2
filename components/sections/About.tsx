"use client";

import { useRef } from "react";
import { useTranslations, useLocale } from "next-intl";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { BookOpen, Globe, GraduationCap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const EDU = [
  { icon: GraduationCap, degreeKey: "edu_1_degree", schoolKey: "edu_1_school" },
  { icon: Globe, degreeKey: "edu_2_degree", schoolKey: "edu_2_school" },
  { icon: BookOpen, degreeKey: "edu_3_degree", schoolKey: "edu_3_school" },
];

export default function About() {
  const t = useTranslations("about");
  const locale = useLocale();
  const isRTL = locale === "ar";
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(".about-img", {
        opacity: 0,
        x: isRTL ? 40 : -40,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
      gsap.from(".about-content", {
        opacity: 0,
        x: isRTL ? -40 : 40,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
      gsap.from(".edu-item", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: ".edu-list", start: "top 85%", once: true },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-padding bg-background"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Section label */}
        <p className="text-background text-xs tracking-[0.25em] uppercase mb-14">
          {t("section_label")}
        </p>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Photo column */}
          <div className="about-img relative">
            <div className="relative aspect-[4/5] rounded-sm overflow-hidden">
              <Image
                src="/about.jpg"
                alt="Dr. Omar Bakhashab"
                fill
                className="object-cover object-center"
                crossOrigin="anonymous"
              />
              <div className="absolute inset-0 bg-[var(--color-bg)]/20" />
            </div>
            {/* Cambridge badge */}
            <div className="absolute -bottom-6 -end-6 bg-[var(--color-surface-2)] border border-[var(--color-border)] p-5 max-w-[260px]">
              <p className="text-[var(--color-primary)] text-xs tracking-wider uppercase mb-1">
                Cambridge University
              </p>
              <p className="text-[var(--color-text-muted)] text-xs leading-relaxed">
                {t("cambridge")}
              </p>
            </div>
          </div>

          {/* Bio column */}
          <div className="about-content pt-4">
            <h2
              className={`text-xl-fluid text-[var(--color-text)] mb-2 text-balance ${
                isRTL ? "font-sans" : "font-serif"
              }`}
            >
              {t("name")}
            </h2>
            <p className="text-[var(--color-primary)] text-sm mb-8">
              {t("credentials")}
            </p>

            <div className="space-y-5 mb-12">
              {(["bio_1", "bio_2", "bio_3"] as const).map((key) => (
                <p
                  key={key}
                  className="text-[var(--color-text-muted)] leading-relaxed text-sm lg:text-base"
                >
                  {t(key)}
                </p>
              ))}
            </div>

            {/* Gold divider */}
            <div className="gold-divider mb-10" />

            {/* Education */}
            <p className="text-[var(--color-text)] text-xs tracking-[0.2em] uppercase mb-6">
              {t("edu_title")}
            </p>

            <ul className="edu-list space-y-5" role="list">
              {EDU.map(({ icon: Icon, degreeKey, schoolKey }) => (
                <li key={degreeKey} className="edu-item flex items-start gap-4">
                  <span className="mt-0.5 flex-shrink-0 text-[var(--color-primary)]">
                    <Icon size={16} />
                  </span>
                  <div>
                    <p className="text-[var(--color-text)] text-sm font-medium">
                      {t(degreeKey)}
                    </p>
                    <p className="text-[var(--color-text-muted)] text-xs mt-0.5">
                      {t(schoolKey)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <div className="mt-10">
              <a
                href="#contact"
                className="inline-block border border-[var(--color-primary)] text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-[var(--color-bg)] text-sm font-medium px-7 py-3 rounded-sm tracking-wide transition-colors duration-180"
              >
                {t("cta_cv")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
