import { Routes, Route } from 'react-router-dom'
import { useMatch } from './context/MatchContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import LiveMatch from './pages/LiveMatch'
import Summary from './pages/Summary'

function App() {
  const { state } = useMatch()

  return (
    <div className={`${state.theme} min-h-screen flex flex-col`}>
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/live" element={<LiveMatch />} />
          <Route path="/summary" element={<Summary />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
