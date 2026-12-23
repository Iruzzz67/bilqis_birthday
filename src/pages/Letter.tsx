import { Reveal } from '../components/animation/Reveal'
import { PageFrame } from '../components/layout/PageFrame'
import { Eyebrow } from '../components/typography/Eyebrow'
import { Heading } from '../components/typography/Heading'
import { birthdayContent } from '../content/birthday-content'

const { letterContent } = birthdayContent

/**
 * PAGE 04 — Letter. Latar lavender, "kertas" ivory persegi dengan garis sand tipis.
 * Kolom sempit (sekitar 52 karakter), serif. Pertanyaan utama tidak lagi di sini; ia disimpan untuk slide terakhir.
 * Paragraf muncul satu per satu saat masuk layar; jeda dibatasi supaya tidak ada waktu tunggu yang terasa.
 */
export default function Letter() {
  return (
    <PageFrame>
      <div className="col-span-full lg:col-span-5">
        <Eyebrow>{letterContent.eyebrow}</Eyebrow>
        <Heading size="lg" lines={letterContent.headingLines} className="text-violet mt-6 md:mt-10" />
      </div>

      <article className="bg-ivory border-sand col-span-full mt-12 border p-6 md:col-span-6 md:col-start-2 md:p-12 lg:col-span-6 lg:col-start-7 lg:mt-24">
        <div aria-hidden="true" className="bg-yellow mb-8 h-1 w-12" />
        <Reveal inView delay={0.1}>
          <p className="font-display text-display-md text-violet">{letterContent.salutation}</p>
        </Reveal>

        <div className="font-display text-letter mt-8 flex max-w-[34rem] flex-col gap-6">
          {letterContent.paragraphs.map((text, i) => (
            <Reveal key={text} inView delay={Math.min(i * 0.08, 0.3)}>
              <p>{text}</p>
            </Reveal>
          ))}
          <Reveal inView>
            <p className="mt-2">{letterContent.signOff}</p>
          </Reveal>
        </div>

        <Reveal inView>
          <p className="font-display text-display-md text-violet mt-8 text-right italic">{letterContent.signature}</p>
        </Reveal>
      </article>
    </PageFrame>
  )
}
