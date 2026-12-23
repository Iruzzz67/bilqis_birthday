import { Fragment } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { duration, ease, rise } from '../animation/motion-config'
import { cn } from '../../lib/cn'
import { HighlightedText } from './Highlight'

type Size = 'xl' | 'lg' | 'md'

const sizes: Record<Size, string> = {
  xl: 'text-display-xl',
  lg: 'text-display-lg',
  md: 'text-display-md',
}

interface HeadingProps {
  /** Heading dipecah per baris hanya untuk tata letak; digabung dengan spasi harus sama dengan heading aslinya. */
  lines: readonly string[]
  highlight?: string
  italicHighlight?: boolean
  size?: Size
  /** Paksa satu baris per kata kunci di semua lebar layar (dipakai Cover). Bawaan: baris dipaksa mulai tablet. */
  breakAlways?: boolean
  className?: string
}

/**
 * h1 halaman, dengan reveal sederhana: opasitas dan geser kecil (tanpa animasi per huruf).
 * Baris dipaksa mulai lebar tablet; di layar sempit teks mengalir dan diseimbangkan.
 * tabIndex -1 supaya AppShell bisa memindahkan fokus ke sini setelah berpindah halaman.
 */
export function Heading({ lines, highlight, italicHighlight, size = 'lg', breakAlways, className }: HeadingProps) {
  const reduce = useReducedMotion()

  return (
    <motion.h1
      tabIndex={-1}
      className={cn('font-display font-medium text-balance', sizes[size], className)}
      initial={{ opacity: 0, y: rise }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0.2 : duration.slow, delay: reduce ? 0 : 0.08, ease }}
    >
      {lines.map((line, i) => (
        <Fragment key={line}>
          <span className={breakAlways ? 'block' : 'md:block'}>
            <HighlightedText text={line} phrase={highlight} italic={italicHighlight} />
          </span>
          {i < lines.length - 1 ? ' ' : null}
        </Fragment>
      ))}
    </motion.h1>
  )
}
