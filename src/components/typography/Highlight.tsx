import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

interface HighlightProps {
  children: ReactNode
  italic?: boolean
}

/**
 * Sorot kuning di belakang kata, seperti stabilo. Teks selalu violet di atas kuning (kontras sekitar 9:1).
 * Kuning tidak pernah dipakai sebagai warna huruf di atas latar terang.
 */
export function Highlight({ children, italic }: HighlightProps) {
  return (
    <mark
      className={cn(
        // Pita kuning datar dengan batas keras (14%–90% tinggi kotak), bukan gradient visual.
        // Pita dipangkas supaya tidak menabrak ekor huruf di baris atasnya pada heading rapat.
        // bg-transparent wajib: <mark> punya latar kuning bawaan browser (#FFFF00) yang kalau tidak ditimpa akan terlihat.
        'bg-transparent bg-[linear-gradient(to_bottom,transparent_14%,var(--color-yellow)_14%,var(--color-yellow)_90%,transparent_90%)]',
        'text-violet box-decoration-clone px-[0.14em] whitespace-nowrap',
        italic && 'italic',
      )}
    >
      {children}
    </mark>
  )
}

interface HighlightedTextProps {
  text: string
  phrase?: string
  italic?: boolean
}

/** Bungkus satu frasa di dalam teks dengan Highlight. Bila frasa tidak ada, teks tampil apa adanya. */
export function HighlightedText({ text, phrase, italic }: HighlightedTextProps) {
  const at = phrase ? text.indexOf(phrase) : -1
  if (!phrase || at === -1) return <>{text}</>

  return (
    <>
      {text.slice(0, at)}
      <Highlight italic={italic}>{phrase}</Highlight>
      {text.slice(at + phrase.length)}
    </>
  )
}
