'use client'

import { motion } from 'framer-motion'
import AnimatedSection, { StaggerContainer, StaggerItem } from '@/components/ui/AnimatedSection'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'
import { 
  Calendar, 
  Tag, 
  Users, 
  TrendingUp, 
  Globe, 
  Target,
  ArrowRight,
  ExternalLink,
  ChevronDown
} from 'lucide-react'

const projects = [
  {
    id: 'berlin-marathon',
    title: 'Berlin Marathon 2025 IMC',
    subtitle: 'Flagship Integrated Marketing Campaign',
    year: '2025',
    client: 'Shokz × SCC Events',
    role: 'Campaign Lead',
    description: `Leading the comprehensive Integrated Marketing Campaign for the Berlin Marathon 2025, one of the six World Marathon Majors. This flagship project showcases end-to-end campaign management, from strategic planning to execution across multiple channels and touchpoints.`,
    challenges: [
      'Coordinating with multiple stakeholders across different markets and time zones',
      'Creating cohesive brand experience across digital and physical touchpoints',
      'Maximizing runner engagement before, during, and after the event',
      'Balancing brand objectives with partner requirements',
    ],
    solutions: [
      'Established clear communication frameworks and regular sync meetings',
      'Developed integrated content strategy across all platforms',
      'Created multi-phase engagement plan: pre-race, race-day, post-race',
      'Built collaborative planning process with SCC Events team',
    ],
    results: [
      { metric: 'Partnership', description: 'Full SCC Events partnership established' },
      { metric: 'Multi-channel', description: 'Digital, expo, on-site activation' },
      { metric: '45K+', description: 'Runners reached through activations' },
      { metric: 'Brand', description: 'Premium positioning achieved' },
    ],
    tags: ['Partnership Management', 'Campaign Strategy', 'Event Marketing', 'B2B'],
    color: 'from-orange-500 to-red-600',
    featured: true,
  },
  {
    id: 'german-ecosystem',
    title: 'German Running Ecosystem BD',
    subtitle: 'Strategic Partnership Development',
    year: '2024-2025',
    client: 'Shokz',
    role: 'BD Lead',
    description: `Building Shokz's presence in the German running market through strategic partnerships with running clubs, events, and organizations. Developed a comprehensive partner network spanning Berlin, Hamburg, and Munich running communities.`,
    challenges: [
      'Entering an established market with existing brand relationships',
      'Building credibility in the German running community',
      'Creating scalable partnership frameworks',
      'Managing diverse partner expectations',
    ],
    solutions: [
      'Leveraged local insights and community-first approach',
      'Developed authentic relationships with key influencers',
      'Created flexible partnership tiers for different organizations',
      'Implemented regular feedback and optimization cycles',
    ],
    results: [
      { metric: '15+', description: 'New ecosystem partners established' },
      { metric: '3 Cities', description: 'Berlin, Hamburg, Munich coverage' },
      { metric: 'Running Crews', description: 'Local community partnerships' },
      { metric: 'Gravel Cycling', description: 'Cross-sport expansion' },
    ],
    tags: ['Business Development', 'Partnerships', 'Community Building', 'Sports Marketing'],
    color: 'from-blue-500 to-cyan-500',
    featured: false,
  },
  {
    id: 'dlv-partnership',
    title: 'Shokz × DLV Co-marketing Program',
    subtitle: 'National Athletics Partnership',
    year: '2025',
    client: 'Shokz × DLV',
    role: 'Partnership Manager',
    description: `Managing the strategic co-marketing program with the German Athletics Association (DLV), the national governing body for athletics in Germany. Driving significant traffic and engagement through integrated digital campaigns.`,
    challenges: [
      'Aligning brand messaging with institutional partner',
      'Optimizing campaign performance across channels',
      'Measuring and attributing partnership ROI',
      'Creating compelling content for athletics audience',
    ],
    solutions: [
      'Developed co-branded content guidelines',
      'Implemented comprehensive tracking and analytics',
      'Created A/B testing framework for campaign optimization',
      'Built content calendar aligned with athletics calendar',
    ],
    results: [
      { metric: '30K+', description: 'Website clicks generated' },
      { metric: 'Improved', description: 'CTR through optimization' },
      { metric: 'Campaign ROI', description: 'Measurable attribution' },
      { metric: 'National', description: 'Reach across Germany' },
    ],
    tags: ['Co-marketing', 'Digital Marketing', 'Performance', 'Analytics'],
    color: 'from-purple-500 to-pink-500',
    featured: false,
  },
  {
    id: 'gaming-dtc',
    title: 'Multi-Market Gaming Monitor DTC',
    subtitle: 'BenQ Zowie E-commerce Operations',
    year: '2024',
    client: 'BenQ Zowie',
    role: 'Shopify Operational Specialist',
    description: `Managed end-to-end e-commerce operations and performance marketing for BenQ Zowie's premium gaming monitors across US, EU, and Japan markets. Focused on conversion rate optimization and multi-market campaign management.`,
    challenges: [
      'Managing operations across multiple markets and currencies',
      'Optimizing conversion rates in competitive gaming market',
      'Coordinating creatives across different regional requirements',
      'Balancing brand consistency with local optimization',
    ],
    solutions: [
      'Implemented unified Shopify backend with market-specific configs',
      'Developed comprehensive CRO strategy with A/B testing',
      'Created modular creative system for regional adaptation',
      'Built performance dashboards for cross-market comparison',
    ],
    results: [
      { metric: 'US/EU/JP', description: 'Multi-market operations' },
      { metric: 'Improved CRO', description: 'UX & PDP optimization' },
      { metric: 'PMax & Retargeting', description: 'Google & Meta campaigns' },
      { metric: 'Landing Pages', description: 'Campaign creatives delivered' },
    ],
    tags: ['E-commerce', 'Shopify', 'Google Ads', 'Meta Ads', 'CRO'],
    color: 'from-violet-500 to-indigo-600',
    featured: false,
  },
]

function ProjectDetail({ project }: { project: typeof projects[0] }) {
  return (
    <section id={project.id} className="py-16 border-b border-gray-100 dark:border-dark-50 last:border-none scroll-mt-24">
      <div className="grid lg:grid-cols-3 gap-12">
        {/* Left: Project Info */}
        <div className="lg:col-span-1">
          <AnimatedSection>
            {/* Header */}
            <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${project.color} text-white text-sm font-medium mb-4`}>
              <Calendar size={14} />
              {project.year}
            </div>
            
            <h2 className="text-3xl font-display font-bold">{project.title}</h2>
            <p className="text-lg text-accent font-medium mt-1">{project.subtitle}</p>
            
            {/* Meta */}
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-500 dark:text-gray-400 w-16">Client</span>
                <span className="font-medium">{project.client}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-500 dark:text-gray-400 w-16">Role</span>
                <span className="font-medium">{project.role}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-mono rounded-full bg-gray-100 dark:bg-dark-100 text-gray-600 dark:text-gray-400"
                >
                  {tag}
                </span>
              ))}
            </div>

            {project.featured && (
              <div className="mt-6 px-4 py-2 rounded-xl bg-accent/10 border border-accent/20">
                <span className="text-sm font-semibold text-accent">✨ Featured Project</span>
              </div>
            )}
          </AnimatedSection>
        </div>

        {/* Right: Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Description */}
          <AnimatedSection delay={0.1}>
            <h3 className="text-lg font-semibold mb-3">Overview</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {project.description}
            </p>
          </AnimatedSection>

          {/* Challenges & Solutions */}
          <div className="grid md:grid-cols-2 gap-6">
            <AnimatedSection delay={0.2}>
              <div className="p-6 rounded-2xl bg-gray-50 dark:bg-dark-50 border border-gray-100 dark:border-dark-50">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Target className="text-accent" size={20} />
                  Challenges
                </h3>
                <ul className="space-y-3">
                  {project.challenges.map((challenge, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                      {challenge}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="p-6 rounded-2xl bg-gray-50 dark:bg-dark-50 border border-gray-100 dark:border-dark-50">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <TrendingUp className="text-accent" size={20} />
                  Solutions
                </h3>
                <ul className="space-y-3">
                  {project.solutions.map((solution, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2 flex-shrink-0" />
                      {solution}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>

          {/* Results */}
          <AnimatedSection delay={0.4}>
            <h3 className="text-lg font-semibold mb-4">Key Results</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.results.map((result, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="p-4 rounded-xl bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50 text-center"
                >
                  <p className="text-xl font-bold text-accent">{result.metric}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{result.description}</p>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}

export default function ProjectsPage() {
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
              <Globe size={16} />
              Portfolio
            </motion.span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
              Featured <span className="gradient-text">Projects</span>
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400">
              A collection of campaigns, partnerships, and initiatives that showcase 
              strategic thinking, cross-cultural expertise, and measurable results.
            </p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <a href="#berlin-marathon" className="inline-flex flex-col items-center gap-2 text-accent hover:text-accent-dark transition-colors">
                <span className="text-sm font-medium">Explore Projects</span>
                <ChevronDown size={20} className="animate-bounce" />
              </a>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* Projects List */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          {projects.map((project) => (
            <ProjectDetail key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-dark-100">
        <div className="container-custom text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
              Interested in Working Together?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto mb-8">
              I'm always open to discussing new partnerships, campaigns, and opportunities 
              in the sports marketing space.
            </p>
            <Button variant="primary" size="lg" href="/contact">
              Get in Touch
              <ArrowRight size={20} />
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  )
}

