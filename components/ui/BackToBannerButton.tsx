'use client'

import { ArrowUpIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function BackToBannerButton() {
  return (
    <Button
      variant="ghost"
      aria-label="Voltar ao topo"
      className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-white/80 backdrop-blur-md shadow-xl border border-gray-200 hover:bg-white hover:scale-105 transition-all duration-300 ease-in-out text-gray-800"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      <ArrowUpIcon className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1" />
    </Button>
  )
}
