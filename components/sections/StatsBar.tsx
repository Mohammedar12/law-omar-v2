'use client'

import { useRef, useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

interface Stat {
  valueKey: string
  suffixKey: string
  labelKey: string
}

const STATS: Stat[] = [
  { valueKey: 'years_value', suffixKey: 'years_suffix', labelKey: 'years_label' },
  { valueKey: 'books_value', suffixKey: 'books_suffix', labelKey: 'books_label' },
  { valueKey: 'hague_value', suffixKey: 'hague_suffix', labelKey: 'hague_label' },
  { valueKey: 'universities_value', suffixKey: 'universities_suffix', labelKey: 'universities_label' },
]

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const obj = { val: 0 }
    ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(obj, {
          val: target,
          duration: 1.8,
          ease: 'power2.out',
          onUpdate: () => setDisplay(Math.round(obj.val)),
        })
      },
    })
  }, { scope: ref })

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  )
}

export default function StatsBar() {
  const t = useTranslations('stats')
  const locale = useLocale()
  const isRTL = locale === 'ar'
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from('.stat-item', {
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once: true,
        },
      })
    },
    { scope: containerRef }
  )

  return (
    <section
      ref={containerRef}
      className="bg-[var(--color-surface)] border-y border-[var(--color-border)]"
      dir={isRTL ? 'rtl' : 'ltr'}
      aria-label="Firm statistics"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-4">
        {STATS.map((stat) => (
          <div
            key={stat.labelKey}
            className="stat-item flex flex-col items-center text-center gap-3 lg:border-e border-[var(--color-border)] last:border-0"
          >
            <p
              className={`text-2xl-fluid font-serif text-[var(--color-primary)] leading-none ${
                isRTL ? 'font-sans' : ''
              }`}
            >
              <AnimatedNumber
                target={parseInt(t(stat.valueKey))}
                suffix={t(stat.suffixKey)}
              />
            </p>
            <p className="text-[var(--color-text-muted)] text-sm leading-snug max-w-[140px]">
              {t(stat.labelKey)}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
