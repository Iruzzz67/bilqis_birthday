import { birthdayContent as c } from '../content/birthday-content'

/** Satu sumber untuk urutan halaman, route, judul dokumen, dan warna latar kerangka. */

export type PageTone = 'violet' | 'ivory' | 'lavender'

export interface PageConfig {
  id: 'cover' | 'greeting' | 'story' | 'letter' | 'wishes' | 'finale'
  path: string
  /** Nama pendek untuk label aksesibilitas. */
  label: string
  /** Isi <title> saat halaman aktif. */
  docTitle: string
  /** Warna latar kerangka halaman. */
  tone: PageTone
}

const suffix = c.projectName

export const pages: readonly PageConfig[] = [
  { id: 'cover', path: '/', label: 'Cover', docTitle: c.projectName, tone: 'violet' },
  {
    id: 'greeting',
    path: '/greeting',
    label: 'Greeting',
    docTitle: `${c.greetingContent.heading} — ${suffix}`,
    tone: 'ivory',
  },
  {
    id: 'story',
    path: '/story',
    label: 'Story',
    docTitle: `${c.storyContent.heading} — ${suffix}`,
    tone: 'ivory',
  },
  {
    id: 'letter',
    path: '/letter',
    label: 'Letter',
    docTitle: `${c.letterContent.heading} — ${suffix}`,
    tone: 'lavender',
  },
  {
    id: 'wishes',
    path: '/wishes',
    label: 'Wishes',
    docTitle: `${c.wishesContent.heading} — ${suffix}`,
    tone: 'lavender',
  },
  {
    id: 'finale',
    path: '/finale',
    label: 'Finale',
    docTitle: `${c.finaleContent.heading} — ${suffix}`,
    tone: 'violet',
  },
]

export const startPath = pages[0].path

/** Halaman untuk sebuah path; route tidak dikenal jatuh ke Cover. */
export function pageForPath(pathname: string): PageConfig {
  return pages.find((p) => p.path === normalizePath(pathname)) ?? pages[0]
}

/** Buang garis miring di akhir (kecuali root) supaya "/story/" tetap cocok. */
export function normalizePath(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
}
