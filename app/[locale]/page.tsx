import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp'
import Hero from '@/components/sections/Hero'
import StatsBar from '@/components/sections/StatsBar'
import About from '@/components/sections/About'
import Services from '@/components/sections/Services'
import Experience from '@/components/sections/Experience'
import Publications from '@/components/sections/Publications'
import Testimonials from '@/components/sections/Testimonials'
import Contact from '@/components/sections/Contact'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="home">
        <Hero />
        <StatsBar />
        <About />
        <Services />
        <Experience />
        <Publications />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
