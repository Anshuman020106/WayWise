import { useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LandingPage from './pages/LandingPage'
import TripSetupPage from './pages/TripSetupPage'
import AddPlacesPage from './pages/AddPlacesPage'
import LiveTripPage from './pages/LiveTripPage'
import TripMemoryPage from './pages/TripMemoryPage'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentPage} />
      case 'plan':
        return <TripSetupPage onNavigate={setCurrentPage} />
      case 'add-places':
        return <AddPlacesPage onNavigate={setCurrentPage} />
      case 'current':
        return <LiveTripPage onNavigate={setCurrentPage} />
      case 'memory':
        return <TripMemoryPage onNavigate={setCurrentPage} />
      default:
        return <LandingPage onNavigate={setCurrentPage} />
    }
  }

  // LiveTripPage has its own full-height layout with no shared footer
  const isLiveTrip = currentPage === 'current'

  return (
    <div className={`app-shell ${isLiveTrip ? 'app-shell--full' : ''}`}>
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className={isLiveTrip ? 'main-content main-content--full' : 'main-content'}>
        {renderPage()}
      </main>
      {!isLiveTrip && <Footer />}
    </div>
  )
}

export default App
