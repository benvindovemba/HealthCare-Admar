'use client'

import Appointment from '@/app/pages/appointment/AppointmentClient'
import { useEspecialistaFromURL } from '@/lib/hooks/useEspecialistaFromURL'

export default function AgendarPageClient() {
  const especialista = useEspecialistaFromURL('especialista')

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
