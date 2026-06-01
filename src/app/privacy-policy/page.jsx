// app/privacy-policy/page.jsx
"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export default function PrivacyPolicyPage() {
  const footerRef = useRef(null);

  useEffect(() => {
    // Set current year in footer
    const yearSpan = document.getElementById("current-year-footer");
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
    }

    // Intersection Observer for footer animation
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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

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
    };
  }, []);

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

        header {
          background-color: var(--pure-white);
          padding: 15px 0;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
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

        .nav-links a:not(.nav-apply-btn):hover,
        .nav-links a:not(.nav-apply-btn).active {
          color: var(--cuddle-pink);
        }

        .nav-links a:not(.nav-apply-btn)::after {
          content: "";
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 2px;
          background-color: var(--sunny-yellow);
          transition: width 0.3s ease;
        }

        .nav-links a:not(.nav-apply-btn):hover::after,
        .nav-links a:not(.nav-apply-btn).active::after {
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
          color: var(--pure-white);
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.25);
        }

        .nav-link.nav-apply-btn::after {
          display: none;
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

        .menu-toggle.open span {
          background-color: var(--pure-white);
        }

        .menu-toggle.open span:nth-child(1) {
          transform: rotate(-45deg) translate(-5px, 6px);
        }

        .menu-toggle.open span:nth-child(2) {
          opacity: 0;
        }

        .menu-toggle.open span:nth-child(3) {
          transform: rotate(45deg) translate(-5px, -6px);
        }

        /* Main Content Area */
        main {
          padding: 40px 0;
        }

        .legal-content {
          background: var(--pure-white);
          padding: 40px;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
          text-align: left;
          opacity: 0;
          animation: fadeInUp 0.8s 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
        }

        .legal-content h1 {
          font-size: 2.5em;
          text-align: center;
          margin-bottom: 30px;
        }

        .legal-content h3 {
          font-size: 1.5em;
          margin-top: 30px;
          margin-bottom: 15px;
          border-bottom: 2px solid var(--sky-blue);
          padding-bottom: 5px;
        }

        .legal-content p {
          font-size: 1em;
          line-height: 1.8;
        }

        /* Footer */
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

        .social-icons {
          margin-top: 15px;
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }

        .social-icons a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          color: var(--deep-blue);
          font-size: 1.2em;
          margin: 0;
          border-radius: 50%;
          transition: all 0.3s ease;
        }

        .social-icons a:hover {
        
          color:  var(--cuddle-pink);
          transform: translateY(-3px);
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

        /* Animation Styles */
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

        .anim-on-scroll {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }

        .anim-on-scroll.is-visible {
          opacity: 1;
          transform: none;
        }

        /* Responsive */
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
            width: 100%;
            text-align: center;
          }

          .nav-links a {
            color: var(--pure-white);
            font-size: 1.2em;
          }

          .legal-content {
            padding: 25px;
          }

          .legal-content h1 {
            font-size: 2em;
          }

          .legal-content h3 {
            font-size: 1.3em;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }

          .footer-column {
            text-align: center;
          }

          .footer-column a {
            display: inline-block;
            margin: 8px 0;
          }

          .footer-column a:hover {
            transform: translateX(0) translateY(-2px);
          }

          .social-icons {
            justify-content: center;
          }

          .footer-bottom {
            justify-content: center;
            text-align: center;
            flex-direction: column-reverse;
          }
        }

        @media (max-width: 480px) {
          .legal-content {
            padding: 20px;
          }

          .legal-content h1 {
            font-size: 1.8em;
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
                <Link href="/gallery" className="nav-link">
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
        <div className="container">
          <div className="legal-content">
            <h1>Privacy Policy</h1>
            <p>
              CUDDLE CREW respects the privacy of users of this web site. This
              privacy policy has been created to demonstrate our commitment to
              your privacy and security. It outlines the type of information we
              collect, what we do with that information, and the choices users
              have in regard to the information they provide. Please read this
              privacy policy carefully.
            </p>

            <h3>Information we collect</h3>
            <p>
              CUDDLE CREW may collect information from users of our website.
              This information includes: Information you provide to us: When
              you create an account on our website, you may choose to disclose
              information including contact information, and personal
              information including information regarding your educational
              background and interests.
            </p>
            <p>
              Information that is automatically collected: When you visit the
              CUDDLE CREW webpage, we may automatically collect
              non-personally identifiable information, such as information
              about your hardware devices, your use of the CUDDLE CREW website,
              and information about the website that referred you to the CUDDLE
              CREW site. Information from third parties: CUDDLE CREW may
              combine information provided by you with information from third
              parties, for the purpose of providing you better service.
              Examples of such information include address verification service
              or data analytics.
            </p>

            <h3>How we use information</h3>
            <p>
              CUDDLE CREW will use information you provide to improve your
              experience, including: Providing you with information or services
              you request, including newsletters and email notifications.
              Suggesting programs or services that match the interests you have
              identified. Streamlining the application process by pre-filling
              information you have already provided. Understanding the way our
              website is used, and improving it to better suit the needs of
              users like you. Information we share with others
            </p>

            <h3>Information we share with others</h3>
            <p>
              CUDDLE CREW treats your personal information as private. Subject
              to the exceptions set out below, CUDDLE CREW will not share
              information about you with third-parties without your permission,
              and will make reasonable efforts to guard your information
              against unauthorized disclosure. Service providers: CUDDLE CREW
              contracts with service providers to perform a variety of
              services, including hosting this webpage. To the extent any
              service providers have access to information about you in the
              course of performing services for CUDDLE CREW, they are
              prohibited from using it for any other purpose. Partners: CUDDLE
              CREW may share information about you with our partner
              organizations in order to provide you with services requested by
              you. For example, we may share information in the course of
              evaluating your application or facilitating your placement in a
              program. This information is shared only for the limited purpose
              of providing the requested service (such as application
              evaluation or program placement), and may not be used for any
              other purpose.
            </p>

            <h3>Cookies & Web Beacons</h3>
            <p>
              A cookie is a small data file that can be placed on your hard
              drive when you visit certain web sites. Cookies are used to
              collect and store information, such as the type of computer you
              are using and how often you log on to a site. This web site uses
              both "session cookies," to improve your navigation across our
              website and to remember you over the course of a single visit,
              and "persistent cookies," which may be stored on your computer
              for up to 30 days and which help us provide better service to you
              over multiple visits to our website. You can always delete or
              disable cookies through your browser. If you disable cookies, you
              may not be able to sign in or take advantage of certain features
              of this website that require cookies. In addition to cookies, we
              may deliver "web beacons" through our website or through emails
              we send you. Web beacons are small graphic images that may not be
              visible to Site visitors that collect information about the usage
              of the Site on an anonymous basis. In some cases, anonymous data
              may be transmitted to third-party advertising networks. We may
              use web beacons for our own internal analytics, to better
              understand the ways users interact with our website, or to
              determine whether a particular email was received and opened. We
              may also use web beacons in connection with our marketing
              efforts. For example, web beacons allow third-party advertising
              networks to detect when a user has visited CUDDLE CREW's website,
              and then serve them ads for CUDDLE CREW's programs when they
              browse to another site.
            </p>
          </div>
        </div>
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
                Ahmedabad Office
                <br />
                A-1, Drive In Tenaments, Thaltej Road, Ahmedabad, Ahmadabad
                City, Gujarat, India, 380054
              </Link>
            </div>
            <div className="footer-column">
              <h3>Connect</h3>
              <p>Follow us on social media!</p>
              <div className="social-icons">
                <a
                  href="#"
                  aria-label="Facebook"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href="#"
                  aria-label="Instagram"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href="#"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a
                  href="#"
                  aria-label="YouTube"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <p className="copyright-text">
              &copy; <span id="current-year-footer"></span> Cuddle Crew. All
              rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}