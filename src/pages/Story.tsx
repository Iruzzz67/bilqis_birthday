import { Fragment } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Reveal } from '../components/animation/Reveal'
import { ease } from '../components/animation/motion-config'
import { HighlightedText } from '../components/typography/Highlight'
import { PageFrame } from '../components/layout/PageFrame'
import { Eyebrow } from '../components/typography/Eyebrow'
import { Heading } from '../components/typography/Heading'
import { birthdayContent } from '../content/birthday-content'

const { storyContent } = birthdayContent

/**
 * PAGE 03 — Story. Pengantar saja: pertanyaan utamanya sengaja disimpan untuk slide terakhir.
 * Dua kalimat pengantar muncul bergantian dengan fade pelan, sekali saja, di blok violet persegi.
 */
export default function Story() {
  const reduce = useReducedMotion()

  return (
    <PageFrame>
      <div className="col-span-full lg:col-span-6">
        <Eyebrow>{storyContent.eyebrow}</Eyebrow>
        <Heading size="md" lines={storyContent.headingLines} className="text-violet mt-6" />
      </div>

      <blockquote className="bg-violet text-ivory col-span-full mt-12 p-6 md:mt-16 md:p-14 lg:p-20">
        <p className="font-display text-display-lg text-balance font-medium max-[360px]:text-[2rem]">
          {storyContent.intro.map((line, i) => (
            <Fragment key={line}>
              <motion.span
                className="md:block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reduce ? 0.2 : 0.6, delay: reduce ? 0 : 0.5 + i * 0.5, ease }}
              >
                {line}
              </motion.span>
              {i < storyContent.intro.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </p>
      </blockquote>

      <Reveal inView className="col-span-full mt-10 md:col-span-9 md:col-start-3 md:mt-14 lg:col-span-7 lg:col-start-5">
        <article className="bg-lavender border-sand border p-6 md:p-12">
          <div aria-hidden="true" className="bg-yellow mb-8 h-1 w-12" />
          <p className="font-display text-display-md text-violet">{storyContent.letter.salutation}</p>
          <p className="font-display text-display-lg text-violet mt-6 text-balance font-medium max-[360px]:text-[2rem]">
            {storyContent.letter.messageLines.map((line, i) => (
              <Fragment key={line}>
                <span className="md:block">
                  <HighlightedText text={line} phrase={storyContent.letter.messageHighlight} />
                </span>
                {i < storyContent.letter.messageLines.length - 1 ? ' ' : null}
              </Fragment>
            ))}
          </p>
          <p className="font-display text-display-md text-violet mt-8 text-right italic">{storyContent.letter.signature}</p>
        </article>
      </Reveal>

      <Reveal
        delay={0.2}
        inView
        className="border-sand col-span-full mt-10 max-w-[40ch] border-t pt-6 md:mt-14 lg:col-span-5 lg:col-start-8"
      >
        <p>{storyContent.supportingText}</p>
      </Reveal>
    </PageFrame>
  )
}
