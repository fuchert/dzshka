import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HeaderModule } from './components/modules/Header.module'
import { HeroModule } from './components/modules/Hero.module'
import { CitiesModule } from './components/modules/Cities.module'
import CityPage from './pages/CityPage'
import LandingPage from './pages/LandingPage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={
            <>
              <div style={{ position: 'relative' }}>
                <HeaderModule />
                <HeroModule />
              </div>
              <CitiesModule />
            </>
          } />

          <Route path="/city/Paris" element={<CityPage />} />
          
          <Route path="/landing" element={<LandingPage />} />
          
        </Routes>
      </div>
    </Router>
  )
}

export default App
