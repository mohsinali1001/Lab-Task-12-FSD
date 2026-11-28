let tasks = [
  {
    id: 1,
    title: "Operating Systems Assignment",
    subject: "Operating Systems",
    description: "Complete the deadlock detection assignment.",
    priority: "High",
    dueDate: "2026-11-30",
    status: "Pending",
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: "React Hooks Practice",
    subject: "Full Stack Development",
    description: "Practice useState and useEffect.",
    priority: "Medium",
    dueDate: "2026-12-03",
    status: "Completed",
    createdAt: new Date().toISOString()
  }
];

module.exports = tasks;
