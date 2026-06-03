'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

const HeroSection = () => {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    if (hero) {
      const elements = hero.querySelectorAll('.animate-item')
      elements.forEach((el, index) => {
        el.style.animationDelay = `${0.2 + index * 0.2}s`
      })
    }
  }, [])

  return (
    <section id="hero" ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Video */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/0_Children_Kids_3840x2160.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Black Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/60 z-[2]"></div>
      
      {/* MOBILE VIEW - Only visible on screens below 768px */}
      <div className="relative z-10 text-center w-full px-5 block md:hidden">
        <div style={{ maxWidth: '100%', margin: '0 auto' }}>
          {/* Mobile Heading */}
          <h1 className="font-baloo font-extrabold text-white mb-3 opacity-0 translate-y-5 animate-fade-in-up animate-item" style={{ 
            fontSize: '2.2rem',
            lineHeight: '1.7',
            letterSpacing: '-0.01em'
          }}>
            Bringing Whole Child<br />Learning to Life
          </h1>
          
          {/* Mobile Subheading */}
          <p className="font-nunito font-semibold text-white max-w-3xl mx-auto mb-6 opacity-0 translate-y-5 animate-fade-in-up animate-item" style={{ 
            fontSize: '1rem',
            lineHeight: '1.5',
            letterSpacing: '0',
            paddingLeft: '0.5rem',
            paddingRight: '0.5rem'
          }}>
            Where tiny hands discover, bright minds blossom, and every giggle is a step towards greatness!
          </p>
          
          {/* Mobile Buttons */}
          <div className="flex flex-col gap-3 justify-center items-center opacity-0 translate-y-5 animate-fade-in-up animate-item">
            <Link 
              href="/about" 
              className="inline-block font-nunito font-bold text-white uppercase tracking-wider transition-all duration-300 hover:bg-deep-blue hover:text-white hover:-translate-y-0.5 shadow-md text-center" 
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                color: '#3F51B5',
                padding: '10px 20px',
                borderRadius: '40px',
                fontSize: '14px',
                letterSpacing: '0.5px',
                width: '100%',
                maxWidth: '380px'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#3F51B5'
                e.target.style.color = '#FFFFFF'
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)'
                e.target.style.color = '#3F51B5'
              }}
            >
              EXPLORE OUR HAPPY WORLD
            </Link>
            <Link 
              href="/contact" 
              className="inline-block font-nunito font-bold uppercase tracking-wider transition-all duration-300 hover:bg-deep-blue hover:text-white hover:-translate-y-0.5 shadow-md text-center" 
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                color: '#3F51B5',
                padding: '10px 20px',
                borderRadius: '40px',
                fontSize: '14px',
                letterSpacing: '0.5px',
                width: '90%',
                maxWidth: '380px'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#3F51B5'
                e.target.style.color = '#FFFFFF'
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)'
                e.target.style.color = '#3F51B5'
              }}
            >
              SCHEDULE A PLAYDATE TOUR
            </Link>
          </div>
        </div>
      </div>

      {/* DESKTOP VIEW - Only visible on screens 768px and above */}
      <div className="relative z-10 text-center w-full px-5 hidden md:block" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Desktop Main Heading */}
        <h1 className="font-baloo font-extrabold text-white mb-4 opacity-0 translate-y-5 animate-fade-in-up animate-item" style={{ 
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          lineHeight: '1.6',
          letterSpacing: '-0.02em'
        }}>
          Bringing Whole Child Learning to Life
        </h1>
        
        {/* Desktop Subheading */}
        <p className="font-nunito font-semibold text-white max-w-3xl mx-auto mb-8 opacity-0 translate-y-5 animate-fade-in-up animate-item" style={{ 
          fontSize: 'clamp(1.5rem, 2vw, 1.5rem)',
          lineHeight: '1.9',
          letterSpacing: '0'
        }}>
          Where tiny hands discover, bright minds blossom, and every giggle is a step towards greatness!
        </p>
        
        {/* Desktop Buttons */}
        <div className="flex flex-row gap-4 justify-center opacity-0 translate-y-5 animate-fade-in-up animate-item">
          <Link 
            href="/about" 
            className="inline-block font-nunito font-bold text-white uppercase tracking-wider transition-all duration-300 hover:bg-deep-blue hover:text-white hover:-translate-y-0.5 shadow-md" 
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              color: '#3F51B5',
              padding: '14px 30px',
              borderRadius: '40px',
              fontSize: '18px',
              letterSpacing: '1px'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#3F51B5'
              e.target.style.color = '#FFFFFF'
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)'
              e.target.style.color = '#3F51B5'
            }}
          >
            EXPLORE OUR HAPPY WORLD
          </Link>
          <Link 
            href="/contact" 
            className="inline-block font-nunito font-bold uppercase tracking-wider transition-all duration-300 hover:bg-deep-blue hover:text-white hover:-translate-y-0.5 shadow-md" 
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              color: '#3F51B5',
              padding: '14px 30px',
              borderRadius: '40px',
              fontSize: '18px',
              letterSpacing: '1px'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#3F51B5'
              e.target.style.color = '#FFFFFF'
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.9)'
              e.target.style.color = '#3F51B5'
            }}
          >
            SCHEDULE A PLAYDATE TOUR
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HeroSection