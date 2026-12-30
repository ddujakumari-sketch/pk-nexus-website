import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import axios from 'axios'
import { FiSend, FiUser, FiPhone, FiMail, FiBriefcase, FiFileText } from 'react-icons/fi'

const SERVICES = [
  'Standard Website','Premium Website','Professional Website',
  'Android App Development','Business Email Setup','Software Development',
  'E-commerce Website','Website Maintenance','Domain & Hosting',
  'UI/UX Design','SEO Services','Other Technical Services',
]
const PACKAGES = [
  'Standard (₹6,000 + GST)','Premium (₹10,000 + GST)',
  'Professional (₹13,000 + GST)','Not Applicable',
]
const CONTACT_METHODS = ['WhatsApp','Phone Call','Email','Any']

export default function InquiryForm({ defaultService = '', defaultPackage = '' }) {
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: { service: defaultService, package: defaultPackage },
  })

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      await axios.post('/api/inquiry', data)
      toast.success('Inquiry submitted! We will contact you shortly.', { duration: 6000 })
      reset()
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Submission failed. Please contact us directly.', { duration: 7000 })
    } finally {
      setLoading(false)
    }
  }

  const ic = (err) => `input-dark pl-10 ${err ? 'input-dark-err' : ''}`
  const sc = `select-dark`

  const Field = ({ label, icon: Icon, error, children }) => (
    <div>
      <label className="block text-sm font-semibold mb-1.5" style={{ color:'#D1D5DB' }}>{label}</label>
      <div className="relative">
        {Icon && <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" style={{ color:'#A3A3A3' }} />}
        {children}
      </div>
      {error && <p className="text-red-400 text-xs mt-1">{error.message}</p>}
    </div>
  )

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot */}
      <input type="text" {...register('website_url')} className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Full Name *" icon={FiUser} error={errors.name}>
          <input {...register('name',{ required:'Full name is required', minLength:{ value:2, message:'At least 2 characters' } })}
            placeholder="Your full name" className={ic(errors.name)} />
        </Field>
        <Field label="Mobile Number *" icon={FiPhone} error={errors.mobile}>
          <input {...register('mobile',{ required:'Mobile number is required', pattern:{ value:/^[6-9]\d{9}$/, message:'Enter valid 10-digit number' } })}
            placeholder="10-digit number" maxLength={10} className={ic(errors.mobile)} />
        </Field>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Email Address *" icon={FiMail} error={errors.email}>
          <input type="email" {...register('email',{ required:'Email is required', pattern:{ value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/, message:'Enter valid email' } })}
            placeholder="your@email.com" className={ic(errors.email)} />
        </Field>
        <Field label="Company / Business Name" icon={FiBriefcase}>
          <input {...register('company')} placeholder="Your company name" className={ic(false)} />
        </Field>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color:'#D1D5DB' }}>Service Required *</label>
          <select {...register('service',{ required:'Please select a service' })} className={sc}
            style={{ borderColor: errors.service ? '#EF4444' : undefined }}>
            <option value="">— Select service —</option>
            {SERVICES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color:'#D1D5DB' }}>Website Package</label>
          <select {...register('package')} className={sc}>
            <option value="">— Select package —</option>
            {PACKAGES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <Field label="Project Budget (INR)" icon={FiFileText}>
          <input {...register('budget')} placeholder="e.g. ₹10,000" className={ic(false)} />
        </Field>
        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color:'#D1D5DB' }}>Preferred Contact Method</label>
          <select {...register('contactMethod')} className={sc}>
            <option value="">— Select method —</option>
            {CONTACT_METHODS.map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
      </div>

      <Field label="Project Description *" error={errors.description}>
        <textarea {...register('description',{ required:'Please describe your project', minLength:{ value:10, message:'At least 10 characters' } })}
          rows={4} placeholder="Tell us about your project and requirements..."
          className={`input-dark pl-4 resize-none ${errors.description ? 'input-dark-err' : ''}`}
          style={{ paddingLeft:'1rem' }} />
        {errors.description && <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>}
      </Field>

      <button type="submit" disabled={loading}
        className={`w-full btn-primary py-4 text-sm ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}>
        {loading
          ? <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg> Sending...</>
          : <><FiSend /> Submit Inquiry</>}
      </button>

      <p className="text-xs text-center" style={{ color:'#A3A3A3' }}>
        Sent directly to <strong style={{ color:'#FDBA74' }}>Pknexusgroup@gmail.com</strong> · We respond within hours.
      </p>
    </form>
  )
}
