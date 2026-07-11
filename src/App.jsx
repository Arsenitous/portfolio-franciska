import Hero from './components/Hero'
import About from './components/About'
import Branding from './components/Branding'
import SWOT from './components/SWOT'
import Portfolio from './components/Portfolio'
import Contact from './components/Contact'
import './index.css'

function App() {
  return (
    <div className="bg-primary text-text-main min-h-screen font-sans">
      <Hero />
      <About />
      <Branding />
      <SWOT />
      <Portfolio />
      <Contact />
      
      <footer className="py-8 text-center border-t border-white/10 text-text-sub mt-20">
        <p>&copy; {new Date().getFullYear()} Franciska Angelica. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
