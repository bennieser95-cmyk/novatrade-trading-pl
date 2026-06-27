import { useState } from 'react'
import { PageRoute } from '@/types'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HomePage from '@/components/pages/HomePage'
import MarketsPage from '@/components/pages/MarketsPage'
import PricingPage from '@/components/pages/PricingPage'
import SecurityPage from '@/components/pages/SecurityPage'
import AboutPage from '@/components/pages/AboutPage'
import HelpPage from '@/components/pages/HelpPage'
import LoginPage from '@/components/pages/LoginPage'
import RegisterPage from '@/components/pages/RegisterPage'
import DashboardPage from '@/components/pages/DashboardPage'
import LegalImprintPage from '@/components/pages/LegalImprintPage'
import LegalPrivacyPage from '@/components/pages/LegalPrivacyPage'
import LegalRiskPage from '@/components/pages/LegalRiskPage'
import { useKV } from '@github/spark/hooks'

function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home')
  const [isLoggedIn] = useKV<boolean>('is-logged-in', false)

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />
      case 'markets':
        return <MarketsPage onNavigate={setCurrentPage} />
      case 'pricing':
        return <PricingPage onNavigate={setCurrentPage} />
      case 'security':
        return <SecurityPage onNavigate={setCurrentPage} />
      case 'about':
        return <AboutPage onNavigate={setCurrentPage} />
      case 'help':
        return <HelpPage onNavigate={setCurrentPage} />
      case 'login':
        return <LoginPage onNavigate={setCurrentPage} />
      case 'register':
        return <RegisterPage onNavigate={setCurrentPage} />
      case 'dashboard':
        return <DashboardPage onNavigate={setCurrentPage} />
      case 'legal-imprint':
        return <LegalImprintPage onNavigate={setCurrentPage} />
      case 'legal-privacy':
        return <LegalPrivacyPage onNavigate={setCurrentPage} />
      case 'legal-risk':
        return <LegalRiskPage onNavigate={setCurrentPage} />
      default:
        return <HomePage onNavigate={setCurrentPage} />
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} isLoggedIn={isLoggedIn || false} />
      <main className="flex-1">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
    </div>
  )
}

export default App
