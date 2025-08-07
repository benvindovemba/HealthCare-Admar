'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import DoctorModal from '@/components/DoctorModal'
import DoctorCard from '@/components/DoctorCard'

type Doctor = {
  id: string
  name: string
  qualifications: string
  specialty: string
  experienceYears: number
  drivingLicenseNumber: string
  skills: string
  languages: string
  email: string
  phone: string
  photo?: string
}

const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dra. Adelina Martins',
    qualifications: 'Médica Especialista em Geriatria, Universidade Agostinho Neto',
    specialty: 'Geriatria',
    experienceYears: 12,
    drivingLicenseNumber: 'DL9234567AO',
    skills: 'Cuidados paliativos, gestão de medicamentos, apoio familiar',
    languages: 'Português, Inglês',
    email: 'adelina@clinica.com',
    phone: '+244 923 000 111',
    photo: '/admar/4.png',
  },
  {
    id: '2',
    name: 'Dra. Angela António',
    qualifications: 'Mestre em Neurologia, Universidade de Coimbra',
    specialty: 'Neurologia',
    experienceYears: 8,
    drivingLicenseNumber: 'DL9345678AO',
    skills: 'Diagnóstico de Alzheimer, reabilitação neurológica',
    languages: 'Português, Espanhol',
    email: 'angela@clinica.com',
    phone: '+244 924 111 222',
    photo: '/admar/4.png',
  },
  {
    id: '3',
    name: 'Dra. Ana Paula',
    qualifications: 'Doutora em Cardiologia, Universidade de Lisboa',
    specialty: 'Cardiologia',
    experienceYears: 15,
    drivingLicenseNumber: 'DL9456789AO',
    skills: 'ECG, avaliação de risco cardíaco, reabilitação pós-infarto',
    languages: 'Português, Francês',
    email: 'ana@clinica.com',
    phone: '+244 925 222 333',
    photo: '/admar/4.png',
  },
]

export default function DoctorPage() {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null)

  return (
    <section className="relative py-15 px-4 sm:px-8 lg:px-16 bg-gray-50 overflow-hidden">
      <div className="relative z-10 px-4 sm:px-6 md:px-10 lg:px-40 py-16 md:py-20 max-w-screen-xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 tracking-tight leading-tight">
            Nossa Equipa Médica
          </h1>
          <p className="mt-4 text-gray-600 text-base sm:text-lg">
            Conheça os profissionais que garantem excelência nos cuidados prestados.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {doctors.map((doctor) => (
            <DoctorCard
              key={doctor.id}
              doctor={doctor}
              onClick={() => setSelectedDoctor(doctor)}
            />
          ))}
        </div>

        <AnimatePresence>
          {selectedDoctor && (
            <DoctorModal doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
