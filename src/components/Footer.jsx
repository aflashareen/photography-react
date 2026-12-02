import { Label, Reveal } from './ui'
import { site } from '../data'

export default function Footer() {
  return (
    <footer id="contact" className="bg-ink px-[4vw] pb-[calc(3rem+env(safe-area-inset-bottom))] pt-[20vh] text-center text-ivory">
      <Reveal><Label>(08) Enquire</Label></Reveal>
      <Reveal delay={0.1}><h2 className="display my-6 text-[clamp(3.5rem,13vw,13rem)] italic">Let’s begin.</h2></Reveal>
      <Reveal delay={0.2}>
        <a href={`mailto:${site.email}`} className="inline-block border-b border-taupe pb-1.5 font-serif text-[clamp(1.3rem,3vw,2.5rem)] font-light transition-colors duration-500 hover:text-taupe">
          {site.email}
        </a>
      </Reveal>
      <div className="mt-[14vh] grid gap-8 text-left text-taupe md:grid-cols-3">
        <div className="space-y-1"><Label className="text-ivory">Studio</Label><p className="text-sm">{site.location}</p><p className="text-sm">{site.phone}</p></div>
        <div className="space-y-1"><Label className="text-ivory">Follow</Label>
          <p className="text-sm"><a className="transition-colors hover:text-ivory" href={site.instagram}>Instagram</a></p>
          <p className="text-sm"><a className="transition-colors hover:text-ivory" href={site.whatsapp}>WhatsApp</a></p></div>
        <div className="space-y-1 md:text-right"><Label className="text-ivory">©</Label><p className="text-sm">{new Date().getFullYear()} {site.name}. All photographs are copyrighted.</p></div>
      </div>
    </footer>
  )
}
