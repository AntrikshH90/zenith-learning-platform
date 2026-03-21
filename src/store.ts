export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  xp: number;
  rank: number;
  totalStudyTime: string;
  joinedDate: string;
  verified: boolean;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  progress: number;
  totalNotes: number;
  totalQuizzes: number;
  color: string;
  icon: string;
}

export interface Note {
  id: string;
  title: string;
  courseId: string;
  courseCode: string;
  content: string;
  uploadedBy: string;
  uploadedAt: string;
  fileType: string;
  downloads: number;
  likes: number;
  liked?: boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  courseId: string;
  courseCode: string;
  questions: QuizQuestion[];
  createdBy: string;
  createdAt: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  timeLimit: number;
  attempts: number;
  avgScore: number;
}

export interface QuizResult {
  quizId: string;
  score: number;
  total: number;
  timeTaken: number;
  date: string;
  answers: number[];
}

export const defaultCourses: Course[] = [
  { id: 'cs301', code: 'CS301', title: 'DATA STRUCTURES & ALGORITHMS', progress: 45, totalNotes: 12, totalQuizzes: 8, color: '#f97316', icon: '⟁' },
  { id: 'cs302', code: 'CS302', title: 'DATABASE MANAGEMENT', progress: 12, totalNotes: 8, totalQuizzes: 5, color: '#22d3ee', icon: '⟐' },
  { id: 'cs303', code: 'CS303', title: 'OPERATING SYSTEMS', progress: 80, totalNotes: 15, totalQuizzes: 10, color: '#a78bfa', icon: '⟡' },
  { id: 'cs304', code: 'CS304', title: 'COMPUTER NETWORKS', progress: 30, totalNotes: 6, totalQuizzes: 4, color: '#34d399', icon: '⟢' },
  { id: 'cs305', code: 'CS305', title: 'SOFTWARE ENGINEERING', progress: 65, totalNotes: 10, totalQuizzes: 7, color: '#fbbf24', icon: '⟣' },
  { id: 'cs306', code: 'CS306', title: 'ARTIFICIAL INTELLIGENCE', progress: 5, totalNotes: 3, totalQuizzes: 2, color: '#f472b6', icon: '⟤' },
];

export const defaultNotes: Note[] = [
  { id: 'n1', title: 'SORTING ALGORITHMS COMPLETE GUIDE', courseId: 'cs301', courseCode: 'CS301', content: 'Comprehensive notes covering Bubble Sort, Selection Sort, Insertion Sort, Merge Sort, Quick Sort, and Heap Sort with time complexity analysis and implementation examples.', uploadedBy: 'Arjun M.', uploadedAt: '2026-03-18', fileType: 'PDF', downloads: 84, likes: 23 },
  { id: 'n2', title: 'BINARY TREE TRAVERSALS', courseId: 'cs301', courseCode: 'CS301', content: 'In-order, Pre-order, Post-order, and Level-order traversal techniques with recursive and iterative implementations.', uploadedBy: 'Priya S.', uploadedAt: '2026-03-15', fileType: 'PDF', downloads: 62, likes: 18 },
  { id: 'n3', title: 'SQL JOINS & SUBQUERIES', courseId: 'cs302', courseCode: 'CS302', content: 'Detailed explanation of INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL OUTER JOIN, CROSS JOIN with practical examples and subquery optimization.', uploadedBy: 'Rahul K.', uploadedAt: '2026-03-17', fileType: 'PDF', downloads: 95, likes: 31 },
  { id: 'n4', title: 'NORMALIZATION FORMS (1NF-5NF)', courseId: 'cs302', courseCode: 'CS302', content: 'Step-by-step guide to database normalization from First Normal Form to Fifth Normal Form with examples.', uploadedBy: 'Sneha D.', uploadedAt: '2026-03-14', fileType: 'PDF', downloads: 73, likes: 22 },
  { id: 'n5', title: 'PROCESS SCHEDULING ALGORITHMS', courseId: 'cs303', courseCode: 'CS303', content: 'FCFS, SJF, Priority, Round Robin scheduling with Gantt charts and calculation of turnaround time and waiting time.', uploadedBy: 'Vikram P.', uploadedAt: '2026-03-19', fileType: 'PDF', downloads: 107, likes: 45 },
  { id: 'n6', title: 'DEADLOCK DETECTION & PREVENTION', courseId: 'cs303', courseCode: 'CS303', content: 'Bankers algorithm, resource allocation graphs, and strategies for deadlock prevention and avoidance.', uploadedBy: 'Anita R.', uploadedAt: '2026-03-16', fileType: 'PDF', downloads: 58, likes: 16 },
  { id: 'n7', title: 'TCP/IP PROTOCOL SUITE', courseId: 'cs304', courseCode: 'CS304', content: 'Complete overview of the TCP/IP model layers, protocols at each layer, and comparison with OSI model.', uploadedBy: 'Karthik N.', uploadedAt: '2026-03-13', fileType: 'PDF', downloads: 44, likes: 12 },
  { id: 'n8', title: 'AGILE & SCRUM METHODOLOGY', courseId: 'cs305', courseCode: 'CS305', content: 'Agile manifesto, Scrum framework, sprint planning, daily standups, retrospectives, and user story writing.', uploadedBy: 'Maya L.', uploadedAt: '2026-03-12', fileType: 'PDF', downloads: 38, likes: 9 },
];

export const defaultQuizzes: Quiz[] = [
  {
    id: 'q1', title: 'SORTING ALGORITHMS MASTERY', courseId: 'cs301', courseCode: 'CS301',
    difficulty: 'Medium', timeLimit: 15, attempts: 156, avgScore: 72, createdBy: 'Prof. Sharma', createdAt: '2026-03-10',
    questions: [
      { id: 'qq1', question: 'What is the average time complexity of Quick Sort?', options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], correctAnswer: 1, explanation: 'Quick Sort has an average time complexity of O(n log n) due to its divide-and-conquer approach.' },
      { id: 'qq2', question: 'Which sorting algorithm is stable?', options: ['Quick Sort', 'Heap Sort', 'Merge Sort', 'Selection Sort'], correctAnswer: 2, explanation: 'Merge Sort is stable because equal elements maintain their relative order.' },
      { id: 'qq3', question: 'Best case time complexity of Bubble Sort?', options: ['O(n²)', 'O(n log n)', 'O(n)', 'O(1)'], correctAnswer: 2, explanation: 'With optimization (flag for swaps), Bubble Sort runs in O(n) when array is already sorted.' },
      { id: 'qq4', question: 'Which sort uses a heap data structure?', options: ['Merge Sort', 'Quick Sort', 'Heap Sort', 'Radix Sort'], correctAnswer: 2, explanation: 'Heap Sort builds a max-heap and repeatedly extracts the maximum element.' },
      { id: 'qq5', question: 'Space complexity of Merge Sort?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctAnswer: 2, explanation: 'Merge Sort requires O(n) auxiliary space for merging.' },
    ]
  },
  {
    id: 'q2', title: 'GRAPH ALGORITHMS CHALLENGE', courseId: 'cs301', courseCode: 'CS301',
    difficulty: 'Hard', timeLimit: 20, attempts: 89, avgScore: 58, createdBy: 'Prof. Sharma', createdAt: '2026-03-12',
    questions: [
      { id: 'gq1', question: 'Which algorithm finds shortest path in weighted graph?', options: ['BFS', 'DFS', 'Dijkstra', 'Topological Sort'], correctAnswer: 2, explanation: "Dijkstra's algorithm finds the shortest path from source to all vertices in a weighted graph with non-negative edges." },
      { id: 'gq2', question: 'Time complexity of BFS?', options: ['O(V)', 'O(E)', 'O(V+E)', 'O(V*E)'], correctAnswer: 2, explanation: 'BFS visits every vertex and edge once, giving O(V+E).' },
      { id: 'gq3', question: 'Which algorithm detects negative cycles?', options: ['Dijkstra', 'Bellman-Ford', 'Prim', 'Kruskal'], correctAnswer: 1, explanation: 'Bellman-Ford can detect negative weight cycles by running V-1 iterations.' },
      { id: 'gq4', question: 'Minimum Spanning Tree algorithm?', options: ['Dijkstra', 'Floyd-Warshall', 'Kruskal', 'Bellman-Ford'], correctAnswer: 2, explanation: "Kruskal's algorithm finds MST by sorting edges and using Union-Find." },
    ]
  },
  {
    id: 'q3', title: 'SQL FUNDAMENTALS', courseId: 'cs302', courseCode: 'CS302',
    difficulty: 'Easy', timeLimit: 10, attempts: 210, avgScore: 85, createdBy: 'Prof. Gupta', createdAt: '2026-03-08',
    questions: [
      { id: 'sq1', question: 'Which SQL clause filters grouped records?', options: ['WHERE', 'HAVING', 'GROUP BY', 'ORDER BY'], correctAnswer: 1, explanation: 'HAVING clause filters groups created by GROUP BY, while WHERE filters individual rows.' },
      { id: 'sq2', question: 'What does ACID stand for in databases?', options: ['Atomicity, Consistency, Isolation, Durability', 'Addition, Consistency, Isolation, Data', 'Atomicity, Concurrency, Isolation, Durability', 'Atomicity, Consistency, Integration, Durability'], correctAnswer: 0, explanation: 'ACID properties ensure reliable database transactions.' },
      { id: 'sq3', question: 'Which JOIN returns all rows from both tables?', options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'], correctAnswer: 3, explanation: 'FULL OUTER JOIN returns all rows from both tables, with NULLs where no match exists.' },
    ]
  },
  {
    id: 'q4', title: 'OS PROCESS MANAGEMENT', courseId: 'cs303', courseCode: 'CS303',
    difficulty: 'Medium', timeLimit: 15, attempts: 134, avgScore: 68, createdBy: 'Prof. Patel', createdAt: '2026-03-11',
    questions: [
      { id: 'oq1', question: 'Which scheduling is non-preemptive?', options: ['Round Robin', 'SRTF', 'FCFS', 'Priority (Preemptive)'], correctAnswer: 2, explanation: 'FCFS (First Come First Served) is non-preemptive - processes run to completion.' },
      { id: 'oq2', question: 'What causes deadlock?', options: ['Mutual Exclusion only', 'All four conditions together', 'Starvation', 'Race condition'], correctAnswer: 1, explanation: 'Deadlock requires all four: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.' },
      { id: 'oq3', question: 'Bankers Algorithm is used for?', options: ['Memory allocation', 'Deadlock avoidance', 'CPU scheduling', 'Disk scheduling'], correctAnswer: 1, explanation: "Banker's Algorithm checks for safe state to avoid deadlock." },
      { id: 'oq4', question: 'Virtual memory uses which technique?', options: ['Segmentation only', 'Paging only', 'Paging and/or Segmentation', 'None'], correctAnswer: 2, explanation: 'Virtual memory can use paging, segmentation, or both combined.' },
    ]
  },
];

export function loadFromStorage<T>(key: string, defaultValue: T): T {
  try {
    const stored = localStorage.getItem(key);
    if (stored) return JSON.parse(stored);
  } catch { /* empty */ }
  return defaultValue;
}

export function saveToStorage<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}
