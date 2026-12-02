import { Photo, Label, Reveal } from './ui'
import { images, works, stories } from '../data'

export function SectionHead({ index, title, right }) {
  return (
    <Reveal className="rule mb-[9vh] flex items-baseline justify-between pt-5">
      <Label>{index}</Label>
      <h2 className="display text-[clamp(2.6rem,7vw,7rem)] italic">{title}</h2>
      <Label className="hidden sm:block">{right}</Label>
    </Reveal>
  )
}

export function Intro() {
  return (
    <section className="grid gap-8 px-[4vw] py-[16vh] md:grid-cols-[1fr_3fr] md:gap-[4vw]">
      <Reveal><Label>(01) Philosophy</Label></Reveal>
      <Reveal>
        <p className="display max-w-[20em] text-[clamp(1.9rem,4.2vw,4rem)] !leading-[1.2]">
          I photograph weddings the way they are remembered: <em className="text-taupe">unhurried, tender and a little bit cinematic.</em> No forced poses, only the light, the people and the moments in between.
        </p>
      </Reveal>
    </section>
  )
}

export function Portfolio() {
  return (
    <section id="work" className="px-[4vw] py-[10vh]">
      <SectionHead index="(02) Selected work" title="The Collection" right="2024 — 2026" />
      <div className="grid grid-cols-1 items-start gap-y-16 md:grid-cols-12 md:gap-x-10">
        {works.map((w, i) => (
          <figure key={w.src} className={w.cls}>
            <Photo src={w.src} alt={w.caption} ratio={w.ratio} tone={w.tone} focus={w.focus} parallax={i % 2 === 0} />
            <Reveal as="figcaption" className="mt-3 flex justify-between text-taupe">
              <Label>{w.caption}</Label><Label>0{i + 1}</Label>
            </Reveal>
          </figure>
        ))}
      </div>
    </section>
  )
}

export function Bleed() {
  return (
    <section className="relative h-[110vh] overflow-hidden text-ivory">
      <Photo src={images.bleed.src} alt={images.bleed.alt} focus={images.bleed.focus} tone="char" parallax cursor={null} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-0 bg-ink/35" />
      <Reveal as="blockquote" className="display absolute inset-x-[4vw] top-1/2 max-w-[14em] -translate-y-1/2 text-[clamp(2.2rem,6.5vw,6.5rem)] italic !leading-[1.08]">
        “A wedding is over in a day. The photographs are for the rest of your lives.”
      </Reveal>
    </section>
  )
}

export function Journal() {
  return (
    <section id="journal" className="px-[4vw] py-[16vh]">
      <SectionHead index="(03) Journal" title="Recent weddings" right="Index" />
      <ul className="group/list">
        {stories.map(([names, place, year]) => (
          <li key={names}>
            <a href="#contact" className="rule grid grid-cols-[1fr_auto] items-baseline gap-6 py-7 transition-all duration-500 group-hover/list:opacity-30 hover:!opacity-100 hover:pl-[2vw] md:grid-cols-[1.6fr_1fr_.4fr]">
              <span className="display text-[clamp(1.8rem,4vw,3.8rem)]">{names}</span>
              <Label className="hidden md:block">{place}</Label>
              <Label className="text-right">{year}</Label>
            </a>
          </li>
        ))}
        <li className="rule" />
      </ul>
    </section>
  )
}
