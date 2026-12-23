import { Link, type LinkProps } from 'react-router'
import { cn } from '../../lib/cn'

type Variant = 'primary' | 'secondary'

interface LinkButtonProps extends LinkProps {
  variant?: Variant
}

const base = 'inline-flex min-h-11 items-center gap-3 text-label font-medium uppercase transition duration-150'

const variants: Record<Variant, string> = {
  // Tombol kuning dengan teks violet (kontras sekitar 9:1). Dipakai di atas latar violet.
  primary:
    'bg-yellow px-6 py-3 text-violet hover:-translate-y-0.5 hover:bg-ivory active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0',
  // Tautan bergaris bawah.
  secondary: 'underline decoration-1 underline-offset-4 hover:decoration-2',
}

/** Tombol yang berpindah rute. Gaya mengikuti DESIGN_SYSTEM.md bagian 7. */
export function LinkButton({ variant = 'primary', className, children, ...props }: LinkButtonProps) {
  return (
    <Link className={cn(base, variants[variant], className)} {...props}>
      {children}
    </Link>
  )
}
