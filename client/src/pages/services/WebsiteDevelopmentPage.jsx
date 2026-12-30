import { Link } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import PageHero from '../../components/ui/PageHero'
import SectionHeader from '../../components/ui/SectionHeader'
import CTABanner from '../../components/ui/CTABanner'
import { FiCheck, FiArrowRight } from 'react-icons/fi'

const plans = [
  { name:'Standard',     price:'₹6,000',  pages:'5 Pages',  popular:false, items:['Professional Design','Responsive Layout','Contact Form','WhatsApp Integration','Basic SEO','Social Media Links','Website Deployment'] },
  { name:'Premium',      price:'₹10,000', pages:'10 Pages', popular:true,  items:['Premium Custom Design','Advanced UI/UX','Inquiry Forms','WhatsApp & Maps','SEO-Friendly Structure','Speed Optimization','Website Deployment'] },
  { name:'Professional', price:'₹13,000', pages:'15 Pages', popular:false, items:['Advanced Custom Design','Dynamic Features','Advanced Forms','Full SEO Optimization','Business Branding','Performance Optimization','Website Deployment'] },
]

const faqs = [
  { q:'How fast is delivery?',       a:'Eligible projects delivered within 24–48 hours after receiving all required content and credentials.' },
  { q:'Are websites mobile-friendly?',a:'Yes — every website we build is fully responsive on mobile, tablet and desktop.' },
  { q:'Can I request extra pages?',  a:'Yes. Additional pages beyond the plan limit are available at an extra charge.' },
  { q:'What do I need to provide?',  a:'Your business content, logo (if available), color preferences and any images. We guide you through it.' },
]

export default function WebsiteDevelopmentPage() {
  return (
    <PageLayout
      title="Website Development | PK Nexus Technology Pvt Ltd"
      description="Professional website development starting at ₹6,000 + GST. Business, corporate, e-commerce and custom websites with 24–48 hour delivery."
    >
      <PageHero label="Website Development" title="Professional Websites that" highlight="Grow Your Business"
        description="From simple business websites to complex corporate platforms — responsive, SEO-friendly websites with fast delivery and affordable pricing."
        breadcrumbs={[{ label:'Services', to:'/services' },{ label:'Website Development' }]}
        cta={{ to:'/get-a-quote', label:'Get a Free Quote' }}
        ctaSecondary={{ to:'/pricing', label:'View Pricing' }} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <SectionHeader label="What We Build" title="Website Types We" highlight="Specialize In" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {['Business Websites','Corporate Websites','Portfolio Websites','E-commerce Websites','Landing Pages','Custom Development'].map(item => (
              <div key={item} className="card p-6 group hover:-translate-y-1">
                <div className="w-2 h-2 rounded-full mb-3" style={{ background:'#FB923C' }} />
                <h3 className="font-display font-semibold mb-1" style={{ color:'#FFFFFF' }}>{item}</h3>
              </div>
            ))}
          </div>

          <SectionHeader label="Pricing Plans" title="Choose the Right Plan for" highlight="Your Business"
            subtitle="All prices in INR. GST charged additionally. Delivery time subject to content readiness." />
          <div className="grid md:grid-cols-3 gap-7 mb-6">
            {plans.map(plan => (
              <div key={plan.name} className="card p-7 flex flex-col relative"
                style={{ border:plan.popular ? '1.5px solid #FB923C' : undefined,
                         boxShadow:plan.popular ? '0 0 32px rgba(249,115,22,0.15)' : undefined }}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="text-xs font-bold px-4 py-1 rounded-full"
                      style={{ background:'linear-gradient(135deg,#FB923C,#EA580C)', color:'#fff' }}>Most Popular</span>
                  </div>
                )}
                <p className="text-sm font-semibold mb-1" style={{ color:'#A3A3A3' }}>{plan.name} Website</p>
                <div className="flex items-baseline gap-1 mb-1">
                  <span className="text-3xl font-display font-bold" style={{ color:'#FFFFFF' }}>{plan.price}</span>
                  <span className="text-sm" style={{ color:'#A3A3A3' }}>+ GST</span>
                </div>
                <p className="text-xs mb-1" style={{ color:'#A3A3A3' }}>Up to {plan.pages}</p>
                <p className="text-xs font-medium mb-5" style={{ color:'#FB923C' }}>⚡ 24–48 Hour Delivery</p>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {plan.items.map(f => (
                    <li key={f} className="flex items-start gap-2 text-sm" style={{ color:'#A3A3A3' }}>
                      <FiCheck className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color:'#22c55e' }} />{f}
                    </li>
                  ))}
                </ul>
                <Link to={`/get-a-quote?package=${encodeURIComponent(plan.name)}`}
                  className={`w-full text-sm py-3 ${plan.popular ? 'btn-primary' : 'btn-outline'}`}>
                  Get {plan.name} Website
                </Link>
              </div>
            ))}
          </div>
          <p className="text-center text-xs max-w-2xl mx-auto rounded-xl px-5 py-3"
            style={{ background:'#1E1E1E', color:'#A3A3A3', border:'1px solid rgba(251,146,60,0.14)' }}>
            <strong style={{ color:'#FDBA74' }}>Note:</strong> Delivery timelines subject to receiving all required content, images and credentials. Additional features may affect delivery time and price.
          </p>
        </div>
      </section>

      <section className="section-pad" style={{ background:'#1E1E1E' }}>
        <div className="container-max max-w-3xl">
          <SectionHeader label="FAQ" title="Website Development" highlight="Questions" />
          <div className="space-y-4">
            {faqs.map(({ q, a }) => (
              <div key={q} className="card p-5">
                <p className="font-display font-semibold text-sm mb-1.5" style={{ color:'#FDBA74' }}>{q}</p>
                <p className="text-sm leading-relaxed" style={{ color:'#A3A3A3' }}>{a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABanner title="Ready to Build Your Website?" subtitle="Get a free consultation. Tell us your requirements and we'll suggest the right plan." />
    </PageLayout>
  )
}
