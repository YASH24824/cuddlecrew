'use client'

import Image from 'next/image'
import Link from 'next/link'

const schools = [
  {
    name: 'Cuddle Crew, Ahmedabad',
    description: 'Our largest early-year campus, a wonderland of discovery in the heart of Ahmedabad.',
    image: '/Ahmedabad.webp',
    href: '#',
    comingSoon: false,
    highlight: false,
  },
  {
    name: 'Cuddle Crew, Mumbai',
    description: 'A charming and cozy learning haven. Opening soon!',
    image: '/Mumbai.webp',
    href: '#',
    comingSoon: true,
    highlight: true,
  },
  {
    name: 'Cuddle Crew, Gandhinagar',
    description: 'Our newest campus, coming soon to serve the families of Gandhinagar!',
    image: '/GANDHINAGAR.webp',
    href: '#',
    comingSoon: true,
    highlight: true,
  },
]

const SchoolsSection = () => {
  return (
    <section id="schools" className="section-padding text-center relative z-10 bg-pure-white rounded-xl shadow-md mb-10">
      <div className="max-w-[1100px] mx-auto px-5">
        <h2 className="font-baloo font-extrabold text-4xl md:text-5xl text-deep-blue mb-24 relative inline-block">
          Our Happy Campuses
          <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 w-0 h-1.5 bg-cuddle-pink rounded-full group-[.is-visible]/section:w-[60px] animate-draw-line"></span>
        </h2>
        <p className="font-nunito bottom-[-25px] text-base md:text-lg text-text-dark mb-7 max-w-4xl mx-auto">
          Step into our vibrant learning environments, designed with love and creativity for your little ones.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {schools.map((school, index) => (
            <div 
              key={index}
              className={`school-card bg-soft-gray rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl relative ${school.comingSoon ? 'opacity-70' : ''} ${school.highlight ? 'border-2 border-cuddle-pink shadow-lg' : 'border-2 border-transparent'}`}
            >
              {school.comingSoon && (
                <div className="absolute top-5 right-[-45px] bg-deep-blue text-pure-white py-1 px-10 text-sm font-bold rotate-45 shadow-md z-10 font-nunito">
                  Coming Soon
                </div>
              )}
              <div className="relative h-48 md:h-56 overflow-hidden">
                <Image 
                  src={school.image} 
                  alt={school.name} 
                  fill
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <div className="p-5 text-left">
                <h3 className="font-baloo font-extrabold text-xl md:text-2xl text-deep-blue mb-2">{school.name}</h3>
                <p className="font-nunito text-sm md:text-base text-text-dark mb-4 leading-relaxed">{school.description}</p>
                <Link 
                  href={school.href}
                  className="inline-block bg-sunny-yellow text-text-dark px-5 py-2 rounded-full font-nunito font-bold text-xs md:text-sm transition-all duration-300 hover:bg-deep-blue hover:text-pure-white hover:-translate-y-0.5 shadow-sm"
                >
                  {school.comingSoon ? 'Learn More' : 'Explore Ahmedabad'}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SchoolsSection