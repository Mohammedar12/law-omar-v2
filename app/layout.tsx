// Root layout — html/body tags are rendered by app/[locale]/layout.tsx
// This file must exist but delegates all structure to the locale layout.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}
