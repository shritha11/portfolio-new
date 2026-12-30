import React from 'react'
import './components/useSite.js'
import Intro from './components/Intro.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Dock from './components/Dock.jsx'
import Eyes from './components/Eyes.jsx'
import About from './components/About.jsx'
import Skills from './components/Skills.jsx'
import Services from './components/Services.jsx'
import Work from './components/Work.jsx'
import Experience from './components/Experience.jsx'
import Contact from './components/Contact.jsx'
import ProjectDialog from './components/ProjectDialog.jsx'

export default function App() {
  return (
    <>
      <div className="universe" aria-hidden="true"><div></div><div></div><div></div></div>
      <Header />
      <Intro />
      <Hero />
      <Dock />
      <Eyes />
      <main>
        <About />
        <Skills />
        <Services />
        <Work />
        <Experience />
      </main>
      <Contact />
      <ProjectDialog />
    </>
  )
}