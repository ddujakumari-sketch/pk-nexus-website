import { Link } from 'react-router-dom'
import { FiPhone, FiMail, FiMessageCircle, FiArrowRight } from 'react-icons/fi'

const serviceLinks = [
  { label: 'Website Development', to: '/website-development' },
  { label: 'App Development',     to: '/app-development'     },
  { label: 'Business Email',      to: '/business-email'      },
  { label: 'Software Development',to: '/software-development'},
  { label: 'Website Maintenance', to: '/website-maintenance' },
  { label: 'Domain & Hosting',    to: '/domain-hosting'      },
  { label: 'UI/UX Design',        to: '/ui-ux-design'        },
  { label: 'SEO Services',        to: '/seo-services'        },
]

const quickLinks = [
  { label: 'Home',       to: '/'          },
  { label: 'About Us',   to: '/about'     },
  { label: 'Services',   to: '/services'  },
  { label: 'Pricing',    to: '/pricing'   },
  { label: 'Portfolio',  to: '/portfolio' },
  { label: 'Contact Us', to: '/contact'   },
  { label: 'Get a Quote',to: '/get-a-quote'},
]

const Li = ({ href, children, external }) => (
  <li>
    {external
      ? <a href={href} target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1.5 text-sm transition-colors"
          style={{ color:'#A3A3A3' }}
          onMouseEnter={e => e.currentTarget.style.color='#FB923C'}
          onMouseLeave={e => e.currentTarget.style.color='#A3A3A3'}>
          {children}
        </a>
      : <a href={href}
          className="flex items-center gap-1.5 text-sm transition-colors"
          style={{ color:'#A3A3A3' }}
          onMouseEnter={e => e.currentTarget.style.color='#FB923C'}
          onMouseLeave={e => e.currentTarget.style.color='#A3A3A3'}>
          {children}
        </a>
    }
  </li>
)

export default function Footer() {
  return (
    <footer style={{ background:'#171717', color:'#A3A3A3' }}>
      {/* top orange line */}
      <div className="orange-line" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* ── Brand ── */}
          <div>
            <Link to="/" className="inline-block mb-5" aria-label="PK Nexus Technology">
              <img src="/logo.svg" alt="PK Nexus Technology Pvt Ltd"
                className="h-10 w-auto" style={{ maxWidth:'200px', objectFit:'contain' }} />
            </Link>
            <p className="text-sm leading-relaxed mb-5" style={{ color:'#A3A3A3' }}>
              Your Partner in Digital Growth &amp; Technology Solutions. We help businesses
              build, grow and succeed in the digital world.
            </p>
            {/* social / quick contact */}
            <div className="flex gap-2.5 mb-4">
              <a href="https://wa.me/918340133207" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
                style={{ background:'#16a34a' }} aria-label="WhatsApp 8340133207">
                <FiMessageCircle className="w-4 h-4 text-white" />
              </a>
              <a href="https://wa.me/919142774837" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
                style={{ background:'#15803d' }} aria-label="WhatsApp 9142774837">
                <FiMessageCircle className="w-4 h-4 text-white" />
              </a>
              <a href="mailto:Pknexusgroup@gmail.com"
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
                style={{ background:'rgba(251,146,60,0.15)', border:'1px solid rgba(251,146,60,0.3)' }}
                aria-label="Email PK Nexus">
                <FiMail className="w-4 h-4" style={{ color:'#FB923C' }} />
              </a>
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-widest" style={{ color:'#FFFFFF' }}>
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map(l => (
                <li key={l.to}>
                  <Link to={l.to}
                    className="flex items-center gap-1.5 text-sm transition-colors group"
                    style={{ color:'#A3A3A3' }}
                    onMouseEnter={e => e.currentTarget.style.color='#FB923C'}
                    onMouseLeave={e => e.currentTarget.style.color='#A3A3A3'}>
                    <FiArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color:'#FB923C' }} />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Services ── */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-widest" style={{ color:'#FFFFFF' }}>
              Our Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map(l => (
                <li key={l.to}>
                  <Link to={l.to}
                    className="flex items-center gap-1.5 text-sm transition-colors group"
                    style={{ color:'#A3A3A3' }}
                    onMouseEnter={e => e.currentTarget.style.color='#FB923C'}
                    onMouseLeave={e => e.currentTarget.style.color='#A3A3A3'}>
                    <FiArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" style={{ color:'#FB923C' }} />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Contact ── */}
          <div>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-widest" style={{ color:'#FFFFFF' }}>
              Contact Us
            </h4>
            <ul className="space-y-3 mb-5">
              <Li href="tel:+918340133207">
                <FiPhone className="w-4 h-4 flex-shrink-0" style={{ color:'#FB923C' }} />
                <span>8340133207</span>
              </Li>
              <Li href="tel:+919142774837">
                <FiPhone className="w-4 h-4 flex-shrink-0" style={{ color:'#FB923C' }} />
                <span>9142774837</span>
              </Li>
              <Li href="mailto:Pknexusgroup@gmail.com">
                <FiMail className="w-4 h-4 flex-shrink-0" style={{ color:'#FB923C' }} />
                <span className="break-all">Pknexusgroup@gmail.com</span>
              </Li>
              <Li href="https://wa.me/918340133207" external>
                <FiMessageCircle className="w-4 h-4 flex-shrink-0 text-green-500" />
                <span>WhatsApp: 8340133207</span>
              </Li>
              <Li href="https://wa.me/919142774837" external>
                <FiMessageCircle className="w-4 h-4 flex-shrink-0 text-green-500" />
                <span>WhatsApp: 9142774837</span>
              </Li>
            </ul>
            <Link to="/get-a-quote" className="btn-primary text-sm py-2.5 px-5">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div style={{ borderTop:'1px solid rgba(251,146,60,0.14)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
          style={{ color:'rgba(255,255,255,0.28)' }}>
          <p>© {new Date().getFullYear()} PK Nexus Technology Pvt Ltd. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-orange-300">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-orange-300">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
