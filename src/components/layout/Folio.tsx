import { birthdayContent } from '../../content/birthday-content'
import { usePageNavigation } from '../../hooks/usePageNavigation'

const pad = (n: number) => String(n).padStart(2, '0')

/** Baris kecil di atas setiap halaman, seperti folio majalah: nama terbitan di kiri, posisi halaman di kanan. */
export function Folio() {
  const { index, total } = usePageNavigation()

  return (
    <header className="border-b border-current/20">
      <div className="text-label mx-auto flex max-w-[1280px] items-center justify-between px-[var(--page-margin)] py-4 text-violet uppercase [.on-violet_&]:text-ivory">
        <span>{birthdayContent.projectName}</span>
        <span>
          {pad(index + 1)} / {pad(total)}
        </span>
      </div>
    </header>
  )
}
