'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import clsx from 'clsx'

interface CardProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'glass' | 'bordered' | 'gradient'
  hover?: boolean
  children: React.ReactNode
}

export default function Card({
  variant = 'default',
  hover = true,
  children,
  className,
  ...props
}: CardProps) {
  const baseStyles = 'rounded-2xl overflow-hidden'
  
  const variants = {
    default: 'bg-white dark:bg-dark-50 shadow-lg',
    glass: 'glass backdrop-blur-xl',
    bordered: 'bg-white dark:bg-dark-50 border border-gray-200 dark:border-dark-50',
    gradient: 'bg-gradient-to-br from-white to-gray-50 dark:from-dark-50 dark:to-dark-100 shadow-lg',
  }

  return (
    <motion.div
      className={clsx(
        baseStyles,
        variants[variant],
        hover && 'card-lift cursor-pointer',
        className
      )}
      whileHover={hover ? { y: -8, scale: 1.01 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      {...props}
    >
      {children}
    </motion.div>
  )
}

