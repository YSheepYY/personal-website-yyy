'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface SectionTitleProps {
  title: string
  subtitle?: string
  accent?: string
  centered?: boolean
}

export default function SectionTitle({
  title,
  subtitle,
  accent,
  centered = false,
}: SectionTitleProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <div ref={ref} className={centered ? 'text-center' : ''}>
      {accent && (
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="text-accent font-mono text-sm font-medium tracking-wider uppercase mb-2 block"
        >
          {accent}
        </motion.span>
      )}
      
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight"
      >
        {title}
      </motion.h2>
      
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl"
          style={centered ? { margin: '1rem auto 0' } : undefined}
        >
          {subtitle}
        </motion.p>
      )}
      
      {/* Animated underline */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
        className={`h-1 bg-gradient-to-r from-accent via-accent-light to-accent rounded-full mt-6 origin-left ${centered ? 'mx-auto w-24' : 'w-20'}`}
      />
    </div>
  )
}

