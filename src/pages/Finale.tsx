import { Fragment } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from '../components/animation/Reveal'
import { PageFrame } from '../components/layout/PageFrame'
import { Eyebrow } from '../components/typography/Eyebrow'
import { Heading } from '../components/typography/Heading'
import { HighlightedText } from '../components/typography/Highlight'
import { ease } from '../components/animation/motion-config'
import { LinkButton } from '../components/ui/Button'
import { startPath } from '../config/pages'
import { birthdayContent } from '../content/birthday-content'

const { finaleContent, closingMessage, birthdayDate } = birthdayContent

/**
 * PAGE 06 — Finale. Latar violet. Heading di atas, kalimat penutup kuning besar di tengah,
 * footer dan "Read It Again" di bawah. Kalimat penutup ditulis persis seperti master prompt.
 */
export default function Finale() {
  const reduce = useReducedMotion()

  return (
    <PageFrame align="between">
      <div className="col-span-full lg:col-span-9">
        <Eyebrow tone="yellow">{finaleContent.eyebrow}</Eyebrow>
        <Heading size="lg" lines={finaleContent.headingLines} className="mt-6 md:mt-10" />
        <p className="text-label mt-6 uppercase">{finaleContent.recipient}</p>
      </div>

      <blockquote className="col-span-full mt-12 md:mt-16 lg:col-span-11">
        <p className="font-display text-display-lg md:text-display-xl text-ivory text-balance font-medium max-[360px]:text-[2rem]">
          {finaleContent.messageLines.map((line, i) => (
            <Fragment key={line}>
              <motion.span
                className="md:block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reduce ? 0.2 : 0.6, delay: reduce ? 0 : 0.5 + i * 0.35, ease }}
              >
                <HighlightedText text={line} phrase={finaleContent.messageHighlight} />
              </motion.span>
              {i < finaleContent.messageLines.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </p>
      </blockquote>

      <Reveal delay={2.2} className="col-span-full my-12 md:my-16 lg:col-span-10 lg:col-start-3">
        <p className="font-display text-display-lg text-yellow font-medium text-balance italic">{closingMessage}</p>
        <p className="font-display text-display-md mt-6">{finaleContent.signOff}</p>
      </Reveal>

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
