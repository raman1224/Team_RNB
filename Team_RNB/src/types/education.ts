// Education system types for Nepal
export type EducationLevel = '10th' | '12th' | 'bachelor' | 'master'

export interface StreamOption {
  id: string
  name: string
  description: string
  subjects: string[]
  futureOptions: string[]
  requirements?: string[]
  duration?: string
  icon: string
}

export interface EducationStream {
  level: EducationLevel
  streams: StreamOption[]
}

// After 10th Grade (SEE/SLC)
export const AFTER_10TH_STREAMS: StreamOption[] = [
  {
    id: 'science',
    name: 'Science',
    description: 'Focus on Mathematics, Physics, Chemistry, Biology',
    subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science'],
    futureOptions: ['Engineering', 'Medical', 'Computer Science', 'Research'],
    icon: 'Atom'
  },
  {
    id: 'management',
    name: 'Management',
    description: 'Business, Accounting, Economics focus',
    subjects: ['Accounting', 'Economics', 'Business Studies', 'Mathematics', 'Computer'],
    futureOptions: ['BBA', 'MBA', 'Hotel Management', 'Finance'],
    icon: 'TrendingUp'
  },
  {
    id: 'humanities',
    name: 'Humanities/Arts',
    description: 'Social Studies, Languages, History, Psychology',
    subjects: ['Nepali', 'English', 'Sociology', 'Psychology', 'Geography', 'History'],
    futureOptions: ['Journalism', 'Sociology', 'Education', 'Law'],
    icon: 'BookOpen'
  },
  {
    id: 'education',
    name: 'Education/Teaching',
    description: 'Training future teachers and educators',
    subjects: ['Pedagogy', 'English', 'Nepali', 'Psychology', 'Mathematics'],
    futureOptions: ['B.Ed', 'Teaching Careers', 'Educational Administration'],
    icon: 'GraduationCap'
  },
  {
    id: 'technical',
    name: 'Technical/Vocational',
    description: 'IT, Engineering, Agriculture, Health Sciences',
    subjects: ['IT Fundamentals', 'Engineering Basics', 'Health Sciences', 'Agriculture'],
    futureOptions: ['Polytechnic Diploma', 'IT Certification', 'Nursing'],
    icon: 'Settings'
  }
]

// After +2 (Bachelor's options)
export const BACHELOR_OPTIONS = {
  science: ['B.Sc', 'B.E/B.Tech', 'MBBS', 'BDS', 'B.Sc CSIT', 'B.Pharmacy'],
  management: ['BBA', 'BBS', 'BBM', 'BHM', 'Economics', 'B.Com'],
  humanities: ['BA (Nepali)', 'BA (English)', 'BA (Sociology)', 'BA (Psychology)', 'BA (Political Science)'],
  education: ['B.Ed', 'Early Childhood Education'],
  technical: ['B.Sc IT', 'B.Sc Nursing', 'Engineering Diploma', 'Agriculture']
}

// After Bachelor's (Master's options)
export const MASTER_OPTIONS = {
  'B.Sc': ['M.Sc', 'M.Tech', 'MCA', 'Research Programs'],
  'BBA': ['MBA', 'MHRM', 'M.Com', 'Finance'],
  'BA': ['MA (Nepali)', 'MA (English)', 'MA (Sociology)', 'MA (Psychology)'],
  'B.Ed': ['M.Ed', 'Educational Leadership', 'Teaching Research'],
  'MBBS': ['MD', 'MS', 'Medical Specializations'],
  'B.Tech': ['M.Tech', 'Research', 'Engineering Management']
}