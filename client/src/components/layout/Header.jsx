import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiMenu, FiX, FiChevronDown, FiChevronRight, FiPhone, FiMessageCircle } from 'react-icons/fi'

const services = [
  { label: 'Website Development', to: '/website-development' },
  { label: 'App Development',     to: '/app-development'     },
  { label: 'Business Email',      to: '/business-email'      },
  { label: 'Software Development',to: '/software-development'},
  { label: 'Website Maintenance', to: '/website-maintenance' },
  { label: 'Domain & Hosting',    to: '/domain-hosting'      },
  { label: 'UI/UX Design',        to: '/ui-ux-design'        },
  { label: 'SEO Services',        to: '/seo-services'        },
]

const mainNav = [
  { label: 'Home',      to: '/'         },
  { label: 'About Us',  to: '/about'    },
  { label: 'Services',  to: '/services', children: services },
  { label: 'Pricing',   to: '/pricing'  },
  { label: 'Portfolio', to: '/portfolio'},
  { label: 'Contact',   to: '/contact'  },
]

export default function Header() {
  const [scrolled,           setScrolled]           = useState(false)
  const [mobileOpen,         setMobileOpen]         = useState(false)
  const [dropOpen,           setDropOpen]           = useState(false)
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false)
  const dropRef  = useRef(null)
  const location = useLocation()

  useEffect(() => { setMobileOpen(false); setMobileServicesOpen(false) }, [location.pathname])
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])
  useEffect(() => {
    const fn = e => { if (dropRef.current && !dropRef.current.contains(e.target)) setDropOpen(false) }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const headerBg = scrolled
    ? 'rgba(23,23,23,0.97)'
    : 'rgba(23,23,23,0.80)'

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
        background: headerBg,
        backdropFilter: 'blur(14px)',
        borderBottom: scrolled ? '1px solid rgba(251,146,60,0.18)' : '1px solid rgba(255,255,255,0.05)',
        boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,0.6)' : 'none',
        transition: 'all 0.3s ease',
      }}>
        {/* top orange line */}
        <div className="orange-line absolute top-0 left-0 right-0" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between" style={{ height: '68px' }}>

            {/* ── Logo ── */}
            <Link to="/" className="flex items-center flex-shrink-0" aria-label="PK Nexus Technology Home">
              <img src="/logo.svg" alt="PK Nexus Technology Pvt Ltd"
                className="h-9 w-auto"
                style={{ maxWidth: '200px', objectFit: 'contain' }} />
            </Link>

            {/* ── Desktop nav ── */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {mainNav.map(item =>
                item.children ? (
                  <div key={item.label} className="relative" ref={dropRef}>
                    <button onClick={() => setDropOpen(!dropOpen)}
                      className="flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150"
                      style={{ color: dropOpen ? '#FB923C' : '#D1D5DB' }}>
                      {item.label}
                      <FiChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${dropOpen ? 'rotate-180' : ''}`} />
                    </button>
                    {dropOpen && (
                      <div className="absolute top-full left-0 mt-2 w-56 rounded-2xl py-2 z-50"
                        style={{ background: '#1E1E1E', border: '1px solid rgba(251,146,60,0.22)', boxShadow: '0 12px 40px rgba(0,0,0,0.6)' }}>
                        {services.map(s => (
                          <NavLink key={s.to} to={s.to} onClick={() => setDropOpen(false)}
                            className="flex items-center gap-2 px-4 py-2.5 text-sm transition-colors"
                            style={{ color: '#A3A3A3' }}
                            onMouseEnter={e => { e.currentTarget.style.color='#FB923C'; e.currentTarget.style.background='rgba(251,146,60,0.07)' }}
                            onMouseLeave={e => { e.currentTarget.style.color='#A3A3A3'; e.currentTarget.style.background='transparent' }}>
                            <FiChevronRight className="w-3 h-3 opacity-50 flex-shrink-0" style={{ color:'#FB923C' }} />
                            {s.label}
                          </NavLink>
                        ))}
                        <div style={{ borderTop:'1px solid rgba(251,146,60,0.14)', margin:'0.3rem 0.5rem 0.1rem' }} />
                        <NavLink to="/services" onClick={() => setDropOpen(false)}
                          className="flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold transition-colors"
                          style={{ color:'#FB923C' }}>
                          View All Services →
                        </NavLink>
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink key={item.to} to={item.to}
                    className="px-3.5 py-2 rounded-lg text-sm font-medium transition-colors duration-150"
                    style={({ isActive }) => ({ color: isActive ? '#FB923C' : '#D1D5DB' })}
                    onMouseEnter={e => e.currentTarget.style.color='#FB923C'}
                    onMouseLeave={e => { /* NavLink handles active */ }}>
                    {item.label}
                  </NavLink>
                )
              )}
            </nav>

            {/* ── Desktop CTA ── */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="flex flex-col items-end gap-0.5">
                <a href="tel:+918340133207" className="flex items-center gap-1 text-xs font-medium transition-colors"
                  style={{ color:'#A3A3A3' }}
                  onMouseEnter={e => e.currentTarget.style.color='#FB923C'}
                  onMouseLeave={e => e.currentTarget.style.color='#A3A3A3'}>
                  <FiPhone className="w-3 h-3" /> 8340133207
                </a>
                <a href="tel:+919142774837" className="flex items-center gap-1 text-xs font-medium transition-colors"
                  style={{ color:'#A3A3A3' }}
                  onMouseEnter={e => e.currentTarget.style.color='#FB923C'}
                  onMouseLeave={e => e.currentTarget.style.color='#A3A3A3'}>
                  <FiPhone className="w-3 h-3" /> 9142774837
                </a>
              </div>
              <Link to="/get-a-quote" className="btn-primary text-sm py-2.5 px-5">
                Get a Free Quote
              </Link>
            </div>

            {/* ── Mobile hamburger ── */}
            <button onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-xl transition-colors"
              style={{ color:'#D1D5DB', background: mobileOpen ? 'rgba(251,146,60,0.10)' : 'transparent' }}
              aria-label="Toggle menu">
              {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* ════ Mobile drawer ════ */}
      <div className={`lg:hidden fixed inset-0 z-40 transition-all duration-300 ${mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div className={`absolute inset-0 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
          style={{ background: 'rgba(0,0,0,0.65)' }}
          onClick={() => setMobileOpen(false)} />

        <div className={`absolute top-0 right-0 h-full w-80 max-w-[88vw] flex flex-col transition-transform duration-300 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
          style={{ background: '#1E1E1E', borderLeft: '1px solid rgba(251,146,60,0.18)', boxShadow: '-8px 0 40px rgba(0,0,0,0.7)' }}>

          {/* drawer header */}
          <div className="flex items-center justify-between px-5 py-4 flex-shrink-0"
            style={{ borderBottom: '1px solid rgba(251,146,60,0.14)' }}>
            <Link to="/" onClick={() => setMobileOpen(false)} aria-label="PK Nexus Technology">
              <img src="/logo.svg" alt="PK Nexus Technology Pvt Ltd" className="h-8 w-auto" style={{ maxWidth:'160px' }} />
            </Link>
            <button onClick={() => setMobileOpen(false)} className="p-1.5 rounded-lg transition-colors"
              style={{ color:'#A3A3A3' }}>
              <FiX className="w-5 h-5" />
            </button>
          </div>

          {/* nav links */}
          <nav className="flex-1 overflow-y-auto py-3">
            {mainNav.map(item =>
              item.children ? (
                <div key={item.label}>
                  <button onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="w-full flex items-center justify-between px-5 py-3.5 text-sm font-semibold transition-colors"
                    style={{ color:'#D1D5DB' }}>
                    {item.label}
                    <FiChevronDown className={`w-4 h-4 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}
                      style={{ color:'#A3A3A3' }} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${mobileServicesOpen ? 'max-h-96' : 'max-h-0'}`}>
                    <div style={{ background:'#171717', borderTop:'1px solid rgba(251,146,60,0.1)', borderBottom:'1px solid rgba(251,146,60,0.1)' }}>
                      {services.map(s => (
                        <NavLink key={s.to} to={s.to} onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-2 pl-9 pr-5 py-2.5 text-sm transition-colors"
                          style={{ color:'#A3A3A3' }}
                          onMouseEnter={e => e.currentTarget.style.color='#FB923C'}
                          onMouseLeave={e => e.currentTarget.style.color='#A3A3A3'}>
                          <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background:'#FB923C' }} />
                          {s.label}
                        </NavLink>
                      ))}
                      <NavLink to="/services" onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2 pl-9 pr-5 py-2.5 text-sm font-semibold transition-colors"
                        style={{ color:'#FB923C' }}>
                        View All Services →
                      </NavLink>
                    </div>
                  </div>
                </div>
              ) : (
                <NavLink key={item.to} to={item.to}
                  className="flex items-center px-5 py-3.5 text-sm font-semibold transition-colors"
                  style={({ isActive }) => ({
                    color: isActive ? '#FB923C' : '#D1D5DB',
                    borderRight: isActive ? '3px solid #FB923C' : '3px solid transparent',
                    background: isActive ? 'rgba(251,146,60,0.06)' : 'transparent',
                  })}
                  onClick={() => setMobileOpen(false)}>
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          {/* CTA + contacts */}
          <div className="px-5 py-5 flex-shrink-0 space-y-3"
            style={{ borderTop:'1px solid rgba(251,146,60,0.14)' }}>
            <Link to="/get-a-quote" className="btn-primary w-full text-sm" onClick={() => setMobileOpen(false)}>
              Get a Free Quote
            </Link>
            <div className="flex gap-2">
              <a href="https://wa.me/918340133207" target="_blank" rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-sm font-semibold rounded-xl transition-colors"
                style={{ background:'#16a34a', color:'#fff' }}>
                <FiMessageCircle className="w-4 h-4" /> WA1
              </a>
              <a href="https://wa.me/919142774837" target="_blank" rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 text-sm font-semibold rounded-xl transition-colors"
                style={{ background:'#15803d', color:'#fff' }}>
                <FiMessageCircle className="w-4 h-4" /> WA2
              </a>
            </div>
            <div style={{ borderTop:'1px solid rgba(255,255,255,0.06)', paddingTop:'0.6rem' }} className="space-y-1.5">
              <a href="tel:+918340133207" className="flex items-center gap-2 text-xs" style={{ color:'#A3A3A3' }}>
                <FiPhone className="w-3.5 h-3.5" style={{ color:'#FB923C' }} /> 8340133207
              </a>
              <a href="tel:+919142774837" className="flex items-center gap-2 text-xs" style={{ color:'#A3A3A3' }}>
                <FiPhone className="w-3.5 h-3.5" style={{ color:'#FB923C' }} /> 9142774837
              </a>
            </div>
          </div>
        </div>
      </div>

      <div style={{ height:'68px' }} />
    </>
  )
}
