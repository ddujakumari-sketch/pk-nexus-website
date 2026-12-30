import { useSearchParams } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import PageHero from '../components/ui/PageHero'
import InquiryForm from '../components/ui/InquiryForm'
import { FiPhone, FiMail, FiMessageCircle, FiClock, FiShield } from 'react-icons/fi'

export default function GetQuotePage() {
  const [searchParams] = useSearchParams()
  const prefilledPackage = searchParams.get('package') || ''

  return (
    <PageLayout
      title="Get a Free Quote | PK Nexus Technology Pvt Ltd"
      description="Get a free quote for website development, mobile app, business email or any digital service from PK Nexus Technology Pvt Ltd."
    >
      <PageHero label="Get a Free Quote" title="Tell Us About" highlight="Your Project"
        description="Fill in the form below and we will get back to you with a detailed quote. No commitment required."
        breadcrumbs={[{ label:'Get a Quote' }]} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <div className="grid lg:grid-cols-3 gap-10">

            {/* Sidebar */}
            <div className="space-y-5">
              <div className="card p-6">
                <h3 className="font-display font-bold mb-4" style={{ color:'#FFFFFF' }}>Why Get a Quote?</h3>
                <div className="space-y-4">
                  {[
                    { icon:FiClock,     label:'Fast Response',         desc:'We respond to all inquiries within a few hours.' },
                    { icon:FiShield,    label:'Free & No Obligation',   desc:'Getting a quote is completely free with no commitment.' },
                  ].map(({ icon:Icon, label, desc }) => (
                    <div key={label} className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background:'rgba(249,115,22,0.10)', border:'1px solid rgba(249,115,22,0.22)' }}>
                        <Icon className="w-4 h-4" style={{ color:'#FB923C' }} />
                      </div>
                      <div>
                        <p className="font-semibold text-sm" style={{ color:'#FFFFFF' }}>{label}</p>
                        <p className="text-xs leading-relaxed" style={{ color:'#A3A3A3' }}>{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="card p-6">
                <h3 className="font-display font-bold mb-4" style={{ color:'#FFFFFF' }}>Prefer to Talk Directly?</h3>
                <div className="space-y-3">
                  <a href="https://wa.me/918340133207" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-colors"
                    style={{ background:'#16a34a', color:'#fff' }}>
                    <FiMessageCircle /> WhatsApp: 8340133207
                  </a>
                  <a href="https://wa.me/919142774837" target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-colors"
                    style={{ background:'#15803d', color:'#fff' }}>
                    <FiMessageCircle /> WhatsApp: 9142774837
                  </a>
                  <a href="tel:+918340133207" className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm btn-primary">
                    <FiPhone /> 8340133207
                  </a>
                  <a href="tel:+919142774837" className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm btn-outline">
                    <FiPhone /> 9142774837
                  </a>
                  <a href="mailto:Pknexusgroup@gmail.com"
                    className="flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all"
                    style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(251,146,60,0.22)', color:'#FDBA74' }}>
                    <FiMail /> Email Us
                  </a>
                </div>
              </div>

              <div className="rounded-2xl p-6" style={{ background:'linear-gradient(135deg,rgba(249,115,22,0.14),rgba(234,88,12,0.08))', border:'1px solid rgba(249,115,22,0.28)' }}>
                <p className="font-display font-bold mb-2" style={{ color:'#FFFFFF' }}>Starting at ₹6,000 + GST</p>
                <p className="text-sm leading-relaxed" style={{ color:'rgba(255,255,255,0.6)' }}>Website packages starting from ₹6,000. App and software pricing varies by complexity.</p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2 card p-8">
              <h3 className="h-card mb-1.5">Project Inquiry Form</h3>
              <p className="text-sm mb-6" style={{ color:'#A3A3A3' }}>All fields marked * are required. Your inquiry goes directly to Pknexusgroup@gmail.com.</p>
              <InquiryForm defaultPackage={prefilledPackage ? `${prefilledPackage} (₹${prefilledPackage==='Standard'?'6,000':prefilledPackage==='Premium'?'10,000':'13,000'} + GST)` : ''} />
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
