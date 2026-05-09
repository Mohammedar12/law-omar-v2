'use client'

import { MessageCircle } from 'lucide-react'

const WHATSAPP_URL = 'https://wa.me/966503375000'

export default function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact via WhatsApp"
      className="
        fixed bottom-6 end-6 z-50
        flex h-14 w-14 items-center justify-center
        rounded-full bg-[var(--color-primary)]
        shadow-[0_4px_24px_oklch(from_var(--color-primary)_l_c_h_/_0.35)]
        transition-all duration-[180ms]
        hover:bg-[var(--color-primary-hover)]
        hover:shadow-[0_6px_30px_oklch(from_var(--color-primary)_l_c_h_/_0.5)]
        animate-pulse-subtle
      "
    >
      <MessageCircle size={24} className="text-[var(--color-bg)]" aria-hidden="true" />
    </a>
  )
}
