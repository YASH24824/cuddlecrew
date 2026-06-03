// app/admission/page.jsx
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";


export default function AdmissionPage() {
  const [isParentMember, setIsParentMember] = useState("no");
  const [formData, setFormData] = useState({
    childFirstName: "",
    childLastName: "",
    childDob: "",
    siblingName: "",
    siblingGrade: "",
    siblingSchool: "",
    fatherName: "",
    motherName: "",
    mobile: "",
    email: "",
    program: "",
    terms: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const footerRef = useRef(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleMemberToggle = (value) => {
    setIsParentMember(value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate form submission - Replace with actual API endpoint
    try {
      // Example API call - uncomment and replace with your actual endpoint
      // const response = await fetch('/api/admission', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ ...formData, isParentMember }),
      // });
      // if (response.ok) {
      //   setSubmitStatus('success');
      //   setFormData({
      //     childFirstName: "", childLastName: "", childDob: "", siblingName: "",
      //     siblingGrade: "", siblingSchool: "", fatherName: "", motherName: "",
      //     mobile: "", email: "", program: "", terms: false,
      //   });
      //   setIsParentMember("no");
      // } else {
      //   setSubmitStatus('error');
      // }

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitStatus("success");
      setFormData({
        childFirstName: "",
        childLastName: "",
        childDob: "",
        siblingName: "",
        siblingGrade: "",
        siblingSchool: "",
        fatherName: "",
        motherName: "",
        mobile: "",
        email: "",
        program: "",
        terms: false,
      });
      setIsParentMember("no");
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

  // Mobile menu logic - separate useEffect for event listeners
  useEffect(() => {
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
          max-width: 1200px;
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
          transform: translateY(-2px);
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.25);
        }

        .nav-link.nav-apply-btn.active {
          background-color: var(--deep-blue);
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

        main {
          padding: 40px 0;
        }

        .admission-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 40px;
          align-items: flex-start;
        }

        .info-panel {
          background-color: var(--sky-blue);
          padding: 30px;
          border-radius: 15px;
          position: sticky;
          top: 120px;
          animation: slideInFromLeft 0.8s 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          opacity: 0;
        }

        .info-panel h1 {
          font-size: 2.8em;
          line-height: 1.2;
        }

        .info-panel .feature-list {
          list-style: none;
          padding: 0;
          margin: 25px 0;
        }

        .info-panel .feature-list li {
          padding-left: 30px;
          position: relative;
          margin-bottom: 15px;
          font-size: 1.1em;
        }

.info-panel .feature-list li::before {
  content: "✓";
  color: var(--deep-blue);
  position: absolute;
  left: 0;
  top: 2px;
  font-size: 1.2em;
  font-weight: bold;
}
        .form-panel {
          background-color: var(--pure-white);
          padding: 40px;
          border-radius: 15px;
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
          animation: slideInFromRight 0.8s 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards;
          opacity: 0;
        }

        @keyframes slideInFromLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInFromRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .form-group {
          margin-bottom: 25px;
        }

        .form-group label {
          display: block;
          font-weight: 600;
          margin-bottom: 8px;
          font-size: 0.95em;
        }

        .form-row {
          display: flex;
          gap: 20px;
        }

        .form-row .form-group {
          width: 100%;
        }

        .form-group input,
        .form-group select {
          width: 100%;
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #ddd;
          font-family: "Nunito", sans-serif;
          font-size: 1em;
          box-sizing: border-box;
          transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group select:focus {
          outline: none;
          border-color: var(--cuddle-pink);
          box-shadow: 0 0 0 3px rgba(232, 105, 98, 0.5);
        }

        .form-group small {
          font-size: 0.8em;
          color: #777;
          margin-top: 5px;
          display: block;
        }

        .toggle-buttons {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .toggle-btn {
          background: none;
          border: 1px solid var(--deep-blue);
          color: var(--deep-blue);
          padding: 10px 20px;
          border-radius: 20px;
          cursor: pointer;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .toggle-btn.active {
          background-color: var(--deep-blue);
          color: var(--pure-white);
        }

        .checkbox-group {
          display: flex;
          align-items: center;
        }

        .checkbox-group input {
          width: auto;
          margin-right: 10px;
        }

        .checkbox-group label {
          margin-bottom: 0;
          font-weight: normal;
        }

        .checkbox-group label a {
          color: var(--deep-blue);
          text-decoration: underline;
        }

        .submit-btn-container {
          text-align: center;
          margin-top: 30px;
        }

        .submit-btn {
          display: inline-block;
          padding: 15px 40px;
          border-radius: 30px;
          font-weight: 700;
          font-size: 1.1em;
          transition: all 0.3s ease;
          cursor: pointer;
          border: none;
          box-shadow: 0 5px 10px rgba(0, 0, 0, 0.1);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          background-color: var(--cuddle-pink);
          color: var(--pure-white);
        }

        .submit-btn:hover:not(:disabled) {
          background-color: var(--deep-blue);
          transform: translateY(-2px);
          box-shadow: 0 8px 15px rgba(0, 0, 0, 0.15);
        }

        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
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

        .anim-on-scroll {
          opacity: 0;
          transform: translateY(40px);
          transition: opacity 0.8s ease-out, transform 0.8s ease-out;
        }

        .anim-on-scroll.is-visible {
          opacity: 1;
          transform: none;
        }

        @media (max-width: 992px) {
          .admission-grid {
            grid-template-columns: 1fr;
          }
          .info-panel {
            position: static;
            margin-bottom: 40px;
          }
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
            width: 100%;
            text-align: center;
          }
          .nav-links a {
            color: var(--pure-white);
            font-size: 1.2em;
          }
          .form-row {
            flex-direction: column;
            gap: 0;
          }
          .form-panel,
          .info-panel {
            padding: 25px;
          }
          .info-panel h1 {
            font-size: 2.2em;
          }
          .footer-grid {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .footer-bottom {
            justify-content: center;
            text-align: center;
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
                <Link href="/admission" className="nav-link nav-apply-btn active">
                  Apply for Admission
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        <div className="container">
          <div className="admission-grid">
       <div className="info-panel">
  <h1>Join the Cuddle Crew Family!</h1>
  <p>
    We are currently accepting applications for the Academic Year
    2025-26. Fill out the form to begin your journey with us.
  </p>
  <ul className="feature-list">
    <li>A 1:1 session with our admissions counselor</li>
    <li>A personalized school tour of our learning spaces</li>
    <li>An opportunity for you to ask any questions</li>
  </ul>
</div>

            <div className="form-panel">
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>
                    Are you a current or a former member of the Cuddle Crew
                    parent community?*
                  </label>
                  <div className="toggle-buttons">
                    <button
                      type="button"
                      className={`toggle-btn ${
                        isParentMember === "yes" ? "active" : ""
                      }`}
                      onClick={() => handleMemberToggle("yes")}
                    >
                      Yes
                    </button>
                    <button
                      type="button"
                      className={`toggle-btn ${
                        isParentMember === "no" ? "active" : ""
                      }`}
                      onClick={() => handleMemberToggle("no")}
                    >
                      No
                    </button>
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="childFirstName">Child's first name*</label>
                    <input
                      type="text"
                      id="childFirstName"
                      name="childFirstName"
                      placeholder="Your child's first name"
                      required
                      value={formData.childFirstName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="childLastName">Child's last name*</label>
                    <input
                      type="text"
                      id="childLastName"
                      name="childLastName"
                      placeholder="Your family name"
                      required
                      value={formData.childLastName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="childDob">Child's date of birth*</label>
                  <input
                    type="date"
                    id="childDob"
                    name="childDob"
                    required
                    value={formData.childDob}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="siblingName">Sibling's name</label>
                  <input
                    type="text"
                    id="siblingName"
                    name="siblingName"
                    placeholder="Sibling's full name"
                    value={formData.siblingName}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="siblingGrade">Sibling's current grade</label>
                    <input
                      type="text"
                      id="siblingGrade"
                      name="siblingGrade"
                      placeholder="Sibling's current grade"
                      value={formData.siblingGrade}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="siblingSchool">
                      Sibling's current school
                    </label>
                    <input
                      type="text"
                      id="siblingSchool"
                      name="siblingSchool"
                      placeholder="Sibling's current school"
                      value={formData.siblingSchool}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="fatherName">Father's name*</label>
                    <input
                      type="text"
                      id="fatherName"
                      name="fatherName"
                      placeholder="Father's Name"
                      required
                      value={formData.fatherName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="motherName">Mother's name*</label>
                    <input
                      type="text"
                      id="motherName"
                      name="motherName"
                      placeholder="Mother's Name"
                      required
                      value={formData.motherName}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="mobile">Mobile no*</label>
                    <input
                      type="tel"
                      id="mobile"
                      name="mobile"
                      placeholder="Your mobile number"
                      required
                      value={formData.mobile}
                      onChange={handleChange}
                    />
                    <small>
                      We will use this mobile number for regular communication.
                    </small>
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email*</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Your email address"
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                    <small>
                      We will use this email-id for regular communication.
                    </small>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="program">Select program*</label>
                  <select
                    id="program"
                    name="program"
                    required
                    value={formData.program}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Choose an option
                    </option>
                    <option value="kindergarten">Kindergarten</option>
                    <option value="pre-k">Pre-K</option>
                    <option value="play-group">Play Group</option>
                    <option value="parent-toddler">Parent & Toddler</option>
                  </select>
                </div>

                <div className="form-group checkbox-group">
                  <input
                    type="checkbox"
                    id="terms"
                    name="terms"
                    required
                    checked={formData.terms}
                    onChange={handleChange}
                  />
                  <label htmlFor="terms">
                    I have read all the{" "}
                    <Link href="/terms-and-conditions">terms & conditions</Link>{" "}
                    and I agree.
                  </label>
                </div>

                <div className="submit-btn-container">
                  <button
                    type="submit"
                    className="submit-btn"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit Application"}
                  </button>
                </div>

                {submitStatus === "success" && (
                  <div className="success-message">
                    Thank you! Your application has been submitted successfully.
                    Our admissions team will contact you soon.
                  </div>
                )}
                {submitStatus === "error" && (
                  <div className="error-message">
                    Oops! Something went wrong. Please try again later.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </main>

      <footer ref={footerRef}>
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