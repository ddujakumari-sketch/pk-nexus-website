import PageLayout from '../components/layout/PageLayout'
import PageHero from '../components/ui/PageHero'

const sections = [
  { title:'1. Information We Collect',  content:'When you submit an inquiry through our website, we collect the information you provide including your name, mobile number, email address, company name, service requirements and project description. This information is used solely to respond to your inquiry.' },
  { title:'2. How We Use Your Information', content:'Your information is used to respond to your project inquiry, provide quotations and communicate about our services. We do not sell, rent or share your personal information with third parties except as necessary to process your request.' },
  { title:'3. Data Security', content:'We take reasonable measures to protect your information from unauthorized access. Inquiry forms are submitted over secure HTTPS connections and your data is handled with confidentiality.' },
  { title:'4. Cookies', content:'Our website may use basic cookies for functionality purposes. We do not use tracking cookies or advertising cookies.' },
  { title:'5. Contact Information', content:'If you have any questions about this privacy policy, please contact us at Pknexusgroup@gmail.com or call 8340133207 / 9142774837.' },
  { title:'6. Changes to This Policy', content:'We may update this privacy policy from time to time. The updated date at the top of this page indicates when the policy was last revised.' },
]

export default function PrivacyPolicyPage() {
  return (
    <PageLayout
      title="Privacy Policy | PK Nexus Technology Pvt Ltd"
      description="Privacy policy of PK Nexus Technology Pvt Ltd — how we collect, use and protect your information."
    >
      <PageHero label="Legal" title="Privacy" highlight="Policy"
        breadcrumbs={[{ label:'Privacy Policy' }]} />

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
