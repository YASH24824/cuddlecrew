'use client'

import { useEffect } from 'react'

const ScrollAnimation = () => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, {
      rootMargin: '0px',
      threshold: 0.1
    })

    const animatedElements = document.querySelectorAll(
      '#about, #schools, #numbers, #programs, #locations, #admissions, #careers, footer'
    )
    
    animatedElements.forEach(el => {
      el.classList.add('anim-on-scroll')
      observer.observe(el)
    })

    // Also observe cards for staggered animations
    const cardContainers = document.querySelectorAll('#schools, #locations')
    cardContainers.forEach(container => {
      observer.observe(container)
    })

    return () => observer.disconnect()
  }, [])

  return null
}

export default ScrollAnimation