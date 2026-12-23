import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Link, useNavigate } from 'react-router'
import { duration, ease } from '../animation/motion-config'
import { pages } from '../../config/pages'
import { usePageNavigation } from '../../hooks/usePageNavigation'
import { cn } from '../../lib/cn'

const linkBase =
  'inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-label uppercase transition-opacity duration-150 hover:opacity-70'

/** Navigasi bawah: Previous, indikator enam halaman, Next. Panah kiri/kanan di keyboard juga berpindah halaman. */
export function PageNav() {
  const { index, total, prev, next } = usePageNavigation()
  const navigate = useNavigate()

  // Posisi terkini dibaca lewat ref yang ikut diperbarui saat tombol ditekan, bukan dari closure render.
  // Tanpa ini, dua tekanan panah yang cepat (sebelum React render ulang) sama-sama dihitung dari halaman lama.
  const indexRef = useRef(index)
  indexRef.current = index

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

      // Jangan rebut panah dari kontrol yang memakainya (mis. slider volume, kolom teks).
      const target = event.target as HTMLElement | null
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return

      const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
      if (step === 0) return
      const destination = pages[indexRef.current + step]
      if (!destination) return

      indexRef.current += step
      navigate(destination.path)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [navigate])

  return (
    <nav aria-label="Navigasi halaman" className="border-t border-current/20">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-[var(--page-margin)] py-2 text-violet [.on-violet_&]:text-ivory">
        {prev ? (
          <Link to={prev.path} rel="prev" aria-label="Previous page" className={cn(linkBase)}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Previous</span>
          </Link>
        ) : (
          <span className="min-w-11 sm:min-w-28" aria-hidden="true" />
        )}

        <ol className="flex max-w-sm flex-1 items-center gap-2">
          {pages.map((page, i) => {
            const active = i === index
            return (
              <li key={page.id} className="flex-1">
                <Link
                  to={page.path}
                  aria-label={`${page.label}, halaman ${i + 1} dari ${total}`}
                  aria-current={active ? 'page' : undefined}
                  className="group relative flex h-11 items-center"
                >
                  <span
                    className={cn(
                      'block h-px w-full bg-current transition-opacity duration-150',
                      active ? 'opacity-30' : 'opacity-30 group-hover:opacity-60',
                    )}
                  />
                  {/* Garis aktif: satu elemen bersama yang meluncur antar segmen (layoutId). Violet di latar terang, kuning di latar violet. */}
                  {active && (
                    <motion.span
                      layoutId="page-indicator"
                      transition={{ duration: duration.base, ease }}
                      className="bg-violet [.on-violet_&]:bg-yellow absolute inset-x-0 top-[calc(50%-1.5px)] h-[3px]"
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ol>

        {next ? (
          <Link to={next.path} rel="next" aria-label="Next page" className={cn(linkBase)}>
            <span className="hidden sm:inline">Next</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        ) : (
          <span className="min-w-11 sm:min-w-28" aria-hidden="true" />
        )}
      </div>
    </nav>
  )
}
