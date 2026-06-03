'use client'

import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import AboutSection from '../components/AboutSection'
import SchoolsSection from '../components/SchoolsSection'
import NumbersSection from '../components/NumbersSection'
import ProgramsSection from '../components/ProgramsSection'
import LocationsSection from '../components/LocationsSection'
import AdmissionsSection from '../components/AdmissionsSection'
import CareersSection from '../components/CareersSection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SchoolsSection />
   
      <ProgramsSection />
      <LocationsSection />
      <AdmissionsSection />
      <CareersSection />
      <Footer />
    </main>
  )
}