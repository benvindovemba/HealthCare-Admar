'use client'


import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Doctor } from '@/lib/doctors'

interface Props {
  doctor: Doctor
  onClick: () => void
}

export default function DoctorCard({ doctor, onClick }: Props) {
  return (
    <article
      className="group bg-white rounded-2xl border border-gray-100 shadow transition-transform duration-300 transform hover:scale-105 hover:shadow-xl hover:-translate-y-1 p-6 flex flex-col items-center text-center space-y-4"
    >
      <Image
        src={doctor.photo || '/admar/4.png'}
        alt={`Foto de ${doctor.name}`}
        width={120}
        height={120}
        className="rounded-full border-[3px] border-blue-100 shadow-md object-cover transition-all duration-300 group-hover:scale-110"
      />
      <h3 className="text-xl font-semibold text-gray-800">{doctor.name}</h3>
      <p className="text-sm text-gray-600">{doctor.specialty}</p>
      <Button
        onClick={onClick}
        className="text-base bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-400 focus:outline-none transition-all font-semibold w-full max-w-[220px] flex items-center justify-center gap-2 mx-auto group"
      >
        Ver Detalhes
        <svg
          className="w-4 h-4 transform transition-transform duration-300 group-hover:-translate-x-1"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12H3m6-6l-6 6 6 6" />
        </svg>
      </Button>
    </article>
  )
}
