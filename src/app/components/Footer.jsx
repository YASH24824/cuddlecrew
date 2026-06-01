// components/Footer.jsx
"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    // Set current year in footer
    const yearSpan = document.getElementById("current-year-footer");
    if (yearSpan) {
      yearSpan.textContent = new Date().getFullYear();
    }

    // Animation for Footer on Scroll
    const footer = footerRef.current;
    if (footer) {
      footer.classList.add("anim-on-scroll");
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
      observer.observe(footer);

      return () => {
        observer.disconnect();
      };
    }
  }, []);

  return (
    <>
      <style jsx>{`
        footer {
          background-color: var(--pure-white);
          color: var(--text-dark);
          padding: 60px 0 30px;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
          margin: 40px 20px;
        }

        .container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 40px;
          margin-bottom: 50px;
          text-align: left;
        }

        .footer-column h3 {
          color: var(--deep-blue);
          margin-bottom: 25px;
          font-size: 1.5em;
          font-family: "Baloo 2", cursive;
          position: relative;
          display: inline-block;
        }

        .footer-column h3:after {
          content: "";
          position: absolute;
          bottom: -8px;
          left: 0;
          width: 40px;
          height: 3px;
          background-color: var(--cuddle-pink);
          border-radius: 2px;
          transition: width 0.3s ease;
        }

        .footer-column:hover h3:after {
          width: 70px;
        }

        .footer-column .footer-logo-img {
          height: 65px;
          margin-bottom: 20px;
          transition: transform 0.3s ease;
        }

        .footer-column:hover .footer-logo-img {
          transform: scale(1.05);
        }

        .footer-column p {
          font-size: 1em;
          color: var(--text-dark);
          margin-bottom: 15px;
          font-family: "Nunito", sans-serif;
          line-height: 1.6;
        }

        /* Menu items - line by line */
        .footer-menu {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-menu li {
          margin-bottom: 12px;
        }

        .footer-menu a {
          color: var(--text-dark);
          display: inline-block;
          margin-bottom: 0;
          font-size: 0.95em;
          transition: all 0.3s ease;
          text-decoration: none;
          font-family: "Nunito", sans-serif;
          position: relative;
        }

        .footer-menu a:hover {
          color: var(--cuddle-pink);
          transform: translateX(5px);
        }

        /* Location text - no hover effect on the whole block */
        .location-text {
          font-size: 0.95em;
          color: var(--text-dark);
          font-family: "Nunito", sans-serif;
          line-height: 1.8;
          margin: 0;
        }

        .location-text strong {
          color: var(--deep-blue);
          font-weight: 700;
          display: block;
          margin-bottom: 10px;
          font-size: 1.05em;
        }

        /* Social icons */
        .social-icons {
          display: flex;
          gap: 12px;
          margin-top: 15px;
          flex-wrap: wrap;
        }

        .social-icons a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 38px;
          height: 38px;
          background-color: var(--soft-gray);
          color: var(--deep-blue);
          border-radius: 50%;
          font-size: 1.2em;
          transition: all 0.3s ease;
          text-decoration: none;
          margin: 0;
        }

        .social-icons a:hover {
          background-color: var(--cuddle-pink);
          color: var(--pure-white);
          transform: translateY(-3px);
          box-shadow: 0 5px 10px rgba(232, 105, 98, 0.3);
        }

        /* Footer bottom */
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
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .footer-bottom a:hover {
          color: var(--cuddle-pink);
          transform: translateX(3px);
        }

        .footer-bottom .copyright-text:hover {
          color: var(--cuddle-pink);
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

        @media (max-width: 768px) {
          footer {
            padding: 40px 20px;
            margin-left: 10px;
            margin-right: 10px;
          }
          .footer-grid {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 35px;
          }
          .footer-column h3:after {
            left: 50%;
            transform: translateX(-50%);
          }
          .footer-column:hover h3:after {
            width: 70px;
            left: 50%;
            transform: translateX(-50%);
          }
          .footer-menu a:hover {
            transform: translateX(0) scale(1.05);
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
      `}</style>

      <footer ref={footerRef}>
        <div className="container">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-column">
              <img
                src="/Cuddle_Crew_Logo.svg"
                alt="Cuddle Crew Logo"
                className="footer-logo-img"
              />
              <h3>Cuddle Crew</h3>
             
              <p style={{ marginTop: "15px", fontSize: "0.9em", color: "var(--cuddle-pink)", fontWeight: "700" }}>
                Nurturing Little Hearts, Building Bright Futures.
              </p>
            </div>

            {/* Explore Column - Menu items line by line */}
            <div className="footer-column">
              <h3>Explore</h3>
              <ul className="footer-menu">
                <li><Link href="/">Home</Link></li>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/gallery">Gallery</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
                <li><Link href="/admission">Apply for Admission</Link></li>
                <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              </ul>
            </div>

            {/* Location Column - No hover effect on entire block */}
            <div className="footer-column">
              <h3>Location</h3>
              <div className="location-text">
                <strong>Ahmedabad Office</strong>
                A-1, Drive In Tenaments, Thaltej Road,<br />
                Ahmedabad, Ahmadabad City,<br />
                Gujarat, India - 380054
              </div>
            </div>

            {/* Connect Column */}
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

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <p className="copyright-text">
              &copy; <span id="current-year-footer"></span> Cuddle Crew. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}