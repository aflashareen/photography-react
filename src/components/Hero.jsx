import { motion } from 'framer-motion'
import { Photo, Label, Line } from './ui'

export default function Hero() {
  return (
    <header
      id="top"
      className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink text-ivory"
    >
      {/* Background Image */}
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.15, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          duration: 2.2,
          ease: [0.2, 0.7, 0.2, 1],
        }}
      >
        <Photo
          src="/images/img1.jpg"
          alt="Wedding couple in soft evening light"
          tone="ink"
          parallax
          reveal={false}
          priority
          cursor={null}
          className="h-full w-full"
        />
      </motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-ink/30" />

      {/* Hero Content */}
      <div className="absolute inset-x-[4vw] bottom-[7vh]">

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1.2 }}
        >
          <Label>
            Fine art wedding photography · Kerala &amp; worldwide
          </Label>
        </motion.div>

        <h1 className="display mt-5 text-[clamp(3.4rem,12.5vw,13rem)]">
          <Line delay={0.5}>
            Stories told
          </Line>

          <Line delay={0.7} className="md:pl-[8vw]">
            <em>in quiet light.</em>
          </Line>
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ delay: 1.6, duration: 1.2 }}
          className="mt-8 flex items-end justify-between"
        >
          <Label>
            Now booking 2027 – 2028
          </Label>

          <span className="flex items-end gap-3">
            <Label>Scroll</Label>

            <span className="h-12 w-px origin-top animate-pulse bg-ivory" />
          </span>
        </motion.div>

      </div>
    </header>
  )
}
