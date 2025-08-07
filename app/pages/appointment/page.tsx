import { Suspense } from 'react'
import AppointmentClient from './AppointmentClient'

export default function AppointmentPage() {
  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <AppointmentClient />
    </Suspense>
  )
}
