'use client'

import { cn } from '@/lib/utils'
import React from 'react'

interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * Componente para agrupar elementos de formulário (label + input, etc.)
 */
export function Field({ className, ...props }: FieldProps) {
  return (
    <div className={cn('grid gap-2', className)} {...props} />
  )
}
