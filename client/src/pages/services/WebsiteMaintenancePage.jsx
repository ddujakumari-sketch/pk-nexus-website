import PageLayout from '../../components/layout/PageLayout'
import PageHero from '../../components/ui/PageHero'
import SectionHeader from '../../components/ui/SectionHeader'
import CTABanner from '../../components/ui/CTABanner'
import { FiCheck } from 'react-icons/fi'
import { HiOutlineRefresh, HiOutlineShieldCheck, HiOutlineSupport, HiOutlineLightningBolt } from 'react-icons/hi'
import { FiAlertCircle } from 'react-icons/fi'

const maintenanceServices = [
  { icon:HiOutlineRefresh,       title:'Website Updates',           desc:'Keep your content, images, pricing and information always current and accurate.' },
  { icon:FiAlertCircle,          title:'Bug Fixing',                desc:'Fast identification and resolution of any website errors, broken links or display issues.' },
  { icon:HiOutlineShieldCheck,   title:'Security Improvements',     desc:'Regular security reviews and updates to protect your website from vulnerabilities.' },
  { icon:HiOutlineLightningBolt, title:'Performance Optimization',  desc:'Speed improvements so your website loads fast and delivers a great user experience.' },
  { icon:HiOutlineSupport,       title:'Technical Support',         desc:'Dedicated assistance for any technical issues that arise after your website launches.' },
]

const faqs = [
  { q:'What does website maintenance include?', a:'Updates to content, bug fixes, security improvements, performance optimization and ongoing technical support.' },
  { q:'Why is website maintenance important?',  a:'Websites need regular attention to stay secure, fast and functional. Neglected sites become slow and vulnerable.' },
  { q:'Can you maintain a site you did not build?', a:'Yes — we can review your existing website and provide maintenance services.' },
  { q:'How do I request an update?',            a:'Contact us via WhatsApp or email describing the change you need. Most routine updates are completed quickly.' },
]

export default function WebsiteMaintenancePage() {
  return (
    <PageLayout
      title="Website Maintenance | PK Nexus Technology Pvt Ltd"
      description="Professional website maintenance services — updates, bug fixing, security improvements and technical support."
    >
      <PageHero label="Website Maintenance" title="Keep Your Website" highlight="Fast, Secure & Up-to-Date"
        description="Your website needs regular care to stay fast, secure and effective. We provide reliable maintenance services so you can focus on running your business."
        breadcrumbs={[{ label:'Services', to:'/services' },{ label:'Website Maintenance' }]}
        cta={{ to:'/get-a-quote', label:'Get Maintenance Support' }} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <SectionHeader label="What We Cover" title="Complete Website" highlight="Maintenance Services" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {maintenanceServices.map(({ icon:Icon, title, desc }) => (
              <div key={title} className="card p-6 group hover:-translate-y-1">
                <div className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ background:'rgba(249,115,22,0.10)', border:'1px solid rgba(249,115,22,0.22)' }}>
                  <Icon className="w-5 h-5" style={{ color:'#FB923C' }} />
                </div>
                <h3 className="font-display font-semibold mb-2" style={{ color:'#FFFFFF' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color:'#A3A3A3' }}>{desc}</p>
              </div>
            ))}
          </div>

          <div className="card p-7">
            <h3 className="h-card mb-4">Why Regular Maintenance Matters</h3>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {['Prevents website downtime','Keeps content fresh and accurate','Protects against security threats','Maintains fast loading speed','Fixes errors before they affect users','Improves search engine rankings','Extends the life of your website'].map(item => (
                <div key={item} className="flex items-center gap-2 text-sm" style={{ color:'#D1D5DB' }}>
                  <FiCheck className="w-4 h-4 flex-shrink-0" style={{ color:'#22c55e' }} />{item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad" style={{ background:'#1E1E1E' }}>
        <div className="container-max max-w-3xl">
          <SectionHeader label="FAQ" title="Maintenance" highlight="Questions" />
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
      <CTABanner title="Need Website Maintenance?" subtitle="Contact us to discuss your maintenance requirements. Quick turnaround on most updates." />
    </PageLayout>
  )
}
