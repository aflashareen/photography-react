import { useState } from 'react'
import { motion } from 'framer-motion'

const ease = [0.2, 0.7, 0.2, 1]
const tones = { sand: '#D8D0C4', taupe: '#A69B8C', char: '#292724', ink: '#171715' }

export const Label = ({ children, className = '' }) => <span className={`label ${className}`}>{children}</span>

/** Fade + rise on scroll into view */
export function Reveal({ children, delay = 0, y = 32, className = '', as = 'div' }) {
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.1, delay, ease }}
    >
      {children}
    </Tag>
  )
}

/** Masked line reveal for oversized headlines */
export function Line({ children, delay = 0, className = '' }) {
  return (
    <span className={`block overflow-hidden pb-[0.08em] ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.4, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  )
}

/**
 * Editorial photo: curtain reveal, optional parallax, slow hover zoom, film grain.
 * Falls back to a tonal block if the image file is missing.
 */

export function Photo({
  src,
  alt = '',
  ratio,
  tone = 'sand',
  parallax = false,
  reveal = true,
  cursor = 'View',
  priority = false,
  focus = 'center',
  className = ''
}) {
  const [ok, setOk] = useState(true)

  const revealProps = reveal
    ? {
      initial: { clipPath: 'inset(100% 0% 0% 0%)' },
      whileInView: { clipPath: 'inset(0% 0% 0% 0%)' },
      viewport: { once: true },
      transition: {
        duration: 1.4,
        ease: [0.76, 0, 0.24, 1]
      }
    }
    : {}

  return (
    <motion.div
      data-cursor={cursor}
      className={`group relative overflow-hidden grain ${className}`}
      style={{
        aspectRatio: ratio,
        backgroundColor: tones[tone]
      }}
      {...revealProps}
    >
      {ok ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onError={() => setOk(false)}
          style={{ objectPosition: focus }}
          className="absolute inset-0 h-full w-full object-cover saturate-[.9] contrast-[1.03] transition-transform duration-[1600ms] ease-out group-hover:scale-[1.05]"
        />
      ) : (
        <span className="label absolute bottom-4 left-4 text-ivory/60">
          Add {src}
        </span>
      )}
    </motion.div>
  )
}
