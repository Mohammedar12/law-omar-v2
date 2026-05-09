'use client'

import { useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = ['t1', 't2', 't3'] as const

export default function Testimonials() {
  const t = useTranslations('testimonials')
  const locale = useLocale()
  const isRTL = locale === 'ar'
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.from('.testi-heading', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.testi-heading', start: 'top 85%' },
    })

    gsap.utils.toArray<HTMLElement>('.testi-card').forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: i * 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 88%' },
      })
    })
  }, { scope: sectionRef })

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      dir={isRTL ? 'rtl' : 'ltr'}
      className="bg-[var(--color-surface)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header */}
        <div className="testi-heading mb-16 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[var(--color-primary)]">
            {t('section_label')}
          </p>
          <h2 className={`${isRTL ? 'font-sans' : 'font-serif'} text-[var(--color-text)] text-xl lg:text-2xl`}>
            {t('title')}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-text-muted)]">
            {t('subtitle')}
          </p>
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((key) => (
            <figure
              key={key}
              className="testi-card flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-8 transition-colors duration-[180ms] hover:border-[color-mix(in_oklab,var(--color-primary)_30%,transparent)]"
            >
              {/* Gold quote mark */}
              <span
                className="mb-4 block font-serif text-5xl leading-none text-[var(--color-primary)] opacity-60 select-none"
                aria-hidden="true"
              >
                &ldquo;
              </span>

              <blockquote className="mb-6 flex-1 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {t(`${key}_quote` as any)}
              </blockquote>

              <figcaption>
                <div className="mb-3 h-px w-8 bg-[var(--color-primary)] opacity-50" aria-hidden="true" />
                <p className="text-sm font-semibold text-[var(--color-text)]">
                  {t(`${key}_name` as any)}
                </p>
                <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
                  {t(`${key}_title` as any)}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
