import { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, useInView } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight,
  BookOpen,
  Users,
  Globe,
  Award,
  Play,
  ChevronDown,
  Star,
  Clock,
  Brain,
  Sparkles,
  Rocket,
  GraduationCap,
  LibraryBig,
  Atom,
  Book,
  Home as HomeIcon
} from 'lucide-react'

import { Button } from '../component/ui/Button'
import { useAuth } from '../contexts/AuthContext'

gsap.registerPlugin(ScrollTrigger)

const Home = () => {
  const { t } = useTranslation()
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  
  const heroRef = useRef<HTMLDivElement>(null)
  const featuresRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const testimonialsRef = useRef<HTMLDivElement>(null)

  const heroInView = useInView(heroRef, { once: true })
  const featuresInView = useInView(featuresRef, { once: true })
  const statsInView = useInView(statsRef, { once: true })
  const testimonialsInView = useInView(testimonialsRef, { once: true })

  // Scroll to top helper
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Navigation with scroll to top
  const navigateTo = (path: string) => {
    navigate(path)
    scrollToTop()
  }

  useEffect(() => {
    // GSAP Animations
    const ctx = gsap.context(() => {
      // Hero parallax effect
      gsap.to('.hero-bg', {
        yPercent: -50,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      })

      // Features animation
      gsap.fromTo('.feature-card',
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: featuresRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
          }
        }
      )

      // Stats counter animation
      gsap.to('.stat-number', {
        innerHTML: function(index, target) {
          return target.dataset.count || '0';
        },
        duration: 2,
        snap: { innerHTML: 1 },
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 80%',
        }
      })
    })

    return () => ctx.revert()
  }, [])

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Learning',
      description: 'Personalized study assistant that adapts to your learning style and provides intelligent recommendations.',
      color: 'from-purple-500 to-indigo-500',
      delay: 0.1,
      path: '/ai-assistant'
    },
    {
      icon: Atom,
      title: '3D Virtual Campus',
      description: 'Immersive 3D campus environment with interactive classrooms, labs, and collaboration spaces.',
      color: 'from-blue-500 to-cyan-500',
      delay: 0.2,
      path: '/campus-3d'
    },
    {
      icon: Users,
      title: 'Real-time Collaboration',
      description: 'Connect with peers, form study groups, and collaborate on projects in real-time.',
      color: 'from-green-500 to-emerald-500',
      delay: 0.3,
      path: '/collaboration'
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Native support for English and Nepali, making education accessible to all students.',
      color: 'from-orange-500 to-red-500',
      delay: 0.4,
      path: '/'
    },
    {
      icon: LibraryBig,
      title: 'Smart Library',
      description: 'AI-powered search across millions of books, papers, and educational resources.',
      color: 'from-pink-500 to-rose-500',
      delay: 0.5,
      path: '/library'
    },
    {
      icon: Award,
      title: 'Gamified Learning',
      description: 'Earn XP, unlock achievements, and compete on leaderboards while learning.',
      color: 'from-yellow-500 to-orange-500',
      delay: 0.6,
      path: '/'
    }
  ]

  const stats = [
    { label: 'Active Students', value: '50000', suffix: '+' },
    { label: 'Courses Available', value: '1000', suffix: '+' },
    { label: 'Learning Hours', value: '100000', suffix: '+' },
    { label: 'Success Rate', value: '95', suffix: '%' }
  ]

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Computer Science Student',
      university: 'Tribhuvan University',
      avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?w=100',
      content: 'EduSphere revolutionized my learning experience. The AI assistant helps me understand complex algorithms in minutes!',
      rating: 5
    },
    {
      name: 'Rajesh Thapa',
      role: 'Engineering Student',
      university: 'Kathmandu University',
      avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?w=100',
      content: 'The 3D campus feature is incredible. I can attend virtual labs and collaborate with classmates as if we were physically together.',
      rating: 5
    },
    {
      name: 'Dr. Maya Gurung',
      role: 'Professor',
      university: 'Pokhara University',
      avatar: 'https://images.pexels.com/photos/1181424/pexels-photo-1181424.jpeg?w=100',
      content: 'As an educator, EduSphere provides me with powerful tools to engage students and track their progress effectively.',
      rating: 5
    }
  ]

  const handleGetStarted = () => {
    if (isAuthenticated) {
      navigateTo('/dashboard')
    } else {
      navigateTo('/auth?mode=signup')
    }
  }

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center">
        {/* Background Elements */}
        <div className="hero-bg absolute inset-0 bg-gradient-to-br from-primary-500/20 via-secondary-500/20 to-accent-500/20"></div>
        <div className="absolute inset-0 bg-dot-pattern opacity-30"></div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary-400/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={heroInView ? { scale: 1 } : {}}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="inline-flex items-center px-6 py-3 rounded-full glass mb-8"
            >
              <Sparkles className="w-5 h-5 text-primary-500 mr-2" />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                🎉 New AI Features Now Available!
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="heading-1 gradient-text mb-6"
            >
              {t('home.hero_title')}
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="heading-3 text-gray-700 dark:text-gray-300 mb-4"
            >
              {t('home.hero_subtitle')}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="body-large text-gray-600 dark:text-gray-400 mb-12 max-w-3xl mx-auto"
            >
              {t('home.hero_description')}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
            >
              <Button
                size="lg"
                onClick={handleGetStarted}
                icon={<Rocket className="w-5 h-5" />}
                className="px-8 py-4 text-lg"
              >
                {t('home.get_started')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>

              <Button
                variant="ghost"
                size="lg"
                onClick={() => navigateTo('/campus-3d')}
                icon={<GraduationCap className="w-5 h-5" />}
                className="px-8 py-4 text-lg"
              >
                {t('home.explore_campus')}
              </Button>

              <Button
                variant="outline"
                size="lg"
                icon={<Play className="w-5 h-5" />}
                className="px-8 py-4 text-lg"
              >
                {t('home.watch_demo')}
              </Button>
            </motion.div>

            {/* Hero Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={heroInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-primary-600 dark:text-primary-400">
                    <span className="stat-number" data-count={stat.value}>0</span>
                    <span>{stat.suffix}</span>
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center text-gray-500 dark:text-gray-400"
          >
            <span className="text-sm mb-2">Scroll to explore</span>
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="section-padding bg-white/50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto container-padding">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={featuresInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="heading-2 gradient-text mb-6">
              {t('home.features_title')}
            </h2>
            <p className="body-large text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              {t('home.features_subtitle')}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 50 }}
                  animate={featuresInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: feature.delay, duration: 0.8 }}
                  className="feature-card card group cursor-pointer"
                  whileHover={{ scale: 1.02, y: -5 }}
                  onClick={() => navigateTo(feature.path)}
                >
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.color} mb-6 group-hover:shadow-lg transition-all duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="heading-4 text-gray-900 dark:text-gray-100 mb-4">
                    {feature.title}
                  </h3>
                  
                  <p className="body-text text-gray-600 dark:text-gray-400 leading-relaxed">
                    {feature.description}
                  </p>

                  <div className="mt-6 flex items-center text-primary-600 dark:text-primary-400 font-medium group-hover:translate-x-2 transition-transform duration-300">
                    <span className="mr-2">Learn more</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="section-padding bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
        <div className="max-w-7xl mx-auto container-padding">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={statsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="heading-2 text-white mb-6">
              Empowering Education Worldwide
            </h2>
            <p className="body-large text-white/80 max-w-3xl mx-auto">
              Join thousands of students and educators who are already transforming their learning experience with EduSphere.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Users, label: 'Students Worldwide', value: '50000', suffix: '+' },
              { icon: BookOpen, label: 'Courses Available', value: '1000', suffix: '+' },
              { icon: Clock, label: 'Hours of Learning', value: '100000', suffix: '+' },
              { icon: Award, label: 'Success Rate', value: '95', suffix: '%' }
            ].map((stat) => {
              const Icon = stat.icon
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={statsInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  className="text-center"
                >
                  <div className="inline-flex p-4 rounded-2xl bg-white/20 mb-4">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="text-4xl md:text-5xl font-bold mb-2">
                    <span className="stat-number" data-count={stat.value}>0</span>
                    <span>{stat.suffix}</span>
                  </div>
                  
                  <div className="text-white/80 font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section ref={testimonialsRef} className="section-padding bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-7xl mx-auto container-padding">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="heading-2 gradient-text mb-6">
              What Our Community Says
            </h2>
            <p className="body-large text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Hear from students and educators who are experiencing the future of education with EduSphere.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 50 }}
                animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="card"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      {testimonial.university}
                    </p>
                  </div>
                </div>

                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>

                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  "{testimonial.content}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 text-white">
        <div className="max-w-4xl mx-auto container-padding text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="heading-2 text-white mb-6">
              Ready to Transform Your Learning Experience?
            </h2>
            
            <p className="body-large text-white/80 mb-12 max-w-2xl mx-auto">
              Join EduSphere today and experience the future of education with AI-powered learning, 
              3D virtual campus, and collaborative tools designed for modern students.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Button
                size="xl"
                variant="secondary"
                onClick={handleGetStarted}
                icon={<Rocket className="w-6 h-6" />}
                className="px-12 py-4 text-xl"
              >
                Get Started Free
              </Button>
              
              <Button
                size="xl"
                variant="ghost"
                onClick={() => navigateTo('/library')}
                icon={<Book className="w-6 h-6" />}
                className="px-12 py-4 text-xl border-2 border-white/30 text-white hover:bg-white/10"
              >
                Explore Library
              </Button>
            </div>

            <p className="text-sm text-white/60 mt-8">
              No credit card required • Start learning in minutes • Join 50,000+ students
            </p>
          </motion.div>
        </div>
      </section>

      {/* Back to top button */}
      <motion.div 
        className="fixed bottom-8 right-8 z-50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <Button
          variant="outline"
          size="icon"
          onClick={scrollToTop}
          className="rounded-full w-12 h-12 shadow-lg bg-white dark:bg-gray-800"
        >
          <HomeIcon className="w-6 h-6" />
        </Button>
      </motion.div>
    </div>
  )
}

export default Home