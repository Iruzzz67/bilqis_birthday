import { Reveal } from '../components/animation/Reveal'
import { PageFrame } from '../components/layout/PageFrame'
import { Eyebrow } from '../components/typography/Eyebrow'
import { Heading } from '../components/typography/Heading'
import { HighlightedText } from '../components/typography/Highlight'
import { birthdayContent } from '../content/birthday-content'

const { wishesContent } = birthdayContent

// Tiap baris bergeser sedikit ke kanan di desktop: ritme menurun yang tenang, bukan daftar kartu.
const offsets = ['lg:ml-0', 'lg:ml-[5%]', 'lg:ml-[10%]', 'lg:ml-[15%]', 'lg:ml-[20%]']

/**
 * PAGE 05 — Wishes. Lavender, lalu pita ivory untuk kalimat penutup.
 * Baris pendek dipisah garis tipis, penanda berupa bilah kuning kecil (bukan ikon).
 */
export default function Wishes() {
  return (
    <>
      <PageFrame>
        <div className="col-span-full lg:col-span-7">
          <Eyebrow>{wishesContent.eyebrow}</Eyebrow>
          <Heading size="lg" lines={wishesContent.headingLines} className="text-violet mt-6 md:mt-10" />
        </div>

        <div className="col-span-full mt-12 lg:col-span-8 lg:col-start-5 lg:mt-16">
          <p className="font-display text-display-md text-violet">{wishesContent.intro}</p>
          <ul className="mt-6">
            {wishesContent.lines.map((line, i) => (
              <li
                key={line}
                className={`border-sand border-t py-5 ${offsets[i] ?? ''}`}
              >
                <Reveal inView delay={Math.min(i * 0.08, 0.3)} className="flex items-baseline gap-4">
                  <span aria-hidden="true" className="bg-yellow h-1 w-6 shrink-0 translate-y-[-0.25em]" />
                  <span className="font-display text-display-md max-w-[28ch]">{line}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </PageFrame>

      <section className="bg-ivory">
        <div className="page-grid py-12 md:py-20">
          <Reveal inView className="col-span-full lg:col-span-10 lg:col-start-3">
            <p className="font-display text-display-lg text-violet text-balance">
              <HighlightedText text={wishesContent.closingLine} phrase={wishesContent.closingHighlight} />
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
