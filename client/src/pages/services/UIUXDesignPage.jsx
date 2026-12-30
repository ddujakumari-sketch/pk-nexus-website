import PageLayout from '../../components/layout/PageLayout'
import PageHero from '../../components/ui/PageHero'
import SectionHeader from '../../components/ui/SectionHeader'
import CTABanner from '../../components/ui/CTABanner'
import { FiCheck } from 'react-icons/fi'
import { HiOutlineDesktopComputer, HiOutlineDeviceMobile, HiOutlineColorSwatch, HiOutlineHand } from 'react-icons/hi'

const designServices = [
  { icon:HiOutlineDesktopComputer, title:'Website Interface Design',  desc:'Modern, clean web interfaces that make great first impressions and guide users to take action.' },
  { icon:HiOutlineDeviceMobile,    title:'Mobile App Interface Design',desc:'Intuitive app interfaces designed for touch interaction and seamless mobile usability.' },
  { icon:HiOutlineColorSwatch,     title:'Responsive Design',          desc:'Layouts that adapt perfectly to all screen sizes — desktop, tablet and mobile.' },
  { icon:HiOutlineHand,            title:'UX Improvements',            desc:'Analysis and improvement of user flows to increase engagement and conversions.' },
]

const faqs = [
  { q:'What is UI/UX design?',                       a:'UI focuses on how a website or app looks. UX focuses on how easy and enjoyable it is to use.' },
  { q:'Can I see design concepts before development?',a:'Yes — for applicable projects we present design concepts for your review and approval before development.' },
  { q:'Can you redesign my existing website?',        a:'Yes — we can redesign the interface of an existing website to make it look more modern and professional.' },
]

export default function UIUXDesignPage() {
  return (
    <PageLayout
      title="UI/UX Design | PK Nexus Technology Pvt Ltd"
      description="Professional UI/UX design for websites and mobile apps. Modern interfaces, responsive layouts and improved user experience."
    >
      <PageHero label="UI/UX Design" title="Beautiful Interfaces That" highlight="Drive Results"
        description="Every interaction matters. We design modern, intuitive interfaces for websites and mobile apps that make your brand look professional."
        breadcrumbs={[{ label:'Services', to:'/services' },{ label:'UI/UX Design' }]}
        cta={{ to:'/get-a-quote', label:'Start Your Design' }} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <SectionHeader label="Design Services" title="What We" highlight="Design For You" />
          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            {designServices.map(({ icon:Icon, title, desc }) => (
              <div key={title} className="card p-7 flex items-start gap-5 group hover:-translate-y-1">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                  style={{ background:'rgba(249,115,22,0.10)', border:'1px solid rgba(249,115,22,0.22)' }}>
                  <Icon className="w-6 h-6" style={{ color:'#FB923C' }} />
                </div>
                <div>
                  <h3 className="font-display font-semibold mb-1.5" style={{ color:'#FFFFFF' }}>{title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color:'#A3A3A3' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="card p-7">
            <h3 className="h-card mb-4">Our Design Principles</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {['Clean, uncluttered layouts','Consistent visual hierarchy','Fast-loading optimized assets','Accessible color contrasts','Touch-friendly interactions','Clear calls to action','Brand-aligned visual style','Professional typography'].map(item => (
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
          <SectionHeader label="FAQ" title="UI/UX Design" highlight="Questions" />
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
      <CTABanner title="Ready for a Beautiful Website Design?" subtitle="Let's create an interface your customers will love." />
    </PageLayout>
  )
}
