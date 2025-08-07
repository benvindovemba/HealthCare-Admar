'use client'

import Appointment from '@/app/pages/appointment/AppointmentClient'
import { useSearchParams } from 'next/navigation'

export default function AgendarPageClient () {
  const searchParams = useSearchParams()
  const especialista = searchParams.get('especialista')

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mt-24">Agendar Consulta</h1>
      {especialista && (
        <p className="text-center text-gray-600 mt-2">
          Serviço selecionado: <strong>{especialista}</strong>
        </p>
      )}
      <div className="mt-10">
        <Appointment />
      </div>
    </div>
  )
}
