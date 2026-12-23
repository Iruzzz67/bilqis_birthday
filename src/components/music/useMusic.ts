import { useContext } from 'react'
import { MusicContext, type MusicContextValue } from './MusicContext'

export function useMusic(): MusicContextValue {
  const value = useContext(MusicContext)
  if (!value) throw new Error('useMusic harus dipakai di dalam MusicProvider')
  return value
}
