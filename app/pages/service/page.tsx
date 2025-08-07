import { Suspense } from 'react'
import ServicePageClient from './ServicePageClient'

export default function Page() {
  return (
    <Suspense fallback={<div>Carregando serviços...</div>}>
      <ServicePageClient />
    </Suspense>
  )
}
