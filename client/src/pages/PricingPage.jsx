import { Link } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/ui/CTABanner'
import { FiCheck, FiArrowRight } from 'react-icons/fi'

const plans = [
  {
    name:'Standard', price:'₹6,000', gst:'+ GST', delivery:'24–48 Hours', popular:false,
    features:['Professional Website Design','Responsive Mobile-Friendly Layout','Up to 5 Pages','Contact Form','WhatsApp Integration','Basic SEO Setup','Social Media Integration','Website Deployment'],
  },
  {
    name:'Premium', price:'₹10,000', gst:'+ GST', delivery:'24–48 Hours', popular:true,
    features:['Premium Custom Website Design','Up to 8–10 Pages','Fully Responsive Design','Advanced UI/UX','Contact & Inquiry Forms','WhatsApp Integration','SEO-Friendly Structure','Google Maps Integration','Social Media Integration','Speed Optimization','Website Deployment'],
  },
  {
    name:'Professional', price:'₹13,000', gst:'+ GST', delivery:'24–48 Hours', popular:false,
    features:['Advanced Professional Website','Custom UI/UX Design','Up to 15 Pages','Advanced Responsive Layout','Dynamic Website Features','Advanced Inquiry Forms','WhatsApp Integration','SEO Optimization','Google Maps Integration','Performance Optimization','Business Branding Integration','Website Deployment'],
  },
]

export default function PricingPage() {
  return (
    <PageLayout
      title="Pricing | PK Nexus Technology Pvt Ltd"
      description="Transparent website development pricing starting at ₹6,000 + GST. Standard, Premium and Professional plans with 24–48 hour delivery."
    >
      <PageHero label="Website Pricing" title="Transparent Pricing for" highlight="Every Business"
        description="Three clear website development plans. No hidden charges, no fake discounts. All prices in Indian Rupees, GST charged additionally."
        breadcrumbs={[{ label:'Pricing' }]} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <div className="grid md:grid-cols-3 gap-7 items-start mb-8">
            {plans.map(plan => (
              <div key={plan.name} className="card p-8 flex flex-col relative"
                style={{ border: plan.popular ? '1.5px solid #FB923C' : undefined,
                         marginTop: plan.popular ? '-8px' : undefined,
                         boxShadow: plan.popular ? '0 0 32px rgba(249,115,22,0.15)' : undefined }}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="text-xs font-bold px-5 py-1.5 rounded-full"
                      style={{ background:'linear-gradient(135deg,#FB923C,#EA580C)', color:'#fff', boxShadow:'0 4px 14px rgba(249,115,22,0.35)' }}>
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <p className="text-sm font-semibold mb-1" style={{ color:'#A3A3A3' }}>{plan.name} Website</p>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl font-display font-bold" style={{ color:'#FFFFFF' }}>{plan.price}</span>
                    <span className="font-medium" style={{ color:'#A3A3A3' }}>{plan.gst}</span>
                  </div>
                  <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
                    style={{ background:'rgba(249,115,22,0.10)', border:'1px solid rgba(249,115,22,0.25)', color:'#FDBA74' }}>
                    ⚡ Delivery: {plan.delivery}
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-start gap-2.5">
                      <FiCheck className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color:'#22c55e' }} />
                      <span className="text-sm" style={{ color:'#A3A3A3' }}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link to={`/get-a-quote?package=${encodeURIComponent(plan.name)}`}
                  className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5 ${plan.popular ? 'btn-primary' : 'btn-outline'}`}>
                  Get {plan.name} Website <FiArrowRight />
                </Link>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto rounded-2xl px-6 py-5 text-center"
            style={{ background:'#1E1E1E', border:'1px solid rgba(251,146,60,0.18)' }}>
            <p className="text-sm leading-relaxed" style={{ color:'#A3A3A3' }}>
              <strong style={{ color:'#FDBA74' }}>Note:</strong> Delivery timelines are subject to receiving all required content, images, credentials and project details. Additional features may affect delivery time and pricing. All prices in INR. GST is charged additionally.
            </p>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background:'#1E1E1E' }}>
        <div className="container-max max-w-3xl text-center">
          <h2 className="h-section mb-3">Other Services</h2>
          <p className="mb-6" style={{ color:'#A3A3A3', fontSize:'1.05rem' }}>
            Pricing for mobile app development, software development, SEO, business email and other services is provided based on project requirements. Contact us for a custom quote.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <Link to="/get-a-quote" className="btn-primary">Request a Custom Quote <FiArrowRight /></Link>
            <Link to="/services" className="btn-outline">View All Services</Link>
          </div>
        </div>
      </section>

      <CTABanner title="Ready to Get Started?" subtitle="Choose a plan above or contact us for custom pricing on any service." />
    </PageLayout>
  )
}
