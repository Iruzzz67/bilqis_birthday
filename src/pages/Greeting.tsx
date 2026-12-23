import { Reveal } from '../components/animation/Reveal'
import { PageFrame } from '../components/layout/PageFrame'
import { Eyebrow } from '../components/typography/Eyebrow'
import { Heading } from '../components/typography/Heading'
import { birthdayContent } from '../content/birthday-content'
import { cn } from '../lib/cn'

const { greetingContent } = birthdayContent
const hasPhoto = Boolean(greetingContent.photo.src)

/** PAGE 02 — Greeting. Ivory. Heading besar di kiri, teks ucapan di kolom sempit sebelah kanan, lebih rendah. */
export default function Greeting() {
  return (
    <PageFrame>
      <div className="col-span-full lg:col-span-7">
        <Eyebrow>{greetingContent.eyebrow}</Eyebrow>
        <Heading
          size="lg"
          lines={greetingContent.headingLines}
          highlight={greetingContent.headingHighlight}
          className="text-violet mt-6 md:mt-10"
        />
      </div>

      <Reveal
        delay={0.25}
        className={cn(
          'col-span-full mt-12 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-9',
          hasPhoto ? 'lg:mt-16' : 'border-sand border-t pt-8 lg:mt-44',
        )}
      >
        {hasPhoto && (
          <figure className="border-sand mb-10 border p-2">
            <img
              src={greetingContent.photo.src}
              width={greetingContent.photo.width}
              height={greetingContent.photo.height}
              alt={greetingContent.photo.alt}
              decoding="async"
              className="bg-lavender block aspect-[4/5] h-auto w-full object-cover"
            />
          </figure>
        )}
        <p className="font-display text-display-md text-violet">{greetingContent.salutation}</p>
        {greetingContent.paragraphs.map((text) => (
          <p key={text} className="mt-6 max-w-[40ch]">
            {text}
          </p>
        ))}
        <p className="font-display text-display-md text-violet mt-10 italic">{greetingContent.closing}</p>
      </Reveal>
    </PageFrame>
  )
}
