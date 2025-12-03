'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Linkedin, Mail, MapPin, ArrowUpRight } from 'lucide-react'

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/experience', label: 'Experience' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
]

const socialLinks = [
  { 
    href: 'https://www.linkedin.com/in/chrisyangyang/', 
    label: 'LinkedIn',
    icon: Linkedin 
  },
  { 
    href: 'mailto:chris.yang@shokz.com', 
    label: 'Email',
    icon: Mail 
  },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-gray-50 dark:bg-dark-100 border-t border-gray-200 dark:border-dark-50">
      {/* Decorative gradient */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-white font-bold font-display text-xl shadow-lg">
                  CY
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl">Chris Yang</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    German BD @ Shokz
                  </p>
                </div>
              </motion.div>
            </Link>
            
            <p className="mt-6 text-gray-600 dark:text-gray-400 max-w-md leading-relaxed">
              Driving sports growth in Germany through strategic partnerships and creativity. 
              Building the future of running and endurance sports ecosystem.
            </p>

            <div className="flex items-center gap-2 mt-4 text-sm text-gray-500 dark:text-gray-400">
              <MapPin size={16} className="text-accent" />
              <span>Shenzhen, Guangdong, China</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="group flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-accent dark:hover:text-accent transition-colors"
                  >
                    <span className="link-underline">{link.label}</span>
                    <ArrowUpRight 
                      size={14} 
                      className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" 
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-4">Connect</h4>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-gray-600 dark:text-gray-400 hover:text-accent dark:hover:text-accent transition-colors"
                  >
                    <link.icon size={18} />
                    <span className="link-underline">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 p-4 rounded-xl bg-white dark:bg-dark-50 border border-gray-200 dark:border-dark-50">
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Open to opportunities
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Let's discuss partnerships & collaborations
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-dark-50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {currentYear} Yang (Chris) Yang. Built with passion.
          </p>
          
          <div className="flex items-center gap-4">
            <motion.span
              className="text-xs font-mono text-gray-400 dark:text-gray-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Made with Next.js + Framer Motion
            </motion.span>
          </div>
        </div>
      </div>
    </footer>
  )
}

