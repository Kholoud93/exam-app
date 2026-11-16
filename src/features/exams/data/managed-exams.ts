import type {
  ManagedExam,
  ManagedExamQuestion,
} from "@/features/exams/types/managed-exam.types"

function makeAnswers(
  correct: string,
  incorrect: string[]
): ManagedExamQuestion["answers"] {
  return [
    { id: "a1", body: correct, isCorrect: true },
    ...incorrect.map((body, index) => ({
      id: `a${index + 2}`,
      body,
      isCorrect: false,
    })),
  ]
}

const fullStackQuestions: ManagedExamQuestion[] = [
  {
    id: "q1",
    title: "What does REST stand for in web development?",
    active: true,
    answers: makeAnswers("Representational State Transfer", [
      "Real Time Server Transaction",
      "Remote Execution Service Tool",
      "Rapid Endpoint Sync Technology",
    ]),
  },
  {
    id: "q2",
    title: "Which of the following is primarily used to style web pages?",
    active: true,
    answers: makeAnswers("CSS", ["HTML", "SQL", "JSON"]),
  },
  {
    id: "q3",
    title:
      "What is the main purpose of a backend server in a full stack application?",
    active: true,
    answers: makeAnswers("Handle business logic and data", [
      "Only style the user interface",
      "Replace the browser",
      "Host CSS files only",
    ]),
  },
  {
    id: "q4",
    title: "Which HTTP method is typically used to create a new resource?",
    active: true,
    answers: makeAnswers("POST", ["GET", "DELETE", "HEAD"]),
  },
  {
    id: "q5",
    title: "What does CRUD stand for?",
    active: true,
    answers: makeAnswers("Create, Read, Update, Delete", [
      "Compile, Run, Upload, Deploy",
      "Cache, Route, Update, Debug",
      "Connect, Request, Use, Drop",
    ]),
  },
  {
    id: "q6",
    title: "Which database type stores data in tables with rows and columns?",
    active: true,
    answers: makeAnswers("Relational database", [
      "Graph database",
      "Key-value store",
      "Document database",
    ]),
  },
  {
    id: "q7",
    title: "What is the role of middleware in a web application?",
    active: true,
    answers: makeAnswers("Process requests before they reach the handler", [
      "Replace the database",
      "Render CSS only",
      "Store browser cookies permanently",
    ]),
  },
  {
    id: "q8",
    title: "Which status code usually means a successful GET request?",
    active: true,
    answers: makeAnswers("200", ["201", "301", "404"]),
  },
  {
    id: "q9",
    title: "What is JWT commonly used for?",
    active: true,
    answers: makeAnswers("Authentication and authorization", [
      "Image compression",
      "CSS preprocessing",
      "Database indexing",
    ]),
  },
  {
    id: "q10",
    title: "Which tool is often used to containerize applications?",
    active: true,
    answers: makeAnswers("Docker", ["Photoshop", "Excel", "WordPress"]),
  },
]

export const managedExams: ManagedExam[] = [
  {
    id: "final-fullstack",
    title: "Final Full Stack Development Certification Exam",
    description:
      "Comprehensive exam covering all full stack development topics in this diploma.",
    diplomaId: "backend",
    diplomaTitle: "Back-End Web Development",
    questionCount: 10,
    durationMinutes: 20,
    imageSrc: "/diplomas/backend.png",
    status: "published",
    availability: "available",
    createdAt: "2025-11-10T10:00:00.000Z",
    questions: fullStackQuestions,
  },
  {
    id: "devops-basics",
    title: "Deployment and DevOps Basics Exam",
    description:
      "Assess your understanding of deployment pipelines, containers, and operational basics.",
    diplomaId: "backend",
    diplomaTitle: "Back-End Web Development",
    questionCount: 10,
    durationMinutes: 25,
    imageSrc: "/diplomas/backend.png",
    status: "published",
    availability: "available",
    createdAt: "2025-11-08T10:00:00.000Z",
    questions: fullStackQuestions,
  },
  {
    id: "auth-security",
    title: "Authentication and Security Exam",
    description:
      "Test authentication flows, authorization patterns, and common security practices.",
    diplomaId: "cyber-security",
    diplomaTitle: "Cyber Security",
    questionCount: 12,
    durationMinutes: 30,
    imageSrc: "/diplomas/cyber-security.png",
    status: "published",
    availability: "available",
    createdAt: "2025-11-05T10:00:00.000Z",
    questions: fullStackQuestions,
  },
  {
    id: "ai-fundamentals",
    title: "AI Fundamentals Certification Exam",
    description:
      "Cover machine learning concepts, model evaluation, and applied AI workflows.",
    diplomaId: "ai-ml",
    diplomaTitle: "AI & ML Development",
    questionCount: 15,
    durationMinutes: 35,
    imageSrc: "/diplomas/ai-ml.png",
    status: "unpublished",
    availability: "unavailable",
    createdAt: "2025-10-28T10:00:00.000Z",
    questions: fullStackQuestions.slice(0, 8),
  },
  {
    id: "flutter-widgets",
    title: "Flutter Widgets and State Exam",
    description:
      "Evaluate widget composition, state management, and Flutter app structure.",
    diplomaId: "flutter",
    diplomaTitle: "Flutter Development",
    questionCount: 10,
    durationMinutes: 20,
    imageSrc: "/diplomas/flutter.png",
    status: "published",
    availability: "available",
    createdAt: "2025-10-20T10:00:00.000Z",
    questions: fullStackQuestions,
  },
  {
    id: "data-analysis-core",
    title: "Data Analysis Core Skills Exam",
    description:
      "Measure skills in cleaning, exploring, and communicating data insights.",
    diplomaId: "data-analysis",
    diplomaTitle: "Data Analysis",
    questionCount: 10,
    durationMinutes: 25,
    imageSrc: "/diplomas/data-analysis.png",
    status: "published",
    availability: "unavailable",
    createdAt: "2025-10-12T10:00:00.000Z",
    questions: fullStackQuestions,
  },
]

export function getManagedExamById(id: string): ManagedExam | undefined {
  return managedExams.find((exam) => exam.id === id)
}

export function getManagedQuestion(
  examId: string,
  questionId: string
): { exam: ManagedExam; question: ManagedExamQuestion } | undefined {
  const exam = getManagedExamById(examId)
  if (!exam) {
    return undefined
  }

  const question = exam.questions.find((item) => item.id === questionId)
  if (!question) {
    return undefined
  }

  return { exam, question }
}
