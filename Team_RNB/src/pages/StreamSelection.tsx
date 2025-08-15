import * as React from 'react';

const StreamSelection: React.FC = () => {
  // Stream data for after 10th (Grade 10 / SEE)
  const after10Streams = [
    {
      id: 'science',
      title: 'Science',
      description: 'Focus on Physics, Chemistry, Biology, Math, Computer',
      careers: 'Engineering, Medical, Pharmacy, IT, Research',
      icon: '🔬'
    },
    {
      id: 'management',
      title: 'Management',
      description: 'Focus on Accounts, Economics, Business Studies',
      careers: 'Business Administration, Banking, Finance, HR, Marketing',
      icon: '📊'
    },
    {
      id: 'humanities',
      title: 'Humanities & Social Sciences',
      description: 'Focus on Sociology, History, Geography, Psychology',
      careers: 'Journalism, Law, Teaching, Sociology, Anthropology',
      icon: '📚'
    },
    {
      id: 'education',
      title: 'Education',
      description: 'Focus on Pedagogy, Child Development, Psychology',
      careers: 'Teaching, Early Childhood Education',
      icon: '👩‍🏫'
    },
    {
      id: 'commerce',
      title: 'Commerce / Accounting',
      description: 'Focus on Accounting, Business Mathematics',
      careers: 'Chartered Accountancy, Accounting, Finance',
      icon: '💰'
    },
    {
      id: 'agriculture',
      title: 'Agriculture / Forestry',
      description: 'Focus on Agricultural Science, Forestry, Environmental Studies',
      careers: 'Agriculture officer, Forestry, Research',
      icon: '🌱'
    }
  ];

  // Stream data for after +2 (Bachelor's Degree)
  const after12Streams = [
    {
      id: 'science-eng',
      title: 'Science & Engineering',
      description: 'BSc, B.Tech, MBBS, BDS, Nursing, Pharmacy',
      careers: 'Research, Engineering, Medical, IT',
      icon: '⚙️'
    },
    {
      id: 'management-bus',
      title: 'Management & Business',
      description: 'BBA, BBS, BHM, BBM, B.Com',
      careers: 'Business, Finance, Marketing, Hotel Management',
      icon: '🏢'
    },
    {
      id: 'humanities-soc',
      title: 'Humanities & Social Sciences',
      description: 'BA, BSW, International Relations',
      careers: 'Social Work, Journalism, Public Service',
      icon: '🌍'
    },
    {
      id: 'education-bach',
      title: 'Education',
      description: 'B.Ed, BA Education',
      careers: 'Teaching, Educational Administration',
      icon: '🎓'
    },
    {
      id: 'law',
      title: 'Law',
      description: 'LLB (Bachelor of Law)',
      careers: 'Legal Practice, Judiciary, Corporate Law',
      icon: '⚖️'
    },
    {
      id: 'agriculture-env',
      title: 'Agriculture & Environment',
      description: 'BSc Agriculture, BSc Forestry, Environmental Science',
      careers: 'Agriculture, Forestry, Environmental Protection',
      icon: '🌳'
    },
    {
      id: 'health',
      title: 'Health Sciences',
      description: 'Nursing, Pharmacy, Public Health, Lab Technology',
      careers: 'Healthcare, Medical Research, Public Health',
      icon: '⚕️'
    },
    {
      id: 'technology',
      title: 'Technology & IT',
      description: 'BSc CSIT, BIT, BCA',
      careers: 'Software Development, IT Management, Cybersecurity',
      icon: '💻'
    }
  ];

  const [selectedStream, setSelectedStream] = React.useState<string | null>(null);
  const [hoveredStream, setHoveredStream] = React.useState<string | null>(null);

  const handleStreamSelect = (streamId: string) => {
    setSelectedStream(selectedStream === streamId ? null : streamId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 mb-4">
            Choose Your Academic Stream
          </h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
            Select your preferred learning stream to explore related courses, career paths, and educational resources tailored for Nepali students.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* After 10th Streams Section */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/30 dark:border-gray-700/30">
            <div className="flex items-center mb-6">
              <div className="bg-indigo-500 w-12 h-12 rounded-full flex items-center justify-center text-white text-xl mr-3">
                10
              </div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                After 10th (Grade 10 / SEE)
              </h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Choose your stream for +2 (Grades 11 & 12)
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {after10Streams.map((stream) => (
                <div 
                  key={stream.id}
                  className={`relative rounded-xl p-5 cursor-pointer transition-all duration-300 transform
                    ${selectedStream === stream.id 
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg scale-105 z-10'
                      : hoveredStream === stream.id 
                        ? 'bg-white dark:bg-gray-700 shadow-lg scale-[1.03]'
                        : 'bg-white/90 dark:bg-gray-700/90 shadow-md'
                    }
                    ${selectedStream && selectedStream !== stream.id ? 'opacity-70' : 'opacity-100'}
                  `}
                  onClick={() => handleStreamSelect(stream.id)}
                  onMouseEnter={() => setHoveredStream(stream.id)}
                  onMouseLeave={() => setHoveredStream(null)}
                >
                  {/* 3D Light Shadow Effect */}
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-400/10 to-purple-400/10 
                    ${hoveredStream === stream.id ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start">
                      <span className="text-3xl mr-3">{stream.icon}</span>
                      <h3 className="text-lg font-bold">{stream.title}</h3>
                    </div>
                    
                    {selectedStream === stream.id && (
                      <div className="mt-3 text-sm">
                        <p className="mb-2">{stream.description}</p>
                        <p className="font-semibold">Career paths: {stream.careers}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* After +2 Streams Section */}
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/30 dark:border-gray-700/30">
            <div className="flex items-center mb-6">
              <div className="bg-purple-500 w-12 h-12 rounded-full flex items-center justify-center text-white text-xl mr-3">
                12
              </div>
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                After +2 (Higher Secondary)
              </h2>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Choose your stream for Bachelor's Degree
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {after12Streams.map((stream) => (
                <div 
                  key={stream.id}
                  className={`relative rounded-xl p-5 cursor-pointer transition-all duration-300 transform
                    ${selectedStream === stream.id 
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg scale-105 z-10'
                      : hoveredStream === stream.id 
                        ? 'bg-white dark:bg-gray-700 shadow-lg scale-[1.03]'
                        : 'bg-white/90 dark:bg-gray-700/90 shadow-md'
                    }
                    ${selectedStream && selectedStream !== stream.id ? 'opacity-70' : 'opacity-100'}
                  `}
                  onClick={() => handleStreamSelect(stream.id)}
                  onMouseEnter={() => setHoveredStream(stream.id)}
                  onMouseLeave={() => setHoveredStream(null)}
                >
                  {/* 3D Light Shadow Effect */}
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-purple-400/10 to-indigo-400/10 
                    ${hoveredStream === stream.id ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}></div>
                  
                  <div className="relative z-10">
                    <div className="flex items-start">
                      <span className="text-3xl mr-3">{stream.icon}</span>
                      <h3 className="text-lg font-bold">{stream.title}</h3>
                    </div>
                    
                    {selectedStream === stream.id && (
                      <div className="mt-3 text-sm">
                        <p className="mb-2">{stream.description}</p>
                        <p className="font-semibold">Career paths: {stream.careers}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stream Information Panel */}
        <div className={`mt-10 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl p-6 shadow-xl transition-all duration-500
          ${selectedStream ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 h-0 p-0'}`}>
          {selectedStream && (
            <div className="flex flex-col md:flex-row">
              <div className="md:w-2/3 pr-0 md:pr-6">
                <h3 className="text-2xl font-bold mb-4">Why This Stream Matters</h3>
                <p className="mb-4">
                  {selectedStream.startsWith('science') && 'The Science stream provides a strong foundation for technical and medical careers. In Nepal, it remains the most sought-after stream for students aiming for prestigious careers in engineering, medicine, and research.'}
                  {selectedStream.startsWith('management') && 'Management studies equip students with essential business skills. Nepal\'s growing economy needs professionals who understand finance, marketing, and business operations to drive economic development.'}
                  {selectedStream.startsWith('humanities') && 'Humanities and Social Sciences develop critical thinking and understanding of society. In Nepal\'s diverse cultural landscape, these disciplines help preserve heritage while addressing contemporary social issues.'}
                  {selectedStream.startsWith('education') && 'Education is the cornerstone of national development. Nepal requires qualified educators who can improve literacy rates and educational standards across diverse communities.'}
                  {selectedStream.startsWith('commerce') && 'Commerce expertise is vital for Nepal\'s economic growth. Professionals in accounting and finance ensure businesses operate efficiently and contribute to economic stability.'}
                  {selectedStream.startsWith('agriculture') && 'Agriculture remains Nepal\'s economic backbone. Modern agricultural education helps improve productivity and sustainability, crucial for food security and rural development.'}
                  {selectedStream === 'law' && 'A strong legal system is essential for democracy. Nepal needs skilled legal professionals to uphold justice, protect rights, and support the nation\'s development.'}
                  {selectedStream === 'health' && 'Healthcare professionals are critical for public wellbeing. Nepal requires more trained medical personnel to improve health services nationwide.'}
                  {selectedStream === 'technology' && 'Technology drives modern economies. Nepal needs IT professionals to build digital infrastructure and compete in the global tech industry.'}
                </p>
                
                <div className="bg-white/20 p-4 rounded-xl">
                  <h4 className="font-bold mb-2">Key Features:</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    {selectedStream.startsWith('science') && (
                      <>
                        <li>Strong foundation in scientific principles</li>
                        <li>Pathway to prestigious universities and careers</li>
                        <li>Practical laboratory experience</li>
                        <li>Development of analytical and problem-solving skills</li>
                      </>
                    )}
                    {selectedStream.startsWith('management') && (
                      <>
                        <li>Understanding of business operations</li>
                        <li>Financial literacy and accounting skills</li>
                        <li>Entrepreneurship development</li>
                        <li>Market analysis and strategy formulation</li>
                      </>
                    )}
                    {/* Additional features for other streams would go here */}
                  </ul>
                </div>
              </div>
              
              <div className="md:w-1/3 mt-6 md:mt-0">
                <div className="bg-white/20 p-4 rounded-xl h-full">
                  <h4 className="font-bold mb-3">Top Institutions in Nepal</h4>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                      Tribhuvan University
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                      Kathmandu University
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                      Pokhara University
                    </li>
                    <li className="flex items-center">
                      <div className="w-2 h-2 bg-white rounded-full mr-2"></div>
                      Purbanchal University
                    </li>
                  </ul>
                  
                  <div className="mt-6">
                    <button className="w-full bg-white text-indigo-600 font-bold py-2 rounded-lg hover:bg-gray-100 transition-colors">
                      Explore Courses
                    </button>
                    <button className="w-full bg-transparent border border-white mt-3 text-white font-bold py-2 rounded-lg hover:bg-white/10 transition-colors">
                      View Career Paths
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StreamSelection;