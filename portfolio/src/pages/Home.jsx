import React from 'react'
import Hero from '../components/ui/Hero'
import AbouteSection from '../components/ui/AboutSection'
import SkillsSection from '../components/ui/SkillsSection'
import ServicesSection from '../components/ui/ServicesSection'
import ProjectsSection from '../components/ui/ProjectsSection'
import ResumeSection from '../components/ui/ResumeSection'
import ContactSection from '../components/ui/ContactSection'
import Locate from '../components/ui/Locate'

function Home() {
  return (
    <div>
      <Hero />
      <AbouteSection />
      <SkillsSection />
      <ServicesSection />
      <ProjectsSection />
      <ResumeSection />
      <ContactSection />
      <Locate />
    </div>
  )
}

export default Home
