'use client'

import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

import Hero from '../sections/Hero'
import About from '../sections/About'
import Treatments from '../sections/Treatments'
import Testimonials from '../sections/Testimonials'
import Gallery from '../sections/Gallery'
import Appointment from '../sections/Appointment'
import Contact from '../sections/Contact'

import { FloatingWhatsApp } from 'react-floating-whatsapp'
export default function Home() {
  return (
    <main>

      <Navbar />

      <Hero />

      <About />

      <Treatments />

      <Testimonials />

      <Gallery />

      <Appointment />

      <Contact />

      <Footer />

      <FloatingWhatsApp
        phoneNumber="9490204313"
        accountName="Sanjeevani Homeo Clinic"
      />

    </main>
  )}