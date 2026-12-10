import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Footer from './components/Footer'
import ProjectCard from './components/ProjectCard'

import eventData from './data/events.json'
import projectData from './data/projects.json'
import showcaseData from './data/showcaseData.json'

import EventsSection from './components/EventsSection'
import ShowcaseCard from './components/ShowcaseCard'
import { useLanguage } from './controllers/LangController'
import AboutUs from './pages/AboutUs'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

function HomePage() {
  const { language, t } = useLanguage()

  return (
    <>
      <section id="hero">
        <Hero />
      </section>

      <EventsSection
        eventData={eventData}
      />

      <section id="projects">
        <div className="row header">
          <h2>{t.sections.projects}</h2>
        </div>
        <div className="column">
          {projectData.map((project) => (
            <ProjectCard
              href={project.href}
              cover={project.cover}
              title={project.title}
              desc={language === 'pt' ? project.descPT : project.descEN}
              status={project.status}
            />
          ))}
        </div>
      </section>

      <section id="game-jams">
        <div className="row header">
          <h2>{t.sections.gameJams}</h2>
        </div>
        <p className="weak">{t.sections.noJams}</p>

      </section>

      <section id="showcase">
        <div className="row infinite-scroll">
          <div className="infinite-track">
            {[0, 1].map((copyIndex) =>
              showcaseData.map((jam) => (
                <ShowcaseCard
                  key={`${copyIndex}-${jam.href ?? jam.cover}`}
                  cover={jam.cover}
                  href={jam.href}
                />
              ))
            )}
          </div>
        </div>
        <p className="weak">{t.showcase.yourGame}</p>
      </section>
    </>
  )
}

function ScrollToLocation() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }

    document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <>
      <section id="navbar">
        <Navbar />
      </section>
      <ScrollToLocation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <section id="footer">
        <Footer />
      </section>
    </>
  )
}

export default App
