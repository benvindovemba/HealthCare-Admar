'use client'

import { cn } from '@/lib/utils'
import React, { ElementType, HTMLAttributes } from 'react'

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  nivel?: 1 | 2 | 3 | 4 | 5 | 6
}

/**
 * Componente reutilizável de título com suporte a h1–h6
 */
export function Heading({ nivel = 2, className, ...props }: HeadingProps) {
  const Tag = `h${nivel}` as ElementType

  return (
    <Tag
      className={cn(
        'scroll-m-20 text-2xl font-semibold tracking-tight',
        className
      )}
      {...props}
    />
  )
}
