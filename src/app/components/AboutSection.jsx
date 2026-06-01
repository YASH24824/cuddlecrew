'use client'

const AboutSection = () => {
  return (
    <section id="about" className="section-padding text-center relative z-10 bg-pure-white rounded-2xl shadow-xl mt-12  mb-10">
      <div className="max-w-[1100px] mx-auto px-5">
        <h2 className="font-baloo font-extrabold text-4xl md:text-5xl text-deep-blue mb-24 relative inline-block">
          Our Little World of Wonder
          <span className="absolute  bottom-[-20px] left-1/2 -translate-x-1/2 w-0 h-1.5 bg-cuddle-pink rounded-full group-[.is-visible]/section:w-[70px] animate-draw-line"></span>
        </h2>
        <div className="about-content max-w-[850px] mx-auto">
          <p className="font-nunito text-base md:text-lg text-text-dark mb-6 leading-relaxed">
          At Cuddle Crew, we believe every child is a unique star, ready to shine! Our magical approach centers on nurturing both their tiny bodies and brilliant minds through joyful, activity-filled adventures.  </p>
          <p className="font-nunito text-base md:text-lg text-text-dark leading-relaxed">
          We craft a safe, cozy, and super-fun space where exploring, discovering, and growing happens naturally. It’s more than just a school; it’s a happy place where friendships bloom and curiosity takes flight! Inspired by international best practices in early years education, our child-centered approach ensures learners construct their own meaning, fostering creativity, resilience, and inquiry-driven citizens.   </p>
        </div>
      </div>
    </section>
  )
}

export default AboutSection