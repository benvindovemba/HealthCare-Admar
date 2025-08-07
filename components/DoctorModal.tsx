'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import {
  GraduationCap,
  Briefcase,
  Settings2,
  Languages,
  CreditCard,
  MailIcon,
  PhoneIcon,
} from 'lucide-react'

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

export default function DoctorModal({
  doctor,
  onClose,
}: {
  doctor: Doctor
  onClose: () => void
}) {
  return (
    <motion.div
      className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg relative"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        role="dialog"
        aria-modal="true"
      >
        <Button
          onClick={onClose}
          aria-label="Fechar"
          className="absolute top-4 right-4 text-gray-400 hover:text-red-600 text-2xl"
        >
          &times;
        </Button>

        <div className="flex items-center gap-6">
          <div className="w-[150px] h-[150px] relative rounded-full overflow-hidden border-2 border-blue-100 shadow-lg">
            <Image
              src={doctor.photo || '/admar/4.png'}
              alt={`Foto de ${doctor.name}`}
              fill
              className="object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">{doctor.name}</h2>
            <p className="text-gray-600">{doctor.specialty}</p>
          </div>
        </div>

        <div className="mt-6 space-y-3 text-gray-700 text-sm">
          <p className="flex items-start gap-2">
            <Briefcase className="w-4 h-4 text-blue-700 mt-1" />
            <span><strong>Experiência:</strong> {doctor.experienceYears} anos</span>
          </p>
          <p className="flex items-start gap-2">
            <GraduationCap className="w-4 h-4 text-blue-700 mt-1" />
            <span><strong>Qualificações:</strong> {doctor.qualifications}</span>
          </p>
          <p className="flex items-start gap-2">
            <Settings2 className="w-4 h-4 text-blue-700 mt-1" />
            <span><strong>Habilidades:</strong> {doctor.skills}</span>
          </p>
          <p className="flex items-start gap-2">
            <Languages className="w-4 h-4 text-blue-700 mt-1" />
            <span><strong>Idiomas:</strong> {doctor.languages}</span>
          </p>
          <p className="flex items-start gap-2">
            <CreditCard className="w-4 h-4 text-blue-700 mt-1" />
            <span><strong>Carta de Condução:</strong> {doctor.drivingLicenseNumber}</span>
          </p>
          <p className="flex items-start gap-2">
            <MailIcon className="w-4 h-4 text-blue-700 mt-1" />
            <span>{doctor.email}</span>
          </p>
          <p className="flex items-start gap-2">
            <PhoneIcon className="w-4 h-4 text-blue-700 mt-1" />
            <span>{doctor.phone}</span>
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}
