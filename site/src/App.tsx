import { LanguageProvider } from './context/LanguageContext'
import CustomCursor from './components/ui/CustomCursor'
import Divider from './components/ui/Divider'
import Nav from './components/layout/Nav'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Services from './components/sections/Services'
import Events from './components/sections/Events'
import Contact from './components/sections/Contact'

export default function App() {
  return (
    <LanguageProvider>
      <CustomCursor />
      <Nav />
      <main>
        <Hero />
        <Divider />
        <About />
        <Divider />
        <Services />
        <Divider />
        <Events />
        <Divider />
        <Contact />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
