import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react'

const WHATSAPP_URL = 'https://wa.me/966503375000'

export default function Footer() {
  const t = useTranslations('footer')
  const nav = useTranslations('nav')

  const navLinks = [
    { href: '#home', label: nav('home') },
    { href: '#about', label: nav('about') },
    { href: '#services', label: nav('services') },
    { href: '#experience', label: nav('experience') },
    { href: '#contact', label: nav('contact') },
  ]

  const serviceLinks = [
    'advocacy_title',
    'arbitration_title',
    'consulting_title',
    'translation_title',
    'boundary_title',
    'humanrights_title',
  ] as const

  const services = useTranslations('services')

  return (
    <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        {/* Top grid */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="mb-2 font-serif text-base font-semibold leading-snug text-[var(--color-text)]">
              {nav('home') === 'الرئيسية'
                ? 'مكتب الدكتور عمر بن أبوبكر بن أحمد باخشب'
                : 'Law Firm of Dr. Omar Bin Abubaker Bakhashab'}
            </p>
            <p className="text-xs leading-relaxed text-[var(--color-text-muted)]">
              {t('tagline')}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors duration-[180ms] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <MessageCircle size={16} aria-hidden="true" />
              </a>
              <a
                href="mailto:Dr.bakhashab@hotmail.com"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-muted)] transition-colors duration-[180ms] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <Mail size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
              {t('quick_links')}
            </p>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[var(--color-text-muted)] transition-colors duration-[180ms] hover:text-[var(--color-text)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
              {t('services_links')}
            </p>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((key) => (
                <li key={key}>
                  <a
                    href="#services"
                    className="text-sm text-[var(--color-text-muted)] transition-colors duration-[180ms] hover:text-[var(--color-text)]"
                  >
                    {services(key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
              {t('contact_info')}
            </p>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2.5">
                <Phone size={14} className="mt-0.5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                <div>
                  <a
                    href="tel:+966503375000"
                    className="block text-sm text-[var(--color-text-muted)] transition-colors duration-[180ms] hover:text-[var(--color-text)]"
                    dir="ltr"
                  >
                    {t('phone')}
                  </a>
                  <span className="block text-xs text-[var(--color-text-muted)] opacity-70" dir="ltr">
                    {t('fax')}
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={14} className="mt-0.5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                <a
                  href="mailto:Dr.bakhashab@hotmail.com"
                  className="text-sm text-[var(--color-text-muted)] transition-colors duration-[180ms] hover:text-[var(--color-text)]"
                >
                  {t('email')}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="mt-0.5 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
                <div>
                  <p className="text-sm text-[var(--color-text-muted)]">{t('pobox')}</p>
                  <p className="text-sm text-[var(--color-text-muted)]">{t('location')}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-[var(--color-border)]" aria-hidden="true" />

        {/* Bottom bar */}
        <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--color-text-muted)]">{t('copyright')}</p>
          <p className="text-xs text-[var(--color-text-muted)] opacity-60">{t('license')}</p>
        </div>
      </div>
    </footer>
  )
}
