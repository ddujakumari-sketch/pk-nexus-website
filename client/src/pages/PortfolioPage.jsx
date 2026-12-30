import { useState } from 'react'
import PageLayout from '../components/layout/PageLayout'
import PageHero from '../components/ui/PageHero'
import CTABanner from '../components/ui/CTABanner'

const categories = ['All','Business Websites','Corporate Websites','E-commerce','Android Apps','Software','Landing Pages']

const projects = [
  { id:1, cat:'Corporate Websites', emoji:'🏢', title:'Corporate Business Website',   desc:'Multi-page corporate site with services, team and contact sections.', tech:['React','Tailwind','Node.js'], color:'rgba(249,115,22,0.10)' },
  { id:2, cat:'E-commerce',         emoji:'🛒', title:'E-Commerce Online Store',       desc:'Full-featured store with product catalog, cart and payment gateway.',  tech:['React','Stripe','MongoDB'],  color:'rgba(139,92,246,0.10)'  },
  { id:3, cat:'Android Apps',       emoji:'📱', title:'Business Mobile App',           desc:'Android app for customer management and business operations.',         tech:['Android','Java','Firebase'], color:'rgba(6,182,212,0.10)'    },
  { id:4, cat:'Business Websites',  emoji:'🔧', title:'Service Business Website',      desc:'Clean responsive site with service listings and inquiry form.',        tech:['HTML','CSS','JS'],           color:'rgba(249,115,22,0.08)'  },
  { id:5, cat:'Software',           emoji:'⚙️', title:'Business Management System',    desc:'Custom CRM and operations management for clients and orders.',         tech:['React','Node.js','PostgreSQL'],color:'rgba(99,102,241,0.10)'  },
  { id:6, cat:'Landing Pages',      emoji:'🚀', title:'Product Launch Landing Page',   desc:'High-converting page with lead capture and WhatsApp integration.',     tech:['React','Tailwind'],          color:'rgba(236,72,153,0.10)'  },
  { id:7, cat:'Business Websites',  emoji:'🏪', title:'Retail Business Website',       desc:'Attractive retail website showcasing products and services.',          tech:['React','Tailwind'],          color:'rgba(249,115,22,0.08)'  },
  { id:8, cat:'Corporate Websites', emoji:'💼', title:'Professional Services Firm',   desc:'Clean corporate site with case studies and professional branding.',    tech:['React','Node.js'],           color:'rgba(6,182,212,0.08)'   },
  { id:9, cat:'E-commerce',         emoji:'👗', title:'Fashion & Apparel Store',       desc:'Stylish online store with filters, wishlist and checkout flow.',       tech:['React','Redux','MongoDB'],   color:'rgba(236,72,153,0.09)'  },
]

export default function PortfolioPage() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? projects : projects.filter(p => p.cat === active)

  return (
    <PageLayout
      title="Portfolio | PK Nexus Technology Pvt Ltd"
      description="Sample projects from PK Nexus Technology — websites, mobile apps, e-commerce and software. Demo projects showing our capabilities."
    >
      <PageHero label="Portfolio" title="Our Project" highlight="Showcase"
        description="Demonstration projects showing our design and development capabilities. This section will be updated with real client projects."
        breadcrumbs={[{ label:'Portfolio' }]} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max">
          <div className="flex flex-wrap gap-2 justify-center mb-10">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${active === cat ? 'btn-primary' : 'btn-outline'}`}>
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(project => (
              <div key={project.id} className="card overflow-hidden group hover:-translate-y-1">
                <div className="h-44 flex items-center justify-center relative"
                  style={{ background:project.color, borderBottom:'1px solid rgba(251,146,60,0.14)' }}>
                  <span className="text-6xl group-hover:scale-110 transition-transform duration-300">{project.emoji}</span>
                  <span className="absolute top-3 right-3 text-[10px] font-semibold px-2.5 py-1 rounded-full"
                    style={{ background:'rgba(255,255,255,0.07)', color:'#A3A3A3', border:'1px solid rgba(255,255,255,0.1)' }}>
                    Sample Project
                  </span>
                </div>
                <div className="p-5">
                  <span className="label-tag text-xs">{project.cat}</span>
                  <h3 className="font-display font-semibold mt-1 mb-1.5" style={{ color:'#FFFFFF' }}>{project.title}</h3>
                  <p className="text-sm leading-relaxed mb-3" style={{ color:'#A3A3A3' }}>{project.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map(t => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-lg font-medium"
                        style={{ background:'rgba(255,255,255,0.05)', color:'#A3A3A3', border:'1px solid rgba(255,255,255,0.08)' }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-sm mt-10 max-w-xl mx-auto rounded-xl px-5 py-3"
            style={{ color:'#A3A3A3', background:'#1E1E1E', border:'1px solid rgba(251,146,60,0.14)' }}>
            * All portfolio items above are demonstration projects. Real client project case studies will be added as work is completed.
          </p>
        </div>
      </section>

      <CTABanner title="Let's Add Your Project Here" subtitle="Build something great with PK Nexus Technology and become our next success story." />
    </PageLayout>
  )
}
