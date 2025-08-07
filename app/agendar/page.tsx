import { Suspense } from 'react'
import AgendarPageClient from './AgendarPageClient'

export default function Page() {
  return (
    <Suspense fallback={<div>Carregando agendamento...</div>}>
      <AgendarPageClient />
    </Suspense>
  )
}
