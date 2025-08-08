'use client'

import { useEffect, useRef, useState } from 'react'
import { Service } from '@/types/service'
import { services } from '@/lib/services'
import { ServiceCard } from '@/components/ServiceCard'
import { ServiceModal } from '@/components/ServiceModal'
import { useEspecialistaFromURL } from '@/lib/hooks/useEspecialistaFromURL'

export default function ServicePage() {
  const especialidadeParam = useEspecialistaFromURL('especialista')
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [filter, setFilter] = useState<string>('Todos')
  const [showAll, setShowAll] = useState(false)

  // Referência para rolar até a seção
  const sectionRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (especialidadeParam) {
      setFilter(decodeURIComponent(especialidadeParam))

      // Faz scroll suave até a seção
      setTimeout(() => {
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 200)
    } else {
      setFilter('Todos')
    }
  }, [especialidadeParam])

  const filteredServices =
    filter === 'Todos'
      ? services
      : services.filter(
          (s) => s.specialty.toLowerCase() === filter.toLowerCase()
        )

  const servicesToShow = showAll ? filteredServices : filteredServices.slice(0, 3)

  return (
    <section
      id="nossos-servicos"
      ref={sectionRef}
      className="relative py-24 px-4 sm:px-8 lg:px-16 bg-gray-50 overflow-hidden"
    >
      <div className="text-center max-w-4xl mx-auto mb-16">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 tracking-tight leading-tight">
          Nossos Serviços
        </h1>
        <p className="mt-4 text-gray-600 text-base sm:text-lg">
          {filter !== 'Todos' ? (
            <>Exibindo serviços da especialidade <strong>{filter}</strong>.</>
          ) : (
            <>Na <strong>ADMAR</strong>, cuidamos de cada detalhe para garantir o bem-estar dos nossos utentes. Descubra os serviços personalizados que oferecemos.</>
          )}
        </p>
      </div>

      {filteredServices.length === 0 ? (
        <div className="text-center text-gray-500 text-lg">
          Nenhum serviço encontrado para <strong>{filter}</strong>.
        </div>
      ) : (
        <>
          <div
            className={`grid gap-10 ${
              servicesToShow.length === 1
                ? 'grid-cols-1 justify-center'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            }`}
          >
            {servicesToShow.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onSelect={setSelectedService}
              />
            ))}
          </div>

          {filteredServices.length > 3 && (
            <div className="text-center mt-10">
              <button
                onClick={() => setShowAll(!showAll)}
                className="group inline-flex items-center justify-center gap-2 bg-blue-0 hover:bg-blue-0 text-blue-700 px-6 py-3 text-sm sm:text-base font-semibold shadow-md hover:shadow-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <span>{showAll ? 'Ver menos' : 'Ver mais'}</span>
                <svg
                  className={`w-4 h-4 transform transition-transform duration-300 ${
                    showAll ? '-rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </div>
          )}
        </>
      )}

      {selectedService && (
        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </section>
  )
}
