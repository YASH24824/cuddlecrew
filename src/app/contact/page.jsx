// app/contact/page.jsx
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const contactDetailsRef = useRef(null);
  const contactFormRef = useRef(null);
  const footerRef = useRef(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate form submission - Replace with actual API endpoint
    try {
      // Example API call - uncomment and replace with your actual endpoint
      // const response = await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData),
      // });
      // if (response.ok) {
      //   setSubmitStatus('success');
      //   setFormData({ name: '', email: '', subject: '', message: '' });
      // } else {
      //   setSubmitStatus('error');
      // }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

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

    const elements = [contactDetailsRef.current, contactFormRef.current, footerRef.current];
    elements.forEach((el) => {
      if (el) observer.observe(el);
    });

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

        .btn-primary:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn:hover:not(:disabled) {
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

        #contact-hero-banner {
          position: relative;
          padding: 120px 0;
          margin: 0 0 40px 0;
          border-radius: 0;
          background-image: url("/GetInTouch.webp");
          background-size: cover;
          background-position: center;
          z-index: 1;
        }

        #contact-hero-banner::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.5);
          z-index: -1;
        }

        #contact-hero-banner h1,
        #contact-hero-banner p {
          color: var(--pure-white);
        }

        #contact-hero-banner h1 {
          font-size: 4em;
          margin-bottom: 0.2em;
        }

        #contact-form-section {
          background-color: var(--soft-gray);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 30px;
          margin-top: 40px;
          text-align: left;
        }

        .contact-card {
          background: var(--pure-white);
          padding: 30px;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative;
          overflow: hidden;
          border: 2px solid var(--deep-blue);
        }

        .contact-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
        }

        .contact-card h3 {
          color: var(--cuddle-pink);
          margin-bottom: 15px;
        }

        .contact-card p {
          font-size: 1em;
          margin-bottom: 10px;
          display: flex;
          align-items: flex-start;
        }

        .contact-card i {
          color: var(--deep-blue);
          width: 20px;
          margin-right: 10px;
          margin-top: 5px;
          text-align: center;
        }

        .contact-card.highlight-campus {
          background-color: #dcefff;
          border: 2px solid var(--deep-blue);
        }

        .contact-card.coming-soon {
          opacity: 0.7;
        }

        .contact-card.coming-soon::after {
          content: "Coming Soon";
          position: absolute;
          top: 20px;
          right: -45px;
          background-color: var(--deep-blue);
          color: var(--pure-white);
          padding: 5px 40px;
          font-size: 0.9em;
          font-weight: 700;
          transform: rotate(45deg);
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
        }

        .map-container {
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
          height: 450px;
          margin-top: 40px;
        }

        .map-container iframe {
          border: 0;
          height: 100%;
          width: 100%;
        }

        .contact-form {
          max-width: 800px;
          margin: 40px auto 0;
          text-align: left;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 15px;
          border-radius: 10px;
          border: 1px solid #ddd;
          font-family: "Nunito", sans-serif;
          font-size: 1em;
          box-sizing: border-box;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--cuddle-pink);
          box-shadow: 0 0 0 3px rgba(232, 105, 98, 0.5);
        }

        .form-group textarea {
          resize: vertical;
          min-height: 150px;
        }

        .form-submit-btn {
          text-align: center;
        }

        .success-message {
          background-color: var(--happy-green);
          color: var(--deep-blue);
          padding: 15px;
          border-radius: 10px;
          margin-top: 20px;
          text-align: center;
          font-weight: 700;
        }

        .error-message {
          background-color: var(--cuddle-pink);
          color: var(--pure-white);
          padding: 15px;
          border-radius: 10px;
          margin-top: 20px;
          text-align: center;
          font-weight: 700;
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

        #contact-hero-banner .container > * {
          animation: fadeInUp 0.8s forwards cubic-bezier(0.25, 0.46, 0.45, 0.94);
          opacity: 0;
        }

        #contact-hero-banner h1 {
          animation-delay: 0.2s;
        }

        #contact-hero-banner p {
          animation-delay: 0.4s;
        }

        .contact-card,
        .map-container,
        .contact-form {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }

        .is-visible .contact-card,
        .is-visible .map-container,
        .is-visible .contact-form {
          opacity: 1;
          transform: translateY(0);
        }

        #contact-details.is-visible .contact-card:nth-child(1) {
          transition-delay: 0.1s;
        }

        #contact-details.is-visible .contact-card:nth-child(2) {
          transition-delay: 0.2s;
        }

        #contact-details.is-visible .contact-card:nth-child(3) {
          transition-delay: 0.3s;
        }

        #contact-details.is-visible .map-container {
          transition-delay: 0.4s;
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
          #contact-hero-banner h1 {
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
                <Link href="/gallery" className="nav-link">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="nav-link active">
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
        <section id="contact-hero-banner">
          <div className="container">
            <h1>Get In Touch</h1>
            <p>
              We're here to help! Reach out to us with any questions or to
              schedule a visit.
            </p>
          </div>
        </section>

        <section
          id="contact-details"
          className="anim-on-scroll"
          ref={contactDetailsRef}
        >
          <div className="container">
            <h2 className="section-title">Our Campuses</h2>
            <div className="contact-grid">
              <div className="contact-card">
                <h3>Ahmedabad Campus Office</h3>
                <p>
                  <i className="fas fa-map-marker-alt"></i>  A-1, Drive In
                  Tenaments, Thaltej Road, Ahmedabad, Ahmadabad City, Gujarat,
                  India, 380054
                </p>
                <p>
                <i className="fas fa-phone-alt text-deep-blue w-5 mr-2 mt-1 text-center scale-x-[-1]"></i>+91 9099 922 544
                </p>
                <p>
                  <i className="fas fa-envelope"></i>contact@cuddlecrew.com
                </p>
                <p>
                  <i className="fas fa-clock"></i>Mon to Fri - 8 am to 2.30 pm
                </p>
              </div>
              <div className="contact-card coming-soon highlight-campus">
                <h3>Gandhinagar Campus</h3>
                <p>
                  <i className="fas fa-map-marker-alt"></i>Coming Soon
                </p>
                <br />
                <h3>Mumbai Campus</h3>
                <p>
                  <i className="fas fa-map-marker-alt"></i>Coming Soon
                </p>
              </div>
            </div>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117443.33398939638!2d72.48292215352727!3d23.095490424078864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e86d5255374e3%3A0xf635548689a75169!2sCuddle%20Crew!5e0!3m2!1sen!2sin!4v1719556857147!5m2!1sen!2sin"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Cuddle Crew Location Map"
              ></iframe>
            </div>
          </div>
        </section>

        <section
          id="contact-form-section"
          className="anim-on-scroll"
          ref={contactFormRef}
        >
          <div className="container">
            <h2 className="section-title">Send Us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                />
              </div>
              <div className="form-group">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                ></textarea>
              </div>
              <div className="form-submit-btn">
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </div>
              {submitStatus === "success" && (
                <div className="success-message">
                  Thank you! Your message has been sent successfully.
                </div>
              )}
              {submitStatus === "error" && (
                <div className="error-message">
                  Oops! Something went wrong. Please try again later.
                </div>
              )}
            </form>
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