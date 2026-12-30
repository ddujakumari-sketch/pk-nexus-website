import { Link } from 'react-router-dom'
import PageLayout from '../../components/layout/PageLayout'
import PageHero from '../../components/ui/PageHero'
import SectionHeader from '../../components/ui/SectionHeader'
import CTABanner from '../../components/ui/CTABanner'
import { FiCheck, FiMail, FiArrowRight } from 'react-icons/fi'

const examples = ['info@yourcompany.com','support@yourcompany.com','sales@yourcompany.com','hr@yourcompany.com','contact@yourcompany.com','admin@yourcompany.com']
const emailServices = [
  { title:'Business Email Setup',       desc:'Create professional branded email addresses on your own domain.' },
  { title:'Domain Email Configuration', desc:'Complete DNS and email configuration so everything works reliably.' },
  { title:'Professional Email Creation',desc:'Set up multiple branded email accounts for different departments.' },
  { title:'Email Account Setup',        desc:'Secure configuration of all email accounts with proper settings.' },
  { title:'Email Configuration Support',desc:'Ongoing assistance for any email technical issues or account changes.' },
]
const faqs = [
  { q:'What is a business email address?', a:'A business email uses your own domain — like info@yourcompany.com — instead of a generic provider like Gmail.' },
  { q:'Do I need my own domain?',          a:'Yes. You need a registered domain to create domain-based email. We can assist with domain registration if needed.' },
  { q:'How many accounts can I have?',     a:'You can create multiple accounts for different roles — info, support, sales, hr, etc.' },
  { q:'Can I access email on my phone?',   a:'Yes — domain emails can be configured to work on any device including Android, iPhone and desktop.' },
]

export default function BusinessEmailPage() {
  return (
    <PageLayout
      title="Business Email Solutions | PK Nexus Technology Pvt Ltd"
      description="Professional domain-based business email setup. Get branded email addresses like info@yourcompany.com to build customer trust."
    >
      <PageHero label="Business Email Solutions" title="Give Your Business a" highlight="Professional Identity"
        description="Create professional domain-based email addresses that build instant credibility and trust with your customers."
        breadcrumbs={[{ label:'Services', to:'/services' },{ label:'Business Email' }]}
        cta={{ to:'/get-a-quote', label:'Get Business Email' }} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="label-tag">Professional Email Examples</span>
              <h2 className="h-section mt-1 mb-4">Replace Generic Email with Your Brand</h2>
              <p className="mb-6" style={{ color:'#A3A3A3', lineHeight:'1.7' }}>Instead of a generic Gmail address you get info@yourcompany.com — instantly more professional, more trustworthy and more memorable.</p>
              <div className="rounded-2xl p-6" style={{ background:'#1E1E1E', border:'1px solid rgba(251,146,60,0.18)' }}>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-xs ml-2" style={{ color:'#A3A3A3' }}>Business Email Addresses</span>
                </div>
                <div className="space-y-2.5 font-mono">
                  {examples.map(email => (
                    <div key={email} className="flex items-center gap-3 rounded-xl px-4 py-2.5"
                      style={{ background:'rgba(255,255,255,0.04)' }}>
                      <FiMail className="w-4 h-4 flex-shrink-0" style={{ color:'#38BDF8' }} />
                      <span className="text-sm" style={{ color:'#4ade80' }}>{email}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-4">
              {emailServices.map(svc => (
                <div key={svc.title} className="card p-5 flex items-start gap-4 group hover:border-orange-500/40">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background:'rgba(249,115,22,0.10)', border:'1px solid rgba(249,115,22,0.22)' }}>
                    <FiMail className="w-5 h-5" style={{ color:'#FB923C' }} />
                  </div>
                  <div className="flex-1">
                    <p className="font-display font-semibold text-sm mb-0.5" style={{ color:'#FFFFFF' }}>{svc.title}</p>
                    <p className="text-sm leading-relaxed" style={{ color:'#A3A3A3' }}>{svc.desc}</p>
                  </div>
                  <FiCheck className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color:'#22c55e' }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background:'#1E1E1E' }}>
        <div className="container-max max-w-3xl">
          <SectionHeader label="FAQ" title="Business Email" highlight="Questions" />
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
      <CTABanner title="Ready to Set Up Your Business Email?" subtitle="Contact us and we will get your professional email up and running quickly." />
    </PageLayout>
  )
}
