import { Routes, Route } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { useTheme } from './contexts/ThemeContext'
import { LoadingSpinner } from './component/ui/LoadingSpinner'
import { ErrorBoundary } from './component/ui/ErrorBoundary'
import Navbar from './component/layout/Navbar'
import Footer from './component/layout/Footer'

// Lazy load components
const Home = lazy(() => import('./pages/Home'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Profile = lazy(() => import('./pages/Profile'))
const Auth = lazy(() => import('./pages/Auth'))
const StreamSelection = lazy(() => import('./pages/StreamSelection'))
const Campus3D = lazy(() => import('./pages/Campus3D'))
const Collaboration = lazy(() => import('./pages/Collaboration'))
const AIAssistant = lazy(() => import('./pages/AIAssistant'))

// Updated Library component - now using the comprehensive academic library
const Library = lazy(() => import("./component/AcademicLibrary/AcademicLibrary"));

function App() {
  const { theme } = useTheme()

  return (
    <div className={`min-h-screen ${theme}`}>
      <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900 transition-all duration-300">
        <ErrorBoundary>
          <Navbar />
          
          <main className="min-h-[calc(100vh-120px)] pt-16">
            <Suspense fallback={<div className="flex justify-center items-center h-screen"><LoadingSpinner /></div>}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/dashboard" element={<Dashboard />} />
                {/* Updated Library route - now using the comprehensive academic library */}
                <Route path="/library" element={<Library />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/stream-selection" element={<StreamSelection />} />
                <Route path="/campus-3d" element={<Campus3D />} />
                <Route path="/collaboration" element={<Collaboration />} />
                <Route path="/ai-assistant" element={<AIAssistant />} />
              </Routes>
            </Suspense>
          </main>

          <Footer />
        </ErrorBoundary>
      </div>
    </div>
  )
}

export default App