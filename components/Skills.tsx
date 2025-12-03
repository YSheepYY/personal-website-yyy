'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import AnimatedSection, { StaggerContainer, StaggerItem } from './ui/AnimatedSection'
import SectionTitle from './ui/SectionTitle'
import { 
  Briefcase, 
  Target, 
  TrendingUp, 
  Users, 
  Megaphone, 
  Globe,
  Mic,
  Zap
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Skill {
  icon: LucideIcon
  name: string
  level: number
  category: string
}

const skills: Skill[] = [
  {
    icon: Briefcase,
    name: 'Business Development',
    level: 95,
    category: 'Core',
  },
  {
    icon: Users,
    name: 'Partnership Management',
    level: 92,
    category: 'Core',
  },
  {
    icon: Target,
    name: 'Campaign Strategy',
    level: 90,
    category: 'Marketing',
  },
  {
    icon: Zap,
    name: 'Running & Endurance Sports',
    level: 88,
    category: 'Industry',
  },
  {
    icon: TrendingUp,
    name: 'Digital Marketing',
    level: 85,
    category: 'Marketing',
  },
  {
    icon: Globe,
    name: 'Cross-functional Communication',
    level: 90,
    category: 'Soft Skills',
  },
  {
    icon: Mic,
    name: 'Public Speaking',
    level: 82,
    category: 'Soft Skills',
  },
  {
    icon: Megaphone,
    name: 'Google & Meta Ads',
    level: 80,
    category: 'Technical',
  },
]

const categories = ['Core', 'Marketing', 'Industry', 'Soft Skills', 'Technical']

function SkillBadge({ skill, index }: { skill: Skill; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const IconComponent = skill.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={isInView ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.8, y: 20 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.08,
        type: 'spring',
        stiffness: 200,
        damping: 20
      }}
      whileHover={{ 
        scale: 1.05, 
        y: -5,
        transition: { duration: 0.2 }
      }}
      className="group relative"
    >
      <div className="relative p-6 rounded-2xl bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50 shadow-sm hover:shadow-xl hover:border-accent/30 transition-all duration-300 overflow-hidden">
        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 skill-shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <div className="relative">
          {/* Icon */}
          <motion.div
            whileHover={{ rotate: 10 }}
            className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors"
          >
            <IconComponent className="text-accent" size={24} />
          </motion.div>

          {/* Name */}
          <h4 className="font-semibold text-base mb-2">{skill.name}</h4>

          {/* Progress bar */}
          <div className="h-1.5 bg-gray-100 dark:bg-dark-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
              transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-accent to-accent-light rounded-full"
            />
          </div>

          {/* Category tag */}
          <span className="inline-block mt-3 px-2 py-1 text-xs font-mono rounded-md bg-gray-100 dark:bg-dark-100 text-gray-500 dark:text-gray-400">
            {skill.category}
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl translate-x-1/2 pointer-events-none" />

      <div className="container-custom relative">
        <AnimatedSection className="text-center mb-16">
          <SectionTitle
            accent="Expertise"
            title="Skills & Competencies"
            subtitle="A blend of business acumen, marketing expertise, and cross-cultural communication"
            centered
          />
        </AnimatedSection>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <SkillBadge key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* Tools & Platforms */}
        <AnimatedSection delay={0.3} className="mt-16">
          <div className="p-8 rounded-3xl bg-gray-50 dark:bg-dark-50 border border-gray-100 dark:border-dark-100">
            <h3 className="text-lg font-semibold mb-6 text-center">Tools & Platforms</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'Google Ads',
                'Meta Ads',
                'Shopify',
                'Google Analytics',
                'Salesforce',
                'HubSpot',
                'Notion',
                'Figma',
                'Slack',
                'Asana',
              ].map((tool, index) => (
                <motion.span
                  key={tool}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(255, 107, 53, 0.1)' }}
                  className="px-4 py-2 rounded-full bg-white dark:bg-dark-100 border border-gray-200 dark:border-dark-50 text-sm font-medium cursor-default transition-all"
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Languages */}
        <AnimatedSection delay={0.4} className="mt-8">
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { lang: 'Chinese', level: 'Native', flag: '🇨🇳' },
              { lang: 'English', level: 'Fluent', flag: '🇬🇧' },
              { lang: 'German', level: 'Professional', flag: '🇩🇪' },
            ].map((language, index) => (
              <motion.div
                key={language.lang}
                whileHover={{ y: -5 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50"
              >
                <span className="text-4xl">{language.flag}</span>
                <div>
                  <p className="font-semibold">{language.lang}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{language.level}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}

