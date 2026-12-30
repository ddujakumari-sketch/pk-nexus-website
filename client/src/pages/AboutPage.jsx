import { Link } from 'react-router-dom'
import PageLayout from '../components/layout/PageLayout'
import PageHero from '../components/ui/PageHero'
import SectionHeader from '../components/ui/SectionHeader'
import CTABanner from '../components/ui/CTABanner'
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi'
import { HiOutlineLightBulb, HiOutlineEye, HiOutlineHeart, HiOutlineChip } from 'react-icons/hi'

const values = [
  { icon:HiOutlineChip,     title:'Innovation',   desc:'We stay current with modern technologies to build solutions that perform today and tomorrow.' },
  { icon:HiOutlineHeart,    title:'Client Focus', desc:'Your business goals guide every decision. Your success is our measure of achievement.'        },
  { icon:HiOutlineLightBulb,title:'Quality',      desc:'Thorough testing and quality checks on every project — no shortcuts taken.'                   },
  { icon:HiOutlineEye,      title:'Transparency', desc:'Clear pricing, honest timelines and open communication throughout your project.'               },
]

const whyChoose = [
  'Affordable packages starting at ₹6,000 + GST',
  'Fast delivery — eligible sites in 24–48 hours',
  'Professional, modern website designs',
  'Customized solutions for every business',
  'Domain-based business email setup',
  'Android mobile application development',
  'Dedicated support before and after delivery',
  'Transparent pricing with no hidden charges',
]

const techApproach = [
  'Mobile-first responsive development',
  'Modern JavaScript frameworks (React, etc.)',
  'Clean, maintainable code standards',
  'SEO-friendly website structure',
  'Secure backend integrations',
  'Performance and speed optimization',
  'Thorough cross-device testing',
  'Post-delivery technical support',
]

export default function AboutPage() {
  return (
    <PageLayout
      title="About Us | PK Nexus Technology Pvt Ltd"
      description="Learn about PK Nexus Technology — a professional IT solutions company specializing in website development, mobile apps and digital services."
    >
      <PageHero label="About Us" title="Building Digital Excellence for" highlight="Your Business"
        description="PK Nexus Technology Pvt Ltd is a technology solutions company dedicated to helping businesses establish and grow their digital presence."
        breadcrumbs={[{ label:'About Us' }]}
        cta={{ to:'/get-a-quote', label:'Work With Us' }}
        ctaSecondary={{ to:'/services', label:'Our Services' }} />

      {/* Who we are */}
      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <span className="label-tag">Who We Are</span>
              <h2 className="h-section mt-1 mb-5">Your Trusted Digital Technology Partner</h2>
              <p className="text-lead mb-4" style={{ color:'#A3A3A3' }}>
                <strong style={{ color:'#FDBA74' }}>PK Nexus Technology Pvt Ltd</strong> is a technology solutions company focused on helping businesses establish and grow their digital presence. We specialize in professional website development, mobile application development, business email solutions and customized digital services.
              </p>
              <p className="text-lead mb-6" style={{ color:'#A3A3A3' }}>
                Our goal is to deliver high-quality, affordable and reliable technology solutions that help businesses operate smarter and reach more customers.
              </p>
              <Link to="/get-a-quote" className="btn-primary">Start a Project <FiArrowRight /></Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { n:'9+',   l:'Service Types',     bg:'linear-gradient(135deg,#FB923C,#EA580C)', text:'#fff' },
                { n:'3',    l:'Website Plans',      bg:'rgba(249,115,22,0.10)',                   text:'#FB923C' },
                { n:'24h',  l:'Avg Delivery',       bg:'rgba(249,115,22,0.10)',                   text:'#FB923C' },
                { n:'100%', l:'Mobile Responsive',  bg:'linear-gradient(135deg,#FB923C,#EA580C)', text:'#fff' },
              ].map(stat => (
                <div key={stat.l} className="rounded-2xl p-6 text-center shadow-card"
                  style={{ background:stat.bg, border:'1px solid rgba(249,115,22,0.22)' }}>
                  <p className="text-3xl font-display font-bold mb-1" style={{ color:stat.text }}>{stat.n}</p>
                  <p className="text-sm font-medium" style={{ color:stat.text === '#fff' ? 'rgba(255,255,255,0.8)' : '#A3A3A3' }}>{stat.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-pad" style={{ background:'#1E1E1E' }}>
        <div className="container-max">
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon:HiOutlineLightBulb, title:'Our Mission', text:'To deliver professional, affordable and reliable technology solutions that empower businesses to build a strong digital presence, reach more customers and operate more efficiently in the digital world.' },
              { icon:HiOutlineEye,       title:'Our Vision',  text:'To become a leading technology solutions provider for businesses across India — known for quality, transparency and genuine care for every client\'s success, regardless of business size.' },
            ].map(({ icon:Icon, title, text }) => (
              <div key={title} className="card p-8">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                  style={{ background:'rgba(249,115,22,0.10)', border:'1px solid rgba(249,115,22,0.22)' }}>
                  <Icon className="w-6 h-6" style={{ color:'#FB923C' }} />
                </div>
                <h3 className="h-card mb-3">{title}</h3>
                <p style={{ color:'#A3A3A3' }} className="leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <SectionHeader label="Our Values" title="What We" highlight="Stand For"
            subtitle="The principles that guide how we work with every client and on every project." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon:Icon, title, desc }) => (
              <div key={title} className="card p-6 text-center group hover:-translate-y-1">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform"
                  style={{ background:'rgba(249,115,22,0.10)', border:'1px solid rgba(249,115,22,0.22)' }}>
                  <Icon className="w-6 h-6" style={{ color:'#FB923C' }} />
                </div>
                <h3 className="font-display font-bold mb-2" style={{ color:'#FFFFFF' }}>{title}</h3>
                <p className="text-sm leading-relaxed" style={{ color:'#A3A3A3' }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech approach */}
      <section className="section-pad" style={{ background:'#1E1E1E' }}>
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-14 items-start">
            <div>
              <span className="label-tag">Technology Approach</span>
              <h2 className="h-section mt-1 mb-5">How We Build Your Digital Solutions</h2>
              <p className="mb-6" style={{ color:'#A3A3A3', lineHeight:'1.7' }}>We follow professional development standards and best practices to ensure every project is built to last, easy to maintain and delivers real results for your business.</p>
              <div className="grid grid-cols-1 gap-2.5">
                {techApproach.map(item => (
                  <div key={item} className="flex items-center gap-2.5">
                    <FiCheckCircle className="w-4 h-4 flex-shrink-0" style={{ color:'#22c55e' }} />
                    <span className="text-sm" style={{ color:'#D1D5DB' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="card p-8">
              <h3 className="h-card mb-5">Why Businesses Choose PK Nexus</h3>
              <div className="space-y-3">
                {whyChoose.map(item => (
                  <div key={item} className="flex items-start gap-2.5">
                    <FiCheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color:'#FB923C' }} />
                    <span className="text-sm" style={{ color:'#A3A3A3' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner title="Ready to Work with PK Nexus Technology?" subtitle="Get in touch for a free consultation. No commitment required." />
    </PageLayout>
  )
}
