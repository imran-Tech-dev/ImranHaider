import React from 'react'
import Contact from './pages/Contact'
import Navbar from './components/sheard/Navbar'
import Footer from './components/sheard/Footer'
import Resume from './pages/Resume'
import Projects from './pages/Projects'
import Services from './pages/Services'
import About from './pages/About'
import Home from './pages/Home'
import Skills from './pages/Skills'
import { BrowserRouter,  Routes, Route } from 'react-router-dom';


function app() {
  return (
    <BrowserRouter>
      <Navbar />
       <Routes>
         <Route path="/" element={<Home />} />
         <Route path="/About" element={<About />} />
         <Route path="/Skills" element={<Skills />} />
         <Route path="/Services" element={<Services />} />
         <Route path="/Projects" element={<Projects />} />
         <Route path="/Resume" element={<Resume />} />
        <Route path="/Contact" element={<Contact />} />
       </Routes>    
       <Footer />
     </BrowserRouter>
   
  )
}

export default app





 


