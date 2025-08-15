import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  UserCheck,
  GraduationCap,
  Sparkles,
  ArrowRight,
  Chrome,
  Github,
  AlertCircle,
  CheckCircle
} from 'lucide-react'

import { Button } from '@/component/ui/Button'
import { useAuth } from '../contexts/AuthContext'
import { UserRole } from '../types/auth'

const Auth = () => {
  const { t } = useTranslation()
  const { login, signup, isLoading, logout } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  
  const [mode, setMode] = useState<'login' | 'signup'>(
    searchParams.get('mode') === 'signup' ? 'signup' : 'login'
  )
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student' as UserRole,
    rememberMe: false
  })

  // Validation state
  const [validation, setValidation] = useState({
    email: { isValid: false, message: '' },
    password: { isValid: false, message: '' },
    confirmPassword: { isValid: false, message: '' },
    fullName: { isValid: false, message: '' }
  })

  const roles = [
    { value: 'student', label: t('auth.student'), icon: GraduationCap },
    { value: 'teacher', label: t('auth.teacher'), icon: User },
    { value: 'admin', label: t('auth.admin'), icon: UserCheck }
  ]

  // Real-time validation
  useEffect(() => {
    const validateForm = () => {
      const newValidation = { ...validation }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (formData.email) {
        newValidation.email = {
          isValid: emailRegex.test(formData.email),
          message: emailRegex.test(formData.email) ? '' : 'Please enter a valid email address'
        }
      } else {
        newValidation.email = { isValid: false, message: '' }
      }

      // Password validation
      if (formData.password) {
        const hasMinLength = formData.password.length >= 8
        const hasUpperCase = /[A-Z]/.test(formData.password)
        const hasLowerCase = /[a-z]/.test(formData.password)
        const hasNumber = /\d/.test(formData.password)
        
        const isValid = hasMinLength && hasUpperCase && hasLowerCase && hasNumber
        let message = ''
        
        if (!hasMinLength) message = 'Password must be at least 8 characters'
        else if (!hasUpperCase) message = 'Password must contain an uppercase letter'
        else if (!hasLowerCase) message = 'Password must contain a lowercase letter'
        else if (!hasNumber) message = 'Password must contain a number'
        
        newValidation.password = { isValid, message }
      } else {
        newValidation.password = { isValid: false, message: '' }
      }

      // Confirm password validation (signup only)
      if (mode === 'signup') {
        if (formData.confirmPassword) {
          newValidation.confirmPassword = {
            isValid: formData.password === formData.confirmPassword,
            message: formData.password === formData.confirmPassword ? '' : 'Passwords do not match'
          }
        } else {
          newValidation.confirmPassword = { isValid: false, message: '' }
        }

        // Full name validation
        if (formData.fullName) {
          newValidation.fullName = {
            isValid: formData.fullName.trim().length >= 2,
            message: formData.fullName.trim().length >= 2 ? '' : 'Name must be at least 2 characters'
          }
        } else {
          newValidation.fullName = { isValid: false, message: '' }
        }
      }

      setValidation(newValidation)
    }
    
    validateForm()
  }, [formData, mode])

  const handleInputChange = (field: keyof typeof formData, value: typeof formData[typeof field]) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setError('')
    setSuccess('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      if (mode === 'login') {
        await login(formData.email, formData.password)
        setSuccess('Login successful! Redirecting...')
        setTimeout(() => navigate('/dashboard'), 1500)
      } else {
        await signup({
          fullName: formData.fullName,
          email: formData.email,
          password: formData.password,
          role: formData.role
        })
        setSuccess('Account created successfully! Redirecting...')
        setTimeout(() => navigate('/stream-selection'), 1500)
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed')
    }
  }

  // const handleGoogleAuth = async () => {
  //   setError('')
  //   setSuccess('')
    
  //   try {
  //     await googleAuth()
  //     setSuccess('Google authentication successful! Redirecting...')
  //     setTimeout(() => navigate('/dashboard'), 1500)
  //   } catch (err) {
  //     setError(err instanceof Error ? err.message : 'Google authentication failed')
  //   }
  // }

  // const handleGitHubAuth = async () => {
  //   setError('')
  //   setSuccess('')
    
  //   try {
  //     await githubAuth()
  //     setSuccess('GitHub authentication successful! Redirecting...')
  //     setTimeout(() => navigate('/dashboard'), 1500)
  //   } catch (err) {
  //     setError(err instanceof Error ? err.message : 'GitHub authentication failed')
  //   }
  // }

  const isFormValid = () => {
    if (mode === 'login') {
      return validation.email.isValid && validation.password.isValid
    } else {
      return (
        validation.fullName.isValid &&
        validation.email.isValid &&
        validation.password.isValid &&
        validation.confirmPassword.isValid
      )
    }
  }

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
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
    },
    hover: {
      scale: 1.03,
      transition: { duration: 0.2 }
    }
  }

  const buttonHover = {
    hover: { 
      scale: 1.05,
      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    tap: { scale: 0.98 }
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-900 dark:to-indigo-950">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md"
        >
          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <motion.div 
              className="flex items-center justify-center mb-6"
              whileHover={{ rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-secondary-500 shadow-lg">
                <GraduationCap className="h-7 w-7 text-white" />
              </div>
            </motion.div>
            
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 mb-3">
              {mode === 'login' ? t('auth.welcome_back') : t('auth.create_account')}
            </h1>
            
            <p className="text-gray-600 dark:text-gray-400">
              {mode === 'login' 
                ? 'Sign in to continue your learning journey' 
                : 'Join thousands of students and educators'
              }
            </p>
          </motion.div>

          {/* Error/Success Messages */}
          <AnimatePresence mode="wait">
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-center space-x-3"
              >
                <AlertCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                <p className="text-red-700 dark:text-red-400 text-sm">{error}</p>
              </motion.div>
            )}
            
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl flex items-center space-x-3"
              >
                <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                <p className="text-green-700 dark:text-green-400 text-sm">{success}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Form */}
          <motion.form variants={itemVariants} onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name (Signup only) */}
            {mode === 'signup' && (
              <motion.div variants={itemVariants}>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('auth.full_name')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-gray-400" />
                  </div>
                  <motion.input
                    id="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    className={`input-field pl-10 ${
                      formData.fullName && !validation.fullName.isValid 
                        ? 'border-red-300 focus:ring-red-500' 
                        : formData.fullName && validation.fullName.isValid
                        ? 'border-green-300 focus:ring-green-500'
                        : ''
                    }`}
                    placeholder="Enter your full name"
                    required
                    whileFocus={{ 
                      boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.2)",
                      transition: { duration: 0.2 } 
                    }}
                  />
                  {formData.fullName && validation.fullName.isValid && (
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    </div>
                  )}
                </div>
                {validation.fullName.message && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {validation.fullName.message}
                  </p>
                )}
              </motion.div>
            )}

            {/* Email */}
            <motion.div variants={itemVariants}>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('auth.email')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <motion.input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className={`input-field pl-10 ${
                    formData.email && !validation.email.isValid 
                      ? 'border-red-300 focus:ring-red-500' 
                      : formData.email && validation.email.isValid
                      ? 'border-green-300 focus:ring-green-500'
                      : ''
                  }`}
                  placeholder="Enter your email"
                  required
                  whileFocus={{ 
                    boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.2)",
                    transition: { duration: 0.2 } 
                  }}
                />
                {formData.email && validation.email.isValid && (
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  </div>
                )}
              </div>
              {validation.email.message && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {validation.email.message}
                </p>
              )}
            </motion.div>

            {/* Role Selection (Signup only) */}
            {mode === 'signup' && (
              <motion.div variants={itemVariants}>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  {t('auth.role')}
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {roles.map((role) => {
                    const Icon = role.icon
                    return (
                      <motion.button
                        key={role.value}
                        type="button"
                        onClick={() => handleInputChange('role', role.value)}
                        className={`p-3 rounded-xl border-2 transition-all duration-200 ${
                          formData.role === role.value
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                            : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                        }`}
                        variants={itemVariants}
                        whileHover="hover"
                      >
                        <Icon className="h-6 w-6 mx-auto mb-2" />
                        <div className="text-xs font-medium">{role.label}</div>
                      </motion.button>
                    )
                  })}
                </div>
              </motion.div>
            )}

            {/* Password */}
            <motion.div variants={itemVariants}>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                {t('auth.password')}
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <motion.input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className={`input-field pl-10 pr-10 ${
                    formData.password && !validation.password.isValid 
                      ? 'border-red-300 focus:ring-red-500' 
                      : formData.password && validation.password.isValid
                      ? 'border-green-300 focus:ring-green-500'
                      : ''
                  }`}
                  placeholder="Enter your password"
                  required
                  whileFocus={{ 
                    boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.2)",
                    transition: { duration: 0.2 } 
                  }}
                />
                <motion.button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                  )}
                </motion.button>
              </div>
              {validation.password.message && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {validation.password.message}
                </p>
              )}
              {mode === 'signup' && formData.password && (
                <div className="mt-2 space-y-1">
                  <div className="flex items-center text-xs">
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      formData.password.length >= 8 ? 'bg-green-400' : 'bg-gray-300'
                    }`} />
                    <span className={formData.password.length >= 8 ? 'text-green-600' : 'text-gray-500'}>
                      At least 8 characters
                    </span>
                  </div>
                  <div className="flex items-center text-xs">
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      /[A-Z]/.test(formData.password) ? 'bg-green-400' : 'bg-gray-300'
                    }`} />
                    <span className={/[A-Z]/.test(formData.password) ? 'text-green-600' : 'text-gray-500'}>
                      One uppercase letter
                    </span>
                  </div>
                  <div className="flex items-center text-xs">
                    <div className={`w-2 h-2 rounded-full mr-2 ${
                      /\d/.test(formData.password) ? 'bg-green-400' : 'bg-gray-300'
                    }`} />
                    <span className={/\d/.test(formData.password) ? 'text-green-600' : 'text-gray-500'}>
                      One number
                    </span>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Confirm Password (Signup only) */}
            {mode === 'signup' && (
              <motion.div variants={itemVariants}>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  {t('auth.confirm_password')}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Lock className="h-5 w-5 text-gray-400" />
                  </div>
                  <motion.input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className={`input-field pl-10 pr-10 ${
                      formData.confirmPassword && !validation.confirmPassword.isValid 
                        ? 'border-red-300 focus:ring-red-500' 
                        : formData.confirmPassword && validation.confirmPassword.isValid
                        ? 'border-green-300 focus:ring-green-500'
                        : ''
                    }`}
                    placeholder="Confirm your password"
                    required
                    whileFocus={{ 
                      boxShadow: "0 0 0 3px rgba(99, 102, 241, 0.2)",
                      transition: { duration: 0.2 } 
                    }}
                  />
                  <motion.button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                    ) : (
                      <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
                    )}
                  </motion.button>
                </div>
                {validation.confirmPassword.message && (
                  <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                    {validation.confirmPassword.message}
                  </p>
                )}
              </motion.div>
            )}

            {/* Remember Me (Login only) */}
            {mode === 'login' && (
              <motion.div variants={itemVariants} className="flex items-center justify-between">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.rememberMe}
                    onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                  />
                  <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                    {t('auth.remember_me')}
                  </span>
                </label>
                <motion.button
                  type="button"
                  className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                  whileHover={{ scale: 1.03 }}
                >
                  {t('auth.forgot_password')}
                </motion.button>
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.div variants={itemVariants}
              whileHover="hover"
              whileTap="tap"
              variants={buttonHover}
            >
              <Button
                type="submit"
                className="w-full"
                size="lg"
                isLoading={isLoading}
                disabled={!isFormValid()}
                icon={<ArrowRight className="w-5 h-5" />}
              >
                {mode === 'login' ? t('auth.sign_in') : t('auth.sign_up')}
              </Button>
            </motion.div>
          </motion.form>

          {/* Divider */}
          <motion.div variants={itemVariants} className="my-6 flex items-center">
            <div className="flex-1 border-t border-gray-200 dark:border-gray-700"></div>
            <span className="px-4 text-sm text-gray-500 dark:text-gray-400">
              {t('auth.divider')}
            </span>
            <div className="flex-1 border-t border-gray-200 dark:border-gray-700"></div>
          </motion.div>

          {/* Social Auth Buttons
          // <div className="grid grid-cols-2 gap-3">
          //    Google Auth 
          //   <motion.div variants={itemVariants}
          //     whileHover="hover"
          //     whileTap="tap"
          //     variants={buttonHover}
          //   >
          //     <Button
          //       type="button"
          //       variant="ghost"
          //       className="w-full"
          //       size="lg"
          //       onClick={handleGoogleAuth}
          //       icon={<Chrome className="w-5 h-5" />}
          //       disabled={isLoading}
          //     >
          //       Google
          //     </Button>
          //   </motion.div>

          //    GitHub Auth 
          //   <motion.div variants={itemVariants}
          //     whileHover="hover"
          //     whileTap="tap"
          //     variants={buttonHover}
          //   >
          //     <Button
          //       type="button"
          //       variant="ghost"
          //       className="w-full"
          //       size="lg"
          //       onClick={handleGitHubAuth}
          //       icon={<Github className="w-5 h-5" />}
          //       disabled={isLoading}
          //     >
          //       GitHub
          //     </Button>
          //   </motion.div>
          // </div> */}

          {/* Toggle Mode */}
          <motion.div variants={itemVariants} className="mt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {mode === 'login' ? t('auth.no_account') : t('auth.have_account')}{' '}
              <motion.button
                type="button"
                onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {mode === 'login' ? t('auth.sign_up') : t('auth.sign_in')}
              </motion.button>
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* Right Side - Visual */}
      <div className="hidden lg:flex lg:flex-1 bg-gradient-to-br from-primary-600 via-secondary-600 to-accent-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20"></div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 bg-white/20 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -40, 0],
                opacity: [0.2, 0.8, 0.2],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 flex items-center justify-center p-12 text-white">
          <div className="max-w-lg text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <Sparkles className="h-16 w-16 mx-auto mb-8 text-yellow-300" />
              
              <h2 className="text-4xl font-bold mb-6">
                Welcome to the Future of Education
              </h2>
              
              <p className="text-xl text-white/80 mb-8">
                Experience AI-powered learning, 3D virtual campus, and collaborative tools designed for modern students and educators.
              </p>

              <div className="grid grid-cols-2 gap-6 text-left">
                <motion.div 
                  className="flex items-start space-x-3 p-3 bg-white/10 backdrop-blur-sm rounded-xl"
                  whileHover={{ y: -5 }}
                >
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-4 h-4 text-yellow-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Smart Learning</h3>
                    <p className="text-sm text-white/70">AI-powered personalized education</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start space-x-3 p-3 bg-white/10 backdrop-blur-sm rounded-xl"
                  whileHover={{ y: -5 }}
                >
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-blue-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Collaboration</h3>
                    <p className="text-sm text-white/70">Real-time team projects</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start space-x-3 p-3 bg-white/10 backdrop-blur-sm rounded-xl"
                  whileHover={{ y: -5 }}
                >
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-purple-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">3D Campus</h3>
                    <p className="text-sm text-white/70">Immersive virtual environment</p>
                  </div>
                </motion.div>
                
                <motion.div 
                  className="flex items-start space-x-3 p-3 bg-white/10 backdrop-blur-sm rounded-xl"
                  whileHover={{ y: -5 }}
                >
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-green-300" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Multi-lingual</h3>
                    <p className="text-sm text-white/70">English & Nepali support</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Auth