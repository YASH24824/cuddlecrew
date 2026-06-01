'use client'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function PrivacyPolicyPage() {
  return (
    <main>
      <Navbar />
      <div className="pt-32 pb-20 bg-pure-white min-h-screen">
        <div className="container max-w-[900px] mx-auto px-5">
          <h1 className="text-3xl md:text-4xl text-deep-blue mb-8 text-center">Privacy Policy</h1>
          <div className="prose max-w-none">
            <p className="text-text-dark mb-4">Last updated: {new Date().getFullYear()}</p>
            
            <h2 className="text-2xl text-deep-blue mt-8 mb-4">Information We Collect</h2>
            <p className="text-text-dark mb-4">We collect information you provide directly to us, such as when you fill out admission forms, contact us, or communicate with us. This may include:</p>
            <ul className="list-disc pl-6 mb-6 text-text-dark">
              <li>Child's name and date of birth</li>
              <li>Parent/guardian contact information</li>
              <li>Email addresses and phone numbers</li>
              <li>Any other information you choose to provide</li>
            </ul>
            
            <h2 className="text-2xl text-deep-blue mt-8 mb-4">How We Use Your Information</h2>
            <p className="text-text-dark mb-4">We use the information we collect to:</p>
            <ul className="list-disc pl-6 mb-6 text-text-dark">
              <li>Process admission applications</li>
              <li>Communicate with you about our programs</li>
              <li>Send important updates and announcements</li>
              <li>Improve our services and website experience</li>
            </ul>
            
            <h2 className="text-2xl text-deep-blue mt-8 mb-4">Information Sharing</h2>
            <p className="text-text-dark mb-4">We do not share your personal information with third parties except as necessary to provide our services, comply with the law, or protect our rights.</p>
            
            <h2 className="text-2xl text-deep-blue mt-8 mb-4">Data Security</h2>
            <p className="text-text-dark mb-4">We implement reasonable security measures to protect your personal information from unauthorized access or disclosure.</p>
            
            <h2 className="text-2xl text-deep-blue mt-8 mb-4">Contact Us</h2>
            <p className="text-text-dark mb-4">If you have any questions about this Privacy Policy, please contact us at: <a href="mailto:privacy@cuddlecrew.com" className="text-cuddle-pink hover:underline">privacy@cuddlecrew.com</a></p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}