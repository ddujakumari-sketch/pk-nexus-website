import { Link } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import CTABanner from '../components/ui/CTABanner'
import SectionHeader from '../components/ui/SectionHeader'
import {
  FiArrowRight, FiGlobe, FiSmartphone, FiMail, FiCode,
  FiTool, FiSearch, FiCheckCircle, FiClock, FiDollarSign,
  FiAward, FiHeadphones, FiCpu, FiSettings, FiMessageCircle, FiPhone
} from 'react-icons/fi'

const featuredServices = [
  { icon: FiGlobe,      title:'Website Development', desc:'Professional websites from ₹6,000 + GST with 24–48 hour delivery.', to:'/website-development' },
  { icon: FiSmartphone, title:'App Development',     desc:'Custom Android applications for businesses of all sizes.',          to:'/app-development'     },
  { icon: FiMail,       title:'Business Email',      desc:'Professional domain-based email that builds instant credibility.',  to:'/business-email'      },
  { icon: FiCode,       title:'Software Development',desc:'Custom CRM, ERP and management systems for your business.',        to:'/software-development'},
  { icon: FiTool,       title:'Website Maintenance', desc:'Updates, security fixes and technical support after launch.',      to:'/website-maintenance' },
  { icon: FiSearch,     title:'SEO Services',        desc:'Improve visibility with on-page SEO and Search Console setup.',    to:'/seo-services'        },
]

const whyUs = [
  { icon:FiDollarSign,  label:'Affordable Pricing',  desc:'Transparent pricing, no hidden fees.'         },
  { icon:FiAward,       label:'Professional Design',  desc:'Premium UI/UX on every project.'              },
  { icon:FiClock,       label:'Fast Delivery',        desc:'24–48 hour delivery for eligible sites.'      },
  { icon:FiCpu,         label:'Modern Technologies',  desc:'Current, proven tech stack.'                  },
  { icon:FiSmartphone,  label:'Mobile-Friendly',      desc:'Responsive on every device.'                  },
  { icon:FiSettings,    label:'Customized Solutions', desc:'Tailored to your exact needs.'                },
  { icon:FiHeadphones,  label:'Dedicated Support',    desc:'Help before, during and after delivery.'      },
  { icon:FiCheckCircle, label:'Quality Assured',      desc:'Thorough testing before every delivery.'      },
]

const steps = [
  { n:'01', title:'Share Requirements',  desc:'Tell us your goals, features and timeline.'         },
  { n:'02', title:'Planning & Design',   desc:'We plan the structure and design the layout.'       },
  { n:'03', title:'Development',         desc:'Built with clean code and modern technologies.'     },
  { n:'04', title:'Testing & QA',        desc:'Full testing for functionality and responsiveness.' },
  { n:'05', title:'Delivery & Deploy',   desc:'Live launch with full handover and support.'        },
]

const faqs = [
  { q:'How much does a website cost?',           a:'Packages start at ₹6,000 + GST. We also offer Premium (₹10,000) and Professional (₹13,000) plans.' },
  { q:'How fast is delivery?',                   a:'Eligible standard projects delivered within 24–48 hours after receiving all required content and project details.' },
  { q:'Do you build mobile applications?',       a:'Yes — custom Android apps for businesses. Delivery time depends on complexity and project requirements.' },
  { q:'Can I get a professional business email?',a:'Yes. We set up domain-based emails like info@yourcompany.com quickly and professionally.' },
]

const orbitItems = [
  { icon:FiGlobe,      label:'Website Dev',    angle:0   },
  { icon:FiSmartphone, label:'Mobile App',     angle:90  },
  { icon:FiCode,       label:'Software',       angle:180 },
  { icon:FiMail,       label:'Business Email', angle:270 },
]

function OrbitVisual() {
  const R = 128
  return (
    <div className="hidden lg:flex items-center justify-center">
      <div className="relative" style={{ width:320, height:320 }}>
        {/* rings */}
        <div className="absolute inset-0 rounded-full border border-dashed opacity-15" style={{ borderColor:'#FDBA74' }} />
        <div className="absolute rounded-full border border-dashed opacity-10"
          style={{ inset:'18px', borderColor:'#FB923C' }} />
        {/* spinning ring */}
        <div className="absolute inset-0 rounded-full border border-dashed opacity-25"
          style={{ borderColor:'#F97316', animation:'pk-spin 24s linear infinite' }} />
        {/* pulse ring */}
        <div className="absolute rounded-full"
          style={{ inset:'60px', border:'1px solid rgba(249,115,22,0.3)', animation:'pk-pulse-ring 3s ease-out infinite' }} />

        {/* centre card */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="rounded-3xl px-7 py-6 text-center shadow-2xl"
            style={{ background:'linear-gradient(135deg,rgba(249,115,22,0.16),rgba(234,88,12,0.09))', border:'1px solid rgba(249,115,22,0.32)', backdropFilter:'blur(14px)' }}>
            <img src="/logo.svg" alt="PK Nexus Technology Pvt Ltd"
              className="w-auto mx-auto mb-2" style={{ maxWidth:'150px', objectFit:'contain' }} />
            <p className="text-xs mt-0.5" style={{ color:'#FDBA74' }}>Your Digital Partner</p>
          </div>
        </div>

        {/* orbiting icons */}
        {orbitItems.map(item => {
          const rad = (item.angle * Math.PI) / 180
          const Icon = item.icon
          return (
            <div key={item.label} className="absolute flex flex-col items-center gap-1"
              style={{
                left:`calc(50% + ${Math.cos(rad)*R}px)`,
                top:`calc(50% + ${Math.sin(rad)*R}px)`,
                transform:'translate(-50%,-50%)',
                animation:`pk-float ${3.5 + item.angle*0.009}s ease-in-out infinite`,
              }}>
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg"
                style={{ background:'rgba(255,255,255,0.07)', border:'1px solid rgba(249,115,22,0.32)', backdropFilter:'blur(8px)' }}>
                <Icon className="w-5 h-5" style={{ color:'#FB923C' }} />
              </div>
              <span className="text-[9px] font-semibold text-center leading-tight whitespace-nowrap"
                style={{ color:'rgba(255,255,255,0.55)' }}>{item.label}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <PageLayout
      title="PK Nexus Technology Pvt Ltd | Professional IT Solutions"
      description="Professional website development, mobile apps, business email and digital solutions from PK Nexus Technology. Starting at ₹6,000 + GST."
    >
      {/* ════ HERO ════ */}
      <section className="relative overflow-hidden dot-grid"
        style={{ background:'linear-gradient(135deg,#1a1714 0%,#211c17 50%,#171510 100%)' }}>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background:'radial-gradient(circle,rgba(249,115,22,0.13) 0%,transparent 70%)', transform:'translate(25%,-25%)' }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full pointer-events-none"
          style={{ background:'radial-gradient(circle,rgba(249,115,22,0.07) 0%,transparent 70%)', transform:'translate(-30%,30%)' }} />
        <div className="orange-line absolute top-0 left-0 right-0" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              {/* badge */}
              <div className="inline-flex items-center gap-2.5 mb-6 px-4 py-2 rounded-full"
                style={{ background:'rgba(249,115,22,0.09)', border:'1px solid rgba(249,115,22,0.26)' }}>
                <span className="w-2 h-2 rounded-full animate-pulse flex-shrink-0" style={{ background:'#FB923C' }} />
                <span className="text-sm font-semibold" style={{ color:'#FDBA74' }}>Premium IT Solutions Partner</span>
              </div>

              <h1 className="h-display mb-5">
                Your Vision.{' '}
                <span style={{ color:'#FB923C' }}>Our Technology.</span>
                <br />
                Your Digital{' '}
                <span className="relative inline-block">
                  <span style={{ color:'#FB923C' }}>Success.</span>
                  <span className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full"
                    style={{ background:'linear-gradient(90deg,#FB923C,#EA580C)' }} />
                </span>
              </h1>

              <p className="text-lead mb-8 max-w-lg" style={{ color:'rgba(255,255,255,0.60)' }}>
                PK Nexus Technology builds professional websites, mobile applications and digital
                solutions that help businesses grow. Fast delivery, transparent pricing and quality
                you can trust.
              </p>

              <div className="flex flex-wrap gap-4 mb-10">
                <Link to="/get-a-quote" className="btn-primary text-base px-8 py-4">
                  Get Started Free <FiArrowRight />
                </Link>
                <Link to="/services" className="btn-outline text-base px-8 py-4">
                  Explore Services
                </Link>
              </div>

              {/* trust badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                {[
                  { icon:FiClock,       label:'24–48h Delivery' },
                  { icon:FiDollarSign,  label:'From ₹6,000'     },
                  { icon:FiSmartphone,  label:'100% Responsive'  },
                  { icon:FiCheckCircle, label:'Quality Assured'  },
                ].map(({ icon:Icon, label }) => (
                  <div key={label} className="flex items-center gap-2 rounded-xl px-3 py-2.5"
                    style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)' }}>
                    <Icon className="w-4 h-4 flex-shrink-0" style={{ color:'#FB923C' }} />
                    <span className="text-xs font-semibold" style={{ color:'rgba(255,255,255,0.75)' }}>{label}</span>
                  </div>
                ))}
              </div>

              {/* contact strip */}
              <div className="flex flex-wrap gap-3">
                <a href="tel:+918340133207"
                  className="flex items-center gap-1.5 text-sm font-medium transition-colors"
                  style={{ color:'#A3A3A3' }}>
                  <FiPhone className="w-4 h-4" style={{ color:'#FB923C' }} /> 8340133207
                </a>
                <span style={{ color:'rgba(255,255,255,0.15)' }}>|</span>
                <a href="tel:+919142774837"
                  className="flex items-center gap-1.5 text-sm font-medium transition-colors"
                  style={{ color:'#A3A3A3' }}>
                  <FiPhone className="w-4 h-4" style={{ color:'#FB923C' }} /> 9142774837
                </a>
                <span style={{ color:'rgba(255,255,255,0.15)' }}>|</span>
                <a href="https://wa.me/918340133207" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-sm font-medium text-green-400">
                  <FiMessageCircle className="w-4 h-4" /> WhatsApp
                </a>
              </div>
            </div>

            <OrbitVisual />
          </div>
        </div>

        {/* wave */}
        <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none">
          <svg viewBox="0 0 1440 64" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-full">
            <path d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z" fill="#171717" />
          </svg>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section style={{ background:'#1E1E1E', borderBottom:'1px solid rgba(251,146,60,0.14)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { n:'9+',    l:'Service Categories' },
              { n:'3',     l:'Website Plans'      },
              { n:'24–48h',l:'Avg Delivery'       },
              { n:'100%',  l:'Mobile-Friendly'    },
            ].map(({ n, l }) => (
              <div key={l} className="text-center rounded-2xl py-5 px-3"
                style={{ background:'rgba(255,255,255,0.03)', border:'1px solid rgba(251,146,60,0.14)' }}>
                <p className="text-3xl font-display font-bold" style={{ color:'#FB923C' }}>{n}</p>
                <p className="text-xs font-medium mt-1" style={{ color:'#A3A3A3' }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services overview ── */}
      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <SectionHeader label="What We Do" title="Complete Digital Solutions for" highlight="Every Business"
            subtitle="From your first website to complex software — one trusted partner for all your technology needs." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {featuredServices.map(svc => (
              <Link key={svc.to} to={svc.to} className="card p-6 group flex flex-col hover:-translate-y-1">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ background:'rgba(249,115,22,0.12)', border:'1px solid rgba(249,115,22,0.22)' }}>
                  <svc.icon className="w-5 h-5" style={{ color:'#FB923C' }} />
                </div>
                <h3 className="h-card mb-2">{svc.title}</h3>
                <p className="text-sm leading-relaxed flex-1" style={{ color:'#A3A3A3' }}>{svc.desc}</p>
                <div className="flex items-center gap-1 text-sm font-semibold mt-4 group-hover:gap-2 transition-all"
                  style={{ color:'#FB923C' }}>
                  Learn More <FiArrowRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link to="/services" className="btn-outline">View All Services <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* ── Pricing preview ── */}
      <section className="section-pad" style={{ background:'#1E1E1E' }}>
        <div className="container-max">
          <SectionHeader label="Website Pricing" title="Transparent Pricing for" highlight="Every Budget"
            subtitle="Three clear plans, no hidden fees. All prices in INR, GST charged additionally." />
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              { name:'Standard',     price:'₹6,000',  pages:'Up to 5 Pages',  popular:false },
              { name:'Premium',      price:'₹10,000', pages:'Up to 10 Pages', popular:true  },
              { name:'Professional', price:'₹13,000', pages:'Up to 15 Pages', popular:false },
            ].map(plan => (
              <div key={plan.name} className="card p-7 flex flex-col relative"
                style={{ border: plan.popular ? '1.5px solid #FB923C' : undefined }}>
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="text-xs font-bold px-4 py-1 rounded-full"
                      style={{ background:'linear-gradient(135deg,#FB923C,#EA580C)', color:'#fff' }}>
                      Most Popular
                    </span>
                  </div>
                )}
                <p className="text-sm font-semibold mb-1" style={{ color:'#A3A3A3' }}>{plan.name} Website</p>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-3xl font-display font-bold" style={{ color:'#FFFFFF' }}>{plan.price}</span>
                  <span className="text-sm" style={{ color:'#A3A3A3' }}>+ GST</span>
                </div>
                <p className="text-sm mb-1" style={{ color:'#A3A3A3' }}>{plan.pages}</p>
                <p className="text-xs font-medium mb-6" style={{ color:'#FB923C' }}>⚡ 24–48 Hour Delivery</p>
                <Link to={`/get-a-quote?package=${encodeURIComponent(plan.name)}`} className="btn-primary mt-auto text-sm">
                  Get {plan.name} Website
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/pricing" className="btn-outline">View Full Pricing Details <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <SectionHeader label="Why Choose Us" title="The PK Nexus" highlight="Advantage"
            subtitle="Professional quality with affordable pricing — digital solutions that work for your business." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {whyUs.map(({ icon:Icon, label, desc }) => (
              <div key={label} className="card p-5 group hover:-translate-y-1">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-all"
                  style={{ background:'rgba(249,115,22,0.10)', border:'1px solid rgba(249,115,22,0.22)' }}>
                  <Icon className="w-5 h-5" style={{ color:'#FB923C' }} />
                </div>
                <p className="font-display font-semibold text-sm mb-1" style={{ color:'#FFFFFF' }}>{label}</p>
                <p className="text-xs leading-relaxed" style={{ color:'#A3A3A3' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="section-pad" style={{ background:'#1E1E1E' }}>
        <div className="container-max">
          <SectionHeader label="Our Process" title="How We Deliver" highlight="Your Project"
            subtitle="A clear 5-step process that keeps you informed at every stage." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {steps.map(step => (
              <div key={step.n} className="card p-5 text-center">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 font-bold text-sm shadow-btn"
                  style={{ background:'linear-gradient(135deg,#FB923C,#EA580C)', color:'#fff' }}>
                  {step.n}
                </div>
                <p className="font-display font-semibold text-sm mb-1" style={{ color:'#FFFFFF' }}>{step.title}</p>
                <p className="text-xs leading-relaxed" style={{ color:'#A3A3A3' }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Portfolio preview ── */}
      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <SectionHeader label="Our Work" title="Sample" highlight="Project Portfolio"
            subtitle="Demonstration projects showing our capabilities. Real client work added as projects are completed." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {[
              { emoji:'🏢', title:'Corporate Website',   cat:'Corporate Websites',  color:'rgba(249,115,22,0.10)' },
              { emoji:'🛒', title:'E-Commerce Store',    cat:'E-Commerce',          color:'rgba(139,92,246,0.10)'  },
              { emoji:'📱', title:'Business Mobile App', cat:'Mobile Applications', color:'rgba(6,182,212,0.10)'   },
            ].map(item => (
              <div key={item.title} className="card overflow-hidden group">
                <div className="h-36 flex items-center justify-center relative"
                  style={{ background:item.color, borderBottom:'1px solid rgba(251,146,60,0.14)' }}>
                  <span className="text-5xl group-hover:scale-110 transition-transform duration-300">{item.emoji}</span>
                  <span className="absolute top-3 right-3 text-[10px] font-semibold px-2 py-1 rounded-full"
                    style={{ background:'rgba(255,255,255,0.08)', color:'#A3A3A3' }}>Sample</span>
                </div>
                <div className="p-5">
                  <span className="label-tag text-xs">{item.cat}</span>
                  <p className="font-display font-semibold mt-1" style={{ color:'#FFFFFF' }}>{item.title}</p>
                  <p className="text-xs mt-1" style={{ color:'#A3A3A3' }}>Demo Project</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/portfolio" className="btn-outline">View Full Portfolio <FiArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* ── FAQ preview ── */}
      <section className="section-pad" style={{ background:'#1E1E1E' }}>
        <div className="container-max max-w-3xl">
          <SectionHeader label="FAQ" title="Common" highlight="Questions"
            subtitle="Quick answers to what we hear most often." />
          <div className="space-y-3 mb-8">
            {faqs.map(({ q, a }) => (
              <div key={q} className="card p-5">
                <p className="font-display font-semibold text-sm mb-1.5" style={{ color:'#FDBA74' }}>{q}</p>
                <p className="text-sm leading-relaxed" style={{ color:'#A3A3A3' }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact strip ── */}
      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <div className="rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6"
            style={{ background:'#1E1E1E', border:'1px solid rgba(251,146,60,0.22)' }}>
            <div>
              <h2 className="h-section mb-2">Talk to Us Directly</h2>
              <p className="text-lead" style={{ color:'#A3A3A3' }}>Call, WhatsApp or email — we respond quickly.</p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <a href="tel:+918340133207" className="btn-primary"><FiPhone /> 8340133207</a>
              <a href="tel:+919142774837" className="btn-outline"><FiPhone /> 9142774837</a>
              <a href="https://wa.me/918340133207" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-semibold px-5 py-3 rounded-xl transition-colors"
                style={{ background:'#16a34a', color:'#fff' }}>
                <FiMessageCircle /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />
    </PageLayout>
  )
}
