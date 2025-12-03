'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import AnimatedSection, { StaggerContainer, StaggerItem } from './ui/AnimatedSection'
import SectionTitle from './ui/SectionTitle'
import { MapPin, GraduationCap, Briefcase, Award } from 'lucide-react'

const highlights = [
  {
    icon: Briefcase,
    title: 'German BD @ Shokz',
    description: 'Leading business development for the German running & endurance sports market',
  },
  {
    icon: Award,
    title: 'Berlin Marathon 2025 Lead',
    description: 'Spearheading the Integrated Marketing Campaign for one of the world\'s top marathons',
  },
  {
    icon: GraduationCap,
    title: 'TUM Graduate (Top 20%)',
    description: 'Technical University of Munich — bridging German & Chinese markets',
  },
  {
    icon: MapPin,
    title: 'Cross-border Experience',
    description: 'Deep understanding of both German and Chinese business cultures',
  },
]

export default function About() {
  return (
    <section className="py-24 md:py-32 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />
      
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <AnimatedSection direction="left" className="relative">
            <div className="relative">
              {/* Decorative frame */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="absolute -inset-4 bg-gradient-to-br from-accent/20 to-accent/5 rounded-3xl blur-xl"
              />
              
              {/* Main image container */}
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-gray-100 dark:bg-dark-50">
                {/* Placeholder image - replace with actual photo */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-accent/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-white text-4xl font-bold font-display shadow-glow">
                      CY
                    </div>
                    <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                      Professional Photo
                    </p>
                  </div>
                </div>
                
                {/* Floating badge */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className="absolute bottom-6 right-6 px-4 py-2 rounded-xl glass backdrop-blur-xl"
                >
                  <p className="text-sm font-semibold text-accent">Available for</p>
                  <p className="text-xs text-gray-600 dark:text-gray-300">Partnerships & Collaboration</p>
                </motion.div>
              </div>

              {/* Experience badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="absolute -bottom-6 -left-6 p-4 rounded-2xl bg-white dark:bg-dark-50 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Briefcase className="text-accent" size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">2+</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Years BD Experience</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </AnimatedSection>

          {/* Content Side */}
          <div>
            <AnimatedSection>
              <SectionTitle
                accent="About Me"
                title="Driving Sports Growth in Germany"
                subtitle="A passionate Business Development professional bridging cultures and building partnerships."
              />
            </AnimatedSection>

            <AnimatedSection delay={0.2} className="mt-8">
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                As the German BD lead at <span className="text-accent font-semibold">Shokz</span>, 
                I'm dedicated to building the running and endurance sports ecosystem in Germany. 
                My flagship project — the <span className="font-semibold">Berlin Marathon 2025 
                Integrated Marketing Campaign</span> — showcases my ability to orchestrate 
                complex, multi-stakeholder initiatives across cultures.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3} className="mt-6">
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                With a degree from the <span className="font-semibold">Technical University of Munich 
                (Top 20%)</span> and hands-on experience in both German and Chinese markets, 
                I bring a unique cross-cultural perspective to every partnership I build.
              </p>
            </AnimatedSection>

            {/* Highlights Grid */}
            <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">
              {highlights.map((item, index) => (
                <StaggerItem key={index}>
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="p-4 rounded-xl bg-gray-50 dark:bg-dark-50 border border-gray-100 dark:border-dark-50 group cursor-default"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                        <item.icon className="text-accent" size={20} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">{item.title}</h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </div>
    </section>
  )
}

