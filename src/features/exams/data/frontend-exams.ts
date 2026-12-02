// Types
export type ExamIcon =
  | "html"
  | "css"
  | "javascript"
  | "react"
  | "angular"
  | "vue"

export type ExamData = {
  id: string
  title: string
  description: string
  questionCount: number
  durationMinutes: number
  icon: ExamIcon
  truncateDescription: boolean
}

// Data
export const frontendExams: ExamData[] = [
  {
    id: "html",
    title: "HTML Exam",
    description:
      "Build the backbone of the web with HTML - the fundamental markup language behind every website and web application. Learn how to structure content with semantic elements, create accessible and SEO-friendly pages, work with forms and media, and lay the groundwork for styling and interactivity. Whether you're just starting out or solidifying your foundations, HTML is where every...",
    questionCount: 25,
    durationMinutes: 20,
    icon: "html",
    truncateDescription: true,
  },
  {
    id: "css",
    title: "CSS Exam",
    description:
      "Unlock the power of Cascading Style Sheets and learn how to transform plain HTML into visually stunning web experiences. From selectors and the box model to Flexbox, Grid, animations, and responsive design – build a solid foundation in CSS and gain the skills to craft polished, accessible, and mobile-friendly interfaces for the modern web.",
    questionCount: 25,
    durationMinutes: 20,
    icon: "css",
    truncateDescription: false,
  },
  {
    id: "javascript",
    title: "JavaScript Exam",
    description:
      "Bring your web pages to life with JavaScript - the world's most widely used programming language and the engine behind modern web interactivity. From DOM manipulation and event handling to asynchronous programming, APIs, and ES6+ features, master the skills that power everything from simple animations to complex, data-driven web applications.",
    questionCount: 25,
    durationMinutes: 20,
    icon: "javascript",
    truncateDescription: false,
  },
  {
    id: "react",
    title: "React Exam",
    description:
      "Dive into React, the industry-leading JavaScript library for building dynamic, component-based user interfaces. Learn how to think in components, manage state and props, harness the power of hooks, and connect to real-world APIs - all while following best practices used by top engineering teams at companies like Meta, Airbnb, and Netflix.",
    questionCount: 25,
    durationMinutes: 20,
    icon: "react",
    truncateDescription: false,
  },
  {
    id: "angular",
    title: "Angular Exam",
    description:
      "Master Angular, Google's comprehensive and opinionated framework for building enterprise-grade web applications. Explore TypeScript-first development, two-way data binding, dependency injection, RxJS, and Angular's powerful CLI - and learn how to architect scalable, maintainable single-page applications that meet the demands of large teams and complex projects.",
    questionCount: 25,
    durationMinutes: 20,
    icon: "angular",
    truncateDescription: false,
  },
  {
    id: "vue",
    title: "Vue Exam",
    description:
      "Discover Vue.js – the progressive JavaScript framework loved by developers for its simplicity, flexibility, and gentle learning curve. Learn how to build reactive, component-driven user interfaces with Vue's intuitive template syntax, powerful Composition API, and robust ecosystem including Vue Router and Pinia. Whether you're building a lightweight interactive widg...",
    questionCount: 25,
    durationMinutes: 20,
    icon: "vue",
    truncateDescription: true,
  },
]
