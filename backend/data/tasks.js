/**
 * tasks.js — In-memory task store
 *
 * Tasks are stored in a plain JavaScript array.  The controller imports this
 * same module reference, so mutations (push / splice / index assignment) are
 * immediately visible everywhere in the same Node.js process.
 *
 * IMPORTANT: All data is lost when the backend process restarts.
 * This is intentional for a lab demonstration — no database is used.
 *
 * Date strategy
 * ─────────────
 * Dates are generated dynamically relative to "today" so that the demo
 * always contains a realistic mix of overdue, due-today and upcoming tasks
 * regardless of when the application is opened.
 *
 * dueDate  : YYYY-MM-DD string  (matches the HTML <input type="date"> format
 *            used by the frontend — no timezone shift can occur)
 * createdAt / updatedAt : ISO-8601 string from new Date().toISOString()
 */

// ── helpers ───────────────────────────────────────────────────────────────────

/**
 * Return a YYYY-MM-DD string for a date that is `offsetDays` from today.
 * Positive = future, negative = past, 0 = today.
 */
function dateOffset(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * Return an ISO timestamp string for a date `offsetDays` from today at the
 * given hour (UTC).  Used to produce realistic createdAt / updatedAt values.
 */
function isoOffset(offsetDays, hour = 9) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  d.setUTCHours(hour, 0, 0, 0);
  return d.toISOString();
}

// ── demonstration data ────────────────────────────────────────────────────────
//
// 35 academic tasks spread across 8 subjects with varied priorities,
// statuses and due dates.
//
// Distribution goals
//   Priority  : Low ≈ 8, Medium ≈ 14, High ≈ 13
//   Status    : Pending ≈ 12, In Progress ≈ 11, Completed ≈ 12
//   Dates     : Overdue ≈ 8, Due today ≈ 2, Upcoming ≈ 13, (Completed ≈ 12)

const tasks = [

  // ── OPERATING SYSTEMS (5 tasks) ──────────────────────────────────────────

  {
    id: 1,
    title: "Implement Deadlock Detection Algorithm",
    subject: "Operating Systems",
    description: "Implement Banker's Algorithm for deadlock detection and avoidance. Write a C program that accepts a resource-allocation matrix and determines whether the system is in a safe state.",
    priority: "High",
    dueDate: dateOffset(-10),          // overdue
    status: "Pending",
    createdAt: isoOffset(-25),
    updatedAt: isoOffset(-25)
  },
  {
    id: 2,
    title: "Study Process Scheduling Algorithms",
    subject: "Operating Systems",
    description: "Revise FCFS, SJF, Round Robin and Priority scheduling algorithms. Solve at least five practice problems calculating average waiting time and turnaround time.",
    priority: "Medium",
    dueDate: dateOffset(-5),           // overdue
    status: "In Progress",
    createdAt: isoOffset(-18),
    updatedAt: isoOffset(-8)
  },
  {
    id: 3,
    title: "Write Report on Virtual Memory",
    subject: "Operating Systems",
    description: "Prepare a 10-page report covering demand paging, page replacement algorithms (LRU, FIFO, Optimal) and thrashing. Include diagrams illustrating page tables.",
    priority: "Medium",
    dueDate: dateOffset(5),            // upcoming
    status: "In Progress",
    createdAt: isoOffset(-12),
    updatedAt: isoOffset(-3)
  },
  {
    id: 4,
    title: "Lab: Producer-Consumer with Semaphores",
    subject: "Operating Systems",
    description: "Complete the synchronisation lab. Implement the producer-consumer problem using POSIX semaphores in C. Demonstrate that no race conditions occur with concurrent threads.",
    priority: "High",
    dueDate: dateOffset(2),            // upcoming (very soon)
    status: "Pending",
    createdAt: isoOffset(-7),
    updatedAt: isoOffset(-7)
  },
  {
    id: 5,
    title: "Compare Linux and Windows File Systems",
    subject: "Operating Systems",
    description: "Write a comparative analysis of ext4 and NTFS file systems. Cover journal logging, file metadata, maximum file size and performance characteristics.",
    priority: "Low",
    dueDate: dateOffset(-20),          // overdue (old, still pending)
    status: "Completed",
    createdAt: isoOffset(-35),
    updatedAt: isoOffset(-21)
  },

  // ── FULL STACK DEVELOPMENT (6 tasks) ─────────────────────────────────────

  {
    id: 6,
    title: "Complete React Hooks Practice",
    subject: "Full Stack Development",
    description: "Build a small React application that demonstrates useState, useEffect, useContext, useCallback and useMemo hooks. Each hook must be used in a meaningful way with a comment explaining why it is used.",
    priority: "High",
    dueDate: dateOffset(0),            // due today
    status: "In Progress",
    createdAt: isoOffset(-10),
    updatedAt: isoOffset(-2)
  },
  {
    id: 7,
    title: "Build REST API with Express.js",
    subject: "Full Stack Development",
    description: "Create a fully functional Express REST API for a task management system. Implement GET, POST, PUT and DELETE endpoints with proper status codes and error handling middleware.",
    priority: "High",
    dueDate: dateOffset(-3),           // overdue
    status: "Completed",
    createdAt: isoOffset(-20),
    updatedAt: isoOffset(-4)
  },
  {
    id: 8,
    title: "Style Dashboard with Tailwind CSS",
    subject: "Full Stack Development",
    description: "Apply Tailwind CSS utility classes to create a responsive dashboard layout. The design should adapt correctly on mobile, tablet and desktop screen sizes.",
    priority: "Medium",
    dueDate: dateOffset(7),            // upcoming
    status: "Pending",
    createdAt: isoOffset(-5),
    updatedAt: isoOffset(-5)
  },
  {
    id: 9,
    title: "Integrate Axios with React Frontend",
    subject: "Full Stack Development",
    description: "Set up an Axios instance with a base URL and default headers. Implement service functions for all CRUD operations and handle error responses gracefully in the UI.",
    priority: "Medium",
    dueDate: dateOffset(-8),           // overdue
    status: "Completed",
    createdAt: isoOffset(-22),
    updatedAt: isoOffset(-9)
  },
  {
    id: 10,
    title: "Implement React Router Navigation",
    subject: "Full Stack Development",
    description: "Configure React Router v6 with nested routes, dynamic route parameters and programmatic navigation. Include a 404 not-found fallback route.",
    priority: "Medium",
    dueDate: dateOffset(10),           // upcoming
    status: "Pending",
    createdAt: isoOffset(-8),
    updatedAt: isoOffset(-8)
  },
  {
    id: 11,
    title: "Deploy Full Stack App to Local Server",
    subject: "Full Stack Development",
    description: "Configure the Vite development server proxy to forward /api requests to the Express backend. Verify that both frontend and backend run concurrently without CORS issues.",
    priority: "Low",
    dueDate: dateOffset(14),           // upcoming
    status: "Pending",
    createdAt: isoOffset(-3),
    updatedAt: isoOffset(-3)
  },

  // ── ARTIFICIAL INTELLIGENCE (5 tasks) ────────────────────────────────────

  {
    id: 12,
    title: "Complete Neural Network Lab",
    subject: "Artificial Intelligence",
    description: "Implement a feedforward neural network using Python and NumPy. Train the network on the MNIST dataset and achieve at least 90% accuracy on the test set.",
    priority: "High",
    dueDate: dateOffset(-6),           // overdue
    status: "In Progress",
    createdAt: isoOffset(-21),
    updatedAt: isoOffset(-2)
  },
  {
    id: 13,
    title: "Implement A* Pathfinding Algorithm",
    subject: "Artificial Intelligence",
    description: "Code the A* search algorithm for a grid-based map. Use the Manhattan distance heuristic and visualise the explored nodes and final path on a 2D grid.",
    priority: "High",
    dueDate: dateOffset(4),            // upcoming
    status: "In Progress",
    createdAt: isoOffset(-14),
    updatedAt: isoOffset(-1)
  },
  {
    id: 14,
    title: "Research Paper on Machine Learning",
    subject: "Artificial Intelligence",
    description: "Write a 2000-word literature review on supervised learning techniques. Compare decision trees, SVMs and random forests with respect to accuracy and interpretability.",
    priority: "Medium",
    dueDate: dateOffset(12),           // upcoming
    status: "Pending",
    createdAt: isoOffset(-6),
    updatedAt: isoOffset(-6)
  },
  {
    id: 15,
    title: "Solve CSP Problems using Backtracking",
    subject: "Artificial Intelligence",
    description: "Solve the N-Queens and graph-colouring constraint satisfaction problems using recursive backtracking with forward checking. Document the search tree in your report.",
    priority: "Medium",
    dueDate: dateOffset(-15),          // overdue
    status: "Completed",
    createdAt: isoOffset(-30),
    updatedAt: isoOffset(-16)
  },
  {
    id: 16,
    title: "AI Ethics Presentation",
    subject: "Artificial Intelligence",
    description: "Prepare a 15-minute class presentation on ethical implications of artificial intelligence: bias in datasets, explainability, privacy concerns and regulatory frameworks.",
    priority: "Low",
    dueDate: dateOffset(20),           // upcoming
    status: "Pending",
    createdAt: isoOffset(-4),
    updatedAt: isoOffset(-4)
  },

  // ── DATABASE SYSTEMS (5 tasks) ────────────────────────────────────────────

  {
    id: 17,
    title: "Prepare SQL Joins Assignment",
    subject: "Database Systems",
    description: "Complete 15 SQL queries covering INNER JOIN, LEFT JOIN, RIGHT JOIN and FULL OUTER JOIN on the provided university schema. Explain the difference between each join type.",
    priority: "High",
    dueDate: dateOffset(0),            // due today
    status: "In Progress",
    createdAt: isoOffset(-9),
    updatedAt: isoOffset(-1)
  },
  {
    id: 18,
    title: "Design ER Diagram for Library System",
    subject: "Database Systems",
    description: "Draw a complete entity-relationship diagram for a university library. Include entities: Book, Member, Loan, Author and Category with all cardinality constraints.",
    priority: "Medium",
    dueDate: dateOffset(-12),          // overdue
    status: "Completed",
    createdAt: isoOffset(-28),
    updatedAt: isoOffset(-13)
  },
  {
    id: 19,
    title: "Normalise Database to 3NF",
    subject: "Database Systems",
    description: "Given an un-normalised student enrollment table, apply 1NF, 2NF and 3NF normalisation steps. Justify each decomposition by identifying functional dependencies.",
    priority: "High",
    dueDate: dateOffset(6),            // upcoming
    status: "Pending",
    createdAt: isoOffset(-11),
    updatedAt: isoOffset(-11)
  },
  {
    id: 20,
    title: "Write Stored Procedures and Triggers",
    subject: "Database Systems",
    description: "Implement three stored procedures and two triggers in MySQL. Use them to enforce business rules: prevent deletion of active members and auto-calculate late fines.",
    priority: "Medium",
    dueDate: dateOffset(16),           // upcoming
    status: "Pending",
    createdAt: isoOffset(-2),
    updatedAt: isoOffset(-2)
  },
  {
    id: 21,
    title: "Query Optimisation Lab",
    subject: "Database Systems",
    description: "Analyse EXPLAIN output for five slow queries. Add appropriate indexes and rewrite sub-queries as JOINs where possible. Report the reduction in execution time.",
    priority: "Low",
    dueDate: dateOffset(-18),          // overdue
    status: "Completed",
    createdAt: isoOffset(-33),
    updatedAt: isoOffset(-19)
  },

  // ── SOFTWARE ENGINEERING (4 tasks) ───────────────────────────────────────

  {
    id: 22,
    title: "Prepare Software Requirements Document",
    subject: "Software Engineering",
    description: "Write an SRS document for the Student Task Planner project following the IEEE 830 standard. Include functional requirements, non-functional requirements, use-case diagrams and system constraints.",
    priority: "High",
    dueDate: dateOffset(3),            // upcoming
    status: "In Progress",
    createdAt: isoOffset(-16),
    updatedAt: isoOffset(-2)
  },
  {
    id: 23,
    title: "Draw UML Class Diagram",
    subject: "Software Engineering",
    description: "Create a UML class diagram for the task planner domain model. Show all classes, attributes, methods, relationships (inheritance, aggregation, composition) and multiplicities.",
    priority: "Medium",
    dueDate: dateOffset(-7),           // overdue
    status: "Completed",
    createdAt: isoOffset(-24),
    updatedAt: isoOffset(-8)
  },
  {
    id: 24,
    title: "Create Agile Sprint Plan",
    subject: "Software Engineering",
    description: "Define a two-week sprint backlog for the task planner project. Write user stories in the 'As a … I want … so that …' format and assign story points using Planning Poker.",
    priority: "Medium",
    dueDate: dateOffset(9),            // upcoming
    status: "Pending",
    createdAt: isoOffset(-7),
    updatedAt: isoOffset(-7)
  },
  {
    id: 25,
    title: "Conduct Code Review Session",
    subject: "Software Engineering",
    description: "Review a peer's backend Express code for correctness, security vulnerabilities, code style and adherence to RESTful conventions. Submit a written review report with suggestions.",
    priority: "Low",
    dueDate: dateOffset(18),           // upcoming
    status: "Pending",
    createdAt: isoOffset(-1),
    updatedAt: isoOffset(-1)
  },

  // ── COMPUTER NETWORKS (4 tasks) ───────────────────────────────────────────

  {
    id: 26,
    title: "Study TCP and UDP Protocols",
    subject: "Computer Networks",
    description: "Compare TCP and UDP at the transport layer. Write notes covering the three-way handshake, flow control, congestion control, and use-cases where UDP is preferred over TCP.",
    priority: "Medium",
    dueDate: dateOffset(-4),           // overdue
    status: "In Progress",
    createdAt: isoOffset(-17),
    updatedAt: isoOffset(-2)
  },
  {
    id: 27,
    title: "Configure Subnetting Exercise",
    subject: "Computer Networks",
    description: "Given the network 192.168.10.0/24, divide it into eight equal subnets. Calculate the network address, broadcast address, valid host range and subnet mask for each subnet.",
    priority: "High",
    dueDate: dateOffset(1),            // upcoming (tomorrow)
    status: "In Progress",
    createdAt: isoOffset(-13),
    updatedAt: isoOffset(-1)
  },
  {
    id: 28,
    title: "Wireshark Packet Capture Lab",
    subject: "Computer Networks",
    description: "Capture HTTP and DNS traffic using Wireshark. Identify the source/destination IPs, ports and protocol headers. Write a lab report analysing at least 20 captured packets.",
    priority: "High",
    dueDate: dateOffset(-9),           // overdue
    status: "Completed",
    createdAt: isoOffset(-26),
    updatedAt: isoOffset(-10)
  },
  {
    id: 29,
    title: "Presentation on OSI Model",
    subject: "Computer Networks",
    description: "Prepare a class presentation on the seven layers of the OSI model. For each layer, describe its function, protocols and how it interacts with adjacent layers.",
    priority: "Low",
    dueDate: dateOffset(22),           // upcoming
    status: "Pending",
    createdAt: isoOffset(-2),
    updatedAt: isoOffset(-2)
  },

  // ── DATA STRUCTURES (4 tasks) ─────────────────────────────────────────────

  {
    id: 30,
    title: "Implement BFS and DFS Algorithms",
    subject: "Data Structures",
    description: "Implement Breadth-First Search and Depth-First Search for a graph represented as an adjacency list. Demonstrate traversal order on a sample graph with at least 10 nodes.",
    priority: "High",
    dueDate: dateOffset(-2),           // overdue
    status: "In Progress",
    createdAt: isoOffset(-15),
    updatedAt: isoOffset(-1)
  },
  {
    id: 31,
    title: "Build a Binary Search Tree",
    subject: "Data Structures",
    description: "Implement a BST with insert, search, delete and three traversal methods (in-order, pre-order, post-order). Verify that in-order traversal produces a sorted sequence.",
    priority: "Medium",
    dueDate: dateOffset(8),            // upcoming
    status: "Pending",
    createdAt: isoOffset(-6),
    updatedAt: isoOffset(-6)
  },
  {
    id: 32,
    title: "Hash Table Collision Handling",
    subject: "Data Structures",
    description: "Implement a hash table with separate chaining and open addressing collision resolution methods. Compare lookup performance for each approach with 1000 random keys.",
    priority: "Medium",
    dueDate: dateOffset(-25),          // overdue
    status: "Completed",
    createdAt: isoOffset(-40),
    updatedAt: isoOffset(-26)
  },
  {
    id: 33,
    title: "Solve Dynamic Programming Problems",
    subject: "Data Structures",
    description: "Solve the 0/1 Knapsack, Longest Common Subsequence and Coin Change problems using dynamic programming. Write recurrence relations and trace through tabulation tables.",
    priority: "High",
    dueDate: dateOffset(11),           // upcoming
    status: "Pending",
    createdAt: isoOffset(-9),
    updatedAt: isoOffset(-9)
  },

  // ── MATHEMATICS (2 tasks) ─────────────────────────────────────────────────

  {
    id: 34,
    title: "Complete Linear Algebra Assignment",
    subject: "Mathematics",
    description: "Solve assignment problems on matrix operations, Gaussian elimination, eigenvalues and eigenvectors. Show all working steps and verify solutions by back-substitution.",
    priority: "High",
    dueDate: dateOffset(-1),           // overdue (yesterday)
    status: "Pending",
    createdAt: isoOffset(-14),
    updatedAt: isoOffset(-14)
  },
  {
    id: 35,
    title: "Practice Discrete Mathematics Problems",
    subject: "Mathematics",
    description: "Complete 30 practice questions covering propositional logic, set theory, graph theory and combinatorics from Chapters 6–9 of the prescribed textbook.",
    priority: "Low",
    dueDate: dateOffset(25),           // upcoming
    status: "Completed",
    createdAt: isoOffset(-38),
    updatedAt: isoOffset(-29)
  }

];

module.exports = tasks;
