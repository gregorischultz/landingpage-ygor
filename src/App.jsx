import './index.css'
import CountdownBanner from './components/CountdownBanner'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VideoSection from './components/VideoSection'
import PainPoints from './components/PainPoints'
import Instructor from './components/Instructor'
import Curriculum from './components/Curriculum'
import Includes from './components/Includes'
import Testimonials from './components/Testimonials'
import Guarantee from './components/Guarantee'
import FAQ from './components/FAQ'
import Pricing from './components/Pricing'
import FinalCTA from './components/FinalCTA'

export default function App() {
  return (
    <>
      <CountdownBanner />
      <Navbar />
      <Hero />
      <VideoSection />
      <PainPoints />
      <Instructor />
      <Curriculum />
      <Includes />
      <Testimonials />
      <Guarantee />
      <FAQ />
      <Pricing />
      <FinalCTA />
      <footer style={{ background: '#0a0a0a', borderTop: '1px solid #1a1a1a' }}>
        <div className="container" style={{
          padding: '1.5rem 1.25rem',
          textAlign: 'center',
          fontSize: '0.72rem',
          color: 'var(--text-muted)',
        }}>
          © {new Date().getFullYear()} Guitar Express · Tous droits réservés
        </div>
      </footer>
    </>
  )
}
