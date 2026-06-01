'use client'

import { useEffect, useRef, useState } from 'react'

const numbers = [
  { stat: 500, label: 'Happy Students' },
  { stat: 3, label: 'Vibrant Campuses' },
  { stat: 50, label: 'Dedicated Educators' },
]

const NumberCounter = ({ target, label }) => {
  const [count, setCount] = useState(0)
  const elementRef = useRef(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true
            let start = 0
            const duration = 2000
            const increment = target / (duration / 16)
            
            const timer = setInterval(() => {
              start += increment
              if (start >= target) {
                setCount(target)
                clearInterval(timer)
              } else {
                setCount(Math.floor(start))
              }
            }, 16)
          }
        })
      },
      { threshold: 0.8 }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [target])

  return (
    <div ref={elementRef} className="number-item bg-pure-white p-6 md:p-8 rounded-xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md text-center">
      <div className="stat text-3xl md:text-4xl font-extrabold text-happy-green mb-2">{count.toLocaleString()}+</div>
      <p className="text-sm md:text-base text-text-dark">{label}</p>
    </div>
  )
}

const NumbersSection = () => {
  return (
    <section id="numbers" className="section-padding text-center relative z-10 bg-soft-gray rounded-xl shadow-md section-spacing">
      <div className="container max-w-[1100px] mx-auto px-5">
        <h2 className="section-title text-3xl md:text-5xl text-deep-blue mb-8 md:mb-12 relative inline-block">
          Our Journey in Numbers
          <span className="absolute bottom-[-15px] left-1/2 -translate-x-1/2 w-0 h-1.5 bg-cuddle-pink rounded-full transition-all duration-300 group-[.is-visible]/section:w-[70px] md:group-[.is-visible]/section:w-[70px]"></span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {numbers.map((item, index) => (
            <NumberCounter key={index} target={item.stat} label={item.label} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default NumbersSection