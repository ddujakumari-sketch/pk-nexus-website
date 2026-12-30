import PageLayout from '../components/layout/PageLayout'
import PageHero from '../components/ui/PageHero'

const sections = [
  { title:'1. Services',            content:'PK Nexus Technology Pvt Ltd provides website development, mobile application development, business email solutions and related digital services. All services are delivered based on agreed requirements and project specifications.' },
  { title:'2. Pricing & Payment',   content:'All prices are in Indian Rupees (INR). GST is charged additionally at the applicable rate. Prices are as stated in the agreed quotation. No hidden charges will be applied without prior agreement.' },
  { title:'3. Delivery Timeline',   content:'Delivery timelines stated are estimates applicable to eligible projects after all required content, images, credentials and project details have been received. Delivery times may vary based on project complexity and content readiness.' },
  { title:'4. Client Responsibilities', content:'The client is responsible for providing accurate content, branding assets and project requirements in a timely manner. Delays in providing required information may affect delivery timelines.' },
  { title:'5. Revisions',           content:'Reasonable revisions within the agreed project scope are included. Requests for additional features or significant changes beyond the original scope may be quoted separately.' },
  { title:'6. Intellectual Property',content:'Upon full payment, the client receives rights to the final delivered website or application. All third-party assets, fonts and libraries used are subject to their respective licenses.' },
  { title:'7. Limitation of Liability', content:'PK Nexus Technology Pvt Ltd is not liable for any indirect, incidental or consequential damages arising from the use of delivered services.' },
  { title:'8. Contact',            content:'For any questions about these terms, contact us at Pknexusgroup@gmail.com or call 8340133207 / 9142774837.' },
]

export default function TermsPage() {
  return (
    <PageLayout
      title="Terms & Conditions | PK Nexus Technology Pvt Ltd"
      description="Terms and conditions for services provided by PK Nexus Technology Pvt Ltd."
    >
      <PageHero label="Legal" title="Terms &" highlight="Conditions"
        breadcrumbs={[{ label:'Terms & Conditions' }]} />

      <section className="section-pad" style={{ background:'#171717' }}>
        <div className="container-max max-w-3xl">
          <div className="card p-8 md:p-10">
            <p className="text-sm mb-8" style={{ color:'#A3A3A3' }}>Last updated: {new Date().getFullYear()}</p>
            {sections.map(section => (
              <div key={section.title} className="mb-7 last:mb-0">
                <h2 className="text-lg font-display font-bold mb-2" style={{ color:'#FDBA74' }}>{section.title}</h2>
                <p className="leading-relaxed" style={{ color:'#A3A3A3' }}>{section.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  )
}
