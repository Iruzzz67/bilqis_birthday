import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { birthdayContent } from '../../content/birthday-content'
import { MusicContext, type MusicStatus } from './MusicContext'

const DEFAULT_VOLUME = 0.8

/**
 * Satu elemen audio di level root, di atas router, sehingga musik tidak berhenti saat berpindah halaman.
 *
 * - Tanpa autoplay otomatis: audio hanya mulai setelah klik pengguna (tombol play atau tombol di Cover, atas permintaan pengguna).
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
