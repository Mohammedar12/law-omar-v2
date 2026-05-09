'use client'

import { useRef } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Scale, Gavel, MessageSquare, FileText, Globe, Heart } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  { icon: Scale, titleKey: 'advocacy_title', descKey: 'advocacy_desc' },
  { icon: Gavel, titleKey: 'arbitration_title', descKey: 'arbitration_desc' },
  { icon: MessageSquare, titleKey: 'consulting_title', descKey: 'consulting_desc' },
  { icon: FileText, titleKey: 'translation_title', descKey: 'translation_desc' },
  { icon: Globe, titleKey: 'boundary_title', descKey: 'boundary_desc' },
  { icon: Heart, titleKey: 'humanrights_title', descKey: 'humanrights_desc' },
]

export default function Services() {
  const t = useTranslations('services')
  const locale = useLocale()
  const isRTL = locale === 'ar'
  const sectionRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      gsap.from('.service-card', {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%',
          once: true,
        },
      })
    },
    { scope: sectionRef }
  )

  return (
    <section
      ref={sectionRef}
      id="services"
      className="section-padding bg-[var(--color-surface)]"
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="mb-16">
          <p className="text-[var(--color-primary)] text-xs tracking-[0.25em] uppercase mb-4">
            {t('section_label')}
          </p>
          <h2
            className={`text-2xl-fluid text-[var(--color-text)] max-w-xl text-balance mb-4 ${
              isRTL ? 'font-sans' : 'font-serif'
            }`}
          >
            {t('title')}
          </h2>
          <p className="text-[var(--color-text-muted)] max-w-lg text-sm leading-relaxed">
            {t('subtitle')}
          </p>
        </div>

        {/* Gold divider */}
        <div className="gold-divider mb-16" />

        {/* Services grid */}
        <div className="services-grid grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[var(--color-border)]">
          {SERVICES.map(({ icon: Icon, titleKey, descKey }) => (
            <article
              key={titleKey}
              className="service-card bg-[var(--color-surface)] p-8 lg:p-10 flex flex-col gap-6 group hover:bg-[var(--color-surface-2)] transition-colors duration-300"
            >
              {/* Gold icon line */}
              <div className="flex items-center gap-3">
                <div
                  className="h-px flex-shrink-0 w-8 bg-[var(--color-primary)]"
                  style={{ opacity: 0.5 }}
                />
                <Icon
                  size={18}
                  className="text-[var(--color-primary)] flex-shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3
                  className={`text-[var(--color-text)] text-base font-medium mb-3 ${
                    isRTL ? 'font-sans' : 'font-serif'
                  }`}
                >
                  {t(titleKey)}
                </h3>
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                  {t(descKey)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
