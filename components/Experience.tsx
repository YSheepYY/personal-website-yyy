'use client'

import { motion } from 'framer-motion'
import AnimatedSection, { StaggerContainer, StaggerItem } from './ui/AnimatedSection'
import SectionTitle from './ui/SectionTitle'
import Card from './ui/Card'
import { Calendar, MapPin, TrendingUp, Users, Globe, Award } from 'lucide-react'

const experiences = [
  {
    id: 1,
    company: 'Shokz',
    role: 'BD Marketing Specialist',
    period: '2025 – Present',
    location: 'Shenzhen, China',
    type: 'Full-time',
    logo: '🎧',
    color: 'from-orange-500 to-red-500',
    description: 'Leading business development for German running & endurance sports market, with flagship Berlin Marathon 2025 IMC campaign.',
    highlights: [
      {
        icon: Award,
        title: 'Berlin Marathon 2025 Lead',
        description: 'Managing full partnership with SCC Events: digital activation, expo planning, on-site branding, and runner engagement.',
      },
      {
        icon: Users,
        title: 'Cross-functional Leadership',
        description: 'Coordinated teams across DE markets to deliver landing pages, activations, and athlete seeding programs.',
      },
      {
        icon: Globe,
        title: 'Ecosystem Development',
        description: 'Built partnerships across German running ecosystem: SCC, DLV, Berlin/Hamburg/Munich running crews, gravel cycling.',
      },
      {
        icon: TrendingUp,
        title: 'DLV Co-marketing',
        description: 'Managed DLV partnership, optimizing traffic, CTR & campaign ROI across digital channels.',
      },
    ],
    achievements: [
      { metric: '30K+', label: 'Website clicks via DLV activations' },
      { metric: '15+', label: 'New running-ecosystem partners' },
    ],
  },
  {
    id: 2,
    company: 'BenQ Zowie',
    role: 'Shopify Operational Specialist',
    period: '2024 – 2025',
    location: 'Taipei / Remote',
    type: 'Full-time',
    logo: '🖥️',
    color: 'from-purple-500 to-blue-500',
    description: 'Managed e-commerce operations and digital marketing for premium gaming monitors across US, EU, and Japan markets.',
    highlights: [
      {
        icon: Globe,
        title: 'Multi-Market DTC Operations',
        description: 'Managed Shopify backend & DTC operations for gaming monitors across US/EU/JP markets.',
      },
      {
        icon: TrendingUp,
        title: 'Performance Marketing',
        description: 'Ran Google Ads & Meta Ads campaigns (PMax, retargeting, A/B testing) to drive conversions.',
      },
      {
        icon: Award,
        title: 'Creative Direction',
        description: 'Led creative development for campaigns & landing pages, ensuring brand consistency.',
      },
    ],
    achievements: [
      { metric: 'Improved', label: 'CRO via UX & PDP optimization' },
      { metric: 'Multi-country', label: 'Ad campaigns delivered' },
    ],
  },
]

export default function Experience() {
  return (
    <section className="py-24 md:py-32 bg-gray-50 dark:bg-dark-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="container-custom relative">
        <AnimatedSection className="text-center mb-16">
          <SectionTitle
            accent="Career Journey"
            title="Professional Experience"
            subtitle="Building brands and partnerships across cultures and markets"
            centered
          />
        </AnimatedSection>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <AnimatedSection key={exp.id} delay={index * 0.15}>
              <Card variant="default" hover={false} className="p-8 md:p-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8">
                  {/* Logo */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${exp.color} flex items-center justify-center text-3xl shadow-lg flex-shrink-0`}
                  >
                    {exp.logo}
                  </motion.div>

                  {/* Info */}
                  <div className="flex-grow">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <div>
                        <h3 className="text-2xl font-display font-bold">{exp.company}</h3>
                        <p className="text-lg text-accent font-medium">{exp.role}</p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                          <Calendar size={14} />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin size={14} />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                    <p className="mt-3 text-gray-600 dark:text-gray-400">
                      {exp.description}
                    </p>
                  </div>
                </div>

                {/* Highlights */}
                <StaggerContainer className="grid sm:grid-cols-2 gap-4 mb-8">
                  {exp.highlights.map((highlight, hIndex) => (
                    <StaggerItem key={hIndex}>
                      <motion.div
                        whileHover={{ x: 5 }}
                        className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-dark-100 border border-gray-100 dark:border-dark-50"
                      >
                        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <highlight.icon className="text-accent" size={20} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm">{highlight.title}</h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">
                            {highlight.description}
                          </p>
                        </div>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>

                {/* Achievements */}
                <div className="flex flex-wrap gap-4 pt-6 border-t border-gray-100 dark:border-dark-50">
                  <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 self-center">
                    Key Outcomes:
                  </span>
                  {exp.achievements.map((achievement, aIndex) => (
                    <motion.div
                      key={aIndex}
                      whileHover={{ scale: 1.05 }}
                      className="px-4 py-2 rounded-full bg-accent/10 border border-accent/20"
                    >
                      <span className="text-accent font-bold">{achievement.metric}</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400 ml-2">
                        {achievement.label}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}

