import PageLayout from '../../components/layout/PageLayout'
import PageHero from '../../components/ui/PageHero'
import SectionHeader from '../../components/ui/SectionHeader'
import CTABanner from '../../components/ui/CTABanner'
import { FiCheck } from 'react-icons/fi'
import { HiOutlineSearch, HiOutlineGlobe, HiOutlineLightningBolt, HiOutlineChartBar, HiOutlineDocumentText } from 'react-icons/hi'

const seoServices = [
  { icon:HiOutlineSearch,       title:'Basic SEO Setup',              desc:'Proper meta titles, descriptions and keyword setup on every page.' },
  { icon:HiOutlineChartBar,     title:'Google Search Console',        desc:'Setting up and verifying your website in Google Search Console.' },
  { icon:HiOutlineDocumentText, title:'Sitemap Configuration',        desc:'Creating and submitting an XML sitemap so search engines index your site properly.' },
  { icon:HiOutlineLightningBolt,title:'Website Speed Optimization',   desc:'Improving page load speed for better user experience and rankings.' },
  { icon:HiOutlineGlobe,        title:'On-Page SEO',                  desc:'Optimizing headings, content structure, image alt tags and internal linking.' },
]

const faqs = [
  { q:'What SEO services do you offer?',    a:'We offer basic SEO setup, on-page optimization, Google Search Console configuration, sitemap creation and website speed optimization.' },
  { q:'Will SEO guarantee top rankings?',   a:"No one can guarantee specific rankings. We implement best practices that improve your site's visibility over time." },
  { q:'Is SEO a one-time service?',         a:'Basic setup is a one-time service. For ongoing SEO improvement, we can discuss ongoing support packages.' },
]

export default function SEOServicesPage() {
  return (
    <PageLayout
      title="SEO Services | PK Nexus Technology Pvt Ltd"
      description="Basic SEO setup, on-page optimization, Google Search Console, sitemap configuration and website speed optimization."
    >
      <PageHero label="SEO Services" title="Get Found on" highlight="Google & Search Engines"
        description="Improve your website's search engine visibility with professional SEO setup, on-page optimization and performance improvements."
        breadcrumbs={[{ label:'Services', to:'/services' },{ label:'SEO Services' }]}
        cta={{ to:'/get-a-quote', label:'Get SEO Services' }} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <SectionHeader label="SEO Services" title="What We Do for" highlight="Your Search Visibility" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {seoServices.map(({ icon:Icon, title, desc }) => (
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
            <h3 className="h-card mb-4">SEO Best Practices We Implement</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {['Proper meta titles & descriptions','Heading hierarchy (H1-H6)','Image alt text optimization','Page speed improvements','Mobile-friendly validation','robots.txt & sitemap setup','Google Search Console setup','Internal linking structure','Clean URL structure'].map(item => (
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
          <SectionHeader label="FAQ" title="SEO" highlight="Questions" />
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
      <CTABanner title="Ready to Improve Your Search Visibility?" subtitle="Get proper SEO setup on your website today." />
    </PageLayout>
  )
}
