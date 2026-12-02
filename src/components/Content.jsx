import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Photo, Label, Reveal } from './ui'
import { SectionHead } from './Portfolio'
import { images, services, testimonials, faqs } from '../data'



export function About() {
  return (
    <section id="about" className="grid items-center gap-12 px-[4vw] py-[16vh] md:grid-cols-[5fr_6fr] md:gap-[8vw]">
      <Photo src={images.portrait.src} alt={images.portrait.alt} focus={images.portrait.focus} ratio="3/4" tone="taupe" cursor={null} />
      <div>
        <Reveal><Label>(04) The photographer</Label></Reveal>
        <Reveal delay={0.1}><h2 className="display my-6 text-[clamp(2.4rem,5.5vw,5.5rem)]">Hello, I’m <em>your Amj.</em></h2></Reveal>
        <Reveal delay={0.2}>
          <p className="max-w-[30em] opacity-80">
            For eight years I’ve documented weddings across Kerala and beyond, guided by natural light, film-inspired tones and a deep respect for the day. My approach is calm and unobtrusive, so you can simply be present while the story unfolds.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section id="services" className="px-[4vw] py-[10vh]">
      <SectionHead index="(05) Services" title="What I offer" right="Enquire for pricing" />
      <div className="grid gap-12 md:grid-cols-3 md:gap-10">
        {services.map(([n, title, text], i) => (
          <Reveal key={n} delay={i * 0.12} className="rule pt-5">
            <Label>{n}</Label>
            <h3 className="display my-4 text-4xl italic">{title}</h3>
            <p className="text-sm opacity-70">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export function Testimonials() {
  const [i, setI] = useState(0)
  const go = (d) => setI((i + d + testimonials.length) % testimonials.length)
  return (
    <section className="bg-sand px-[4vw] py-[16vh]">
      <Label>(06) Kind words</Label>
      <div className="my-[8vh] min-h-[38vh]">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.8 }}>
            <p className="display max-w-[16em] text-[clamp(2rem,5vw,5rem)] italic !leading-[1.1]">“{testimonials[i][0]}”</p>
            <Label className="mt-8 block">— {testimonials[i][1]}</Label>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="rule flex justify-between pt-5">
        <Label>0{i + 1} / 0{testimonials.length}</Label>
        <div className="flex gap-8">
          <button className="label hover:opacity-50" onClick={() => go(-1)}>Prev</button>
          <button className="label hover:opacity-50" onClick={() => go(1)}>Next</button>
        </div>
      </div>
    </section>
  )
}

export function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="px-[4vw] py-[16vh]">
      <SectionHead index="(07) Questions" title="Good to know" right="FAQ" />
      <div className="md:ml-[25%]">
        {faqs.map(([q, a], idx) => (
          <div key={q} className="rule">
            <button className="flex w-full items-baseline justify-between gap-6 py-6 text-left" onClick={() => setOpen(open === idx ? -1 : idx)} aria-expanded={open === idx}>
              <span className="display text-[clamp(1.4rem,2.6vw,2.4rem)]">{q}</span>
              <span className="label">{open === idx ? '—' : '+'}</span>
            </button>
            <AnimatePresence initial={false}>
              {open === idx && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }} className="overflow-hidden">
                  <p className="max-w-[36em] pb-8 text-sm opacity-70">{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
        <div className="rule" />
      </div>
    </section>
  )
}
