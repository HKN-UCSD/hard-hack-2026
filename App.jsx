import './App.css'
import { Routes, Route } from "react-router-dom"
import Navbar from "./components/navbar.jsx"
import Hero from './components/hero.jsx'
import Sponsors from './components/Sponsors.jsx'
import FAQ from "./components/FAQ.jsx"
import Schedule from "./components/Schedule.jsx"
import PastProjects from "./PastProjects.jsx"
import siteConfig from './config/siteConfig.js'
import SponsorSpotlight, { SponsorSpotlightEnable } from './SponsorSpotlight.jsx';

function App() {
  return (
    <div className="App">
      <Navbar logoSrc={siteConfig.logoSrc} />

      <Routes>
        <Route path="/" element={
          <>
            <section id="home" className="home-section">
              <Hero
                bannerSrc={siteConfig.bannerSrc}
                tritonDroidsLogo={siteConfig.tritonDroidsLogo}
                date={`Date: ${siteConfig.dateText}`}
                location={`Location: ${siteConfig.location}`}
                form={siteConfig.signupForm}
              />
            </section>

            <Sponsors />
            <FAQ />
          </>
        } />

        <Route path="/schedule" element={<Schedule />} />
        <Route path="/past-projects" element={<PastProjects />} />
        {SponsorSpotlightEnable && (<Route path="/sponsor-spotlight" element={<SponsorSpotlight />} />)}
      </Routes>
    </div>
  )
}

export default App