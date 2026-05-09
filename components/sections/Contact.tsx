'use client'

import { useRef, useState } from 'react'
import { useTranslations, useLocale } from 'next-intl'
import { useForm } from 'react-hook-form'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MessageCircle, CheckCircle } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

type FormData = {
  fullName: string
  phone: string
  email: string
  service: string
  message: string
  language: string
}

const WHATSAPP_URL = 'https://wa.me/966503375000'

export default function Contact() {
  const t = useTranslations('contact')
  const locale = useLocale()
  const isRTL = locale === 'ar'
  const sectionRef = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>()

  useGSAP(() => {
    gsap.from('.contact-heading', {
      opacity: 0,
      y: 30,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-heading', start: 'top 85%' },
    })
    gsap.from('.contact-form', {
      opacity: 0,
      y: 40,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.contact-form', start: 'top 88%' },
    })
  }, { scope: sectionRef })

  const onSubmit = async (_data: FormData) => {
    // Simulate submission — connect to a real backend as needed
    await new Promise((r) => setTimeout(r, 800))
    setSubmitted(true)
    reset()
  }

  const inputClass =
    'w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-2)] px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] outline-none transition-colors duration-[180ms] focus:border-[var(--color-primary)] focus:ring-0'

  const labelClass = 'mb-1.5 block text-sm text-[var(--color-text-muted)]'

  return (
    <section
      id="contact"
      ref={sectionRef}
      dir={isRTL ? 'rtl' : 'ltr'}
      className="bg-[var(--color-bg)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        {/* Header */}
        <div className="contact-heading mb-12 text-center">
          <p className="mb-3 text-sm font-medium uppercase tracking-widest text-[var(--color-primary)]">
            {t('section_label')}
          </p>
          <h2 className={`${isRTL ? 'font-sans' : 'font-serif'} text-[var(--color-text)] text-xl lg:text-2xl`}>
            {t('title')}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--color-text-muted)]">
            {t('subtitle')}
          </p>
        </div>

        {/* Success state */}
        {submitted ? (
          <div className="contact-form flex flex-col items-center gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-12 text-center">
            <CheckCircle size={40} className="text-[var(--color-primary)]" />
            <p className="text-base text-[var(--color-text)]">{t('success')}</p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="contact-form rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 lg:p-10"
          >
            {/* Row: name + phone */}
            <div className="mb-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="fullName" className={labelClass}>
                  {t('name_label')}
                </label>
                <input
                  id="fullName"
                  type="text"
                  placeholder={t('name_placeholder')}
                  className={inputClass}
                  {...register('fullName', { required: t('required') })}
                />
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-400">{errors.fullName.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className={labelClass}>
                  {t('phone_label')}
                </label>
                <input
                  id="phone"
                  type="tel"
                  placeholder={t('phone_placeholder')}
                  className={inputClass}
                  {...register('phone', { required: t('required') })}
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div className="mb-5">
              <label htmlFor="email" className={labelClass}>
                {t('email_label')}
              </label>
              <input
                id="email"
                type="email"
                placeholder={t('email_placeholder')}
                className={inputClass}
                {...register('email', {
                  required: t('required'),
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: t('required') },
                })}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
              )}
            </div>

            {/* Row: service + language */}
            <div className="mb-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="service" className={labelClass}>
                  {t('service_label')}
                </label>
                <select
                  id="service"
                  className={inputClass}
                  {...register('service', { required: t('required') })}
                >
                  <option value="">{t('service_placeholder')}</option>
                  <option value="advocacy">{t('service_advocacy')}</option>
                  <option value="arbitration">{t('service_arbitration')}</option>
                  <option value="consulting">{t('service_consulting')}</option>
                  <option value="translation">{t('service_translation')}</option>
                  <option value="boundary">{t('service_boundary')}</option>
                  <option value="humanrights">{t('service_humanrights')}</option>
                </select>
                {errors.service && (
                  <p className="mt-1 text-xs text-red-400">{errors.service.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="language" className={labelClass}>
                  {t('lang_label')}
                </label>
                <select id="language" className={inputClass} {...register('language')}>
                  <option value="ar">{t('lang_ar')}</option>
                  <option value="en">{t('lang_en')}</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="mb-8">
              <label htmlFor="message" className={labelClass}>
                {t('message_label')}
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder={t('message_placeholder')}
                className={`${inputClass} resize-none`}
                {...register('message', { required: t('required') })}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-[var(--radius-md)] bg-[var(--color-primary)] px-8 py-3.5 text-sm font-semibold text-[var(--color-bg)] transition-colors duration-[180ms] hover:bg-[var(--color-primary-hover)] disabled:opacity-60"
            >
              {isSubmitting ? '…' : t('submit')}
            </button>

            {/* WhatsApp alternative */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <div className="h-px flex-1 bg-[var(--color-border)]" aria-hidden="true" />
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[var(--color-text-muted)] transition-colors duration-[180ms] hover:text-[var(--color-primary)]"
              >
                <MessageCircle size={16} aria-hidden="true" />
                {t('whatsapp_alt')}
              </a>
              <div className="h-px flex-1 bg-[var(--color-border)]" aria-hidden="true" />
            </div>
          </form>
        )}
      </div>
    </section>
  )
}
