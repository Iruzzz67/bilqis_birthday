import { Reveal } from '../components/animation/Reveal'
import { PageFrame } from '../components/layout/PageFrame'
import { Eyebrow } from '../components/typography/Eyebrow'
import { Heading } from '../components/typography/Heading'
import { LinkButton } from '../components/ui/Button'
import { pages } from '../config/pages'
import { useMusic } from '../components/music/useMusic'
import { birthdayContent } from '../content/birthday-content'

const { coverContent, recipientName, birthdayDate } = birthdayContent

/** PAGE 01 — Cover. Latar violet. Heading besar di kiri atas; penerima dan tanggal di kanan bawah. */
export default function Cover() {
  const { start } = useMusic()

  return (
    <PageFrame align="between">
      <div className="col-span-full lg:col-span-10">
        <Eyebrow tone="yellow">{coverContent.eyebrow}</Eyebrow>
        <Heading
          size="xl"
          lines={coverContent.headingLines}
          highlight={coverContent.headingHighlight}
          italicHighlight
          breakAlways
          // Di desktop ukuran heading dibatasi oleh tinggi layar (11,5dvh) supaya Cover muat di laptop pendek.
          // Di layar tinggi batas ini lebih besar dari token, jadi tidak mengubah apa-apa.
          className="mt-6 max-md:text-[4rem] md:mt-10 md:text-[length:min(var(--text-display-xl),11.5dvh)]"
        />
      </div>

      <Reveal
        delay={0.3}
        className="border-ivory/25 col-span-full mt-12 grid grid-cols-subgrid gap-y-10 border-t pt-8 md:mt-24 [@media(min-width:768px)_and_(max-height:860px)]:mt-10"
      >
        <div className="col-span-full md:col-span-5 lg:col-span-6">
          <p className="max-w-[34ch]">{coverContent.supportingText}</p>
          <LinkButton to={pages[1].path} onClick={start} className="mt-8">
            {coverContent.primaryButton}
          </LinkButton>
        </div>

        <div className="col-span-full md:col-span-3 md:col-start-6 md:text-right lg:col-span-4 lg:col-start-9">
          <p className="font-display text-display-md">{recipientName}</p>
          <p className="text-label text-yellow mt-3 uppercase">{birthdayDate}</p>
        </div>
      </Reveal>
    </PageFrame>
  )
}
