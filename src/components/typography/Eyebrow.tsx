import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface EyebrowProps {
  children: ReactNode
  /** violet untuk latar terang, yellow untuk latar violet. */
  tone?: 'violet' | 'yellow'
  className?: string
}

/** Label kecil kapital di atas heading, sesuai gaya editorial di master prompt. */
export function Eyebrow({ children, tone = 'violet', className }: EyebrowProps) {
  return <p className={cn('text-label uppercase', tone === 'yellow' ? 'text-yellow' : 'text-violet', className)}>{children}</p>
}
