'use client'

import { cn } from '@/lib/utils'
import Link from 'next/link'
import React from 'react'

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export function Text({ className, ...props }: TextProps) {
  return (
    <p
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  )
}

interface TextLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string
}

export function TextLink({ className, href, ...props }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        'underline underline-offset-4 hover:text-primary transition-colors',
        className
      )}
      {...props}
    />
  )
}

interface StrongProps extends React.HTMLAttributes<HTMLElement> {}

export function Strong({ className, ...props }: StrongProps) {
  return (
    <strong
      className={cn('font-semibold text-foreground', className)}
      {...props}
    />
  )
}
