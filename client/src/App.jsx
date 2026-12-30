import { Routes, Route } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

import HomePage               from './pages/HomePage'
import AboutPage              from './pages/AboutPage'
import ServicesPage           from './pages/ServicesPage'
import PricingPage            from './pages/PricingPage'
import PortfolioPage          from './pages/PortfolioPage'
import ContactPage            from './pages/ContactPage'
import GetQuotePage           from './pages/GetQuotePage'
import PrivacyPolicyPage      from './pages/PrivacyPolicyPage'
import TermsPage              from './pages/TermsPage'
import NotFound               from './pages/NotFound'

// Individual service pages
import WebsiteDevelopmentPage from './pages/services/WebsiteDevelopmentPage'
import AppDevelopmentPage     from './pages/services/AppDevelopmentPage'
import BusinessEmailPage      from './pages/services/BusinessEmailPage'
import SoftwareDevelopmentPage from './pages/services/SoftwareDevelopmentPage'
import WebsiteMaintenancePage from './pages/services/WebsiteMaintenancePage'
import DomainHostingPage      from './pages/services/DomainHostingPage'
import UIUXDesignPage         from './pages/services/UIUXDesignPage'
import SEOServicesPage        from './pages/services/SEOServicesPage'

export default function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 5000,
          style: { background: '#172B4D', color: '#fff', borderRadius: '12px', fontSize: '14px' },
          success: { style: { background: '#065f46' } },
          error:   { style: { background: '#7f1d1d' } },
        }}
      />
      <Routes>
        <Route path="/"                      element={<HomePage />} />
        <Route path="/about"                 element={<AboutPage />} />
        <Route path="/services"              element={<ServicesPage />} />
        <Route path="/website-development"   element={<WebsiteDevelopmentPage />} />
        <Route path="/app-development"       element={<AppDevelopmentPage />} />
        <Route path="/business-email"        element={<BusinessEmailPage />} />
        <Route path="/software-development"  element={<SoftwareDevelopmentPage />} />
        <Route path="/website-maintenance"   element={<WebsiteMaintenancePage />} />
        <Route path="/domain-hosting"        element={<DomainHostingPage />} />
        <Route path="/ui-ux-design"          element={<UIUXDesignPage />} />
        <Route path="/seo-services"          element={<SEOServicesPage />} />
        <Route path="/pricing"               element={<PricingPage />} />
        <Route path="/portfolio"             element={<PortfolioPage />} />
        <Route path="/contact"               element={<ContactPage />} />
        <Route path="/get-a-quote"           element={<GetQuotePage />} />
        <Route path="/privacy-policy"        element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions"  element={<TermsPage />} />
        <Route path="*"                      element={<NotFound />} />
      </Routes>
    </>
  )
}
