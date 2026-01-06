import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import RandArt from './pages/RandArt' // Importa el nuevo componente

function Home() {
  return <Header />
}

function About() {
  return <h2>Sobre mí</h2>
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/randart" element={<RandArt />} />
      </Routes>
    </Router>
  )
}

export default App
