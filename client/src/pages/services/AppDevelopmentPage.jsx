import { Link } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import PageHero from '../../components/ui/PageHero'
import SectionHeader from '../../components/ui/SectionHeader'
import CTABanner from '../../components/ui/CTABanner'
import { FiCheck, FiArrowRight, FiSmartphone } from 'react-icons/fi'

const appServices = [
  { title:'Android App Development', desc:'Native Android applications built for performance and reliability on all Android devices.' },
  { title:'Business Applications',   desc:'Apps that streamline business operations, manage customers and improve team productivity.' },
  { title:'Custom Mobile Apps',      desc:'Fully tailored applications designed around your unique business requirements.' },
  { title:'App UI/UX Design',        desc:'Modern, intuitive interfaces that make your app easy and enjoyable to use.' },
  { title:'API Integration',         desc:'Connect your app to third-party services, payment gateways and business tools.' },
  { title:'App Testing & QA',        desc:'Thorough testing on multiple devices to ensure a smooth, bug-free experience.' },
  { title:'App Deployment',          desc:'Assistance with publishing and deploying your application for end users.' },
  { title:'App Maintenance',         desc:'Ongoing updates, bug fixes and support after your app is launched.' },
]

const faqs = [
  { q:'What type of apps do you develop?',      a:'We specialize in Android apps including business applications, management tools, customer-facing apps and custom mobile solutions.' },
  { q:'How long does app development take?',    a:'Simple apps may be ready within 48 hours for eligible projects. Complex applications take longer. We provide a clear timeline after reviewing your requirements.' },
  { q:'Do you publish apps to the Play Store?', a:'We provide deployment assistance. Play Store publishing requires a Google developer account.' },
  { q:'Can you maintain my app after launch?',  a:'Yes — we offer ongoing maintenance, updates and support packages for all apps we build.' },
]

export default function AppDevelopmentPage() {
  return (
    <PageLayout
      title="App Development | PK Nexus Technology Pvt Ltd"
      description="Custom Android app development for businesses. User-friendly mobile applications with professional UI/UX design and ongoing support."
    >
      <PageHero label="App Development" title="Powerful Mobile Apps for" highlight="Your Business"
        description="Turn your business idea into a custom Android application. Modern, user-friendly apps that connect your business with customers and streamline operations."
        breadcrumbs={[{ label:'Services', to:'/services' },{ label:'App Development' }]}
        cta={{ to:'/get-a-quote', label:'Discuss Your App Idea' }}
        ctaSecondary={{ to:'/contact', label:'Talk to Us' }} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <SectionHeader label="App Services" title="What We Build" highlight="For You" subtitle="From simple business tools to feature-rich customer applications — we cover the full app development lifecycle." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {appServices.map(svc => (
              <div key={svc.title} className="card p-5 group hover:-translate-y-1">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"
                  style={{ background:'rgba(249,115,22,0.10)', border:'1px solid rgba(249,115,22,0.22)' }}>
                  <FiSmartphone className="w-4 h-4" style={{ color:'#FB923C' }} />
                </div>
                <h3 className="font-display font-semibold text-sm mb-1.5" style={{ color:'#FFFFFF' }}>{svc.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color:'#A3A3A3' }}>{svc.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label-tag">Why Build a Mobile App?</span>
              <h2 className="h-section mt-1 mb-5">Give Your Business a Mobile Presence</h2>
              <p className="mb-6" style={{ color:'#A3A3A3', lineHeight:'1.7' }}>A mobile application puts your business directly in the hands of your customers. Whether for ordering, booking, communication or management — the right app drives real business results.</p>
              <div className="space-y-2.5">
                {['Reach customers on mobile devices','Improve business operations','Professional modern UI','Integration with existing systems','Thorough testing before delivery','Post-launch support'].map(b => (
                  <div key={b} className="flex items-center gap-2.5">
                    <FiCheck className="w-4 h-4 flex-shrink-0" style={{ color:'#22c55e' }} />
                    <span className="text-sm" style={{ color:'#D1D5DB' }}>{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-7">
              <div className="rounded-2xl p-5 mb-5" style={{ background:'linear-gradient(135deg,rgba(249,115,22,0.14),rgba(234,88,12,0.08))', border:'1px solid rgba(249,115,22,0.28)' }}>
                <p className="font-display font-bold text-lg mb-2" style={{ color:'#FFFFFF' }}>Fast App Delivery</p>
                <p className="text-sm leading-relaxed" style={{ color:'rgba(255,255,255,0.6)' }}>
                  Your mobile application can be ready within <strong style={{ color:'#FDBA74' }}>48 hours for eligible simple projects</strong>, depending on features, complexity and project requirements.
                </p>
              </div>
              <p className="text-xs leading-relaxed mb-5" style={{ color:'#A3A3A3' }}>Delivery timelines depend on feature complexity, integrations required and content readiness.</p>
              <Link to="/get-a-quote" className="btn-primary w-full">Discuss Your App Idea <FiArrowRight /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background:'#1E1E1E' }}>
        <div className="container-max max-w-3xl">
          <SectionHeader label="FAQ" title="App Development" highlight="Questions" />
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
      <CTABanner title="Ready to Build Your App?" subtitle="Tell us your idea and we will tell you exactly what we can build for you." />
    </PageLayout>
  )
}
