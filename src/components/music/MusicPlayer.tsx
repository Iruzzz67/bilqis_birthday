import { Pause, Play } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { birthdayContent } from '../../content/birthday-content'
import { cn } from '../../lib/cn'
import { useMusic } from './useMusic'

const { musicTitle, musicArtist, musicTexts } = birthdayContent

/** Tiga batang kuning kecil: bergerak hanya saat memutar, diam saat jeda atau saat reduced motion. */
function Equalizer({ playing }: { playing: boolean }) {
  const reduce = useReducedMotion()
  const moving = playing && !reduce

  return (
    <span
      aria-hidden="true"
      className="bg-violet flex h-7 w-7 shrink-0 items-end justify-center gap-[3px] pb-1.5 max-[359px]:hidden"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="bg-yellow h-4 w-[3px] origin-bottom"
          animate={{ scaleY: moving ? [0.35, 1, 0.5, 0.9, 0.35] : playing ? 0.7 : 0.35 }}
          transition={
            moving
              ? { duration: 1.2 + i * 0.15, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.2 }
          }
        />
      ))}
    </span>
  )
}

/**
 * Player editorial minimalis, satu baris tipis di atas navigasi. Tidak pernah menutupi isi halaman.
 * Status selalu berupa teks (bukan hanya warna atau animasi) dan diumumkan ke pembaca layar.
 */
export function MusicPlayer() {
  const { status, volume, toggle, setVolume } = useMusic()
  const unavailable = status === 'unavailable'
  const playing = status === 'playing'

  const statusText = {
    idle: musicTexts.idle,
    playing: musicTexts.playing,
    paused: musicTexts.paused,
    unavailable: musicTexts.unavailable,
  }[status]

  return (
    <section aria-label="Music player" className="border-t border-current/20">
      <div className="mx-auto flex max-w-[1280px] items-center gap-3 px-[var(--page-margin)] py-2 text-violet [.on-violet_&]:text-ivory">
        <button
          type="button"
          onClick={toggle}
          aria-disabled={unavailable}
          aria-label={unavailable ? 'Music unavailable' : playing ? 'Pause music' : 'Play music'}
          className={cn(
            'inline-flex size-11 shrink-0 items-center justify-center border border-current transition-opacity duration-150',
            unavailable ? 'cursor-not-allowed opacity-50' : 'hover:opacity-70',
          )}
        >
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>

        <Equalizer playing={playing} />

        <div className="min-w-0 flex-1">
          <p role="status" className="text-small truncate font-medium">
            {statusText}
          </p>
          <p className="text-label truncate uppercase">
            {musicArtist ? `${musicTitle} by ${musicArtist}` : musicTitle}
          </p>
        </div>

        {!unavailable && (
          <label className="hidden items-center gap-2 sm:flex">
            <span className="sr-only">Volume</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
              className="accent-violet [.on-violet_&]:accent-yellow w-24"
            />
          </label>
        )}
      </div>
    </section>
  )
}
