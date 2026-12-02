import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 420, damping: 38 }), sy = useSpring(y, { stiffness: 420, damping: 38 })
  const [label, setLabel] = useState(null)
  const [fine, setFine] = useState(false)
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    setFine(true)
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY)
      const t = e.target.closest?.('[data-cursor]')
      setLabel(t ? t.dataset.cursor : null)
    }
    addEventListener('mousemove', move)
    return () => removeEventListener('mousemove', move)
  }, [x, y])
  if (!fine) return null
  return (
    <motion.div className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference" style={{ x: sx, y: sy }}>
      <div className={`-translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-ivory text-ink transition-all duration-500 ease-out ${label ? 'h-20 w-20' : 'h-2.5 w-2.5'}`}>
        {label && <span className="label !text-[9px]">{label}</span>}
      </div>
    </motion.div>
  )
}
