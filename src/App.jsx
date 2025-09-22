import './App.css'
import NewsSection from './component/NewsSection'
import VSLSection from './component/VslSection'
import TestimonialsSection from './component/TestimonialsSection'
import FAQSection from './component/FAQSection'
import ContactSection from './component/ContactSection'
import Footer from './component/Footer'
import ServicesSection from './component/ServicesSection'
import Header from './component/Header'
import CardsPlanos from './component/CardsPlanos'
import HeroSection from './component/HeroSection'
import ProjectSection from './component/ProjectSection'


function App() {
  return (
    <>
    <Header/>
    <HeroSection/>
     <NewsSection />
     <VSLSection/>
     <ServicesSection/>
     <CardsPlanos/>
     <TestimonialsSection/>
     <ProjectSection/>
     <FAQSection/>
     <ContactSection/>
     <Footer/>
    </>
  )
}

export default App
