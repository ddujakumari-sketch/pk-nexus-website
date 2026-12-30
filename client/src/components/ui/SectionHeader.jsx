export default function SectionHeader({ label, title, highlight, subtitle, center = true }) {
  return (
    <div className={`mb-12 ${center ? 'text-center' : ''}`}>
      {label && <span className="label-tag">{label}</span>}
      <h2 className="h-section mt-1">
        {title}{' '}
        {highlight && <span style={{ color:'#FB923C' }}>{highlight}</span>}
      </h2>
      {subtitle && (
        <p className={`text-lead mt-3 ${center ? 'max-w-2xl mx-auto' : 'max-w-2xl'}`}
          style={{ color:'#A3A3A3' }}>{subtitle}</p>
      )}
    </div>
  )
}
