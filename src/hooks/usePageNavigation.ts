import { useLocation } from 'react-router'
import { normalizePath, pages, type PageConfig } from '../config/pages'

export interface PageNavigation {
  /** Indeks halaman aktif (0-based). Jatuh ke 0 bila route tidak dikenal. */
  index: number
  total: number
  current: PageConfig
  prev: PageConfig | null
  next: PageConfig | null
}

export function usePageNavigation(): PageNavigation {
  const { pathname } = useLocation()
  const found = pages.findIndex((p) => p.path === normalizePath(pathname))
  const index = found === -1 ? 0 : found

  return {
    index,
    total: pages.length,
    current: pages[index],
    prev: index > 0 ? pages[index - 1] : null,
    next: index < pages.length - 1 ? pages[index + 1] : null,
  }
}
