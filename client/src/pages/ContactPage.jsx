import PageLayout from '../components/layout/PageLayout'
import PageHero from '../components/ui/PageHero'
import InquiryForm from '../components/ui/InquiryForm'
import { FiPhone, FiMail, FiMessageCircle } from 'react-icons/fi'

const contacts = [
  { icon:FiPhone,         label:'Phone',           value:'8340133207',           href:'tel:+918340133207',          color:'#FB923C' },
  { icon:FiPhone,         label:'Phone 2',          value:'9142774837',           href:'tel:+919142774837',          color:'#FB923C' },
  { icon:FiMail,          label:'Email',            value:'Pknexusgroup@gmail.com',href:'mailto:Pknexusgroup@gmail.com', color:'#38BDF8' },
  { icon:FiMessageCircle, label:'WhatsApp 1',       value:'8340133207',           href:'https://wa.me/918340133207', color:'#22c55e', external:true },
  { icon:FiMessageCircle, label:'WhatsApp 2',       value:'9142774837',           href:'https://wa.me/919142774837', color:'#22c55e', external:true },
]

export default function ContactPage() {
  return (
    <PageLayout
      title="Contact Us | PK Nexus Technology Pvt Ltd"
      description="Contact PK Nexus Technology Pvt Ltd. Call 8340133207 or 9142774837, WhatsApp or email Pknexusgroup@gmail.com. Get a free consultation today."
    >
      <PageHero label="Contact Us" title="Let's Build Something" highlight="Great Together"
        description="Reach us by phone, WhatsApp or email — or fill in the inquiry form and we will get back to you quickly."
        breadcrumbs={[{ label:'Contact Us' }]} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <div className="grid lg:grid-cols-5 gap-10">

            {/* Info panel */}
            <div className="lg:col-span-2 space-y-5">
              <div className="card p-7">
                <h3 className="h-card mb-5">Contact Information</h3>
                <div className="space-y-4">
                  {contacts.map(c => (
                    <a key={c.value+c.label} href={c.href}
                      {...(c.external ? { target:'_blank', rel:'noopener noreferrer' } : {})}
                      className="flex items-center gap-4 group">
                      <div className="w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                        style={{ background:'rgba(255,255,255,0.05)', border:`1px solid ${c.color}40` }}>
                        <c.icon className="w-5 h-5" style={{ color:c.color }} />
                      </div>
                      <div>
                        <p className="text-xs font-medium" style={{ color:'#A3A3A3' }}>{c.label}</p>
                        <p className="font-semibold text-sm" style={{ color:'#FFFFFF' }}>{c.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <a href="https://wa.me/918340133207" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold text-sm transition-all hover:-translate-y-0.5"
                  style={{ background:'#16a34a', color:'#fff' }}>
                  <FiMessageCircle className="w-5 h-5" /> WhatsApp: 8340133207
                </a>
                <a href="https://wa.me/919142774837" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold text-sm transition-all hover:-translate-y-0.5"
                  style={{ background:'#15803d', color:'#fff' }}>
                  <FiMessageCircle className="w-5 h-5" /> WhatsApp: 9142774837
                </a>
                <a href="tel:+918340133207" className="flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold text-sm transition-all hover:-translate-y-0.5 btn-primary">
                  <FiPhone className="w-5 h-5" /> Call: 8340133207
                </a>
                <a href="tel:+919142774837" className="flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold text-sm transition-all hover:-translate-y-0.5 btn-outline">
                  <FiPhone className="w-5 h-5" /> Call: 9142774837
                </a>
                <a href="mailto:Pknexusgroup@gmail.com" className="flex items-center gap-3 px-5 py-4 rounded-2xl font-semibold text-sm transition-all"
                  style={{ background:'rgba(255,255,255,0.05)', border:'1px solid rgba(251,146,60,0.22)', color:'#FDBA74' }}>
                  <FiMail className="w-5 h-5" /> Pknexusgroup@gmail.com
                </a>
              </div>

              <div className="card p-5">
                <p className="font-display font-semibold text-sm mb-1.5" style={{ color:'#FDBA74' }}>Response Time</p>
                <p className="text-sm leading-relaxed" style={{ color:'#A3A3A3' }}>We typically respond within a few hours. For urgent matters, WhatsApp is the fastest way to reach us.</p>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3 card p-8">
              <h3 className="h-card mb-2">Send Your Inquiry</h3>
              <p className="text-sm mb-6" style={{ color:'#A3A3A3' }}>Fill in the form and we will get back to you shortly.</p>
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
