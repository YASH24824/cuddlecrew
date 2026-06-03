// components/Footer.jsx
"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

const Footer = () => {
  const footerRef = useRef(null);
  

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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <style jsx global>{`
      @media (max-width: 768px) {
  footer {
    padding: 50px 0 30px;
    margin: 30px 15px;
  }

  .container {
    padding: 0 20px;
  }

  .footer-grid {
    grid-template-columns: 1fr;
    gap: 35px;
    text-align: center;
  }

  .footer-column {
    text-align: center;
    padding: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .footer-column h3 {
    text-align: center;
  }

  .footer-column a,
  .footer-column p {
    text-align: center;
    width: 100%;
  }

  .footer-column a {
    display: block;
    margin: 8px 0;
    word-break: break-word;
  }

  .footer-column a:hover {
    transform: translateY(-2px);
  }

  .footer-column .footer-logo-img {
    margin: 0 auto 20px;
  }

  .social-icons {
    justify-content: center;
    align-items: center;
    gap: 15px;
  }

  .footer-bottom {
    justify-content: center;
    text-align: center;
    flex-direction: column-reverse;
    gap: 12px;
  }
}

@media (max-width: 480px) {
  footer {
    margin: 20px 10px;
    padding: 40px 0 25px;
  }

  .container {
    padding: 0 15px;
  }

  .footer-grid {
    gap: 30px;
  }

  .footer-column h3 {
    font-size: 1.3em;
  }

  .footer-column .footer-logo-img {
    height: 60px;
  }

  .footer-column p,
  .footer-column a {
    font-size: 0.9rem;
  }

  .social-icons {
    gap: 12px;
  }

  .social-icons a {
    width: 36px;
    height: 36px;
    font-size: 1rem;
  }
}
  .footer-column {
  overflow-wrap: break-word;
  word-wrap: break-word;
}
        footer {
          background-color: var(--pure-white);
          color: var(--text-dark);
          padding: 60px 0 30px;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
          margin: 40px 20px;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 30px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 40px;
          margin-bottom: 50px;
          text-align: left;
        }

        .footer-column {
          padding: 0 10px;
        }

        .footer-column h3 {
          color: var(--deep-blue);
          margin-bottom: 25px;
          font-size: 1.5em;
          font-weight: 700;
          position: relative;
          display: inline-block;
        }

      
        .footer-column .footer-logo-img {
          height: 70px;
          margin-bottom: 20px;
        }

        .footer-column p {
          font-size: 1em;
          color: var(--text-dark);
          margin-bottom: 20px;
          line-height: 1.6;
        }

        .footer-column a {
          color: var(--text-dark);
          display: block;
          margin-bottom: 12px;
          font-size: 0.95em;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .footer-column a:hover {
          color: var(--cuddle-pink);
          transform: translateX(5px);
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
          text-decoration: none;
        }

        .social-icons a:hover {
          color: var(--cuddle-pink);
          transform: translateY(-3px);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 20px;
          padding-top: 30px;
          border-top: 1px solid #e0e0e0;
        }

        .footer-bottom .copyright-text,
        .footer-bottom a {
          color: rgba(66, 66, 66, 0.75);
          font-size: 0.9em;
          margin: 0;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-bottom a:hover {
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

        /* Make sure CSS variables are defined */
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

        @media (max-width: 768px) {
          footer {
            padding: 50px 0 30px;
            margin: 30px 15px;
          }

          .container {
            padding: 0 20px;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            gap: 35px;
            text-align: center;
          }

          .footer-column {
            text-align: center;
            padding: 0;
          }

          .footer-column h3::after {
            left: 50%;
            transform: translateX(-50%);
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
          .container {
            padding: 0 15px;
          }

          .footer-grid {
            gap: 30px;
          }

          .footer-column h3 {
            font-size: 1.3em;
          }

          .footer-column .footer-logo-img {
            height: 60px;
          }
        }
      `}</style>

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
                <span style={{ fontSize: "0.9em", display: "inline-block", marginTop: "5px" }}>
                  A-1, Drive In Tenaments, Thaltej Road,
                  <br />
                  Ahmedabad, Gujarat, India - 380054
                </span>
              </Link>
            </div>
            <div className="footer-column">
              <h3>Connect</h3>
              <p>Follow us on social media!</p>
              <div className="social-icons">
                <a href="#" aria-label="Facebook" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="#" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="#" aria-label="YouTube" target="_blank" rel="noopener noreferrer">
                  <i className="fab fa-youtube"></i>
                </a>
              </div>
            </div>
          </div>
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
  
};

export default Footer;