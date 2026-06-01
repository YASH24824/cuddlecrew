// app/gallery/page.jsx
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const galleryRef = useRef(null);
  const footerRef = useRef(null);

  const galleryItems = [
    { category: "classrooms", img: "/LearningSpaces.webp", title: "Learning Spaces" },
    { category: "play-areas", img: "/OutdoorAdventures.webp", title: "Outdoor Adventures" },
    { category: "events", img: "/AnnualDayCelebration.webp", title: "Annual Day Celebration" },
    { category: "classrooms", img: "/CreativeCorner.webp", title: "Creative Corner" },
    { category: "play-areas", img: "/IndoorPlayZone.webp", title: "Indoor Play Zone" },
    { category: "events", img: "/SportsDayFun.webp", title: "Sports Day Fun" },
    { category: "classrooms", img: "/ReadingBook.webp", title: "Reading Nook" },
    { category: "events", img: "/GraduationDay.webp", title: "Graduation Day" },
  ];

  useEffect(() => {
    // Set current year in footer
    const yearSpan = document.getElementById("current-year-footer");
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
    }

    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = [galleryRef.current, footerRef.current];
    elements.forEach((el) => {
      if (el) observer.observe(el);
    });

    // Gallery item animation observer
    const galleryItemsEl = document.querySelectorAll(".gallery-item");
    const itemObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.remove("hiding");
            }, (Number(entry.target.dataset.index) % 8) * 100);
            itemObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    galleryItemsEl.forEach((item, index) => {
      item.dataset.index = index;
      item.classList.add("hiding");
      itemObserver.observe(item);
    });

    // Enable hover effects after load
    setTimeout(() => {
      document.body.classList.add("hover-effects-enabled");
    }, 500);

    // Mobile menu logic
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    const handleMenuToggle = () => {
      navLinks?.classList.toggle("active");
      menuToggle?.classList.toggle("open");
    };

    const handleLinkClick = () => {
      if (navLinks?.classList.contains("active")) {
        navLinks.classList.remove("active");
        menuToggle?.classList.remove("open");
      }
    };

    menuToggle?.addEventListener("click", handleMenuToggle);
    navLinks?.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", handleLinkClick);
    });

    return () => {
      menuToggle?.removeEventListener("click", handleMenuToggle);
      navLinks?.querySelectorAll("a").forEach((link) => {
        link.removeEventListener("click", handleLinkClick);
      });
      observer.disconnect();
      itemObserver.disconnect();
    };
  }, []);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    const galleryItemsEl = document.querySelectorAll(".gallery-item");

    galleryItemsEl.forEach((item) => {
      const matchesFilter =
        filter === "all" || item.getAttribute("data-category") === filter;

      item.addEventListener(
        "transitionend",
        () => {
          if (item.classList.contains("hiding")) {
            item.style.display = "none";
          }
        },
        { once: true }
      );

      if (matchesFilter) {
        item.style.display = "";
        setTimeout(() => item.classList.remove("hiding"), 10);
      } else {
        item.classList.add("hiding");
      }
    });
  };

  return (
    <>
      <style jsx global>{`
        :root {
          --cuddle-pink: #e86962;
          --sunny-yellow: #ffecb3;
          --happy-green: #c8e6c9;
          --sky-blue: #bbdefb;
          --warm-orange: #ffccbc;
          --pure-white: #ffffff;
          --soft-gray: #f5f5f5;
          --text-dark: #424242;
          --deep-blue: #3f51b5;
        }

        body {
          font-family: "Nunito", sans-serif;
          margin: 0;
          padding: 0;
          background-color: var(--soft-gray);
          color: var(--text-dark);
          line-height: 1.7;
          overflow-x: hidden;
        }

        img {
          max-width: 100%;
          height: auto;
          display: block;
        }

        h1,
        h2,
        h3,
        h4,
        h5,
        h6 {
          font-family: "Baloo 2", cursive;
          color: var(--deep-blue);
          margin-top: 0;
          font-weight: 800;
        }

        p {
          margin-bottom: 1.5em;
          font-size: 1.1em;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        .container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px;
        }

        section {
          padding: 80px 0;
          text-align: center;
          background-color: var(--pure-white);
          margin-bottom: 40px;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
        }

        .section-title {
          font-size: 3em;
          color: var(--deep-blue);
          margin-bottom: 50px;
          position: relative;
          display: inline-block;
          line-height: 1.2;
        }

        .section-title::after {
          content: "";
          display: block;
          width: 0;
          height: 6px;
          background: var(--cuddle-pink);
          border-radius: 3px;
          margin: 10px auto 0;
        }

        .btn {
          display: inline-block;
          padding: 15px 30px;
          border-radius: 30px;
          font-weight: 700;
          font-size: 1.1em;
          transition: all 0.3s ease;
          cursor: pointer;
          border: none;
          box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .btn-primary {
          background-color: var(--cuddle-pink);
          color: var(--pure-white);
        }

        .btn:hover {
          background-color: var(--deep-blue);
          color: var(--pure-white);
          box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
          transform: translateY(-2px);
        }

        header {
          background-color: var(--pure-white);
          padding: 15px 0;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
          transition: padding 0.3s ease;
        }

        nav {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          font-size: 2em;
          font-weight: 800;
        }

        .logo img {
          height: 65px;
          margin-right: 12px;
          border-radius: 10px;
        }

        .nav-links {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
          align-items: center;
        }

        .nav-links li {
          margin-left: 20px;
        }

        .nav-links a {
          font-weight: 700;
          font-size: 1.05em;
          position: relative;
          padding-bottom: 3px;
          color: var(--text-dark);
        }

        .nav-links a:hover,
        .nav-links a.active {
          color: var(--cuddle-pink);
        }

        .nav-links a::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 2px;
          background-color: var(--sunny-yellow);
          transition: width 0.3s ease;
        }

        .nav-links a:hover::after,
        .nav-links a.active::after {
          width: 100%;
        }

        .nav-link.nav-apply-btn {
          background-color: var(--cuddle-pink);
          color: var(--pure-white);
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.92em;
          font-weight: 700;
          transition: all 0.3s ease;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
          margin-left: 20px;
        }

        .nav-link.nav-apply-btn:hover {
          background-color: var(--deep-blue);
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.25);
        }

        .nav-link.nav-apply-btn::after {
          display: none;
        }

        #gallery-hero-banner {
          position: relative;
          padding: 120px 0;
          margin: 0 0 40px 0;
          border-radius: 0;
          background-image: url("/ReadytoNurturePotential.webp");
          background-size: cover;
          background-position: center;
          z-index: 1;
        }

        #gallery-hero-banner::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          z-index: -1;
        }

        #gallery-hero-banner h1,
        #gallery-hero-banner p {
          color: var(--pure-white);
        }

        #gallery-hero-banner h1 {
          font-size: 4em;
          margin-bottom: 0.2em;
        }

        .gallery-filters {
          margin-bottom: 40px;
        }

        .filter-btn {
          background: none;
          border: 2px solid var(--deep-blue);
          color: var(--deep-blue);
          padding: 10px 20px;
          margin: 5px;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 700;
          transition: all 0.3s ease;
        }

        .filter-btn:hover,
        .filter-btn.active {
          background-color: var(--deep-blue);
          color: var(--pure-white);
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }

        .gallery-item {
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          position: relative;
          cursor: pointer;
          transition: opacity 0.3s ease, transform 0.3s ease;
        }

        .gallery-item.hiding {
          opacity: 0;
          transform: scale(0.9);
          pointer-events: none;
        }

        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.4s ease;
        }

        .hover-effects-enabled .gallery-item:hover img {
          transform: scale(1.1);
        }

        .gallery-item .overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, rgba(0, 0, 0, 0) 100%);
          color: var(--pure-white);
          padding: 40px 20px 20px;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.4s ease, transform 0.4s ease;
        }

        .gallery-item:hover .overlay {
          opacity: 1;
          transform: translateY(0);
        }

        .gallery-item .overlay h3 {
          color: var(--pure-white);
          margin: 0;
          font-size: 1.4em;
        }

        footer {
          background-color: var(--pure-white);
          color: var(--text-dark);
          padding: 60px 0 30px;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
          margin: 40px 20px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 30px;
          margin-bottom: 40px;
          text-align: left;
        }

        .footer-column h3 {
          color: var(--deep-blue);
          margin-bottom: 20px;
          font-size: 1.5em;
        }

        .footer-column .footer-logo-img {
          height: 65px;
          margin-bottom: 15px;
        }

        .footer-column p {
          font-size: 1em;
          color: var(--text-dark);
          margin-bottom: 15px;
        }

        .footer-column a {
          color: var(--text-dark);
          display: block;
          margin-bottom: 10px;
          font-size: 0.95em;
          transition: color 0.2s ease, transform 0.1s ease;
        }

        .footer-column a:hover {
          color: var(--cuddle-pink);
          transform: translateX(3px);
        }

        .social-icons a {
          display: inline-block;
          color: var(--deep-blue);
          font-size: 1.4em;
          margin: 0 8px;
          transition: color 0.2s ease, transform 0.2s ease;
        }

        .social-icons a:hover {
          color: var(--cuddle-pink);
          transform: scale(1.1);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 15px;
          padding-top: 25px;
          border-top: 1px solid #e0e0e0;
        }

        .footer-bottom .copyright-text,
        .footer-bottom a {
          color: rgba(66, 66, 66, 0.75);
          font-size: 0.9em;
          margin: 0;
        }

        .footer-bottom a:hover {
          color: var(--cuddle-pink);
        }

        .menu-toggle {
          display: none;
          flex-direction: column;
          cursor: pointer;
          z-index: 1001;
          width: 30px;
          height: 20px;
          justify-content: space-between;
        }

        .menu-toggle span {
          height: 3px;
          width: 100%;
          background-color: var(--text-dark);
          border-radius: 2px;
          transition: all 0.3s ease-in-out;
        }

        .menu-toggle.open span:nth-child(1) {
          transform: rotate(-45deg) translate(-5px, 6px);
          background-color: var(--pure-white);
        }

        .menu-toggle.open span:nth-child(2) {
          opacity: 0;
        }

        .menu-toggle.open span:nth-child(3) {
          transform: rotate(45deg) translate(-5px, -6px);
          background-color: var(--pure-white);
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes drawLine {
          to {
            width: 70px;
          }
        }

        .anim-on-scroll {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }

        .anim-on-scroll.is-visible {
          opacity: 1;
          transform: none;
        }

        .is-visible .section-title::after {
          animation: drawLine 0.8s forwards cubic-bezier(0.25, 0.46, 0.45, 0.94);
          animation-delay: 0.3s;
        }

        #gallery-hero-banner .container > * {
          opacity: 0;
          animation: fadeInUp 0.8s forwards cubic-bezier(0.25, 0.46, 0.45, 0.94);
        }

        #gallery-hero-banner h1 {
          animation-delay: 0.2s;
        }

        #gallery-hero-banner p {
          animation-delay: 0.4s;
        }

        @media (max-width: 768px) {
          .menu-toggle {
            display: flex;
          }
          .nav-links {
            flex-direction: column;
            position: fixed;
            top: 0;
            right: 0;
            width: 70%;
            height: 100%;
            background-color: var(--deep-blue);
            padding-top: 100px;
            box-shadow: -8px 0 25px rgba(0, 0, 0, 0.3);
            transition: transform 0.4s ease-in-out;
            transform: translateX(100%);
            align-items: center;
          }
          .nav-links.active {
            transform: translateX(0);
          }
          .nav-links li {
            margin: 20px 0;
            text-align: center;
            width: 100%;
          }
          .nav-links a {
            color: var(--pure-white);
            font-size: 1.2em;
          }
          .nav-links a:hover,
          .nav-links a.active {
            color: var(--sunny-yellow);
          }
          section,
          footer {
            padding: 60px 20px;
            margin-left: 10px;
            margin-right: 10px;
          }
          .section-title {
            font-size: 2.2em;
          }
          #gallery-hero-banner h1 {
            font-size: 2.5em;
          }
          .footer-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .footer-bottom {
            justify-content: center;
            text-align: center;
          }
          @keyframes drawLine {
            to {
              width: 50px;
            }
          }
        }
      `}</style>

      <header>
        <div className="container">
          <nav>
            <Link href="/" className="logo">
              <img src="/Cuddle_Crew_Logo.svg" alt="Cuddle Crew Logo" />
            </Link>
            <div className="menu-toggle">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <ul className="nav-links">
              <li>
                <Link href="/" className="nav-link">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="nav-link">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="nav-link active">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="nav-link">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/admission" className="nav-link nav-apply-btn">
                  Apply for Admission
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <section id="gallery-hero-banner">
          <div className="container">
            <h1>Our Happy Moments</h1>
            <p>A glimpse into the daily life, learning, and fun at Cuddle Crew.</p>
          </div>
        </section>

        <section id="gallery" className="anim-on-scroll" ref={galleryRef}>
          <div className="container">
            <h2 className="section-title">Explore Our World</h2>
            <div className="gallery-filters">
              <button
                className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
                onClick={() => handleFilterChange("all")}
              >
                All
              </button>
              <button
                className={`filter-btn ${activeFilter === "classrooms" ? "active" : ""}`}
                onClick={() => handleFilterChange("classrooms")}
              >
                Classrooms
              </button>
              <button
                className={`filter-btn ${activeFilter === "play-areas" ? "active" : ""}`}
                onClick={() => handleFilterChange("play-areas")}
              >
                Play Areas
              </button>
              <button
                className={`filter-btn ${activeFilter === "events" ? "active" : ""}`}
                onClick={() => handleFilterChange("events")}
              >
                Events
              </button>
            </div>

            <div className="gallery-grid">
              {galleryItems.map((item, idx) => (
                <div
                  key={idx}
                  className="gallery-item"
                  data-category={item.category}
                >
                  <img src={item.img} alt={item.title} />
                  <div className="overlay">
                    <h3>{item.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="anim-on-scroll" ref={footerRef}>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-column">
              <h3>Cuddle Crew</h3>
              <img
                src="/Cuddle_Crew_Logo.svg"
                alt="Cuddle Crew Logo"
                className="footer-logo-img"
              />
              <p>Nurturing Little Hearts, Building Bright Futures.</p>
            </div>
            <div className="footer-column">
              <h3>Explore</h3>
              <Link href="/">Home</Link>
              <Link href="/about">About Us</Link>
              <Link href="/gallery">Gallery</Link>
              <Link href="/contact">Contact Us</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
            </div>
            <div className="footer-column">
              <h3>Location</h3>
              <Link href="/#locations">
                Ahmedabad Office <br />
                A-1, Drive In Tenaments, Thaltej Road, Ahmedabad, Ahmadabad
                City, Gujarat, India, 380054
              </Link>
            </div>
            <div className="footer-column">
              <h3>Connect</h3>
              <p>Follow us on social media!</p>
              <div className="social-icons">
                <a href="#" aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="#" aria-label="YouTube">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <p className="copyright-text">
              &copy; <span id="current-year-footer"></span> Cuddle Crew. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}