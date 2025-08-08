'use client'

import Appointment from '@/app/pages/appointment/AppointmentClient'
import { useEspecialistaFromURL } from '@/lib/hooks/useEspecialistaFromURL'

export default function AppointmentSection() {
    const especialista = useEspecialistaFromURL('especialista')


  return (
    <section className="mt-24 gap-10">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 mb-2 tracking-tight text-center">
        Agendar Consulta
      </h2>
      {especialista && (
        <p className="text-center text-muted-foreground mt-2">
          Serviço selecionado: <strong>{especialista}</strong>
        </p>
      )}
      <div className="mt-10">
        <Appointment />
      </div>
    </section>
  )
}
