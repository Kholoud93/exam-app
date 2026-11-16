import type { ExamQuestion } from "@/features/exams/types/exam-session.types"

const cssQuestions: ExamQuestion[] = [
  {
    id: "css-1",
    prompt: "What does CSS stand for?",
    options: [
      { id: "a", text: "Computer Style Sheets" },
      { id: "b", text: "Creative Style Sheets" },
      { id: "c", text: "Cascading Style Sheets" },
      { id: "d", text: "Colorful Style Sheets" },
    ],
    correctOptionId: "c",
  },
  {
    id: "css-2",
    prompt: "Which property is used to change the text color of an element?",
    options: [
      { id: "a", text: "font-color" },
      { id: "b", text: "text-color" },
      { id: "c", text: "color" },
      { id: "d", text: "foreground-color" },
    ],
    correctOptionId: "c",
  },
  {
    id: "css-3",
    prompt: "Which CSS property controls the text size?",
    options: [
      { id: "a", text: "font-style" },
      { id: "b", text: "text-size" },
      { id: "c", text: "font-size" },
      { id: "d", text: "text-style" },
    ],
    correctOptionId: "c",
  },
  {
    id: "css-4",
    prompt: "How do you select an element with id \"demo\"?",
    options: [
      { id: "a", text: ".demo" },
      { id: "b", text: "#demo" },
      { id: "c", text: "demo" },
      { id: "d", text: "*demo" },
    ],
    correctOptionId: "b",
  },
  {
    id: "css-5",
    prompt: "Which property is used to change the background color?",
    options: [
      { id: "a", text: "bgcolor" },
      { id: "b", text: "background-color" },
      { id: "c", text: "color" },
      { id: "d", text: "bg-color" },
    ],
    correctOptionId: "b",
  },
]

const sharedFallbackQuestions: ExamQuestion[] = [
  {
    id: "general-1",
    prompt: "What does CSS stand for?",
    options: [
      { id: "a", text: "Computer Style Sheets" },
      { id: "b", text: "Creative Style Sheets" },
      { id: "c", text: "Cascading Style Sheets" },
      { id: "d", text: "Colorful Style Sheets" },
    ],
    correctOptionId: "c",
  },
  {
    id: "general-2",
    prompt: "Which language runs in the browser?",
    options: [
      { id: "a", text: "Java" },
      { id: "b", text: "C" },
      { id: "c", text: "Python" },
      { id: "d", text: "JavaScript" },
    ],
    correctOptionId: "d",
  },
  {
    id: "general-3",
    prompt: "What does HTML stand for?",
    options: [
      { id: "a", text: "Hyper Text Markup Language" },
      { id: "b", text: "Hyperlinks and Text Markup Language" },
      { id: "c", text: "Home Tool Markup Language" },
      { id: "d", text: "Hyper Tool Multi Language" },
    ],
    correctOptionId: "a",
  },
  {
    id: "general-4",
    prompt: "Which HTML tag is used for the largest heading?",
    options: [
      { id: "a", text: "<heading>" },
      { id: "b", text: "<h6>" },
      { id: "c", text: "<h1>" },
      { id: "d", text: "<head>" },
    ],
    correctOptionId: "c",
  },
  {
    id: "general-5",
    prompt: "Which company developed React?",
    options: [
      { id: "a", text: "Google" },
      { id: "b", text: "Microsoft" },
      { id: "c", text: "Facebook / Meta" },
      { id: "d", text: "Amazon" },
    ],
    correctOptionId: "c",
  },
]

const questionsByExamId: Record<string, ExamQuestion[]> = {
  css: cssQuestions,
  html: sharedFallbackQuestions,
  javascript: sharedFallbackQuestions,
  react: sharedFallbackQuestions,
  angular: sharedFallbackQuestions,
  vue: sharedFallbackQuestions,
}

export function getExamQuestions(examId: string): ExamQuestion[] {
  return questionsByExamId[examId] ?? sharedFallbackQuestions
}
