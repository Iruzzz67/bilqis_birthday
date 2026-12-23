import type { Variants } from 'motion/react'

/**
 * Token animasi bersama (detik). Selaras dengan --motion-* dan --ease-editorial di tokens.css.
 * Aturan: hanya opasitas dan transform, tanpa kedipan, tanpa efek bercahaya.
 */
export const ease = [0.22, 1, 0.36, 1] as const

export const duration = {
  fast: 0.15,
  base: 0.3,
  slow: 0.5,
} as const

/** Jarak geser vertikal (px). Di mode reduced motion, MotionConfig mengabaikan transform ini. */
export const rise = 14

/** Transisi antar halaman: masuk 300ms, keluar 200ms. */
export const pageVariants: Variants = {
  initial: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0, transition: { duration: duration.base, ease } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2, ease } },
}
