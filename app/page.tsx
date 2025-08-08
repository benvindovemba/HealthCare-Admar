'use client'

import { Suspense, useEffect } from "react";
import AOS from 'aos'
import 'aos/dist/aos.css'

import Header from "./_components/Header";
import Banner from "./_components/Banner";
import SobreResumo from "./pages/about-us/resumo/page";
import ServicePage from "./pages/service/ServicePageClient";
import Testimonials from "./pages/testimonials/page";
import Gallery from "./pages/gallery/page";
import Footer from "./_components/Footer";
import AdminPanel from "./admin/page";
import AppointmentSection from "./_components/AppointmentSection";


export default function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
    })
  }, [])

  return ( 
    <>
      <Header />
      <Banner />
      <SobreResumo />

      <Suspense fallback={<div>Carregando serviços...</div>}>
        <ServicePage />
      </Suspense>

      <Testimonials />
      <Gallery />

      <div id="agendamento">
      <Suspense fallback={null}>
        <AppointmentSection />
      </Suspense>
      </div>
      
      <Footer />
    </>
  )
}
