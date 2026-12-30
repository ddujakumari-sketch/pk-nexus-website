import { Link } from 'react-router-dom'
import { FiHome, FiPhone } from 'react-icons/fi'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="min-h-[70vh] flex items-center justify-center px-4 dot-grid" style={{ background:'#171717' }}>
        <div className="text-center max-w-md">
          <div className="text-8xl font-black font-display mb-4" style={{ color:'rgba(251,146,60,0.12)' }}>404</div>
          <h1 className="h-section mb-3">Page Not Found</h1>
          <p className="mb-8" style={{ color:'#A3A3A3' }}>The page you are looking for doesn't exist or has been moved.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="btn-primary"><FiHome /> Go to Homepage</Link>
            <a href="tel:+918340133207" className="btn-outline"><FiPhone /> Call 8340133207</a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
