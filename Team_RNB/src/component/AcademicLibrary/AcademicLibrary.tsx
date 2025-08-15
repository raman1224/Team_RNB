// src/components/AcademicLibrary/AcademicLibrary.tsx
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

// Define types
type Book = {
  title: string;
  author: string;
  features: string[];
  summary: string;
  level: string;
};

type Faculty = {
  level: string;
  name: string;
  duration: string;
  subjects: string[];
  books: Book[];
};

// Complete academic data for Nepal education system
const academicData: Faculty[] = [
  // +2 Level
  {
    level: "+2 Level",
    name: "Science (Physical Group)",
    duration: "2 years",
    subjects: ["Physics", "Chemistry", "Mathematics", "English", "Nepali", "Computer"],
    books: [
      {
        title: "Physics by H.C. Verma",
        author: "H.C. Verma",
        features: [
          "Comprehensive coverage of physics concepts",
          "Problem-solving techniques",
          "Numerous practice questions"
        ],
        summary: "This textbook provides a thorough understanding of fundamental physics principles with practical applications and challenging problems.",
        level: "+2 Level"
      },
      {
        title: "Principles of Physics by Halliday & Resnick",
        author: "Halliday, Resnick",
        features: [
          "Conceptual explanations",
          "Real-world applications",
          "Illustrative diagrams"
        ],
        summary: "A classic physics text that bridges theory and practice, perfect for students pursuing higher education in science.",
        level: "+2 Level"
      }
    ]
  },
  {
    level: "+2 Level",
    name: "Science (Biology Group)",
    duration: "2 years",
    subjects: ["Physics", "Chemistry", "Biology", "English", "Nepali", "Mathematics"],
    books: [
      {
        title: "Biology by Pradeep Publications",
        author: "Pradeep Publications",
        features: [
          "Detailed illustrations of biological systems",
          "Chapter summaries",
          "Exam-focused content"
        ],
        summary: "Comprehensive biology textbook designed specifically for Nepali curriculum with updated content and diagrams.",
        level: "+2 Level"
      },
      {
        title: "Elementary Biology by Trueman",
        author: "Trueman",
        features: [
          "Simplified concepts",
          "Practice questions",
          "Competitive exam preparation"
        ],
        summary: "A student-friendly biology book that breaks down complex topics into easily understandable sections.",
        level: "+2 Level"
      }
    ]
  },
  {
    level: "+2 Level",
    name: "Management",
    duration: "2 years",
    subjects: ["Accounts", "Economics", "Business Studies", "English", "Nepali", "Computer"],
    books: [
      {
        title: "Principles of Accounting by Frank Wood",
        author: "Frank Wood",
        features: [
          "Step-by-step accounting processes",
          "Case studies",
          "Practical exercises"
        ],
        summary: "The definitive guide to accounting principles with a focus on real-world business applications.",
        level: "+2 Level"
      }
    ]
  },
  {
    level: "+2 Level",
    name: "Humanities / Arts",
    duration: "2 years",
    subjects: ["Sociology", "History", "Psychology", "English", "Nepali", "Geography", "Population Studies"],
    books: [
      {
        title: "Introduction to Sociology by Giddens",
        author: "Anthony Giddens",
        features: [
          "Modern sociological theories",
          "Case studies from diverse societies",
          "Critical thinking exercises"
        ],
        summary: "Comprehensive introduction to sociology covering key concepts and contemporary issues.",
        level: "+2 Level"
      }
    ]
  },
  {
    level: "+2 Level",
    name: "Education",
    duration: "2 years",
    subjects: ["Education", "English", "Nepali", "Social Studies", "Health & Physical Education"],
    books: [
      {
        title: "Foundations of Education by R.N. Sharma",
        author: "R.N. Sharma",
        features: [
          "Historical development of education",
          "Educational psychology principles",
          "Teaching methodologies"
        ],
        summary: "Essential textbook for understanding the philosophical and historical foundations of education.",
        level: "+2 Level"
      }
    ]
  },
  {
    level: "+2 Level",
    name: "Law",
    duration: "2 years",
    subjects: ["Constitutional Law", "Civil Law (Basic)", "Criminal Law (Basic)", "English", "Nepali"],
    books: [
      {
        title: "Introduction to Law by K.D. Gaur",
        author: "K.D. Gaur",
        features: [
          "Fundamentals of legal systems",
          "Case law analysis",
          "Constitutional framework"
        ],
        summary: "Comprehensive introduction to the legal system with focus on Nepali constitutional law.",
        level: "+2 Level"
      }
    ]
  },
  {
    level: "+2 Level",
    name: "Agriculture",
    duration: "2 years",
    subjects: ["Agriculture Science", "Soil Science", "Botany", "Animal Science", "Horticulture"],
    books: [
      {
        title: "Agriculture Science by D.K. Jain",
        author: "D.K. Jain",
        features: [
          "Modern agricultural techniques",
          "Crop management strategies",
          "Sustainable farming practices"
        ],
        summary: "Practical guide to agricultural science with focus on Nepali farming conditions.",
        level: "+2 Level"
      }
    ]
  },
  {
    level: "+2 Level",
    name: "Forestry",
    duration: "2 years",
    subjects: ["Forest Management", "Wildlife Basics", "Ecology"],
    books: [
      {
        title: "Introduction to Forestry by Davis",
        author: "Davis",
        features: [
          "Forest conservation principles",
          "Wildlife management techniques",
          "Sustainable forestry practices"
        ],
        summary: "Essential textbook for understanding forest ecosystems and management strategies.",
        level: "+2 Level"
      }
    ]
  },
  {
    level: "+2 Level",
    name: "Hotel Management / Tourism",
    duration: "2 years",
    subjects: ["Food Production", "Front Office", "Housekeeping", "Tourism Studies"],
    books: [
      {
        title: "Food and Beverage Service by Andrews",
        author: "Andrews",
        features: [
          "Service techniques",
          "Menu planning",
          "Customer relations"
        ],
        summary: "Comprehensive guide to food and beverage service in the hospitality industry.",
        level: "+2 Level"
      }
    ]
  },
  {
    level: "+2 Level",
    name: "Computer Science / IT",
    duration: "2 years",
    subjects: ["Computer Fundamentals", "Programming", "Web Development", "Networking Basics"],
    books: [
      {
        title: "Computer Fundamentals by Anita Goel",
        author: "Anita Goel",
        features: [
          "Computer architecture basics",
          "Operating system fundamentals",
          "Introduction to programming"
        ],
        summary: "Essential textbook for understanding computer systems and basic programming concepts.",
        level: "+2 Level"
      }
    ]
  },

  // Bachelor's Level
  {
    level: "Bachelor's Level",
    name: "BSc (General Science)",
    duration: "4 years",
    subjects: ["Physics", "Chemistry", "Mathematics", "Biology", "Statistics", "Environmental Science"],
    books: [
      {
        title: "Halliday & Resnick Physics",
        author: "Halliday, Resnick",
        features: [
          "Advanced physics concepts",
          "Problem-solving techniques",
          "Real-world applications"
        ],
        summary: "Comprehensive physics textbook covering fundamental principles and advanced topics.",
        level: "Bachelor's Level"
      }
    ]
  },
  {
    level: "Bachelor's Level",
    name: "B.E / B.Tech (Engineering)",
    duration: "4 years",
    subjects: ["Civil", "Mechanical", "Electrical", "Electronics", "Computer", "IT", "Architecture"],
    books: [
      {
        title: "Engineering Mechanics by R.S. Khurmi",
        author: "R.S. Khurmi",
        features: [
          "Mechanics principles",
          "Problem-solving techniques",
          "Engineering applications"
        ],
        summary: "Comprehensive textbook covering fundamental principles of engineering mechanics.",
        level: "Bachelor's Level"
      }
    ]
  },
  {
    level: "Bachelor's Level",
    name: "MBBS",
    duration: "5.5 years",
    subjects: ["Anatomy", "Physiology", "Biochemistry", "Pathology", "Pharmacology", "Medicine", "Surgery"],
    books: [
      {
        title: "Gray's Anatomy",
        author: "Henry Gray",
        features: [
          "Detailed anatomical illustrations",
          "Clinical correlations",
          "Comprehensive coverage"
        ],
        summary: "The definitive reference for human anatomy used by medical students worldwide.",
        level: "Bachelor's Level"
      }
    ]
  },
  {
    level: "Bachelor's Level",
    name: "BSc CSIT",
    duration: "4 years",
    subjects: ["Programming", "Data Structures", "Database", "Networking", "AI", "Web Development"],
    books: [
      {
        title: "Programming in C by Balagurusamy",
        author: "Balagurusamy",
        features: [
          "C programming fundamentals",
          "Problem-solving techniques",
          "Practical examples"
        ],
        summary: "Comprehensive guide to C programming language with practical examples and problem-solving techniques.",
        level: "Bachelor's Level"
      }
    ]
  },
  {
    level: "Bachelor's Level",
    name: "BIT",
    duration: "4 years",
    subjects: ["Web Development", "Software Engineering", "Database", "Networking", "Cybersecurity", "Cloud Computing"],
    books: [
      {
        title: "Web Development with HTML, CSS & JS by Duckett",
        author: "Jon Duckett",
        features: [
          "Modern web technologies",
          "Responsive design principles",
          "Interactive examples"
        ],
        summary: "Beautifully designed guide to modern web development techniques and best practices.",
        level: "Bachelor's Level"
      }
    ]
  },
  {
    level: "Bachelor's Level",
    name: "BCA",
    duration: "4 years",
    subjects: ["C/C++/Java/Python Programming", "Web Design", "Database", "Mobile App Development", "Networking"],
    books: [
      {
        title: "Java: The Complete Reference",
        author: "Herbert Schildt",
        features: [
          "Comprehensive Java coverage",
          "Object-oriented programming",
          "Real-world examples"
        ],
        summary: "The definitive guide to Java programming for both beginners and experienced developers.",
        level: "Bachelor's Level"
      }
    ]
  },
  {
    level: "Bachelor's Level",
    name: "BBA",
    duration: "4 years",
    subjects: ["Management", "Accounting", "Marketing", "HR", "Finance", "Entrepreneurship"],
    books: [
      {
        title: "Principles of Marketing by Kotler",
        author: "Philip Kotler",
        features: [
          "Marketing strategies",
          "Consumer behavior analysis",
          "Digital marketing trends"
        ],
        summary: "The world's leading marketing textbook that provides comprehensive coverage of modern marketing principles.",
        level: "Bachelor's Level"
      }
    ]
  },
  {
    level: "Bachelor's Level",
    name: "BBS",
    duration: "4 years",
    subjects: ["Accounting", "Business Law", "Economics", "Finance"],
    books: [
      {
        title: "Fundamentals of Financial Management by Brigham",
        author: "Eugene F. Brigham",
        features: [
          "Financial analysis techniques",
          "Investment strategies",
          "Corporate finance principles"
        ],
        summary: "Comprehensive guide to financial management principles and practices.",
        level: "Bachelor's Level"
      }
    ]
  },
  {
    level: "Bachelor's Level",
    name: "BHM",
    duration: "4 years",
    subjects: ["Food Production", "Hospitality", "Tourism Management"],
    books: [
      {
        title: "Hotel Management by Walker",
        author: "John R. Walker",
        features: [
          "Hospitality management principles",
          "Service quality standards",
          "Tourism industry insights"
        ],
        summary: "Comprehensive textbook covering all aspects of hotel and hospitality management.",
        level: "Bachelor's Level"
      }
    ]
  },
  {
    level: "Bachelor's Level",
    name: "B.Ed",
    duration: "4 years",
    subjects: ["Curriculum Development", "Pedagogy", "Educational Psychology"],
    books: [
      {
        title: "Educational Psychology by Woolfolk",
        author: "Anita Woolfolk",
        features: [
          "Learning theories",
          "Teaching strategies",
          "Classroom management techniques"
        ],
        summary: "Comprehensive guide to educational psychology principles and their application in teaching.",
        level: "Bachelor's Level"
      }
    ]
  },

  // Master's Level
  {
    level: "Master's Level",
    name: "MSc (Science)",
    duration: "2 years",
    subjects: ["Physics", "Chemistry", "Mathematics", "Botany", "Zoology", "Environmental Science", "Statistics"],
    books: [
      {
        title: "Advanced Engineering Mathematics by Kreyszig",
        author: "Erwin Kreyszig",
        features: [
          "Advanced mathematical concepts",
          "Engineering applications",
          "Problem-solving techniques"
        ],
        summary: "Comprehensive textbook covering advanced mathematical methods for engineering and science.",
        level: "Master's Level"
      }
    ]
  },
  {
    level: "Master's Level",
    name: "MSc IT / MIT",
    duration: "2 years",
    subjects: ["Software Engineering", "Cloud Computing", "Cybersecurity", "AI", "Data Science", "Networking"],
    books: [
      {
        title: "Artificial Intelligence by Russell & Norvig",
        author: "Stuart Russell, Peter Norvig",
        features: [
          "AI algorithms",
          "Machine learning techniques",
          "Real-world applications"
        ],
        summary: "The most comprehensive and up-to-date textbook on artificial intelligence available.",
        level: "Master's Level"
      }
    ]
  },
  {
    level: "Master's Level",
    name: "ME / M.Tech",
    duration: "2 years",
    subjects: ["Civil", "Mechanical", "Electrical", "Electronics", "Computer", "Information Technology"],
    books: [
      {
        title: "Computer Networks by Tanenbaum",
        author: "Andrew S. Tanenbaum",
        features: [
          "Network architecture",
          "Protocols and standards",
          "Security mechanisms"
        ],
        summary: "Comprehensive textbook covering computer networking principles and practices.",
        level: "Master's Level"
      }
    ]
  },
  {
    level: "Master's Level",
    name: "MBA",
    duration: "2 years",
    subjects: ["Finance", "Marketing", "Human Resource", "Entrepreneurship", "Supply Chain"],
    books: [
      {
        title: "Strategic Management by Hill & Jones",
        author: "Charles W. L. Hill, Gareth R. Jones",
        features: [
          "Strategic planning frameworks",
          "Case studies",
          "Competitive analysis"
        ],
        summary: "Comprehensive guide to strategic management concepts with real-world business applications.",
        level: "Master's Level"
      }
    ]
  },
  {
    level: "Master's Level",
    name: "MA (Humanities)",
    duration: "2 years",
    subjects: ["English", "Sociology", "Political Science", "Economics", "History", "Psychology"],
    books: [
      {
        title: "The Norton Anthology of English Literature",
        author: "Multiple Authors",
        features: [
          "Comprehensive literary collection",
          "Historical context",
          "Critical analysis"
        ],
        summary: "The definitive anthology of English literature spanning from the Middle Ages to contemporary works.",
        level: "Master's Level"
      }
    ]
  },
  {
    level: "Master's Level",
    name: "M.Ed",
    duration: "2 years",
    subjects: ["Educational Leadership", "Curriculum Development", "Special Education"],
    books: [
      {
        title: "Curriculum Theory by Ornstein",
        author: "Allan C. Ornstein",
        features: [
          "Curriculum design principles",
          "Educational theories",
          "Implementation strategies"
        ],
        summary: "Comprehensive guide to curriculum theory and development in educational settings.",
        level: "Master's Level"
      }
    ]
  },
  {
    level: "Master's Level",
    name: "LLM",
    duration: "2 years",
    subjects: ["Constitutional Law", "International Law", "Criminal Law", "Human Rights Law"],
    books: [
      {
        title: "International Law by Malcolm Shaw",
        author: "Malcolm Shaw",
        features: [
          "International legal principles",
          "Case law analysis",
          "Global governance"
        ],
        summary: "Authoritative textbook on international law covering both theory and practice.",
        level: "Master's Level"
      }
    ]
  }
];

// Book Detail Modal Component
const BookDetailModal = ({ book, onClose }: { book: Book, onClose: () => void }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 md:p-8 overflow-y-auto">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-indigo-800">{book.title}</h2>
              <p className="text-gray-600">by {book.author}</p>
              <span className="inline-block mt-1 px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs">
                {book.level}
              </span>
            </div>
            <button 
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 text-2xl"
            >
              &times;
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <motion.div 
                whileHover={{ rotateY: 5, rotateX: 5 }}
                className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl w-full aspect-[2/3] shadow-lg flex items-center justify-center"
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-indigo-500 rounded-full mx-auto mb-3 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <p className="text-indigo-700 font-medium">Book Preview</p>
                </div>
              </motion.div>
              <div className="mt-4">
                <button className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow hover:shadow-md flex items-center justify-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Download Sample
                </button>
              </div>
            </div>
            
            <div className="md:col-span-2">
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-indigo-700 mb-2">Book Details</h3>
                <p className="text-gray-700">
                  {book.summary}
                </p>
              </div>
              
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-indigo-700 mb-2">Key Features</h3>
                <ul className="space-y-2">
                  {book.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-green-500 mr-2">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-indigo-700 mb-2">AI-Generated Insights</h3>
                <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                  <p className="text-gray-700">
                    "This textbook is highly recommended by educators for its clear explanations and comprehensive coverage. 
                    Students find it particularly helpful for exam preparation due to its structured approach and practice questions. 
                    The content is well-aligned with the curriculum and includes recent developments in the field."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-gray-50 px-6 py-4 flex justify-between border-t border-gray-200">
          <button 
            className="px-6 py-2 bg-white text-indigo-700 rounded-lg hover:bg-indigo-50 transition-colors shadow border border-indigo-200"
          >
            <span className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Purchase Book
            </span>
          </button>
          <button 
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow hover:shadow-md"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Faculty Card Component
const FacultyCard = ({ faculty, onBookSelect }: { faculty: Faculty, onBookSelect: (book: Book) => void }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -10, transition: { duration: 0.2 } }}
      className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow border border-indigo-100"
    >
      <div className="p-6">
        <div className="flex justify-between items-start">
          <h3 className="text-xl font-bold text-indigo-800">{faculty.name}</h3>
          <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
            {faculty.duration}
          </span>
        </div>
        
        <div className="my-4">
          <h4 className="font-semibold text-indigo-600 mb-1">Subjects:</h4>
          <div className="flex flex-wrap gap-2">
            {faculty.subjects.slice(0, 5).map((subject, idx) => (
              <span 
                key={idx}
                className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs"
              >
                {subject}
              </span>
            ))}
            {faculty.subjects.length > 5 && (
              <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs">
                +{faculty.subjects.length - 5} more
              </span>
            )}
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold text-indigo-600 mb-1">Recommended Books:</h4>
          <ul className="space-y-2">
            {faculty.books.slice(0, 3).map((book, idx) => (
              <motion.li 
                key={idx}
                whileHover={{ x: 5 }}
                className="flex items-start cursor-pointer group"
                onClick={() => onBookSelect(book)}
              >
                <span className="text-indigo-500 mr-2 group-hover:text-indigo-700">›</span>
                <div>
                  <span className="text-gray-700 group-hover:text-indigo-900 group-hover:font-medium">
                    {book.title}
                  </span>
                  <p className="text-xs text-gray-500 group-hover:text-indigo-700">by {book.author}</p>
                </div>
              </motion.li>
            ))}
          </ul>
          {faculty.books.length > 3 && (
            <p className="mt-2 text-indigo-500 text-sm">
              +{faculty.books.length - 3} more books...
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// Main Library Component
const AcademicLibrary = () => {
  const [selectedLevel, setSelectedLevel] = useState<string>('+2 Level');
  const [faculties, setFaculties] = useState<Faculty[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Filter faculties by level
  useEffect(() => {
    setIsLoading(true);
    
    // Simulate API loading
    setTimeout(() => {
      const filtered = academicData.filter(item => 
        item.level === selectedLevel && 
        (item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
         item.subjects.some(sub => sub.toLowerCase().includes(searchTerm.toLowerCase())))
      );
      setFaculties(filtered);
      setIsLoading(false);
    }, 500);
  }, [selectedLevel, searchTerm]);

  // Get all unique levels for tabs
  const allLevels = Array.from(new Set(academicData.map(item => item.level)));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
      >
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-4xl md:text-5xl font-bold text-indigo-800 mb-4"
          >
            Nepal Academic Resource Library
          </motion.h1>
          <p className="text-lg text-indigo-600 max-w-3xl mx-auto">
            Comprehensive collection of textbooks and references for all academic levels in Nepal
          </p>
        </div>
        
        {/* Level Selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {allLevels.map(level => (
            <motion.button
              key={level}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2.5 rounded-xl font-semibold transition-all ${
                selectedLevel === level
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-300'
                  : 'bg-white text-indigo-700 hover:bg-indigo-100 shadow-md'
              }`}
              onClick={() => setSelectedLevel(level)}
            >
              {level}
            </motion.button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <input
              type="text"
              placeholder="Search faculties or subjects..."
              className="w-full p-4 pl-12 rounded-2xl shadow-lg border border-indigo-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-indigo-400 w-5 h-5" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex justify-center py-12">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-t-4 border-indigo-600 border-r-4 border-b-4 border-l-4 border-l-transparent rounded-full"
            ></motion.div>
          </div>
        )}

        {/* Faculty Cards Grid */}
        {!isLoading && (
          <>
            {faculties.length > 0 ? (
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.1 }}
              >
                {faculties.map((faculty, index) => (
                  <FacultyCard 
                    key={index}
                    faculty={faculty} 
                    onBookSelect={setSelectedBook}
                  />
                ))}
              </motion.div>
            ) : (
              <div className="text-center py-12">
                <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md mx-auto">
                  <div className="w-24 h-24 mx-auto mb-6 bg-indigo-100 rounded-full flex items-center justify-center">
                    <svg className="w-12 h-12 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-indigo-700 mb-2">No resources found</h3>
                  <p className="text-indigo-500 mb-4">Try another search term or select a different level</p>
                  <button 
                    className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors"
                    onClick={() => setSearchTerm('')}
                  >
                    Clear Search
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </motion.div>

      {/* Book Detail Modal */}
      {selectedBook && (
        <BookDetailModal 
          book={selectedBook} 
          onClose={() => setSelectedBook(null)} 
        />
      )}

      <div className="mt-16 text-center text-gray-500 text-sm max-w-3xl mx-auto">
        <p>Edusphere provides comprehensive academic resources for students at all levels in Nepal. 
          Our library is continuously updated with the latest textbooks and references recommended by universities and educational boards.</p>
      </div>
    </div>
  );
};

export default AcademicLibrary;