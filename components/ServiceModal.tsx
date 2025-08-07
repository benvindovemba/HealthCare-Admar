'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { CircleCheck, X } from 'lucide-react'
import { getIconForSpecialty } from '@/lib/getIconForSpecialty'
import { Service } from '@/types/service'

interface Props {
  service: Service
  onClose: () => void
}

export function ServiceModal({ service, onClose }: Props) {
  const Icon = getIconForSpecialty(service.specialty)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.3 }}
        className="relative bg-white w-full max-w-3xl rounded-3xl shadow-xl p-8 space-y-6"
      >
        {/* Botão Fechar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition"
          aria-label="Fechar detalhes do serviço"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header do Modal */}
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="w-[140px] h-[140px] relative rounded-full overflow-hidden border-2 border-blue-100 shadow">
            <Image
              src={service.photo || '/admar/4.png'}
              alt={`Imagem do serviço ${service.name}`}
              fill
              className="object-cover"
              loading="lazy"
            />
          </div>
          <div className="text-center sm:text-left">
            <h2 className="text-2xl font-bold text-blue-800">{service.name}</h2>
            <p className="text-gray-600 text-sm flex items-center justify-center sm:justify-start gap-2 mt-2">
              <Icon className="w-5 h-5 text-blue-600" />
              {service.specialty}
            </p>
          </div>
        </div>

        {/* Conteúdo */}
        <div className="text-gray-700 space-y-4 text-base leading-relaxed">
          <div>
            <h3 className="text-lg font-semibold text-blue-800 mb-1">Descrição</h3>
            <p>{service.description}</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-blue-800 mb-2">Inclui</h3>
            <ul className="space-y-2">
              {service.include.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                  <CircleCheck className="w-4 h-4 mt-1 text-green-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Botão Agendar */}
        <div className="pt-4 text-right">
          <a
            href={`/agendar?especialista=${encodeURIComponent(service.specialty)}`}
            className="inline-block bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-6 py-2 rounded-full shadow transition-all"
          >
            Agendar Consulta
          </a>
        </div>
      </motion.div>
    </div>
  )
}
