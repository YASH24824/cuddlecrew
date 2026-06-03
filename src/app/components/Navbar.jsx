'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)

  const pathname = usePathname()

  
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY

      // HOME PAGE
      if (pathname === '/') {
        const heroSection = document.getElementById('hero')

        if (heroSection) {
          const fadeDistance = heroSection.offsetHeight * 0.7
          const progress = Math.min(scrollPos / fadeDistance, 1)

          setScrollProgress(progress)
          setIsScrolled(scrollPos > 50)
        }
      } else {
        // OTHER PAGES
        setIsScrolled(scrollPos > 20)
      }
    }

    window.addEventListener('scroll', handleScroll)

    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [pathname])

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
  }, [isMenuOpen])

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/gallery', label: 'Gallery' },
    { href: '/contact', label: 'Contact Us' },
  ]

  const isActive = (path) => pathname === path

  // NAVBAR BACKGROUND
  const getNavbarBackground = () => {
    // HOME PAGE
    if (pathname === '/') {
      return `rgba(255,255,255,${scrollProgress})`
    }

    // OTHER PAGES
    return 'rgba(255,255,255,1)'
  }

const getLinkColor = (isActiveLink) => {
  // HOME PAGE
  if (pathname === '/') {
    // Before scroll → white links
    // After scroll → dark links
    return isScrolled
      ? 'text-text-dark'
      : 'text-pure-white'
  }

  // OTHER PAGES ACTIVE LINK
  if (isActiveLink) {
    return 'text-cuddle-pink'
  }

  // OTHER PAGES NORMAL LINKS
  return 'text-text-dark'
}

  // BUTTON STYLE
  const getButtonStyle = () => {
    if (pathname === '/') {
      return isScrolled
        ? 'bg-cuddle-pink text-pure-white hover:bg-deep-blue'
        : 'bg-sunny-yellow text-deep-blue hover:bg-deep-blue hover:text-pure-white'
    }

    return 'bg-cuddle-pink text-pure-white hover:bg-deep-blue'
  }

  // MOBILE MENU COLOR
  const getMobileMenuColor = () => {
    if (isMenuOpen) return 'bg-pure-white'

    if (pathname === '/') {
      return isScrolled
        ? 'bg-text-dark'
        : 'bg-pure-white'
    }

    return 'bg-text-dark'
  }

  return (
    <header
      className="fixed top-0 left-0 w-full z-[1000] transition-all duration-300"
      style={{
        backgroundColor: getNavbarBackground(),
        padding: isScrolled ? '14px 0' : '24px 0',
        backdropFilter:
          pathname === '/' && !isScrolled
            ? 'none'
            : 'blur(12px)',
        boxShadow: isScrolled
          ? '0 2px 15px rgba(0,0,0,0.08)'
          : 'none'
      }}
    >
      <div className="max-w-[1250px] mx-auto px-4 sm:px-6 md:px-8 lg:px-20">
        <nav className="flex justify-between items-center">

          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center gap-3 transition-all duration-300 hover:translate-x-1"
          >
            <Image
              src="/Cuddle_Crew_Logo.svg"
              alt="Cuddle Crew Logo"
              width={190}
              height={190}
              className="hidden md:block rounded-lg"
              priority
            />

            {/* MOBILE LOGO */}
            <div className="md:hidden">
              <Image
                src="/Cuddle_Crew_Logo.svg"
                alt="Cuddle Crew Logo"
                width={160}
                height={160}
                className="rounded-lg"
                priority
              />
            </div>
          </Link>

          {/* MOBILE MENU BUTTON */}
          <div
            className="flex flex-col cursor-pointer z-[1001] w-[30px] h-5 justify-between md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span
              className={`h-0.5 w-full rounded-full transition-all duration-300 ${
                isMenuOpen
                  ? 'rotate-45 translate-y-2 bg-pure-white'
                  : getMobileMenuColor()
              }`}
            ></span>

            <span
              className={`h-0.5 w-full rounded-full transition-all duration-300 ${
                isMenuOpen
                  ? 'opacity-0'
                  : getMobileMenuColor()
              }`}
            ></span>

            <span
              className={`h-0.5 w-full rounded-full transition-all duration-300 ${
                isMenuOpen
                  ? '-rotate-45 -translate-y-2 bg-pure-white'
                  : getMobileMenuColor()
              }`}
            ></span>
          </div>

          {/* NAVIGATION */}
          <ul
            className={`
              fixed md:relative top-0 right-0 h-full w-[70%] md:w-auto
              bg-deep-blue md:bg-transparent
              flex flex-col md:flex-row items-center justify-center md:justify-end
              gap-8 md:gap-5 lg:gap-6
              pt-24 md:pt-0
              transition-transform duration-300 ease-in-out
              z-[1000]
              ${
                isMenuOpen
                  ? 'translate-x-0'
                  : 'translate-x-full md:translate-x-0'
              }
            `}
          >
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`
                    relative font-nunito font-bold
                    text-lg md:text-base
                    transition-colors duration-300
                    pb-1 group
                    ${getLinkColor(isActive(link.href))}
                  `}
                >
                  {link.label}

                  <span
                    className={`
                      absolute bottom-0 left-0
                      h-0.5 bg-sunny-yellow
                      transition-all duration-300
                      ${
                        isActive(link.href)
                          ? 'w-full'
                          : 'w-0 group-hover:w-full'
                      }
                    `}
                  ></span>
                </Link>
              </li>
            ))}

            {/* BUTTON */}
            <li>
              <Link
                href="/admission"
                onClick={() => setIsMenuOpen(false)}
                className={`
                  inline-block
                  font-nunito font-bold
                  text-sm tracking-wide
                  rounded-full
                  transition-all duration-300
                  hover:-translate-y-1
                  shadow-md
                  px-4 py-2
                  ${getButtonStyle()}
                `}
              >
                Apply for Admission
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar