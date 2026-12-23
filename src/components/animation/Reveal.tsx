import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { duration, ease, rise } from './motion-config'

interface RevealProps {
  children: ReactNode
  /** Jeda sebelum mulai (detik). Diabaikan di mode reduced motion. */
  delay?: number
  /** true: animasi berjalan saat elemen masuk layar (sekali). false: saat tampil. */
  inView?: boolean
  className?: string
}

/**
 * Munculkan konten dengan fade dan geser kecil. Dipakai hemat: heading, surat, pesan utama, daftar harapan.
 * Di mode reduced motion: hanya fade singkat tanpa jeda dan tanpa pergeseran, dan konten tetap terbaca penuh.
 */
export function Reveal({ children, delay = 0, inView = false, className }: RevealProps) {
  const reduce = useReducedMotion()
  const transition = {
    duration: reduce ? 0.2 : duration.slow,
    delay: reduce ? 0 : delay,
    ease,
  }
  const hidden = { opacity: 0, y: rise }
  const shown = { opacity: 1, y: 0 }

  if (inView) {
    return (
      <motion.div
        className={className}
        initial={hidden}
        whileInView={shown}
        viewport={{ once: true }}
        transition={transition}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <motion.div className={className} initial={hidden} animate={shown} transition={transition}>
      {children}
    </motion.div>
  )
}
