import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import {
  BookOpen,
  Clock,
  Award,
  Calendar,
  Bell,
  Users,
  Star,
  ChevronRight,
  Play,
  MoreVertical,
  CheckCircle,
  AlertCircle,
  Target,
  Zap,
  Activity
} from 'lucide-react'

import { useAuth } from '../contexts/AuthContext'
import { dashboardAPI } from '../services/api'
import { Button } from '../component/ui/Button'
import { LoadingSpinner } from '../component/ui/LoadingSpinner'

interface DashboardStats {
  coursesEnrolled: number
  coursesCompleted: number
  totalStudyTime: number
  currentStreak: number
  totalXP: number
  achievements: number
  weeklyProgress: number[]
}

interface Activity {
  id: string
  type: 'course_completed' | 'badge_earned' | 'assignment_submitted' | 'quiz_passed'
  title: string
  timestamp: Date
  icon: string
}

interface UpcomingEvent {
  id: string
  title: string
  type: 'assignment' | 'quiz' | 'lecture' | 'exam'
  date: Date
  course: string
  urgent?: boolean
}

const Dashboard = () => {
  const { t } = useTranslation()
  const { user } = useAuth()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [activities, setActivities] = useState<Activity[]>([])
  const [upcomingEvents] = useState<UpcomingEvent[]>([
    {
      id: '1',
      title: 'JavaScript Assignment Due',
      type: 'assignment',
      date: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      course: 'Web Development',
      urgent: true
    },
    {
      id: '2',
      title: 'Machine Learning Quiz',
      type: 'quiz',
      date: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      course: 'AI Fundamentals'
    },
    {
      id: '3',
      title: 'Database Design Lecture',
      type: 'lecture',
      date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      course: 'Database Systems'
    }
  ])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [user])

  const loadDashboardData = async () => {
    try {
      setIsLoading(true)
      
      if (user) {
        const [statsData, activitiesData] = await Promise.all([
          dashboardAPI.getStats(user.id),
          dashboardAPI.getRecentActivity(user.id)
        ])
        
        setStats(statsData)
        setActivities(activitiesData)
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date()
    const diff = now.getTime() - timestamp.getTime()
    const minutes = Math.floor(diff / (1000 * 60))
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))

    if (minutes < 60) return `${minutes}m ago`
    if (hours < 24) return `${hours}h ago`
    return `${days}d ago`
  }

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'assignment':
        return BookOpen
      case 'quiz':
        return CheckCircle
      case 'lecture':
        return Play
      case 'exam':
        return AlertCircle
      default:
        return Calendar
    }
  }

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'course_completed':
        return CheckCircle
      case 'badge_earned':
        return Award
      case 'assignment_submitted':
        return BookOpen
      case 'quiz_passed':
        return Star
      default:
        return Activity
    }
  }

  if (isLoading) {
    return <LoadingSpinner message="Loading your dashboard..." />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="heading-2 text-gray-900 dark:text-gray-100 mb-2">
                {getGreeting()}, {user?.fullName?.split(' ')[0]}! 👋
              </h1>
              <p className="body-text text-gray-600 dark:text-gray-400">
                Ready to continue your learning journey?
              </p>
            </div>
            
            <div className="mt-4 lg:mt-0 flex items-center space-x-4">
              <Button variant="ghost" size="sm" icon={<Bell className="w-4 h-4" />}>
                Notifications
              </Button>
              <Button variant="primary" size="sm" icon={<Zap className="w-4 h-4" />}>
                AI Assistant
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats && [
            {
              title: 'Study Streak',
              value: stats.currentStreak,
              suffix: 'days',
              icon: Target,
              color: 'from-orange-500 to-red-500',
              bgColor: 'from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20'
            },
            {
              title: 'Total XP',
              value: stats.totalXP.toLocaleString(),
              suffix: '',
              icon: Zap,
              color: 'from-purple-500 to-pink-500',
              bgColor: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
            },
            {
              title: 'Completed Courses',
              value: stats.coursesCompleted,
              suffix: `/${stats.coursesEnrolled}`,
              icon: CheckCircle,
              color: 'from-green-500 to-emerald-500',
              bgColor: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20'
            },
            {
              title: 'Achievements',
              value: stats.achievements,
              suffix: '',
              icon: Award,
              color: 'from-blue-500 to-cyan-500',
              bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20'
            }
          ].map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 * index }}
                className={`card bg-gradient-to-br ${stat.bgColor} border-0`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
                      {stat.title}
                    </p>
                    <div className="flex items-baseline">
                      <span className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                        {stat.value}
                      </span>
                      {stat.suffix && (
                        <span className="text-lg text-gray-600 dark:text-gray-400 ml-1">
                          {stat.suffix}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.color}`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Weekly Progress Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="heading-4 text-gray-900 dark:text-gray-100">
                  Weekly Progress
                </h3>
                <Button variant="ghost" size="sm" icon={<MoreVertical className="w-4 h-4" />} />
              </div>
              
              {stats && (
                <div className="space-y-4">
                  <div className="grid grid-cols-7 gap-2">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                      <div key={day} className="text-center">
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-2">{day}</div>
                        <div className="relative h-20 bg-gray-200 dark:bg-gray-700 rounded-lg overflow-hidden">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${stats.weeklyProgress[index]}%` }}
                            transition={{ duration: 0.8, delay: 0.1 * index }}
                            className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary-500 to-primary-400 rounded-lg"
                          />
                          <div className="absolute inset-0 flex items-end justify-center pb-1">
                            <span className="text-xs font-medium text-white">
                              {stats.weeklyProgress[index]}%
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">
                      Average completion rate this week
                    </span>
                    <span className="font-semibold text-primary-600 dark:text-primary-400">
                      {Math.round(stats.weeklyProgress.reduce((a, b) => a + b) / 7)}%
                    </span>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="heading-4 text-gray-900 dark:text-gray-100">
                  {t('dashboard.recent_activity')}
                </h3>
                <Button variant="ghost" size="sm">
                  View all
                </Button>
              </div>
              
              <div className="space-y-4">
                {activities.map((activity, index) => {
                  const Icon = getActivityIcon(activity.type)
                  return (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      className="flex items-center space-x-4 p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex-shrink-0">
                        <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/50 rounded-lg flex items-center justify-center">
                          <Icon className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                        </div>
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                          {activity.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {formatTimeAgo(activity.timestamp)}
                        </p>
                      </div>

                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            {/* Current Courses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="heading-4 text-gray-900 dark:text-gray-100">
                  {t('dashboard.my_courses')}
                </h3>
                <Button variant="ghost" size="sm">
                  View all
                </Button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  {
                    title: 'React Fundamentals',
                    progress: 75,
                    instructor: 'Dr. Sarah Wilson',
                    thumbnail: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?w=100',
                    nextLesson: 'State Management'
                  },
                  {
                    title: 'Machine Learning Basics',
                    progress: 45,
                    instructor: 'Prof. John Davis',
                    thumbnail: 'https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg?w=100',
                    nextLesson: 'Neural Networks'
                  }
                ].map((course, index) => (
                  <motion.div
                    key={course.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                    className="border border-gray-200 dark:border-gray-700 rounded-xl p-4 hover:shadow-lg transition-all duration-300 cursor-pointer group"
                  >
                    <div className="flex items-start space-x-4">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {course.title}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                          {course.instructor}
                        </p>
                        
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-gray-600 dark:text-gray-400">Progress</span>
                            <span className="font-medium text-gray-900 dark:text-gray-100">{course.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${course.progress}%` }}
                              transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                              className="bg-gradient-to-r from-primary-500 to-primary-600 h-1.5 rounded-full"
                            />
                          </div>
                          <p className="text-xs text-primary-600 dark:text-primary-400">
                            Next: {course.nextLesson}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Upcoming Events */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="card"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="heading-4 text-gray-900 dark:text-gray-100">
                  {t('dashboard.upcoming_events')}
                </h3>
                <Button variant="ghost" size="sm" icon={<Calendar className="w-4 h-4" />} />
              </div>
              
              <div className="space-y-3">
                {upcomingEvents.map((event, index) => {
                  const Icon = getEventIcon(event.type)
                  const daysUntil = Math.ceil((event.date.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
                  
                  return (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      className={`p-3 rounded-lg border-l-4 ${
                        event.urgent 
                          ? 'border-red-500 bg-red-50 dark:bg-red-900/20' 
                          : 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className={`p-2 rounded-lg ${
                          event.urgent ? 'bg-red-100 dark:bg-red-800' : 'bg-blue-100 dark:bg-blue-800'
                        }`}>
                          <Icon className={`w-4 h-4 ${
                            event.urgent ? 'text-red-600' : 'text-blue-600'
                          }`} />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
                            {event.title}
                          </h4>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mb-1">
                            {event.course}
                          </p>
                          <div className="flex items-center space-x-2 text-xs">
                            <Clock className="w-3 h-3 text-gray-400" />
                            <span className={`${
                              event.urgent ? 'text-red-600 dark:text-red-400' : 'text-gray-500 dark:text-gray-400'
                            }`}>
                              {daysUntil === 1 ? 'Tomorrow' : `${daysUntil} days`}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="card"
            >
              <h3 className="heading-4 text-gray-900 dark:text-gray-100 mb-6">
                Quick Actions
              </h3>
              
              <div className="space-y-3">
                {[
                  { icon: BookOpen, title: 'Continue Learning', description: 'Resume your last course', color: 'blue' },
                  { icon: Users, title: 'Join Study Group', description: 'Connect with peers', color: 'green' },
                  { icon: Zap, title: 'AI Assistant', description: 'Get instant help', color: 'purple' },
                  { icon: Calendar, title: 'Schedule Study', description: 'Plan your learning', color: 'orange' }
                ].map((action, index) => {
                  const Icon = action.icon
                  return (
                    <motion.button
                      key={action.title}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      className="w-full p-3 text-left rounded-lg border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-md transition-all duration-300"
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg bg-${action.color}-100 dark:bg-${action.color}-900/50`}>
                          <Icon className={`w-4 h-4 text-${action.color}-600 dark:text-${action.color}-400`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">
                            {action.title}
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {action.description}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </motion.button>
                  )
                })}
              </div>
            </motion.div>

            {/* Achievement Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="card bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 border-yellow-200 dark:border-yellow-800"
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="heading-4 text-gray-900 dark:text-gray-100 mb-2">
                  Latest Achievement
                </h3>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  🎉 Congratulations! You've earned the "Quick Learner" badge for completing 3 courses this week.
                </p>
                
                <Button variant="ghost" size="sm">
                  View all achievements
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard