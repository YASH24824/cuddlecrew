'use client'

import { useState } from 'react'
import Image from 'next/image'

const programs = [
  {
    id: 'kindergarten',
    title: 'Kindergarten',
    subtitle: 'Kindergarten Joy (K-1 & K-2)',
    description: 'Our enriching Kindergarten program spans 2 years (K-1 and K-2) and follows the IB-PYP framework. Throughout the year, children explore 4 central ideas, delving into self-discovery, understanding the world, sharing our planet, and self-expression. We offer an extended day program for our kindergarten students, providing engaging learning experiences and uninterrupted playtime for comprehensive growth.',
    image: '/Kindergarten.webp',
  },
  {
    id: 'pre-k',
    title: 'Pre-K',
    subtitle: 'Pre-K Adventures (2.5 - 3.5 Years)',
    description: 'Our Pre-K Program is designed for children aged 2.5 to 3.5 years. Children spend about 4 hours at school everyday engaging in diverse activities to advance their skills in core pre-academic areas including literacy, math, and science, and in social and emotional development areas, including empathy, health, and well-being. Every day is a new adventure in discovery!',
    image: '/Adventures.webp',
  },
  {
    id: 'play-group',
    title: 'Play Group',
    subtitle: 'Play Group Fun (1.5 - 2.5 Years)',
    description: 'Our Play Group program is designed as the first independent adventure for children. The group meets for 2.5 hours everyday and the program focuses on providing a secure and stimulating environment that encourages experiential learning through sensory, creative, social, physical, and cognitive engagements. Watch your little one blossom!',
    image: '/Play.webp',
  },
  {
    id: 'parent-toddler',
    title: 'Parent & Toddler',
    subtitle: 'Parent & Toddler Bonding (9 - 21 Months)',
    description: 'As part of our Parent-Toddler Program, toddlers along with their parents attend experiential sessions for 1.5 hours, thrice a week. The goal of our Parent-Toddler program is to provide one-on-one playtime across different learning studies for parents and infants to develop stronger bonds and enjoy precious moments together.',
    image: '/Parent.webp',
  },
]

const ProgramsSection = () => {
  const [activeTab, setActiveTab] = useState('kindergarten')

  const activeProgram = programs.find(p => p.id === activeTab)

  return (
    <section id="programs" className="section-padding text-center relative z-10 bg-warm-orange rounded-xl shadow-md mb-10">
      <div className="max-w-[1100px] mx-auto px-5">
        <h2 className="font-baloo font-extrabold text-4xl md:text-5xl text-deep-blue mb-8 relative inline-block">
          Our Playful Programs
          <span className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-0 h-1.5 bg-cuddle-pink rounded-full group-[.is-visible]/section:w-[70px] animate-draw-line"></span>
        </h2>
        <p className="font-nunito text-base md:text-base text-text-dark mb-12 max-w-2xl mx-auto">
          At Cuddle Crew, we have designed programs for children aged 9 months to 6 years, ensuring age-appropriate immersive learning experiences for every stage.
        </p>
        
        {/* Program Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 bg-pure-white/80 rounded-2xl p-2 shadow-sm">
          {programs.map((program) => (
            <button
              key={program.id}
              onClick={() => setActiveTab(program.id)}
              className={`px-5 md:px-6 py-2.5 md:py-3 cursor-pointer font-nunito font-bold text-sm md:text-base rounded-full transition-all duration-200 ${
                activeTab === program.id
                  ? 'bg-deep-blue text-pure-white shadow-md'
                  : 'bg-transparent text-text-dark hover:bg-pure-white/60 hover:text-deep-blue'
              }`}
            >
              {program.title}
            </button>
          ))}
        </div>
        
        {/* Program Content */}
        <div className="bg-pure-white rounded-xl p-6 md:p-10 shadow-md text-left animate-content-fade">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="md:w-1/2 order-2 md:order-1">
              <h3 className="font-baloo font-extrabold text-2xl md:text-3xl text-happy-green mb-4">{activeProgram.subtitle}</h3>
              <p className="font-nunito text-sm md:text-base text-text-dark leading-relaxed">{activeProgram.description}</p>
            </div>
           {/* Right Image */}
  <div className="md:w-1/2 order-1 md:order-2 flex justify-end">
    <div className="relative h-60 md:h-[400px] w-full md:max-w-[500px] rounded-xl overflow-hidden shadow-md">
      
      <Image
        src={activeProgram.image}
        alt={`${activeProgram.title} children playing and learning`}
        fill
        className="object-cover"
      />

    </div>
  </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProgramsSection