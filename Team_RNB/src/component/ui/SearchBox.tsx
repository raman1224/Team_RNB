import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search,
  X,
  Clock,
  TrendingUp,
  Book,
  FileText,
  Video,
  Users,
  Zap
} from 'lucide-react'

interface SearchResult {
  id: string
  title: string
  type: 'course' | 'book' | 'paper' | 'video' | 'user'
  category: string
  description?: string
  url?: string
  thumbnail?: string
  author?: string
}

export const SearchBox = () => {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [results, setResults] = useState<SearchResult[]>([])
  const [recentSearches, setRecentSearches] = useState<string[]>([])
  const [trendingSearches] = useState([
    'Machine Learning',
    'React Fundamentals',
    'Data Structures',
    'Web Development',
    'Python Programming'
  ])
  const [isLoading, setIsLoading] = useState(false)
  
  const searchRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches')
    if (saved) {
      setRecentSearches(JSON.parse(saved))
    }
  }, [])

  // Close search dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Handle search with debouncing
  useEffect(() => {
    const searchTimeout = setTimeout(() => {
      if (query.trim()) {
        performSearch(query)
      } else {
        setResults([])
      }
    }, 300)

    return () => clearTimeout(searchTimeout)
  }, [query])

  const performSearch = async (searchQuery: string) => {
    setIsLoading(true)
    
    try {
      // Mock search results - replace with actual API call
      const mockResults: SearchResult[] = [
        {
          id: '1',
          title: 'Introduction to Machine Learning',
          type: 'course',
          category: 'Computer Science',
          description: 'Learn the fundamentals of ML algorithms and applications',
          author: 'Dr. Sarah Wilson',
          thumbnail: 'https://images.pexels.com/photos/8849295/pexels-photo-8849295.jpeg?w=100'
        },
        {
          id: '2',
          title: 'React.js Complete Guide',
          type: 'book',
          category: 'Web Development',
          description: 'Comprehensive guide to building modern web applications',
          author: 'John Developer',
          thumbnail: 'https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?w=100'
        },
        {
          id: '3',
          title: 'Deep Learning Research Paper',
          type: 'paper',
          category: 'Research',
          description: 'Latest advances in neural network architectures',
          author: 'MIT Research Team'
        },
        {
          id: '4',
          title: 'JavaScript Fundamentals Video Series',
          type: 'video',
          category: 'Programming',
          description: '20-hour comprehensive video course on JavaScript',
          author: 'Code Academy'
        },
        {
          id: '5',
          title: 'Alex Johnson',
          type: 'user',
          category: 'Educator',
          description: 'Senior Frontend Developer and Educator',
          author: '@alexj'
        }
      ].filter(result => 
        result.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )

      setResults(mockResults)
    } catch (error) {
      console.error('Search failed:', error)
      setResults([])
    } finally {
      setIsLoading(false)
    }
  }

  const handleSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) return

    // Add to recent searches
    const newRecent = [searchQuery, ...recentSearches.filter(s => s !== searchQuery)].slice(0, 5)
    setRecentSearches(newRecent)
    localStorage.setItem('recentSearches', JSON.stringify(newRecent))

    // Perform search
    setQuery(searchQuery)
    performSearch(searchQuery)
  }

  const clearSearch = () => {
    setQuery('')
    setResults([])
    inputRef.current?.focus()
  }

  const clearRecentSearches = () => {
    setRecentSearches([])
    localStorage.removeItem('recentSearches')
  }

  const getTypeIcon = (type: SearchResult['type']) => {
    switch (type) {
      case 'course':
        return <Book className="h-4 w-4" />
      case 'book':
        return <FileText className="h-4 w-4" />
      case 'paper':
        return <FileText className="h-4 w-4" />
      case 'video':
        return <Video className="h-4 w-4" />
      case 'user':
        return <Users className="h-4 w-4" />
      default:
        return <Search className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: SearchResult['type']) => {
    switch (type) {
      case 'course':
        return 'text-blue-500'
      case 'book':
        return 'text-green-500'
      case 'paper':
        return 'text-purple-500'
      case 'video':
        return 'text-red-500'
      case 'user':
        return 'text-orange-500'
      default:
        return 'text-gray-500'
    }
  }

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl">
      {/* Search Input */}
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSearch(query)
            }
            if (e.key === 'Escape') {
              setIsOpen(false)
              inputRef.current?.blur()
            }
          }}
          placeholder={t('library.search_placeholder') || "Search courses, books, papers..."}
          className="w-full pl-10 pr-10 py-3 glass border-0 rounded-xl text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:ring-opacity-50 transition-all duration-200"
        />

        {query && (
          <button
            onClick={clearSearch}
            className="absolute inset-y-0 right-0 pr-3 flex items-center"
          >
            <X className="h-5 w-5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300" />
          </button>
        )}
      </div>

      {/* Search Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ 
              opacity: 0,
              rotateX: -45,
              perspective: 1000,
              transformOrigin: 'top center',
              scale: 0.95
            }}
            animate={{ 
              opacity: 1,
              rotateX: 0,
              perspective: 1000,
              transformOrigin: 'top center',
              scale: 1
            }}
            exit={{ 
              opacity: 0,
              rotateX: -45,
              perspective: 1000,
              transformOrigin: 'top center',
              scale: 0.95
            }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute top-full left-0 mt-2 glass-card max-h-96 overflow-y-auto z-50 w-screen sm:w-[120%] md:w-[150%] shadow-xl rounded-xl border border-white/20 backdrop-blur-xl"
          >
            {/* Loading State */}
            {isLoading && (
              <div className="p-4 text-center">
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-primary-500 border-t-transparent mx-auto"></div>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Searching...</p>
              </div>
            )}

            {/* Search Results */}
            {results.length > 0 && !isLoading && (
              <div>
                <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-white/10">
                  <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                    Search Results ({results.length})
                  </p>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {results.map((result) => (
                    <motion.div
                      key={result.id}
                      whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
                      className="p-4 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                      onClick={() => {
                        handleSearch(result.title)
                        setIsOpen(false)
                      }}
                    >
                      <div className="flex items-start space-x-3">
                        {result.thumbnail ? (
                          <img
                            src={result.thumbnail}
                            alt={result.title}
                            className="w-12 h-12 rounded-lg object-cover"
                          />
                        ) : (
                          <div className={`p-2 rounded-lg bg-gray-100 dark:bg-gray-700 ${getTypeColor(result.type)}`}>
                            {getTypeIcon(result.type)}
                          </div>
                        )}
                        
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                            {result.title}
                          </h4>
                          <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                            {result.type} • {result.category}
                          </p>
                          {result.description && (
                            <p className="mt-1 text-xs text-gray-600 dark:text-gray-400 line-clamp-2">
                              {result.description}
                            </p>
                          )}
                          {result.author && (
                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                              by {result.author}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* No Results */}
            {query && results.length === 0 && !isLoading && (
              <div className="p-6 text-center">
                <Search className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  No results found for "{query}"
                </p>
                <button
                  onClick={() => {
                    setQuery('')
                    setResults([])
                  }}
                  className="mt-2 text-xs text-primary-500 hover:text-primary-600"
                >
                  Clear search
                </button>
              </div>
            )}

            {/* Recent Searches */}
            {!query && recentSearches.length > 0 && (
              <div>
                <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between bg-white/10">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      Recent Searches
                    </p>
                  </div>
                  <button
                    onClick={clearRecentSearches}
                    className="text-xs text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
                  >
                    Clear all
                  </button>
                </div>
                <div>
                  {recentSearches.map((search, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
                      className="px-4 py-3 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                      onClick={() => {
                        setQuery(search)
                        handleSearch(search)
                      }}
                    >
                      <div className="flex items-center space-x-3">
                        <Clock className="h-4 w-4 text-gray-400" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{search}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Trending Searches */}
            {!query && (
              <div>
                <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700 bg-white/10">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-4 w-4 text-gray-400" />
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      Trending
                    </p>
                  </div>
                </div>
                <div>
                  {trendingSearches.map((search, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ backgroundColor: 'rgba(59, 130, 246, 0.1)' }}
                      className="px-4 py-3 cursor-pointer border-b border-gray-100 dark:border-gray-700 last:border-b-0"
                      onClick={() => {
                        setQuery(search)
                        handleSearch(search)
                      }}
                    >
                      <div className="flex items-center space-x-3">
                        <TrendingUp className="h-4 w-4 text-orange-500" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">{search}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="border-t border-gray-200 dark:border-gray-700 p-3 bg-gray-50 dark:bg-gray-800/50">
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center space-x-4">
                  <span>Press <kbd className="px-1 py-0.5 bg-gray-200 dark:bg-gray-600 rounded text-xs">↵</kbd> to search</span>
                  <span>Press <kbd className="px-1 py-0.5 bg-gray-200 dark:bg-gray-600 rounded text-xs">esc</kbd> to close</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Zap className="h-3 w-3" />
                  <span>AI-powered</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}