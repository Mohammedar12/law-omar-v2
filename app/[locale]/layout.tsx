import type { Metadata } from "next";
import { Playfair_Display, Cairo } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import { locales, type Locale } from "@/i18n";
import "../globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  preload: false,
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Dr. Omar Bakhashab Law Firm | Jeddah, Saudi Arabia",
    template: "%s | Dr. Omar Bakhashab Law Firm",
  },
  description:
    "Leading law firm specialising in International Law, Arbitration, Legal Consulting & Translation. Founded by Dr. Omar Bakhashab — PhD Glasgow, MCIArb London, Member of The Hague Permanent Court of Arbitration.",
  keywords: [
    "law firm jeddah",
    "international arbitration saudi arabia",
    "dr omar bakhashab",
    "محكمة التحكيم الدولي",
    "مكتب محاماة جدة",
  ],
  openGraph: {
    type: "website",
    locale: "ar_SA",
    alternateLocale: "en_US",
    siteName: "Dr. Omar Bakhashab Law Firm",
  },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locales.includes(locale as Locale)) notFound();

  const messages = await getMessages();

  // a
  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`${playfair.variable} ${cairo.variable} bg-[#0a0a08]`}
    >
      <body className="font-sans  antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
