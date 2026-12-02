import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { nav, site } from '../data'

export default function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, delay: 0.6 }}
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[4vw] pb-5 pt-[calc(1.25rem+env(safe-area-inset-top))] text-white mix-blend-difference"
      >
        <a href="#top" className="font-serif text-2xl font-light italic">{site.name}</a>
        <nav className="hidden gap-8 md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="label group relative">
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-700 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>
        <button className="label md:hidden" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Close' : 'Menu'}</button>
      </motion.header>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 flex flex-col justify-center gap-4 bg-ink px-[8vw] text-ivory md:hidden"
          >
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="display text-5xl italic">{n.label}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
