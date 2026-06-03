'use client'

import Link from 'next/link'

const AdmissionsSection = () => {
  return (
    <section
      id="admissions"
      className="section-padding text-center relative z-10 bg-[#e6ffc4] rounded-xl shadow-md section-spacing"
    >
      <div className="container max-w-[1100px] mx-auto px-5">
     <h2 className="section-title text-3xl md:text-5xl text-deep-blue mb-8 md:mb-20 relative inline-block">
  Ready for Happy Enrollments?
  <span className="absolute bottom-[-15px] md:bottom-[-25px] left-1/2 -translate-x-1/2 w-0 h-1.5 bg-cuddle-pink rounded-full group-[.is-visible]/section:w-[70px] animate-draw-line"></span>
</h2>

        <p className="text-base md:text-lg text-text-dark mb-8 md:mb-10">
          Join our growing family! We make the admission process smooth and
          joyful for parents and little ones.
        </p>

        {/* Desktop remains exactly the same */}
        <div className="flex flex-row flex-wrap gap-4 justify-center">
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-block bg-cuddle-pink text-pure-white px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-sm md:text-base uppercase tracking-wide transition-all duration-300 hover:bg-deep-blue hover:text-pure-white hover:-translate-y-0.5 shadow-md text-center"
          >
            Apply Now for Admission
          </Link>

          <Link
            href="/contact"
            className="w-full sm:w-auto inline-block bg-sunny-yellow text-text-dark px-6 md:px-8 py-3 md:py-4 rounded-full font-bold text-sm md:text-base uppercase tracking-wide transition-all duration-300 hover:bg-deep-blue hover:text-pure-white hover:-translate-y-0.5 shadow-md text-center"
          >
            Discover Our Events
          </Link>
        </div>
      </div>
    </section>
  )
}

export default AdmissionsSection