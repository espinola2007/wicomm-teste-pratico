
import Header from './components/Header'
import HeroBanner from './components/HeroBanner'
import LimitedOffers from './components/LimitedOffers'
import Benefits from './components/Benefits'
import './App.css'

function App() {
  return (
    <>
      <Header />

      <main>
        <HeroBanner />
        <LimitedOffers />
        <Benefits />
      </main>
    </>
  )
}

export default App
