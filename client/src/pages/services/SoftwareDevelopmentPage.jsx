import PageLayout from '../../components/layout/PageLayout'
import PageHero from '../../components/ui/PageHero'
import SectionHeader from '../../components/ui/SectionHeader'
import CTABanner from '../../components/ui/CTABanner'
import { FiCheck } from 'react-icons/fi'
import { HiOutlineChip, HiOutlineUsers, HiOutlineOfficeBuilding, HiOutlineRefresh } from 'react-icons/hi'

const solutions = [
  { icon:HiOutlineChip,          title:'Custom Business Software',  desc:'Purpose-built software that fits your exact workflows and processes.' },
  { icon:HiOutlineUsers,         title:'CRM Solutions',             desc:'Manage customer relationships, track leads and close deals more effectively.' },
  { icon:HiOutlineOfficeBuilding,title:'ERP Solutions',             desc:'Integrate business operations — inventory, finance, HR — in one unified system.' },
  { icon:HiOutlineRefresh,       title:'Automation Solutions',      desc:'Automate repetitive tasks, reduce errors and free your team for important work.' },
]

const mgmtSystems = ['Inventory Management','Customer Management','Order Management','HR Management','Project Management','Billing & Invoicing','Attendance Tracking','Report & Analytics','Document Management']

const faqs = [
  { q:'What kind of software do you build?',      a:'We build custom business applications including management systems, CRM tools, ERP solutions and workflow automation software.' },
  { q:'How long does development take?',          a:'Timelines depend on complexity and feature requirements. We provide a clear estimate after discussing your project.' },
  { q:'Can you build software for my industry?',  a:'Yes — we tailor every solution to your business requirements and workflows.' },
  { q:'Do you provide support after delivery?',   a:'Yes — we offer ongoing technical support and maintenance for all software we develop.' },
]

export default function SoftwareDevelopmentPage() {
  return (
    <PageLayout
      title="Software Development | PK Nexus Technology Pvt Ltd"
      description="Custom business software development — CRM, ERP, management systems and automation solutions tailored to your business."
    >
      <PageHero label="Software Development" title="Custom Software Solutions for" highlight="Smarter Business Operations"
        description="We build bespoke business software — from CRM and ERP systems to custom management tools and automation solutions designed for your exact needs."
        breadcrumbs={[{ label:'Services', to:'/services' },{ label:'Software Development' }]}
        cta={{ to:'/get-a-quote', label:'Discuss Your Project' }} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <SectionHeader label="Solutions" title="Software We" highlight="Build For You" />
          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            {solutions.map(({ icon:Icon, title, desc }) => (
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

          <div className="card p-8 rounded-2xl">
            <h3 className="h-card mb-4">Management Systems We Develop</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {mgmtSystems.map(item => (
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
          <SectionHeader label="FAQ" title="Software Development" highlight="Questions" />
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
      <CTABanner title="Need Custom Software?" subtitle="Tell us what you want to automate or manage — we will build the right solution." />
    </PageLayout>
  )
}
