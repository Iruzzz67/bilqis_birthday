import { Reveal } from '../components/animation/Reveal'
import { PageFrame } from '../components/layout/PageFrame'
import { Eyebrow } from '../components/typography/Eyebrow'
import { Heading } from '../components/typography/Heading'
import { LinkButton } from '../components/ui/Button'
import { startPath } from '../config/pages'
import { birthdayContent } from '../content/birthday-content'

const { finaleContent, closingMessage, birthdayDate } = birthdayContent

/**
 * PAGE 06 — Finale. Latar violet. Heading di atas, kalimat penutup kuning besar di tengah (pertanyaan utama kini ada di Story),
 * footer dan "Read It Again" di bawah. Kalimat penutup ditulis persis seperti master prompt.
 */
export default function Finale() {
  return (
    <PageFrame align="between">
      <div className="col-span-full lg:col-span-9">
        <Eyebrow tone="yellow">{finaleContent.eyebrow}</Eyebrow>
        <Heading size="lg" lines={finaleContent.headingLines} className="mt-6 md:mt-10" />
        <p className="text-label mt-6 uppercase">{finaleContent.recipient}</p>
      </div>

      <Reveal delay={0.4} className="col-span-full mt-12 md:mt-16 lg:col-span-7 lg:col-start-3">
        <p className="font-display text-display-lg text-yellow font-medium text-balance italic">{closingMessage}</p>
        <p className="font-display text-display-md mt-6">{finaleContent.signOff}</p>
      </Reveal>

      <div className="col-span-full my-12 md:my-16" aria-hidden="true" />

      <div className="border-ivory/25 col-span-full grid grid-cols-subgrid items-end gap-y-8 border-t pt-8">
        <div className="col-span-full md:col-span-5 lg:col-span-6">
          <p>{finaleContent.footerLine}</p>
          <p className="text-label mt-2 uppercase">{birthdayDate}</p>
        </div>
        <div className="col-span-full md:col-span-3 md:col-start-6 md:justify-self-end lg:col-span-4 lg:col-start-9">
          <LinkButton to={startPath}>{finaleContent.button}</LinkButton>
        </div>
      </div>
    </PageFrame>
  )
}
