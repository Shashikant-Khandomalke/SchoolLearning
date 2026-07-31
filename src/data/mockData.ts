export const classes = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  name: `Class ${i + 1}`,
}));

export const subjects: Record<number, { id: string; name: string; icon: string; chapters: number }[]> = {};

for (let i = 9; i <= 12; i++) {
  subjects[i] = [
    { id: "financial", name: "Financial", icon: "💰", chapters: 4 },
    { id: "mental", name: "Mental Support", icon: "🧠", chapters: 4 },
    { id: "ai", name: "AI Features", icon: "🤖", chapters: 4 },
  ];
}

export const chapters: Record<string, { id: string; name: string; topics: string[] }[]> = {
  financial: [
    { id: "ch1", name: "Budgeting Basics", topics: ["Monthly Income vs Expenses", "50-30-20 Rule", "Tracking Daily Spends", "Building an Emergency Fund"] },
    { id: "ch2", name: "Savings & Investments", topics: ["Fixed Deposits", "Mutual Funds Basics", "PPF for Teachers", "Power of Compounding"] },
    { id: "ch3", name: "Understanding Loans", topics: ["Home Loan Basics", "EMI Calculation", "Credit Score", "Good Debt vs Bad Debt"] },
    { id: "ch4", name: "Financial Planning for Teachers", topics: ["Retirement Planning", "Pension Schemes (NPS)", "Tax Saving Options", "Insurance Basics"] },
  ],
  mental: [
    { id: "ch1", name: "Stress Management", topics: ["Identifying Burnout", "Breathing Techniques", "Time Management for Teachers", "Dealing with Exam Pressure"] },
    { id: "ch2", name: "Work-Life Balance", topics: ["Setting Boundaries", "Digital Detox", "Weekend Recharge Habits", "Saying No Without Guilt"] },
    { id: "ch3", name: "Classroom Wellbeing", topics: ["Handling Difficult Students", "Positive Classroom Environment", "Managing Parent Expectations", "Peer Support Groups"] },
    { id: "ch4", name: "Support Resources & Helplines", topics: ["School Counsellor Access", "National Mental Health Helpline", "When to Seek Professional Help", "Confidential Support Channels"] },
  ],
  ai: [
    { id: "ch1", name: "AI Lesson Planning", topics: ["Generating Lesson Plans in Minutes", "Aligning with NCERT Syllabus", "Customizing for Class Level", "Reusing & Editing Past Plans"] },
    { id: "ch2", name: "AI Grading Assistant", topics: ["Auto-grading MCQs", "Evaluating Short Answers", "Detecting Plagiarism", "Generating Feedback for Students"] },
    { id: "ch3", name: "AI Content Generation", topics: ["Creating Worksheets", "Generating Practice Questions", "Simplifying Difficult Concepts", "Multi-language Content"] },
    { id: "ch4", name: "AI Doubt Solving", topics: ["Student Chatbot Access", "Step-by-step Solutions", "Flagging Common Doubts", "Teacher Override & Review"] },
  ],
};

export const mockExplanation = {
  simple: `**The 50-30-20 Rule** is a simple way to divide your monthly income:

- **50%** on Needs (rent, food, bills)
- **30%** on Wants (entertainment, eating out)
- **20%** on Savings (emergency fund, investments)

Think of it like splitting a thali — a fixed portion for essentials, a smaller portion for enjoyment, and the rest set aside for the future.

📚 *Reference: Financial Literacy, Budgeting Basics*`,
  detailed: `**The 50-30-20 Rule** is a popular budgeting framework that helps individuals manage their income responsibly.

### How it works
Divide your **take-home (after-tax) income** into three buckets:

> **50% Needs + 30% Wants + 20% Savings = 100%**

### Understanding Each Bucket
- **Needs (50%):** Rent/EMI, groceries, utility bills, transport, insurance — things you can't avoid.
- **Wants (30%):** Dining out, entertainment, subscriptions, shopping — lifestyle choices.
- **Savings (20%):** Emergency fund, investments (PPF/Mutual Funds), retirement planning (NPS).

### Why it matters for teachers
With a fixed monthly salary, this rule helps build a habit of saving before overspending on wants, and creates a safety net for unexpected expenses.

**Example:** If monthly take-home is ₹50,000:
- Needs: ₹25,000
- Wants: ₹15,000
- Savings: ₹10,000

📚 *Reference: Financial Literacy, Budgeting Basics*`,
};

export const mockQuizQuestions = [
  {
    id: 1,
    type: "mcq" as const,
    question: "Which rule suggests dividing income as 50% needs, 30% wants, 20% savings?",
    options: ["80-20 Rule", "50-30-20 Rule", "70-30 Rule", "60-40 Rule"],
    answer: 1,
    chapter: "Ch 1: Budgeting Basics",
  },
  {
    id: 2,
    type: "mcq" as const,
    question: "Which of these is generally considered 'good debt'?",
    options: ["Credit card debt for shopping", "Home loan for a house", "Loan for a vacation", "Loan for gadgets"],
    answer: 1,
    chapter: "Ch 3: Understanding Loans",
  },
  {
    id: 3,
    type: "short" as const,
    question: "List two simple techniques a teacher can use to manage classroom-related stress.",
    answer: "Examples: deep breathing exercises before class, short breaks between periods, prioritizing tasks with a to-do list, talking to a peer support group.",
    chapter: "Ch 1: Stress Management",
  },
  {
    id: 4,
    type: "mcq" as const,
    question: "What is the primary benefit of an AI-based grading assistant for teachers?",
    options: ["Replaces teachers completely", "Saves time on repetitive evaluation", "Only works for MCQs", "Removes the need for feedback"],
    answer: 1,
    chapter: "Ch 2: AI Grading Assistant",
  },
  {
    id: 5,
    type: "mcq" as const,
    question: "Which scheme is commonly used by teachers for retirement savings?",
    options: ["NPS (National Pension System)", "SIP for mutual funds only", "Fixed Deposit only", "None of the above"],
    answer: 0,
    chapter: "Ch 4: Financial Planning for Teachers",
  },
  {
    id: 6,
    type: "short" as const,
    question: "Name one way an AI content generator can help a teacher save preparation time.",
    answer: "Examples: auto-generating worksheets and practice questions, simplifying difficult concepts, creating multi-language content.",
    chapter: "Ch 3: AI Content Generation",
  },
];

export const mockLectures = [
  {
    id: 1,
    title: "Understanding the 50-30-20 Rule",
    classId: 10,
    subjectId: "financial",
    chapterId: "ch1",
    content:
      "A practical breakdown of how to split monthly income into needs, wants, and savings — with examples relevant to a teacher's salary.",
  },
  {
    id: 2,
    title: "Recognizing Burnout Early",
    classId: 10,
    subjectId: "mental",
    chapterId: "ch1",
    content:
      "Signs of burnout to watch for, and simple daily habits that help teachers manage stress before it builds up.",
  },
  {
    id: 3,
    title: "Getting Started with AI Lesson Planning",
    classId: 10,
    subjectId: "ai",
    chapterId: "ch1",
    content:
      "How to use AI tools to draft a lesson plan in minutes, then customize it for your class level and syllabus.",
  },
];

export const mockAnalytics = {
  totalQueries: 12847,
  activeUsers: 1243,
  avgResponseTime: "2.3s",
  ingestionAccuracy: "97.8%",
  topTopics: [
    { topic: "Budgeting Basics", queries: 1820, class: 10 },
    { topic: "Stress Management", queries: 1654, class: 10 },
    { topic: "AI Lesson Planning", queries: 1432, class: 12 },
    { topic: "Savings & Investments", queries: 1201, class: 12 },
    { topic: "AI Grading Assistant", queries: 1089, class: 9 },
    { topic: "Work-Life Balance", queries: 982, class: 10 },
    { topic: "Understanding Loans", queries: 876, class: 12 },
    { topic: "AI Doubt Solving", queries: 843, class: 10 },
  ],
  weeklyActivity: [
    { day: "Mon", queries: 1840 },
    { day: "Tue", queries: 2100 },
    { day: "Wed", queries: 1950 },
    { day: "Thu", queries: 2300 },
    { day: "Fri", queries: 1780 },
    { day: "Sat", queries: 1520 },
    { day: "Sun", queries: 1357 },
  ],
  usersByRole: [
    { role: "Students", count: 980 },
    { role: "Teachers", count: 213 },
    { role: "Admins", count: 50 },
  ],
};