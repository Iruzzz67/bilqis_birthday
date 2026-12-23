import { createContext } from 'react'

/**
 * idle        : belum pernah diputar
 * playing     : sedang memutar
 * paused      : dijeda
 * unavailable : file audio tidak ada atau tidak bisa dibaca
 */
export type MusicStatus = 'idle' | 'playing' | 'paused' | 'unavailable'

export interface MusicContextValue {
  status: MusicStatus
  /** 0 sampai 1. */
  volume: number
  toggle: () => void
  /** Mulai memutar bila belum berbunyi. Hanya dipanggil dari klik pengguna (aturan autoplay browser). */
  start: () => void
  setVolume: (volume: number) => void
}

export const MusicContext = createContext<MusicContextValue | null>(null)
