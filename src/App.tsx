import './App.css'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Feature from '../components/Feature'

function App() {
  return (
    <div className="page-shell">
      <div className="app-frame">
        <Navbar />
        <main className="content">
          <Hero />
          <Feature />
        </main>
      </div>
    </div>
  )
}

export default App
