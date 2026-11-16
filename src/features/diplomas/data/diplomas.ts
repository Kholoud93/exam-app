import type { Diploma } from "@/features/diplomas/types/diploma.types"

export const diplomas: Diploma[] = [
  {
    id: "ai-ml",
    title: "AI & ML Development",
    description:
      "Explore the foundations and frontiers of Artificial Intelligence – from machine learning and neural networks to natural language processing and computer vision. Gain practical insight into how AI systems are built, trained, and deployed across industries, and understand the ethical implications shaping the future of intelligent technology.",
    imageSrc: "/diplomas/ai-ml.png",
    immutable: true,
    createdAt: "2025-11-01T10:00:00.000Z",
  },
  {
    id: "flutter",
    title: "Flutter Development",
    description:
      "Build beautiful cross-platform mobile applications with Flutter. Learn widgets, state management, navigation, and how to ship polished apps for iOS and Android from a single codebase.",
    imageSrc: "/diplomas/flutter.png",
    immutable: false,
    createdAt: "2025-10-15T10:00:00.000Z",
  },
  {
    id: "backend",
    title: "Back-End Web Development",
    description:
      "Master server-side development with APIs, databases, authentication, and deployment. Learn how to design scalable backends that power modern web and mobile applications.",
    imageSrc: "/diplomas/backend.png",
    immutable: false,
    createdAt: "2025-09-20T10:00:00.000Z",
  },
  {
    id: "data-analysis",
    title: "Data Analysis",
    description:
      "Turn raw data into clear insights. Practice cleaning, exploring, visualizing, and communicating findings that support better decisions across product and business teams.",
    imageSrc: "/diplomas/data-analysis.png",
    immutable: false,
    createdAt: "2025-08-12T10:00:00.000Z",
  },
  {
    id: "software-testing",
    title: "Software Testing",
    description:
      "Learn modern testing strategies from unit and integration tests to end-to-end coverage. Build confidence in releases with practical quality assurance workflows.",
    imageSrc: "/diplomas/software-testing.png",
    immutable: false,
    createdAt: "2025-07-05T10:00:00.000Z",
  },
  {
    id: "cyber-security",
    title: "Cyber Security",
    description:
      "Understand threats, defenses, and secure development practices. Explore how systems are attacked and how to protect applications, data, and users in real-world environments.",
    imageSrc: "/diplomas/cyber-security.png",
    immutable: false,
    createdAt: "2025-06-18T10:00:00.000Z",
  },
]

export function getDiplomaById(id: string): Diploma | undefined {
  return diplomas.find((diploma) => diploma.id === id)
}
