import { Link } from 'react-router-dom'
import { FiArrowRight, FiMessageCircle, FiPhone } from 'react-icons/fi'

export default function CTABanner({
  title       = 'Ready to Start Your Project?',
  subtitle    = 'Get a free consultation and quote. No commitment required.',
  primaryLabel= 'Get a Free Quote',
  primaryTo   = '/get-a-quote',
  showWhatsApp= true,
}) {
  return (
    <section className="relative overflow-hidden dot-grid"
      style={{ background:'linear-gradient(135deg,#1a1714 0%,#211c17 55%,#171510 100%)' }}>
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background:'radial-gradient(circle,rgba(249,115,22,0.11) 0%,transparent 70%)', transform:'translate(20%,-20%)' }} />
      <div className="orange-line absolute top-0 left-0 right-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="text-3xl sm:text-4xl font-display font-bold mb-3" style={{ color:'#FFFFFF' }}>{title}</h2>
        <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color:'rgba(255,255,255,0.55)' }}>{subtitle}</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link to={primaryTo} className="btn-primary">{primaryLabel} <FiArrowRight /></Link>
          {showWhatsApp && (
            <>
              <a href="https://wa.me/918340133207" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl transition-colors"
                style={{ background:'#16a34a', color:'#fff' }}>
                <FiMessageCircle /> WhatsApp 1
              </a>
              <a href="https://wa.me/919142774837" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl transition-colors"
                style={{ background:'#15803d', color:'#fff' }}>
                <FiMessageCircle /> WhatsApp 2
              </a>
            </>
          )}
          <a href="tel:+918340133207"
            className="inline-flex items-center gap-2 font-semibold px-6 py-3 rounded-xl transition-colors btn-outline">
            <FiPhone /> 8340133207
          </a>
        </div>
      </div>
    </section>
  )
}
