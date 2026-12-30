import { Link } from 'react-router-dom'
import { FiArrowRight, FiHome } from 'react-icons/fi'

export default function PageHero({ label, title, highlight, description, breadcrumbs = [], cta, ctaSecondary }) {
  return (
    <section className="relative overflow-hidden dot-grid"
      style={{ background:'linear-gradient(135deg,#1a1714 0%,#211c17 55%,#171510 100%)' }}>

      {/* glow blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background:'radial-gradient(circle,rgba(249,115,22,0.12) 0%,transparent 70%)', transform:'translate(25%,-30%)' }} />
      <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full pointer-events-none"
        style={{ background:'radial-gradient(circle,rgba(249,115,22,0.07) 0%,transparent 70%)', transform:'translate(-30%,30%)' }} />

      {/* top line */}
      <div className="orange-line absolute top-0 left-0 right-0" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {/* breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-1.5 text-xs mb-6 flex-wrap" style={{ color:'rgba(255,255,255,0.35)' }}>
            <Link to="/" className="flex items-center gap-1 hover:text-orange-300 transition-colors" style={{ color:'rgba(255,255,255,0.35)' }}>
              <FiHome className="w-3 h-3" /> Home
            </Link>
            {breadcrumbs.map((b, i) => (
              <span key={i} className="flex items-center gap-1.5">
                <span>/</span>
                {b.to
                  ? <Link to={b.to} className="hover:text-orange-300 transition-colors">{b.label}</Link>
                  : <span style={{ color:'#FDBA74' }} className="font-medium">{b.label}</span>}
              </span>
            ))}
          </nav>
        )}

        {label && <span className="label-tag">{label}</span>}

        <h1 className="h-display max-w-3xl mb-4">
          {title}{' '}
          {highlight && <span style={{ color:'#FB923C' }}>{highlight}</span>}
        </h1>

        {description && (
          <p className="text-lead max-w-2xl mb-7" style={{ color:'rgba(255,255,255,0.58)' }}>{description}</p>
        )}

        {(cta || ctaSecondary) && (
          <div className="flex flex-wrap gap-3">
            {cta && (
              <Link to={cta.to} className="btn-primary">{cta.label} <FiArrowRight /></Link>
            )}
            {ctaSecondary && (
              <Link to={ctaSecondary.to} className="btn-outline">{ctaSecondary.label}</Link>
            )}
          </div>
        )}
      </div>

      {/* wave */}
      <div className="relative h-14 pointer-events-none" style={{ marginTop:'-1px' }}>
        <svg viewBox="0 0 1440 56" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-full">
          <path d="M0,28 C360,56 1080,0 1440,28 L1440,56 L0,56 Z" fill="#171717" />
        </svg>
      </div>
    </section>
  )
}
