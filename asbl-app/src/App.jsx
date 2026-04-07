import { useState, useEffect, useRef } from 'react'
import './index.css'
import { projects } from './data/projects'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProjectShowcase from './components/ProjectShowcase'
import ProjectGrid from './components/ProjectGrid'
import Stats from './components/Stats'
import Footer from './components/Footer'
import ProjectModal from './components/ProjectModal'

function App() {
  const [selectedProject, setSelectedProject] = useState(null)

  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <ProjectShowcase projects={projects} onSelect={setSelectedProject} />
      <ProjectGrid projects={projects} onSelect={setSelectedProject} />
      <Footer />
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  )
}

export default App
