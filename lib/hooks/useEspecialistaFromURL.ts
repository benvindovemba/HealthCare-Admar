'use client'

import { useEffect, useState } from 'react'

export function useEspecialistaFromURL(paramName: string) {
  const [value, setValue] = useState<string | null>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      const paramValue = params.get(paramName)
      setValue(paramValue)
    }
  }, [paramName])

  return value
}
