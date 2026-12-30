import PageLayout from '../../components/layout/PageLayout'
import PageHero from '../../components/ui/PageHero'
import SectionHeader from '../../components/ui/SectionHeader'
import CTABanner from '../../components/ui/CTABanner'
import { FiCheck } from 'react-icons/fi'
import { HiOutlineGlobe, HiOutlineCloud, HiOutlineLockClosed, HiOutlineUpload, HiOutlineSwitchHorizontal } from 'react-icons/hi'

const services = [
  { icon:HiOutlineGlobe,              title:'Domain Registration Assistance', desc:'Help choosing and registering the right domain name for your business.' },
  { icon:HiOutlineCloud,              title:'Web Hosting Setup',               desc:'Setting up reliable, fast hosting for your website with proper configuration.' },
  { icon:HiOutlineLockClosed,         title:'SSL Certificate Setup',           desc:'Installing an SSL certificate so your website runs on secure HTTPS.' },
  { icon:HiOutlineUpload,             title:'Website Deployment',              desc:'Publishing your completed website to your hosting server and making it live.' },
  { icon:HiOutlineSwitchHorizontal,   title:'Website Migration',               desc:'Moving your existing website to a new hosting provider without downtime.' },
]

const faqs = [
  { q:'Do you help with domain registration?', a:'We provide guidance on choosing a domain name and can assist with the registration process.' },
  { q:'What hosting do you recommend?',        a:'We work with reliable hosting providers and configure the best option for your project type.' },
  { q:'Is SSL important for my website?',      a:'Yes — SSL ensures your website runs on HTTPS, which is essential for security and customer trust.' },
  { q:'Can you migrate my existing website?',  a:'Yes — we can migrate your website from one hosting provider to another with minimal disruption.' },
]

export default function DomainHostingPage() {
  return (
    <PageLayout
      title="Domain & Hosting | PK Nexus Technology Pvt Ltd"
      description="Domain registration assistance, web hosting setup, SSL certificates, website deployment and migration services."
    >
      <PageHero label="Domain & Hosting" title="Get Your Website" highlight="Live & Secure"
        description="Complete domain and hosting setup so your website is published, secure and accessible from day one."
        breadcrumbs={[{ label:'Services', to:'/services' },{ label:'Domain & Hosting' }]}
        cta={{ to:'/get-a-quote', label:'Get Started' }} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <SectionHeader label="Services" title="Domain & Hosting" highlight="Solutions" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {services.map(({ icon:Icon, title, desc }) => (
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
            <h3 className="h-card mb-4">What You Get</h3>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {['Proper domain configuration','Fast and reliable hosting','Secure HTTPS with SSL','Professional email-ready setup','Website deployment to live server','Technical support and guidance','Migration without data loss','Optimal performance configuration'].map(item => (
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
          <SectionHeader label="FAQ" title="Domain & Hosting" highlight="Questions" />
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
      <CTABanner title="Ready to Get Your Website Live?" subtitle="We handle all the technical setup so you can focus on your business." />
    </PageLayout>
  )
}
