import React from 'react'
import Image from 'next/image'
import { FaTiktok, FaWhatsapp } from 'react-icons/fa'
import {
  Facebook,
  Instagram,
  Linkedin,
  Twitter,
  Youtube,
  Phone,
  Mail,
  Globe,
  MapPin,
  Inbox
} from 'lucide-react'
import Link from 'next/link'

export default function Footer () {
  const currentYear = new Date().getFullYear()
  // const currentTime = new Date().toLocaleTimeString('pt-PT', {
  //   hour: '2-digit',
  //   minute: '2-digit'
  // })
  return (
    <>
      <section className='relative bg-gray-50 overflow-hidden'>
        <div className="relative z-10 px-4 sm:px-6 md:px-10 lg:px-40 py-8 md:py-10">
          <div className="max-w-7xl py-4 px-2 sm:px-4 text-gray-800 grid sm:grid-cols-2 gap-4 mx-auto">
            
            {/* Logo + Navegação + Redes sociais */}
            <div className="p-3" data-aos="fade-right" data-aos-duration="3000">
              <Image
                alt="Logo da Admar Homecare"
                src="/admar/logo.png"
                width={60}
                height={12}
                className='mb-2'
              />

              <div className="flex text-gray-500 uppercase text-sm gap-2 pt-2 flex-wrap" data-aos="fade-right" data-aos-duration="3000">
                <Link href="/" className="mr-2 hover:text-gray-900">Home</Link>
                <Link href="/site/about-us" className="mr-2 hover:text-gray-900">Sobre nós</Link>
                <Link href="/site/service" className="mr-2 hover:text-gray-900">Serviços</Link>
              </div>

              <div className="flex items-center gap-3 mt-4 text-gray-600 flex-wrap" data-aos="fade-right" data-aos-duration="3000">
                <Link href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#1877F2]">
                  <Facebook className="w-5 h-5" />
                </Link>
                <Link href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#E4405F]">
                  <Instagram className="w-5 h-5" />
                </Link>
                <Link href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="hover:text-black">
                  <FaTiktok className="w-5 h-5" />
                </Link>
                <Link href="https://wa.me/244912345678" target="_blank" rel="noopener noreferrer" className="hover:text-[#25D366]">
                  <FaWhatsapp className="w-5 h-5" />
                </Link>
                <Link href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#1DA1F2]">
                  <Twitter className="w-5 h-5" />
                </Link>
                <Link href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0077B5]">
                  <Linkedin className="w-5 h-5" />
                </Link>
                <Link href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#FF0000]">
                  <Youtube className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* Contacto + Newsletter */}
            <div className="p-3" data-aos="fade-left" data-aos-duration="3000">
              <h3 className="font-medium text-lg text-gray-900 mb-4">Contacto</h3>
              <div className="text-sm text-gray-700 space-y-1">

                {/* Linha combinada: Telefone, País, Cidade */}
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-1 group">
                    <Phone className="w-4 h-4 text-gray-600 group-hover:text-blue-500 transition-colors" />
                    <span>+244 912 345 678</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Globe className="w-4 h-4 text-gray-600" />
                    <span>Angola</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-gray-600" />
                    <span>Luanda</span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-gray-600" />
                  <span>Rua do xxxx, nº 123</span>
                </div>
                <div className="flex items-center gap-1">
                  <Inbox className="w-4 h-4 text-gray-600" />
                  <span>Caixa Postal 4567</span>
                </div>
                <div className="flex items-center gap-2 group">
                  <Mail className="w-4 h-4 text-gray-600 group-hover:text-blue-500 transition-colors" />
                  <span>info@admarhomecare.com</span>
                </div>
              </div>

              <h3 className="font-medium text-lg text-gray-900 mt-6 mb-4">
                Subscribe to our Newsletter
              </h3>
              <form className="mt-2">
                <input
                  className="border rounded w-full px-4 py-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  type="email"
                  placeholder="username@email.com"
                />
              </form>
            </div>
          </div>

          <div className="flex py-2 m-auto text-gray-800 text-sm flex-col items-center border-t max-w-screen-xl">
            <p>
              © Copyright {currentYear} ADMAR - Homecare. All Rights Reserved.
            </p>
            {/* <p className="text-[11px] text-gray-400">Hora atual: {currentTime}</p> */}
          </div>
        </div>
      </section>
    </>
  )
}