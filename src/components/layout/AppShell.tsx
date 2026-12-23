import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import { PageTransition } from '../animation/PageTransition'
import { MusicPlayer } from '../music/MusicPlayer'
import { normalizePath, pageForPath, type PageTone } from '../../config/pages'
import { usePageNavigation } from '../../hooks/usePageNavigation'
import { cn } from '../../lib/cn'
import { Folio } from './Folio'
import { PageNav } from './PageNav'
import { SkipLink } from './SkipLink'

const toneClasses: Record<PageTone, string> = {
  violet: 'on-violet bg-violet text-ivory',
  ivory: 'bg-ivory text-ink',
  lavender: 'bg-lavender text-ink',
}

/**
 * Kerangka tetap di atas semua rute: folio, area isi (dengan transisi), music player, navigasi bawah.
 * Player berada di sini, di luar PageTransition, supaya tidak ter-unmount dan tidak ikut memudar saat pindah halaman.
 */
export function AppShell() {
  const { pathname } = useLocation()
  const path = normalizePath(pathname)
  const { current } = usePageNavigation()

  // Warna latar kerangka mengikuti halaman yang SEDANG TAMPIL, bukan route tujuan.
  // Kalau tidak, teks ivory halaman violet yang sedang memudar akan muncul di latar ivory.
  const [shownPath, setShownPath] = useState(path)
  const latestPath = useRef(path)
  useEffect(() => {
    latestPath.current = path
  }, [path])
  const handleExitComplete = useCallback(() => setShownPath(latestPath.current), [])

  useEffect(() => {
    document.title = current.docTitle
  }, [current.docTitle])

  // Setelah halaman baru tampil: kembali ke atas dan pindahkan fokus ke heading agar pembaca layar tahu halaman berganti.
  // Tidak dijalankan saat pemuatan pertama.
  const previousShown = useRef<string | null>(null)
  useEffect(() => {
    if (previousShown.current !== null && previousShown.current !== shownPath) {
      window.scrollTo(0, 0)
      requestAnimationFrame(() => document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true }))
    }
    previousShown.current = shownPath
  }, [shownPath])

  const shownTone = pageForPath(shownPath).tone

  return (
    <div
      className={cn(
        'flex min-h-dvh flex-col transition-colors duration-300 motion-reduce:transition-none',
        toneClasses[shownTone],
      )}
    >
      <SkipLink />
      <Folio />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col overflow-x-clip outline-none">
        <PageTransition onExitComplete={handleExitComplete} />
      </main>
      {/*
        Player + navigasi menempel di dasar layar supaya kontrol musik dan tombol Next selalu terlihat,
        bukan tersembunyi di bawah lipatan (tinggi Cover sudah ~980px di layar desktop).
        Hanya menempel bila layar cukup tinggi; di HP landscape tetap di akhir halaman agar isi tidak terhimpit.
        bg-inherit memakai warna latar kerangka, jadi ikut berubah saat transisi antar nada warna.
      */}
      <div className="bg-inherit z-20 [@media(min-height:560px)]:sticky [@media(min-height:560px)]:bottom-0">
        <MusicPlayer />
        <PageNav />
      </div>
    </div>
  )
}
