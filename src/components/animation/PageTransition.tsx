import { AnimatePresence, motion } from 'motion/react'
import { useLocation, useOutlet } from 'react-router'
import { normalizePath } from '../../config/pages'
import { pageVariants } from './motion-config'

interface PageTransitionProps {
  /** Dipanggil setelah halaman lama selesai keluar (sebelum halaman baru masuk). */
  onExitComplete: () => void
}

/**
 * Transisi antar rute: halaman lama pudar keluar, lalu halaman baru pudar masuk (mode "wait").
 * useOutlet menyimpan elemen halaman lama selama animasi keluar berjalan.
 */
export function PageTransition({ onExitComplete }: PageTransitionProps) {
  const { pathname } = useLocation()
  const outlet = useOutlet()

  return (
    <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
      <motion.div
        key={normalizePath(pathname)}
        variants={pageVariants}
        initial="initial"
        animate="enter"
        exit="exit"
        className="flex flex-1 flex-col"
      >
        {outlet}
      </motion.div>
    </AnimatePresence>
  )
}
