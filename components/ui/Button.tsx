'use client'

import { motion, HTMLMotionProps } from 'framer-motion'
import clsx from 'clsx'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  href?: string
  download?: boolean
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className,
  href,
  download,
  ...props
}: ButtonProps) {
  const baseStyles = 'relative inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 overflow-hidden'
  
  const variants = {
    primary: 'bg-accent text-white hover:bg-accent-dark shadow-lg hover:shadow-glow',
    secondary: 'bg-dark-50 dark:bg-dark-100 text-foreground hover:bg-dark-100 dark:hover:bg-dark-50',
    outline: 'border-2 border-accent text-accent hover:bg-accent hover:text-white',
    ghost: 'text-foreground hover:bg-accent/10 hover:text-accent',
  }
  
  const sizes = {
    sm: 'px-4 py-2 text-sm gap-2',
    md: 'px-6 py-3 text-base gap-2',
    lg: 'px-8 py-4 text-lg gap-3',
  }

  const buttonContent = (
    <motion.span
      className="relative z-10 flex items-center gap-2"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.span>
  )

  if (href) {
    return (
      <motion.a
        href={href}
        download={download}
        className={clsx(baseStyles, variants[variant], sizes[size], className)}
        whileHover={{ y: -2 }}
        whileTap={{ y: 0 }}
        target={!download ? '_blank' : undefined}
        rel={!download ? 'noopener noreferrer' : undefined}
      >
        {buttonContent}
      </motion.a>
    )
  }

  return (
    <motion.button
      className={clsx(baseStyles, variants[variant], sizes[size], className)}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0 }}
      {...props}
    >
      {buttonContent}
    </motion.button>
  )
}

