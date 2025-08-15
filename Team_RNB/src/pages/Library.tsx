// // src/components/Library/Library.tsx
// import { useState, useEffect } from 'react';
// import { motion } from 'framer-motion';

// // Define types
// type Book = {
//   title: string;
//   author: string;
//   features: string[];
//   summary: string;
// };

// type Faculty = {
//   level: string;
//   name: string;
//   duration: string;
//   subjects: string[];
//   books: Book[];
// };

// // Sample data
// const academicData: Faculty[] = [
//   {
//     level: "+2 Level",
//     name: "Science (Physical Group)",
//     duration: "2 years",
//     subjects: ["Physics", "Chemistry", "Mathematics", "English", "Nepali", "Computer"],
//     books: [
//       {
//         title: "Physics by H.C. Verma",
//         author: "H.C. Verma",
//         features: [
//           "Comprehensive coverage of physics concepts",
//           "Problem-solving techniques",
//           "Numerous practice questions"
//         ],
//         summary: "This textbook provides a thorough understanding of fundamental physics principles with practical applications and challenging problems."
//       },
//       {
//         title: "Principles of Physics by Halliday & Resnick",
//         author: "Halliday, Resnick",
//         features: [
//           "Conceptual explanations",
//           "Real-world applications",
//           "Illustrative diagrams"
//         ],
//         summary: "A classic physics text that bridges theory and practice, perfect for students pursuing higher education in science."
//       }
//     ]
//   },
//   {
//     level: "+2 Level",
//     name: "Science (Biology Group)",
//     duration: "2 years",
//     subjects: ["Physics", "Chemistry", "Biology", "English", "Nepali", "Mathematics"],
//     books: [
//       {
//         title: "Biology by Pradeep Publications",
//         author: "Pradeep Publications",
//         features: [
//           "Detailed illustrations of biological systems",
//           "Chapter summaries",
//           "Exam-focused content"
//         ],
//         summary: "Comprehensive biology textbook designed specifically for Nepali curriculum with updated content and diagrams."
//       },
//       {
//         title: "Elementary Biology by Trueman",
//         author: "Trueman",
//         features: [
//           "Simplified concepts",
//           "Practice questions",
//           "Competitive exam preparation"
//         ],
//         summary: "A student-friendly biology book that breaks down complex topics into easily understandable sections."
//       }
//     ]
//   },
//   {
//     level: "+2 Level",
//     name: "Management",
//     duration: "2 years",
//     subjects: ["Accounts", "Economics", "Business Studies", "English", "Nepali", "Computer"],
//     books: [
//       {
//         title: "Principles of Accounting by Frank Wood",
//         author: "Frank Wood",
//         features: [
//           "Step-by-step accounting processes",
//           "Case studies",
//           "Practical exercises"
//         ],
//         summary: "The definitive guide to accounting principles with a focus on real-world business applications."
//       }
//     ]
//   },
//   {
//     level: "Bachelor's Level",
//     name: "BSc CSIT",
//     duration: "4 years",
//     subjects: ["Programming", "Database", "Networking", "AI", "Web Development"],
//     books: [
//       {
//         title: "Programming in C by Balagurusamy",
//         author: "Balagurusamy",
//         features: [
//           "Covers fundamentals to advanced C programming",
//           "Code examples",
//           "Exercises with solutions"
//         ],
//         summary: "Comprehensive guide to C programming language with practical examples and problem-solving techniques."
//       },
//       {
//         title: "Database Systems by Korth",
//         author: "Korth",
//         features: [
//           "Database design principles",
//           "SQL implementation",
//           "Case studies"
//         ],
//         summary: "Authoritative textbook on database systems covering both theoretical foundations and practical applications."
//       }
//     ]
//   },
//   {
//     level: "Bachelor's Level",
//     name: "BBA",
//     duration: "4 years",
//     subjects: ["Management", "Accounting", "Marketing", "HR", "Finance", "Entrepreneurship"],
//     books: [
//       {
//         title: "Principles of Marketing by Kotler",
//         author: "Philip Kotler",
//         features: [
//           "Marketing strategies",
//           "Consumer behavior analysis",
//           "Digital marketing trends"
//         ],
//         summary: "The world's leading marketing textbook that provides comprehensive coverage of modern marketing principles."
//       }
//     ]
//   },
//   {
//     level: "Master's Level",
//     name: "MBA",
//     duration: "2 years",
//     subjects: ["Finance", "Marketing", "HR"],
//     books: [
//       {
//         title: "Strategic Management by Hill & Jones",
//         author: "Hill & Jones",
//         features: [
//           "Strategic planning frameworks",
//           "Case studies",
//           "Competitive analysis"
//         ],
//         summary: "Comprehensive guide to strategic management concepts with real-world business applications."
//       }
//     ]
//   }
// ];

// // Book Detail Modal Component
// const BookDetailModal = ({ book, onClose }: { book: Book, onClose: () => void }) => {
//   useEffect(() => {
//     const handleEsc = (e: KeyboardEvent) => {
//       if (e.key === 'Escape') onClose();
//     };
//     window.addEventListener('keydown', handleEsc);
//     return () => window.removeEventListener('keydown', handleEsc);
//   }, [onClose]);

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
//       onClick={onClose}
//     >
//       <motion.div
//         initial={{ scale: 0.9, y: 50 }}
//         animate={{ scale: 1, y: 0 }}
//         className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden max-h-[90vh] flex flex-col"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="p-6 md:p-8 overflow-y-auto">
//           <div className="flex justify-between items-start mb-6">
//             <div>
//               <h2 className="text-2xl font-bold text-indigo-800">{book.title}</h2>
//               <p className="text-gray-600">by {book.author}</p>
//             </div>
//             <button 
//               onClick={onClose}
//               className="text-gray-500 hover:text-gray-700 text-2xl"
//             >
//               &times;
//             </button>
//           </div>
          
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="md:col-span-1">
//               <motion.div 
//                 whileHover={{ rotateY: 5, rotateX: 5 }}
//                 className="bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl w-full aspect-[2/3] shadow-lg flex items-center justify-center"
//               >
//                 <div className="text-center">
//                   <div className="w-12 h-12 bg-indigo-500 rounded-full mx-auto mb-3 flex items-center justify-center">
//                     <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
//                     </svg>
//                   </div>
//                   <p className="text-indigo-700 font-medium">Book Preview</p>
//                 </div>
//               </motion.div>
//               <div className="mt-4">
//                 <button className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow hover:shadow-md flex items-center justify-center">
//                   <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
//                   </svg>
//                   Download Sample
//                 </button>
//               </div>
//             </div>
            
//             <div className="md:col-span-2">
//               <div className="mb-6">
//                 <h3 className="text-lg font-semibold text-indigo-700 mb-2">Book Details</h3>
//                 <p className="text-gray-700">
//                   {book.summary}
//                 </p>
//               </div>
              
//               <div className="mb-6">
//                 <h3 className="text-lg font-semibold text-indigo-700 mb-2">Key Features</h3>
//                 <ul className="space-y-2">
//                   {book.features.map((feature, index) => (
//                     <li key={index} className="flex items-start">
//                       <span className="text-green-500 mr-2">✓</span>
//                       <span>{feature}</span>
//                     </li>
//                   ))}
//                 </ul>
//               </div>
              
//               <div>
//                 <h3 className="text-lg font-semibold text-indigo-700 mb-2">AI-Generated Insights</h3>
//                 <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
//                   <p className="text-gray-700">
//                     "This textbook is highly recommended by educators for its clear explanations and comprehensive coverage. 
//                     Students find it particularly helpful for exam preparation due to its structured approach and practice questions. 
//                     The content is well-aligned with the curriculum and includes recent developments in the field."
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
        
//         <div className="bg-gray-50 px-6 py-4 flex justify-between border-t border-gray-200">
//           <button 
//             className="px-6 py-2 bg-white text-indigo-700 rounded-lg hover:bg-indigo-50 transition-colors shadow border border-indigo-200"
//           >
//             <span className="flex items-center">
//               <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
//               </svg>
//               Purchase Book
//             </span>
//           </button>
//           <button 
//             className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors shadow hover:shadow-md"
//             onClick={onClose}
//           >
//             Close
//           </button>
//         </div>
//       </motion.div>
//     </motion.div>
//   );
// };

// // Faculty Card Component
// const FacultyCard = ({ faculty, onBookSelect }: { faculty: Faculty, onBookSelect: (book: Book) => void }) => {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       whileHover={{ y: -10, transition: { duration: 0.2 } }}
//       className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-shadow border border-indigo-100"
//     >
//       <div className="p-6">
//         <div className="flex justify-between items-start">
//           <h3 className="text-xl font-bold text-indigo-800">{faculty.name}</h3>
//           <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-medium">
//             {faculty.duration}
//           </span>
//         </div>
        
//         <div className="my-4">
//           <h4 className="font-semibold text-indigo-600 mb-1">Subjects:</h4>
//           <div className="flex flex-wrap gap-2">
//             {faculty.subjects.slice(0, 5).map((subject, idx) => (
//               <span 
//                 key={idx}
//                 className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs"
//               >
//                 {subject}
//               </span>
//             ))}
//             {faculty.subjects.length > 5 && (
//               <span className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs">
//                 +{faculty.subjects.length - 5} more
//               </span>
//             )}
//           </div>
//         </div>
        
//         <div>
//           <h4 className="font-semibold text-indigo-600 mb-1">Recommended Books:</h4>
//           <ul className="space-y-2">
//             {faculty.books.slice(0, 3).map((book, idx) => (
//               <motion.li 
//                 key={idx}
//                 whileHover={{ x: 5 }}
//                 className="flex items-start cursor-pointer group"
//                 onClick={() => onBookSelect(book)}
//               >
//                 <span className="text-indigo-500 mr-2 group-hover:text-indigo-700">›</span>
//                 <div>
//                   <span className="text-gray-700 group-hover:text-indigo-900 group-hover:font-medium">
//                     {book.title}
//                   </span>
//                   <p className="text-xs text-gray-500 group-hover:text-indigo-700">by {book.author}</p>
//                 </div>
//               </motion.li>
//             ))}
//           </ul>
//           {faculty.books.length > 3 && (
//             <p className="mt-2 text-indigo-500 text-sm">
//               +{faculty.books.length - 3} more books...
//             </p>
//           )}
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// // Main Library Component
// const Library = () => {
//   const [selectedLevel, setSelectedLevel] = useState<string>('+2 Level');
//   const [faculties, setFaculties] = useState<Faculty[]>([]);
//   const [selectedBook, setSelectedBook] = useState<Book | null>(null);
//   const [searchTerm, setSearchTerm] = useState('');

//   // Filter faculties by level
//   useEffect(() => {
//     const filtered = academicData.filter(item => 
//       item.level === selectedLevel && 
//       (item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//        item.subjects.some(sub => sub.toLowerCase().includes(searchTerm.toLowerCase())))
//     );
//     setFaculties(filtered);
//   }, [selectedLevel, searchTerm]);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
//       <motion.div
//         initial={{ opacity: 0, y: -20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="max-w-7xl mx-auto"
//       >
//         <h1 className="text-3xl md:text-4xl font-bold text-center mb-8 text-indigo-800 drop-shadow-lg">
//           Academic Resource Library
//         </h1>
        
//         {/* Level Selector */}
//         <div className="flex flex-wrap justify-center gap-4 mb-10">
//           {['+2 Level', "Bachelor's Level", "Master's Level"].map(level => (
//             <motion.button
//               key={level}
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className={`px-6 py-3 rounded-xl font-semibold transition-all shadow-lg ${
//                 selectedLevel === level
//                   ? 'bg-indigo-600 text-white shadow-indigo-300'
//                   : 'bg-white text-indigo-700 hover:bg-indigo-100'
//               }`}
//               onClick={() => setSelectedLevel(level)}
//             >
//               {level}
//             </motion.button>
//           ))}
//         </div>

//         {/* Search Bar */}
//         <div className="max-w-2xl mx-auto mb-12">
//           <div className="relative">
//             <input
//               type="text"
//               placeholder="Search faculties or subjects..."
//               className="w-full p-4 pl-12 rounded-2xl shadow-lg border border-indigo-200 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//             <svg 
//               className="absolute left-4 top-1/2 transform -translate-y-1/2 text-indigo-400 w-5 h-5" 
//               fill="none" 
//               stroke="currentColor" 
//               viewBox="0 0 24 24"
//             >
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//             </svg>
//           </div>
//         </div>

//         {/* Faculty Cards Grid */}
//         {faculties.length > 0 ? (
//           <motion.div 
//             className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ staggerChildren: 0.1 }}
//           >
//             {faculties.map((faculty, index) => (
//               <FacultyCard 
//                 key={index}
//                 faculty={faculty} 
//                 onBookSelect={setSelectedBook}
//               />
//             ))}
//           </motion.div>
//         ) : (
//           <div className="text-center py-12">
//             <div className="bg-white rounded-2xl p-8 shadow-lg max-w-md mx-auto">
//               <div className="w-24 h-24 mx-auto mb-6 bg-indigo-100 rounded-full flex items-center justify-center">
//                 <svg className="w-12 h-12 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
//                 </svg>
//               </div>
//               <h3 className="text-xl font-semibold text-indigo-700 mb-2">No resources found</h3>
//               <p className="text-indigo-500 mb-4">Try another search term or select a different level</p>
//               <button 
//                 className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors"
//                 onClick={() => setSearchTerm('')}
//               >
//                 Clear Search
//               </button>
//             </div>
//           </div>
//         )}
//       </motion.div>

//       {/* Book Detail Modal */}
//       {selectedBook && (
//         <BookDetailModal 
//           book={selectedBook} 
//           onClose={() => setSelectedBook(null)} 
//         />
//       )}

//       <div className="mt-16 text-center text-gray-500 text-sm max-w-3xl mx-auto">
//         <p>Edusphere provides comprehensive academic resources for students at all levels. 
//           Our library is continuously updated with the latest textbooks and references recommended by Nepali universities.</p>
//       </div>
//     </div>
//   );
// };

// export default Library;