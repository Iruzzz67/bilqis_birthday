import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface PageFrameProps {
  children: ReactNode
  /** start: isi menempel di atas. between: blok atas dan bawah dipisah sejauh tinggi layar (Cover, Finale). */
  align?: 'start' | 'between'
  className?: string
}

/** Pembungkus isi halaman di atas grid 4/8/12 kolom. Halaman menentukan sendiri posisi kolomnya. */
export function PageFrame({ children, align = 'start', className }: PageFrameProps) {
  return (
    <div
      className={cn(
        'page-grid flex-1 py-12 md:py-20',
        // Cover dan Finale dirancang satu layar: di layar lebar tapi pendek (laptop), padding vertikal dipadatkan.
        align === 'between'
          ? 'content-between [@media(min-width:768px)_and_(max-height:860px)]:py-8'
          : 'content-start',
        className,
      )}
    >
      {children}
    </div>
  )
}
