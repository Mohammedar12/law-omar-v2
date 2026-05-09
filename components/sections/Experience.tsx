'use client'

import { useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const items = [
  { key: 'item_1' },
  { key: 'item_2' },
  { key: 'item_3' },
  { key: 'item_4' },
  { key: 'item_5' },
  { key: 'item_6' },
] as const

export default function Experience() {
  const t = useTranslations('experience')
  const locale = useLocale()
  const isRTL = locale === 'ar'
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(() => {
    const items = gsap.utils.toArray<HTMLElement>('.timeline-item')
    items.forEach((item, i) => {
      gsap.from(item, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        delay: i * 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: item,
          start: 'top 85%',
        },
      })
    })

    gsap.from('.exp-heading', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.exp-heading', start: 'top 85%' },
    })
  }, { scope: sectionRef })

  return (
    <section
      id="experience"
      ref={sectionRef}
      dir={isRTL ? 'rtl' : 'ltr'}
      className="bg-[var(--color-surface)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        {/* Header */}
        <div className="exp-heading mb-16 text-center">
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

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute start-1/2 top-0 hidden h-full w-px -translate-x-1/2 md:block"
            style={{ background: 'linear-gradient(to bottom, transparent, var(--color-primary), transparent)', opacity: 0.4 }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-12">
            {items.map(({ key }, index) => {
              const isLeft = index % 2 === 0
              return (
                <div
                  key={key}
                  className={`timeline-item relative flex flex-col md:flex-row ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } items-center gap-6 md:gap-0`}
                >
                  {/* Content card */}
                  <div
                    className={`w-full md:w-[calc(50%-2rem)] ${
                      isLeft ? 'md:pe-10 md:text-end' : 'md:ps-10 md:text-start'
                    }`}
                  >
                    <div className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface-2)] p-6 transition-colors duration-[180ms] hover:border-[color-mix(in_oklab,var(--color-primary)_30%,transparent)]">
                      <span className="mb-2 block text-sm font-semibold text-[var(--color-primary)]">
                        {t(`${key}_year` as any)}
                      </span>
                      <h3 className={`mb-2 ${isRTL ? 'font-sans' : 'font-serif'} text-base font-semibold text-[var(--color-text)]`}>
                        {t(`${key}_title` as any)}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--color-text-muted)]">
                        {t(`${key}_desc` as any)}
                      </p>
                    </div>
                  </div>

                  {/* Centre dot */}
                  <div className="relative z-10 hidden h-4 w-4 shrink-0 rounded-full border-2 border-[var(--color-primary)] bg-[var(--color-surface)] md:block" />

                  {/* Spacer for opposite side */}
                  <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
