'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import SectionTitle from '@/components/ui/SectionTitle'
import Button from '@/components/ui/Button'
import { 
  Send, 
  Mail, 
  Linkedin, 
  MapPin, 
  CheckCircle, 
  Loader2,
  MessageSquare,
  Phone,
  Clock,
  Globe
} from 'lucide-react'

const contactMethods = [
  {
    icon: Mail,
    title: 'Email',
    value: 'chris.yang@shokz.com',
    description: 'Best for detailed inquiries',
    href: 'mailto:chris.yang@shokz.com',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: Linkedin,
    title: 'LinkedIn',
    value: 'in/chrisyangyang',
    description: 'Let\'s connect professionally',
    href: 'https://www.linkedin.com/in/chrisyangyang/',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Shenzhen, China',
    description: 'GMT+8 Timezone',
    color: 'from-green-500 to-emerald-500',
  },
]

const availability = [
  { day: 'Mon - Fri', hours: '9:00 AM - 6:00 PM (GMT+8)', available: true },
  { day: 'Weekend', hours: 'Limited availability', available: false },
]

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    type: 'partnership',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: '', email: '', company: '', subject: '', type: 'partnership', message: '' })
    
    setTimeout(() => setIsSubmitted(false), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="pt-24">
      {/* Hero */}
      <section className="py-16 md:py-24 relative overflow-hidden hero-bg">
        <div className="absolute inset-0 grid-pattern opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-glow-gradient opacity-50 pointer-events-none" />
        
        <div className="container-custom relative">
          <AnimatedSection className="text-center max-w-3xl mx-auto">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-medium mb-6"
            >
              <MessageSquare size={16} />
              Get in Touch
            </motion.span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold">
              Let's <span className="gradient-text">Connect</span>
            </h1>
            
            <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-400">
              Whether you're interested in partnerships, collaborations, or just want to 
              chat about sports marketing — I'd love to hear from you.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-12 md:py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {contactMethods.map((method, index) => (
              <AnimatedSection key={method.title} delay={index * 0.1}>
                {method.href ? (
                  <motion.a
                    href={method.href}
                    target={method.href.startsWith('http') ? '_blank' : undefined}
                    rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="block p-6 rounded-2xl bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50 shadow-lg hover:shadow-xl transition-shadow group"
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-4 shadow-lg`}>
                      <method.icon className="text-white" size={24} />
                    </div>
                    <h3 className="font-display font-bold text-lg mb-1">{method.title}</h3>
                    <p className="text-accent font-medium group-hover:underline">{method.value}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{method.description}</p>
                  </motion.a>
                ) : (
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    className="p-6 rounded-2xl bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50 shadow-lg"
                  >
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-4 shadow-lg`}>
                      <method.icon className="text-white" size={24} />
                    </div>
                    <h3 className="font-display font-bold text-lg mb-1">{method.title}</h3>
                    <p className="font-medium">{method.value}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{method.description}</p>
                  </motion.div>
                )}
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-dark-100">
        <div className="container-custom">
          <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
            {/* Left Column */}
            <div className="lg:col-span-2 space-y-8">
              <AnimatedSection direction="left">
                <SectionTitle
                  accent="Send a Message"
                  title="How Can I Help?"
                  subtitle="Fill out the form and I'll get back to you as soon as possible."
                />
              </AnimatedSection>

              {/* Availability */}
              <AnimatedSection direction="left" delay={0.2}>
                <div className="p-6 rounded-2xl bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50">
                  <h3 className="font-semibold flex items-center gap-2 mb-4">
                    <Clock className="text-accent" size={18} />
                    Availability
                  </h3>
                  <div className="space-y-3">
                    {availability.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between text-sm">
                        <span className="font-medium">{item.day}</span>
                        <span className={`flex items-center gap-2 ${item.available ? 'text-green-500' : 'text-gray-500 dark:text-gray-400'}`}>
                          <span className={`w-2 h-2 rounded-full ${item.available ? 'bg-green-500' : 'bg-gray-400'}`} />
                          {item.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </AnimatedSection>

              {/* Response Time */}
              <AnimatedSection direction="left" delay={0.3}>
                <div className="p-6 rounded-2xl bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                      <Globe className="text-accent" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Working Across Time Zones</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        I work with partners across Germany and China. 
                        Flexible with meeting times to accommodate different schedules.
                      </p>
                    </div>
                  </div>
                </div>
              </AnimatedSection>

              {/* Quick Response Note */}
              <AnimatedSection direction="left" delay={0.4}>
                <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                  <CheckCircle className="text-green-500" size={18} />
                  <span>Typical response time: Within 24 hours</span>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Column - Form */}
            <AnimatedSection direction="right" className="lg:col-span-3">
              <form 
                onSubmit={handleSubmit} 
                className="p-8 md:p-10 rounded-3xl bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50 shadow-xl"
              >
                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-100 border border-gray-200 dark:border-dark-50 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-100 border border-gray-200 dark:border-dark-50 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                      placeholder="you@company.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium mb-2">
                      Company / Organization
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formState.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-100 border border-gray-200 dark:border-dark-50 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                      placeholder="Your company"
                    />
                  </div>
                  <div>
                    <label htmlFor="type" className="block text-sm font-medium mb-2">
                      Inquiry Type
                    </label>
                    <select
                      id="type"
                      name="type"
                      value={formState.type}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-100 border border-gray-200 dark:border-dark-50 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    >
                      <option value="partnership">Partnership Opportunity</option>
                      <option value="collaboration">Collaboration</option>
                      <option value="speaking">Speaking Engagement</option>
                      <option value="job">Job Opportunity</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label htmlFor="subject" className="block text-sm font-medium mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formState.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-100 border border-gray-200 dark:border-dark-50 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    placeholder="What's this about?"
                  />
                </div>

                <div className="mb-8">
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-dark-100 border border-gray-200 dark:border-dark-50 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all resize-none"
                    placeholder="Tell me more about your project, partnership idea, or how I can help..."
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting || isSubmitted}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending Message...
                    </>
                  ) : isSubmitted ? (
                    <>
                      <CheckCircle size={20} />
                      Message Sent Successfully!
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </Button>

                {isSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
                  >
                    <p className="text-center text-sm text-green-700 dark:text-green-400">
                      <strong>Thank you for reaching out!</strong><br />
                      I'll review your message and get back to you within 24 hours.
                    </p>
                  </motion.div>
                )}
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24">
        <div className="container-custom max-w-4xl">
          <AnimatedSection className="text-center mb-12">
            <SectionTitle
              accent="FAQ"
              title="Frequently Asked Questions"
              centered
            />
          </AnimatedSection>

          <div className="space-y-4">
            {[
              {
                q: 'What types of partnerships are you open to?',
                a: 'I\'m interested in strategic partnerships in the running and endurance sports space, brand collaborations, event sponsorships, and cross-border business development opportunities between Germany and China.',
              },
              {
                q: 'Do you offer consulting services?',
                a: 'Yes, I\'m available for consulting on sports marketing strategy, German market entry, and partnership development. Feel free to reach out to discuss your specific needs.',
              },
              {
                q: 'What\'s your preferred method of communication?',
                a: 'Email works best for initial inquiries. For ongoing projects, I\'m flexible with video calls, messaging apps, or whatever works best for the collaboration.',
              },
              {
                q: 'Are you available for speaking engagements?',
                a: 'Absolutely! I enjoy sharing insights about cross-cultural marketing, sports partnerships, and building brand presence in the German market.',
              },
            ].map((faq, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1}>
                <motion.div
                  whileHover={{ x: 5 }}
                  className="p-6 rounded-2xl bg-white dark:bg-dark-50 border border-gray-100 dark:border-dark-50"
                >
                  <h3 className="font-semibold text-lg mb-2">{faq.q}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{faq.a}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

