import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Heart,
  ExternalLink,
  Sparkles,
  Rocket
} from 'lucide-react'

const Footer = () => {
  const { t } = useTranslation()
  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: t('footer.quick_links'),
      links: [
        { name: t('navigation.home'), href: '/' },
        { name: t('navigation.library'), href: '/library' },
        { name: t('navigation.campus'), href: '/campus-3d' },
        { name: t('navigation.collaboration'), href: '/collaboration' },
      ]
    },
    {
      title: 'Learning',
      links: [
        { name: 'Courses', href: '/courses' },
        { name: 'Tutorials', href: '/tutorials' },
        { name: 'Certifications', href: '/certifications' },
        { name: 'Study Groups', href: '/study-groups' },
      ]
    },
    {
      title: t('footer.support'),
      links: [
        { name: 'Help Center', href: '/help' },
        { name: 'Documentation', href: '/docs' },
        { name: 'Community Forum', href: '/forum' },
        { name: t('footer.contact'), href: '/contact' },
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: t('footer.privacy'), href: '/privacy' },
        { name: t('footer.terms'), href: '/terms' },
        { name: 'Cookie Policy', href: '/cookies' },
        { name: 'Academic Integrity', href: '/academic-integrity' },
      ]
    }
  ]

  const socialLinks = [
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/edusphere', color: '#1877F2' },
    { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/edusphere', color: '#1DA1F2' },
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/edusphere', color: '#E4405F' },
    { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/company/edusphere', color: '#0077B5' },
    { name: 'YouTube', icon: Youtube, href: 'https://youtube.com/edusphere', color: '#FF0000' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  }

  return (
    <footer className="bg-gradient-to-br from-slate-800 via-slate-900 to-indigo-900 text-white relative overflow-hidden">
      {/* Animated floating particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 10 + 2}px`,
              height: `${Math.random() * 10 + 2}px`,
              background: `rgba(${Math.random() * 100 + 100}, ${Math.random() * 100 + 100}, 255, 0.1)`
            }}
            animate={{
              y: [0, Math.random() * 40 - 20],
              x: [0, Math.random() * 40 - 20],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              repeatType: "reverse"
            }}
          />
        ))}
      </div>
      
      {/* Glowing orb effects */}
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-600/20 rounded-full filter blur-[100px]"></div>
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600/20 rounded-full filter blur-[100px]"></div>
      
      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8"
        >
          {/* Brand Section */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <motion.div 
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.7 }}
              >
                <GraduationCap className="h-6 w-6 text-white" />
              </motion.div>
              <motion.span 
                className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-300 to-secondary-300"
                whileHover={{ scale: 1.05 }}
              >
                EduSphere
              </motion.span>
            </div>
            
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed">
              Next-generation Smart Campus platform empowering students with AI-powered learning, 
              3D immersive experiences, and collaborative tools for modern education.
            </p>
            
            {/* Inspirational tagline */}
            <motion.div 
              className="mb-6 p-4 rounded-xl bg-gradient-to-r from-indigo-500/10 to-purple-600/10 border border-indigo-400/20 backdrop-blur-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-start">
                <Rocket className="h-5 w-5 mt-1 mr-2 text-yellow-400 flex-shrink-0" />
                <p className="text-yellow-100 font-medium italic">
                  "EduSphere: Where learning transcends boundaries and education becomes an immersive universe of possibilities."
                </p>
              </div>
            </motion.div>

            {/* Contact Info */}
            <div className="space-y-3">
              <motion.div 
                className="flex items-center space-x-3 text-gray-300 group"
                whileHover={{ x: 5 }}
              >
                <Mail className="h-4 w-4 text-primary-400 group-hover:text-secondary-400 transition-colors" />
                <span className="group-hover:text-white transition-colors">contact@edusphere.edu</span>
              </motion.div>
              <motion.div 
                className="flex items-center space-x-3 text-gray-300 group"
                whileHover={{ x: 5 }}
              >
                <Phone className="h-4 w-4 text-primary-400 group-hover:text-secondary-400 transition-colors" />
                <span className="group-hover:text-white transition-colors">+977-1-234-5678</span>
              </motion.div>
              <motion.div 
                className="flex items-center space-x-3 text-gray-300 group"
                whileHover={{ x: 5 }}
              >
                <MapPin className="h-4 w-4 text-primary-400 group-hover:text-secondary-400 transition-colors" />
                <span className="group-hover:text-white transition-colors">Kathmandu, Nepal</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <motion.div 
              key={section.title} 
              variants={itemVariants} 
              className="lg:col-span-1"
              whileHover={{ y: -5 }}
            >
              <h3 className="text-lg font-semibold mb-4 text-white bg-gradient-to-r from-primary-400 to-secondary-400 bg-clip-text text-transparent">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-gray-300 hover:text-primary-400 transition-colors duration-200 flex items-center space-x-1 group"
                    >
                      <span className="group-hover:font-medium">{link.name}</span>
                      <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Newsletter Subscription */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-16 pt-8 border-t border-gray-700"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-6 lg:mb-0">
              <h3 className="text-xl font-semibold mb-2 flex items-center">
                <Sparkles className="h-5 w-5 mr-2 text-yellow-400" />
                Stay Updated
              </h3>
              <p className="text-gray-300">
                Get the latest updates on new features, courses, and educational resources.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 lg:max-w-md">
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 backdrop-blur-sm"
              />
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  background: "linear-gradient(45deg, #7c3aed, #4f46e5, #4338ca)"
                }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-gradient-to-r from-primary-500 to-secondary-500 text-white font-medium rounded-xl hover:shadow-lg transition-all duration-300 flex items-center justify-center"
              >
                Subscribe
                <Sparkles className="h-4 w-4 ml-2" />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Social Media Links */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mt-12 pt-8 border-t border-gray-700"
        >
          <div className="flex flex-col items-center space-y-4">
            <h3 className="text-lg font-semibold flex items-center">
              Connect With Us
              <span className="ml-2 animate-pulse">🔗</span>
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ 
                      scale: 1.2, 
                      y: -5,
                      backgroundColor: social.color + '33'
                    }}
                    whileTap={{ scale: 0.9 }}
                    className="p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-300 backdrop-blur-sm flex items-center justify-center"
                    style={{ boxShadow: `0 0 10px ${social.color}` }}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="sr-only">{social.name}</span>
                  </motion.a>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 bg-slate-900/50 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            {/* Left: Powered by DANGOL AI with rounded logo */}
            <motion.a
              href="https://raman1224.github.io/DANGOL_AI"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 group"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div 
                className="bg-white/10 p-1 rounded-full backdrop-blur-sm border-2 border-indigo-500/30"
                whileHover={{ rotate: 5 }}
              >
                <img 
                  src="/g5.png" 
                  alt="G5 Technology" 
                  className="h-10 w-10 object-cover rounded-full"
                />
              </motion.div>
              <div className="flex flex-col">
                <span className="text-xs text-gray-400 group-hover:text-gray-300 transition-colors">
                  Powered by
                </span>
                <motion.span 
                  className="font-bold text-gradient bg-gradient-to-r from-primary-300 to-secondary-300 bg-clip-text text-transparent"
                  animate={{ 
                    backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                >
                  DANGOL AI
                </motion.span>
              </div>
            </motion.a>

            {/* Center: Copyright */}
            <div className="text-sm text-gray-400 flex flex-col items-center">
              <span>© {currentYear} EduSphere. {t('footer.all_rights_reserved')}</span>
              <motion.div 
                className="mt-1 text-xs bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent font-bold"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                Transforming Education Through Innovation
              </motion.div>
            </div>

            {/* Right: Inspirational tagline */}
            <motion.div 
              className="text-sm text-center max-w-xs"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <div className="text-gray-300 font-medium italic flex items-center">
                <Sparkles className="h-4 w-4 mr-1 text-yellow-400" />
                <span className="bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
                  EduSphere: Your Universe of Learning
                </span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Where knowledge meets imagination
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer;