'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import AnimatedSection, { StaggerContainer, StaggerItem } from './ui/AnimatedSection'
import SectionTitle from './ui/SectionTitle'
import Button from './ui/Button'
import { ArrowUpRight, ExternalLink, Calendar, Tag } from 'lucide-react'
import Link from 'next/link'

const projects = [
  {
    id: 1,
    title: 'Berlin Marathon 2025 IMC',
    subtitle: 'Flagship Integrated Marketing Campaign',
    description: 'Leading the comprehensive marketing partnership with SCC Events for one of the world\'s most prestigious marathons. Managing digital activations, expo presence, on-site branding, and runner engagement initiatives.',
    image: '/images/berlin-marathon.jpg',
    tags: ['Partnership', 'Campaign', 'Sports Marketing', 'B2B'],
    color: 'from-orange-500 to-red-600',
    year: '2025',
    featured: true,
    link: '/projects#berlin-marathon',
  },
  {
    id: 2,
    title: 'German Running Ecosystem BD',
    subtitle: 'Strategic Partnership Development',
    description: 'Building Shokz\'s presence in the German running market through strategic partnerships with running clubs, events, and organizations across Berlin, Hamburg, and Munich.',
    image: '/images/running-ecosystem.jpg',
    tags: ['Business Development', 'Partnerships', 'Community'],
    color: 'from-blue-500 to-cyan-500',
    year: '2024-25',
    featured: false,
    link: '/projects#german-ecosystem',
  },
  {
    id: 3,
    title: 'Shokz × DLV Co-marketing',
    subtitle: 'National Athletics Partnership',
    description: 'Managing the co-marketing program with German Athletics Association (DLV), driving 30K+ website clicks through digital activations and optimizing campaign performance.',
    image: '/images/dlv-partnership.jpg',
    tags: ['Co-marketing', 'Digital', 'Performance'],
    color: 'from-purple-500 to-pink-500',
    year: '2025',
    featured: false,
    link: '/projects#dlv-partnership',
  },
  {
    id: 4,
    title: 'Multi-Market Gaming DTC',
    subtitle: 'BenQ Zowie E-commerce Operations',
    description: 'Managed Shopify operations and performance marketing campaigns for premium gaming monitors across US, EU, and Japan markets with focus on CRO and user experience.',
    image: '/images/gaming-dtc.jpg',
    tags: ['E-commerce', 'Google Ads', 'Meta Ads', 'CRO'],
    color: 'from-violet-500 to-indigo-600',
    year: '2024',
    featured: false,
    link: '/projects#gaming-dtc',
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 500, damping: 50 })
  const mouseYSpring = useSpring(y, { stiffness: 500, damping: 50 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7.5deg', '-7.5deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7.5deg', '7.5deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: isHovered ? rotateX : 0,
        rotateY: isHovered ? rotateY : 0,
        transformStyle: 'preserve-3d',
      }}
      className={`group relative ${project.featured ? 'md:col-span-2' : ''}`}
    >
      <div className="relative h-full rounded-3xl overflow-hidden bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50 shadow-lg hover:shadow-2xl transition-shadow duration-500">
        {/* Image/Gradient Background */}
        <div className={`relative h-48 ${project.featured ? 'md:h-64' : ''} overflow-hidden`}>
          <div className={`absolute inset-0 bg-gradient-to-br ${project.color}`} />
          <div className="absolute inset-0 bg-black/20" />
          
          {/* Decorative elements */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-white/10 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/10 rounded-full"
          />

          {/* Year badge */}
          <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-sm font-medium">
            <Calendar size={14} className="inline mr-1" />
            {project.year}
          </div>

          {/* Featured badge */}
          {project.featured && (
            <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-accent text-white text-sm font-bold">
              Featured
            </div>
          )}

          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end justify-center pb-6"
          >
            <Link href={project.link}>
              <motion.span
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: isHovered ? 0 : 20, opacity: isHovered ? 1 : 0 }}
                className="px-4 py-2 rounded-full bg-white text-dark-200 font-medium text-sm flex items-center gap-2"
              >
                View Project <ArrowUpRight size={16} />
              </motion.span>
            </Link>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="text-xl font-display font-bold group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="text-sm text-accent font-medium mt-1">{project.subtitle}</p>
          <p className="mt-3 text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 text-xs font-mono rounded-md bg-gray-100 dark:bg-dark-100 text-gray-600 dark:text-gray-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section className="py-24 md:py-32 bg-gray-50 dark:bg-dark-100 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="container-custom relative">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <AnimatedSection>
            <SectionTitle
              accent="Portfolio"
              title="Featured Projects"
              subtitle="Campaigns and initiatives that showcase strategic thinking and execution"
            />
          </AnimatedSection>
          
          <AnimatedSection delay={0.2}>
            <Link href="/projects">
              <Button variant="outline" size="md">
                View All Projects
                <ExternalLink size={16} />
              </Button>
            </Link>
          </AnimatedSection>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 0.1}>
              <ProjectCard project={project} index={index} />
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

