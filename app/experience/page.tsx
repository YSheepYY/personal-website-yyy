'use client'

import { motion } from 'framer-motion'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'
import { 
  Calendar, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Award, 
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Building2,
  Target,
  Users,
  Globe,
  TrendingUp
} from 'lucide-react'

const experiences = [
  {
    company: 'Shokz',
    role: 'BD Marketing Specialist - German Market',
    period: 'Jan 2025 – Present',
    location: 'Shenzhen, China',
    type: 'Full-time',
    logo: '🎧',
    color: 'from-orange-500 to-red-500',
    description: 'Leading business development and marketing initiatives for the German running and endurance sports market.',
    responsibilities: [
      {
        title: 'Berlin Marathon 2025 IMC Lead',
        details: 'Managing the flagship Integrated Marketing Campaign in partnership with SCC Events, coordinating digital activation, expo planning, on-site branding, and runner engagement across all touchpoints.',
      },
      {
        title: 'Cross-functional Team Leadership',
        details: 'Coordinating teams across German markets to deliver landing pages, activation campaigns, and athlete seeding programs with consistent brand messaging.',
      },
      {
        title: 'German Running Ecosystem Development',
        details: 'Building strategic partnerships across the German running ecosystem including SCC Events, DLV, running crews in Berlin/Hamburg/Munich, and gravel cycling communities.',
      },
      {
        title: 'DLV Co-marketing Management',
        details: 'Managing the German Athletics Association partnership, optimizing traffic generation, CTR, and overall campaign ROI through data-driven strategies.',
      },
    ],
    achievements: [
      '30K+ website clicks generated through DLV digital activations',
      '15+ new running-ecosystem partnerships established',
      'Successful Berlin Marathon 2025 partnership execution',
    ],
  },
  {
    company: 'BenQ Zowie',
    role: 'Shopify Operational Specialist',
    period: 'Jun 2024 – Jan 2025',
    location: 'Taipei / Remote',
    type: 'Full-time',
    logo: '🖥️',
    color: 'from-purple-500 to-blue-500',
    description: 'Managed e-commerce operations and digital marketing for premium gaming monitors across multiple international markets.',
    responsibilities: [
      {
        title: 'Multi-Market DTC Operations',
        details: 'Managed Shopify backend and direct-to-consumer operations for gaming monitors across US, EU, and Japan markets, ensuring smooth customer experiences.',
      },
      {
        title: 'Performance Marketing',
        details: 'Ran Google Ads and Meta Ads campaigns including Performance Max, retargeting, and A/B testing strategies to drive conversions and optimize ROAS.',
      },
      {
        title: 'Creative Development',
        details: 'Led creative direction for campaign assets and landing pages, ensuring brand consistency while optimizing for conversion.',
      },
    ],
    achievements: [
      'Improved CRO through UX and PDP optimization',
      'Delivered successful multi-country ad campaigns',
      'Streamlined cross-market operations',
    ],
  },
]

const education = [
  {
    institution: 'Technical University of Munich (TUM)',
    degree: 'Master of Science',
    field: 'Management & Technology',
    period: '2021 – 2023',
    location: 'Munich, Germany',
    achievement: 'Top 20% of graduating class',
    description: 'Combined technical expertise with business acumen, focusing on technology management and innovation.',
    logo: '🎓',
    color: 'from-blue-600 to-indigo-600',
  },
]

const certifications = [
  { name: 'Google Ads Certification', issuer: 'Google', year: '2024' },
  { name: 'Meta Blueprint', issuer: 'Meta', year: '2024' },
  { name: 'Shopify Partner', issuer: 'Shopify', year: '2024' },
]

export default function ExperiencePage() {
  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 relative overflow-hidden hero-bg">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        
        <div className="container-custom relative">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6"
            >
              <Briefcase size={16} />
              Professional Journey
            </motion.span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
              My <span className="gradient-text">Experience</span>
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400">
              From gaming monitors to running ecosystems — building brands and 
              partnerships across cultures and industries.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Work Experience */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <AnimatedSection className="mb-12">
            <SectionTitle
              accent="Career"
              title="Work Experience"
              subtitle="Roles where I've driven growth through strategic partnerships and marketing excellence"
            />
          </AnimatedSection>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <AnimatedSection key={exp.company} delay={index * 0.1}>
                <div className="p-8 md:p-10 rounded-3xl bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50 shadow-lg hover:shadow-xl transition-shadow">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${exp.color} flex items-center justify-center text-3xl shadow-lg flex-shrink-0`}
                    >
                      {exp.logo}
                    </motion.div>

                    <div className="flex-grow">
                      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                        <div>
                          <h3 className="text-2xl font-display font-bold">{exp.company}</h3>
                          <p className="text-lg text-accent font-medium">{exp.role}</p>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 dark:bg-dark-100">
                            <Calendar size={14} />
                            {exp.period}
                          </span>
                          <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gray-100 dark:bg-dark-100">
                            <MapPin size={14} />
                            {exp.location}
                          </span>
                        </div>
                      </div>
                      <p className="mt-4 text-gray-600 dark:text-gray-400">
                        {exp.description}
                      </p>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="mb-8">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
                      Key Responsibilities
                    </h4>
                    <StaggerContainer className="grid md:grid-cols-2 gap-4">
                      {exp.responsibilities.map((resp, idx) => (
                        <StaggerItem key={idx}>
                          <motion.div
                            whileHover={{ x: 5 }}
                            className="p-4 rounded-xl bg-gray-50 dark:bg-dark-100 border border-gray-100 dark:border-dark-50"
                          >
                            <h5 className="font-semibold text-sm flex items-center gap-2 mb-2">
                              <ChevronRight className="text-accent" size={16} />
                              {resp.title}
                            </h5>
                            <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed pl-6">
                              {resp.details}
                            </p>
                          </motion.div>
                        </StaggerItem>
                      ))}
                    </StaggerContainer>
                  </div>

                  {/* Achievements */}
                  <div className="pt-6 border-t border-gray-100 dark:border-dark-50">
                    <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
                      Key Achievements
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {exp.achievements.map((achievement, idx) => (
                        <motion.span
                          key={idx}
                          whileHover={{ scale: 1.05 }}
                          className="px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-sm"
                        >
                          <Award className="inline text-accent mr-2" size={14} />
                          {achievement}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-dark-100">
        <div className="container-custom">
          <AnimatedSection className="mb-12">
            <SectionTitle
              accent="Education"
              title="Academic Background"
              subtitle="Building the foundation for cross-cultural business excellence"
            />
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Education Card */}
            {education.map((edu, index) => (
              <AnimatedSection key={edu.institution} delay={0.1}>
                <div className="p-8 rounded-3xl bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50 shadow-lg h-full">
                  <div className="flex items-start gap-4 mb-6">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${edu.color} flex items-center justify-center text-2xl shadow-lg flex-shrink-0`}
                    >
                      {edu.logo}
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-display font-bold">{edu.institution}</h3>
                      <p className="text-accent font-medium">{edu.degree} in {edu.field}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={14} />
                      {edu.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} />
                      {edu.location}
                    </span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {edu.description}
                  </p>

                  <div className="px-4 py-2 rounded-xl bg-accent/10 border border-accent/20 inline-block">
                    <span className="text-sm font-semibold text-accent">
                      🏆 {edu.achievement}
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            ))}

            {/* Certifications Card */}
            <AnimatedSection delay={0.2}>
              <div className="p-8 rounded-3xl bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50 shadow-lg h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-2xl shadow-lg">
                    📜
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-bold">Certifications</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm">Professional credentials</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {certifications.map((cert, idx) => (
                    <motion.div
                      key={cert.name}
                      whileHover={{ x: 5 }}
                      className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-dark-100 border border-gray-100 dark:border-dark-50"
                    >
                      <div>
                        <p className="font-semibold">{cert.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{cert.issuer}</p>
                      </div>
                      <span className="px-3 py-1 text-xs font-mono rounded-full bg-accent/10 text-accent">
                        {cert.year}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Skills Summary */}
      <section className="py-16 md:py-24">
        <div className="container-custom">
          <AnimatedSection className="text-center mb-12">
            <SectionTitle
              accent="Expertise"
              title="Core Competencies"
              subtitle="The skills that drive results across my work"
              centered
            />
          </AnimatedSection>

          <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: Target, name: 'Business Development', desc: 'Strategic growth' },
              { icon: Users, name: 'Partnership Management', desc: 'Relationship building' },
              { icon: Globe, name: 'Cross-cultural Communication', desc: 'DE/CN expertise' },
              { icon: TrendingUp, name: 'Digital Marketing', desc: 'Performance driven' },
            ].map((skill, index) => (
              <StaggerItem key={skill.name}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  className="p-6 rounded-2xl bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50 shadow-lg text-center group"
                >
                  <div className="w-14 h-14 mx-auto rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                    <skill.icon className="text-accent" size={28} />
                  </div>
                  <h4 className="font-semibold mb-1">{skill.name}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{skill.desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-dark-100">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Let's Connect
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto mb-8">
              Interested in my background? I'd love to discuss how my experience 
              can contribute to your team or project.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="primary" size="lg" href="/contact">
                Get in Touch
                <ArrowRight size={20} />
              </Button>
              <Button variant="outline" size="lg" href="/Chris_Yang_Resume.pdf" download>
                Download Resume
                <ExternalLink size={18} />
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

