import { Link } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/ui/CTABanner'
import { FiArrowRight, FiGlobe, FiSmartphone, FiMail, FiCode, FiTool, FiServer, FiLayout, FiSearch, FiZap } from 'react-icons/fi'

const services = [
  { icon:FiGlobe,      to:'/website-development', title:'Website Development',   desc:'Professional, responsive websites for every business type.', items:['Business Websites','Corporate Websites','Portfolio Websites','E-commerce Websites','Landing Pages','Custom Development'] },
  { icon:FiSmartphone, to:'/app-development',     title:'App Development',        desc:'Custom Android applications for businesses.',               items:['Android App Development','Business Applications','Custom Mobile Apps','App UI/UX Design','App Maintenance'] },
  { icon:FiMail,       to:'/business-email',      title:'Business Email',         desc:'Professional domain-based email addresses.',                 items:['Business Email Setup','Domain Email Config','Email Account Management','Email Support'] },
  { icon:FiCode,       to:'/software-development',title:'Software Development',   desc:'Custom business software that streamlines operations.',      items:['Custom Business Software','CRM Solutions','ERP Solutions','Management Systems','Automation'] },
  { icon:FiTool,       to:'/website-maintenance', title:'Website Maintenance',    desc:'Keep your website secure, fast and up-to-date.',             items:['Website Updates','Bug Fixing','Security Improvements','Performance Optimization','Technical Support'] },
  { icon:FiServer,     to:'/domain-hosting',      title:'Domain & Hosting',       desc:'Complete domain registration and hosting setup.',            items:['Domain Registration','Web Hosting Setup','SSL Certificate','Website Deployment','Migration'] },
  { icon:FiLayout,     to:'/ui-ux-design',        title:'UI/UX Design',           desc:'Beautiful, intuitive interfaces that keep users engaged.',   items:['Website Interface Design','Mobile App Design','Responsive Design','UX Improvements'] },
  { icon:FiSearch,     to:'/seo-services',        title:'SEO Services',           desc:'Improve your search engine visibility.',                      items:['Basic SEO Setup','On-Page Optimization','Google Search Console','Speed Optimization','Sitemap'] },
  { icon:FiZap,        to:'/get-a-quote',         title:'API & Technical Integration', desc:'Connect your systems with powerful integrations.',      items:['Third-Party API Integration','Payment Gateway','Database Integration','Custom Development'] },
]

export default function ServicesPage() {
  return (
    <PageLayout
      title="Our Services | PK Nexus Technology Pvt Ltd"
      description="Explore all services — website development, mobile apps, business email, software development, SEO and more."
    >
      <PageHero label="Our Services" title="Complete Digital Solutions for" highlight="Every Business"
        description="From your first business website to enterprise software — PK Nexus Technology has the expertise to bring your digital vision to life."
        breadcrumbs={[{ label:'Services' }]}
        cta={{ to:'/get-a-quote', label:'Get a Free Quote' }}
        ctaSecondary={{ to:'/pricing', label:'View Pricing' }} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map(svc => (
              <div key={svc.to} className="card p-7 flex flex-col group hover:-translate-y-1">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                  style={{ background:'rgba(249,115,22,0.10)', border:'1px solid rgba(249,115,22,0.22)' }}>
                  <svc.icon className="w-6 h-6" style={{ color:'#FB923C' }} />
                </div>
                <h3 className="h-card mb-2">{svc.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color:'#A3A3A3' }}>{svc.desc}</p>
                <ul className="space-y-1.5 mb-5 flex-1">
                  {svc.items.map(i => (
                    <li key={i} className="flex items-center gap-2 text-sm" style={{ color:'#A3A3A3' }}>
                      <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background:'#FB923C' }} />{i}
                    </li>
                  ))}
                </ul>
                <Link to={svc.to} className="btn-outline text-sm py-2.5 mt-auto">Learn More <FiArrowRight /></Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABanner />
    </PageLayout>
  )
}
