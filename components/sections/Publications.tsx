'use client'

import { useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BookOpen, FileText } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const books = ['book_1', 'book_2', 'book_3'] as const

export default function Publications() {
  const t = useTranslations('publications')
  const locale = useLocale()
  const isRTL = locale === 'ar'
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    gsap.from('.pub-heading', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.pub-heading', start: 'top 85%' },
    })

    gsap.utils.toArray<HTMLElement>('.book-card').forEach((card, i) => {
      gsap.from(card, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: i * 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: card, start: 'top 88%' },
      })
    })

    gsap.from('.papers-block', {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.papers-block', start: 'top 88%' },
    })
  }, { scope: sectionRef })

  return (
    <section
      id="publications"
      ref={sectionRef}
      dir={isRTL ? 'rtl' : 'ltr'}
      className="bg-[var(--color-bg)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Header */}
        <div className="pub-heading mb-16 text-center">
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

        {/* Book cards */}
        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {books.map((key) => (
            <article
              key={key}
              className="book-card flex flex-col rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 transition-colors duration-[180ms] hover:border-[color-mix(in_oklab,var(--color-primary)_40%,transparent)]"
            >
              {/* Gold line accent */}
              <div className="mb-6 h-px w-10 bg-[var(--color-primary)]" aria-hidden="true" />

              <div className="mb-3 flex items-start justify-between gap-3">
                <BookOpen
                  size={20}
                  className="mt-0.5 shrink-0 text-[var(--color-primary)]"
                  aria-hidden="true"
                />
                <span className="rounded-sm border border-[var(--color-border)] px-2 py-0.5 text-xs text-[var(--color-text-muted)]">
                  {t(`${key}_lang` as any)}
                </span>
              </div>

              <h3 className={`mb-3 ${isRTL ? 'font-sans' : 'font-serif'} text-base font-semibold leading-snug text-[var(--color-text)]`}>
                {t(`${key}_title` as any)}
              </h3>
              <p className="mt-auto text-sm leading-relaxed text-[var(--color-text-muted)]">
                {t(`${key}_desc` as any)}
              </p>
            </article>
          ))}
        </div>

        {/* Research papers block */}
        <div className="papers-block flex items-start gap-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
          <FileText
            size={22}
            className="mt-0.5 shrink-0 text-[var(--color-primary)]"
            aria-hidden="true"
          />
          <div>
            <h3 className={`mb-2 ${isRTL ? 'font-sans' : 'font-serif'} text-base font-semibold text-[var(--color-text)]`}>
              {t('papers_label')}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
              {t('papers_desc')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
