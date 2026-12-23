import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { birthdayContent } from '../../content/birthday-content'
import { MusicContext, type MusicStatus } from './MusicContext'

const DEFAULT_VOLUME = 0.8

/**
 * Satu elemen audio di level root, di atas router, sehingga musik tidak berhenti saat berpindah halaman.
 *
 * - Atas permintaan pengguna (23 Des 2026) lagu langsung diputar: dicoba saat situs dibuka; bila browser memblokir
 *   (aturan autoplay), lagu mulai pada klik atau tombol pertama di halaman mana pun. Sekali saja: setelah itu
 *   jeda manual oleh pengguna tidak akan dibatalkan.
 * - preload="metadata": file hanya diperiksa, tidak diunduh penuh.
 * - Ketersediaan file dideteksi lewat event `error` pada elemen audio, bukan lewat pengecekan HTTP,
 *   karena fallback SPA bisa membalas index.html berstatus 200 untuk file yang tidak ada.
 */
export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [status, setStatus] = useState<MusicStatus>('idle')
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onPlay = () => setStatus('playing')
    const onPause = () => setStatus((current) => (current === 'unavailable' ? current : 'paused'))
    const onError = () => setStatus('unavailable')

    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  // Autoplay: coba sekarang; bila diblokir, tunggu interaksi pertama lalu coba sekali lagi.
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    let done = false
    const cleanup = () => {
      document.removeEventListener('click', onInteract, true)
      document.removeEventListener('keydown', onInteract, true)
    }
    const attempt = () => {
      if (done || !audio.paused) {
        done = true
        cleanup()
        return
      }
      audio.play().then(
        () => {
          done = true
          cleanup()
        },
        (error: unknown) => {
          if (error instanceof DOMException && error.name === 'NotSupportedError') {
            done = true
            cleanup()
            setStatus('unavailable')
          }
          // NotAllowedError: biarkan pendengar interaksi tetap aktif.
        },
      )
    }
    function onInteract(event: Event) {
      // Klik tombol play/pause pemain itu sendiri ditangani tombolnya; jangan berebut.
      if (event.target instanceof Element && event.target.closest('[aria-label="Music player"]')) {
        done = true
        cleanup()
        return
      }
      attempt()
    }

    document.addEventListener('click', onInteract, true)
    document.addEventListener('keydown', onInteract, true)
    attempt()
    return () => {
      done = true
      cleanup()
    }
  }, [])

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio || status === 'unavailable') return

    if (audio.paused) {
      audio.play().catch((error: unknown) => {
        // Format tidak didukung atau file rusak: tandai tidak tersedia. Kegagalan lain (mis. play() terpotong pause) diabaikan.
        if (error instanceof DOMException && error.name === 'NotSupportedError') setStatus('unavailable')
      })
    } else {
      audio.pause()
    }
  }, [status])

  const start = useCallback(() => {
    const audio = audioRef.current
    if (!audio || status === 'unavailable' || !audio.paused) return
    audio.play().catch((error: unknown) => {
      if (error instanceof DOMException && error.name === 'NotSupportedError') setStatus('unavailable')
    })
  }, [status])

  const setVolume = useCallback((next: number) => {
    setVolumeState(Math.min(1, Math.max(0, next)))
  }, [])

  const value = useMemo(() => ({ status, volume, toggle, start, setVolume }), [status, volume, toggle, start, setVolume])

  return (
    <MusicContext.Provider value={value}>
      <audio ref={audioRef} src={birthdayContent.audioSrc} loop preload="metadata" />
      {children}
    </MusicContext.Provider>
  )
}
