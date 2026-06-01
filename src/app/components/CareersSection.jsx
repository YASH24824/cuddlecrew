'use client'

import Link from 'next/link'

const CareersSection = () => {
  return (
    <section id="careers" className="section-padding top-10 mb-20 text-center relative z-10 bg-pure-white rounded-2xl shadow-lg section-spacing">
      <div className="container max-w-[1100px] mx-auto px-5">
        <h2 className="section-title text-3xl md:text-5xl text-deep-blue mb-4 md:mb-20 relative inline-block">
          Grow With Us!
           <span className="absolute bottom-[-25px] left-1/2 -translate-x-1/2 w-0 h-1.5 bg-cuddle-pink rounded-full group-[.is-visible]/section:w-[70px] animate-draw-line"></span>
      </h2>
        <p className="text-base md:text-lg text-text-dark max-w-[750px] mx-auto mb-8 md:mb-10">
          Passionate about nurturing young minds? Join the Cuddle Crew team and make a difference!
        </p>
        <div className="flex justify-center">
          <Link 
            href="mailto:jobs@cuddlecrew.com" 
            className="inline-block bg-cuddle-pink text-pure-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-sm md:text-base uppercase tracking-wide transition-all duration-300 hover:bg-deep-blue hover:text-pure-white hover:-translate-y-0.5 shadow-md"
          >
            Send Your Resume Today!
          </Link>
        </div>
      </div>
    </section>
  )
}

export default CareersSection