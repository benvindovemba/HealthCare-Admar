'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { getIconForSpecialty } from '@/lib/getIconForSpecialty'
import { Service } from '@/types/service'

interface Props {
  service: Service
  onSelect: (service: Service) => void
}

export function ServiceCard({ service, onSelect }: Props) {
  const Icon = getIconForSpecialty(service.specialty)
  const pathname = usePathname()
  const isServicePage = pathname === '/pages/service'

  return (
    <div
      className="bg-white rounded-3xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col items-center text-center border border-gray-200"
    >
      {/* Imagem */}
      <div className="w-full h-[180px] relative overflow-hidden border-2 border-blue-100 shadow rounded-2xl mb-4 bg-white">
        <Image
          src={service.photo || '/admar/4.png'}
          alt={`Imagem representando o serviço de ${service.name}`}
          fill
          className="object-cover"
          loading="lazy"
        />
      </div>

      {/* Título */}
      <h3 className="text-xl sm:text-2xl font-bold text-blue-900 mb-2">
        {service.name}
      </h3>

      {/* Especialidade com ícone */}
      <p className="text-gray-600 text-sm sm:text-base font-medium flex items-center justify-center gap-2 mb-4">
        <Icon className="w-5 h-5 text-blue-600" />
        {service.specialty}
      </p>

      {/* Botão */}
      {isServicePage ? (
        // Se estiver na página de serviços → abre modal
        <button
          onClick={() => onSelect(service)}
          className="mt-auto bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2 rounded-full transition-all w-full max-w-[220px]"
        >
          Ver Detalhes
        </button>
      ) : (
        // Se estiver fora da página de serviços → link com filtro
        <Link
          href={`/pages/service?especialista=${encodeURIComponent(service.specialty)}#nossos-servicos`}
          className="mt-auto bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2 rounded-full transition-all w-full max-w-[220px] text-center"
        >
          Ver Detalhes
        </Link>
      )}
    </div>
  )
}
