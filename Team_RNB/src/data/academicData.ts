export type BookData = {
  level: string;
  faculty: string;
  subjects: string[];
  books: string[];
};

export const academicData: BookData[] = [
  {
    level: "+2 Level",
    faculty: "Science (Physical Group)",
    subjects: ["Physics", "Chemistry", "Mathematics", "English", "Nepali", "Computer"],
    books: [
      "Physics by H.C. Verma",
      "Principle of Physics by Halliday & Resnick",
      "Modern’s ABC Chemistry",
      "RD Sharma Mathematics"
    ]
  },
  {
    level: "+2 Level",
    faculty: "Science (Biology Group)",
    subjects: ["Physics", "Chemistry", "Biology", "English", "Nepali", "Mathematics"],
    books: [
      "Biology by Pradeep Publications",
      "Elementary Biology by Trueman",
      "Modern’s ABC Biology"
    ]
  },
  // Add all other faculties/levels using same structure
  {
    level: "Bachelor’s Level",
    faculty: "BSc CSIT",
    subjects: ["Programming", "Database", "Networking", "AI", "Web Development"],
    books: [
      "Programming in C by Balagurusamy",
      "Database Systems by Korth",
      "Operating System Concepts (Silberschatz)"
    ]
  },
  // ... other entries
];