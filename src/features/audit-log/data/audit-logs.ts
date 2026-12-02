import type { AuditLogEntry } from "@/features/audit-log/types/audit-log.types"

// Data
export const auditLogs: AuditLogEntry[] = [
  {
    id: "log-1",
    action: "UPDATE",
    method: "PUT",
    category: "Diplomas",
    entityType: "Diploma",
    entityId: "8f3a2c1b-4d5e-6789-abcd-ef0123456789",
    user: {
      name: "Abdulrahman Mohamed",
      email: "abdulrahman@elevate.com",
      role: "Admin",
    },
    occurredAt: "2026-04-11T20:29:00.000Z",
    sourceIp: "192.168.10.21",
    title: "Diploma Update By Abdulrahman Mohamed",
    payload: {
      topic: "Frontend Development",
      description: "Learn modern frontend technologies",
    },
  },
  {
    id: "log-2",
    action: "CREATE",
    method: "POST",
    category: "Exams",
    entityType: "Exam",
    entityId: "1a2b3c4d-5e6f-7890-abcd-ef1234567890",
    user: {
      name: "Abdulrahman Muhammad",
      email: "abdulrahman.m@elevate.com",
      role: "Super Admin",
    },
    occurredAt: "2026-04-10T18:15:00.000Z",
    sourceIp: "192.168.10.45",
    title: "Exam Create By Abdulrahman Muhammad",
    payload: {
      title: "Final Full Stack Development Certification Exam",
      durationMinutes: "20",
    },
  },
  {
    id: "log-3",
    action: "DELETE",
    method: "DELETE",
    category: "Questions",
    entityType: "Question",
    entityId: "9c8b7a6d-5e4f-3210-fedc-ba0987654321",
    user: {
      name: "Sara Ali",
      email: "sara.ali@elevate.com",
      role: "Admin",
    },
    occurredAt: "2026-04-09T14:42:00.000Z",
    sourceIp: "10.0.0.18",
    title: "Question Delete By Sara Ali",
    payload: {
      question: "What does REST stand for in web development?",
    },
  },
  {
    id: "log-4",
    action: "CREATE",
    method: "POST",
    category: "Diplomas",
    entityType: "Diploma",
    entityId: "2b3c4d5e-6f70-8192-a3b4-c5d6e7f8091a",
    user: {
      name: "Abdulrahman Mohamed",
      email: "abdulrahman@elevate.com",
      role: "Admin",
    },
    occurredAt: "2026-04-08T11:05:00.000Z",
    sourceIp: "192.168.10.21",
    title: "Diploma Create By Abdulrahman Mohamed",
    payload: {
      title: "AI & ML Development",
      description: "Explore foundations of Artificial Intelligence",
    },
  },
  {
    id: "log-5",
    action: "UPDATE",
    method: "PUT",
    category: "Users",
    entityType: "User",
    entityId: "7e6d5c4b-3a29-1807-96f5-e4d3c2b1a090",
    user: {
      name: "Sara Ali",
      email: "sara.ali@elevate.com",
      role: "Admin",
    },
    occurredAt: "2026-04-07T09:30:00.000Z",
    sourceIp: "10.0.0.18",
    title: "User Update By Sara Ali",
    payload: {
      role: "Admin",
      status: "active",
    },
  },
  {
    id: "log-6",
    action: "DELETE",
    method: "DELETE",
    category: "Exams",
    entityType: "Exam",
    entityId: "4d5e6f70-8192-a3b4-c5d6-e7f8091a2b3c",
    user: {
      name: "Abdulrahman Muhammad",
      email: "abdulrahman.m@elevate.com",
      role: "Super Admin",
    },
    occurredAt: "2026-04-06T16:20:00.000Z",
    sourceIp: "192.168.10.45",
    title: "Exam Delete By Abdulrahman Muhammad",
    payload: {
      title: "Legacy Authentication Exam",
    },
  },
  {
    id: "log-7",
    action: "CREATE",
    method: "POST",
    category: "Questions",
    entityType: "Question",
    entityId: "5e6f7081-92a3-b4c5-d6e7-f8091a2b3c4d",
    user: {
      name: "Abdulrahman Mohamed",
      email: "abdulrahman@elevate.com",
      role: "Admin",
    },
    occurredAt: "2026-04-05T13:10:00.000Z",
    sourceIp: "192.168.10.21",
    title: "Question Create By Abdulrahman Mohamed",
    payload: {
      question: "Which HTTP method creates a new resource?",
    },
  },
  {
    id: "log-8",
    action: "UPDATE",
    method: "PATCH",
    category: "Exams",
    entityType: "Exam",
    entityId: "6f708192-a3b4-c5d6-e7f8-091a2b3c4d5e",
    user: {
      name: "Sara Ali",
      email: "sara.ali@elevate.com",
      role: "Admin",
    },
    occurredAt: "2026-04-04T08:55:00.000Z",
    sourceIp: "10.0.0.18",
    title: "Exam Update By Sara Ali",
    payload: {
      status: "published",
      availability: "available",
    },
  },
  {
    id: "log-9",
    action: "CREATE",
    method: "POST",
    category: "Users",
    entityType: "User",
    entityId: "708192a3-b4c5-d6e7-f809-1a2b3c4d5e6f",
    user: {
      name: "Abdulrahman Muhammad",
      email: "abdulrahman.m@elevate.com",
      role: "Super Admin",
    },
    occurredAt: "2026-04-03T19:40:00.000Z",
    sourceIp: "192.168.10.45",
    title: "User Create By Abdulrahman Muhammad",
    payload: {
      email: "new.admin@elevate.com",
      role: "Admin",
    },
  },
  {
    id: "log-10",
    action: "DELETE",
    method: "DELETE",
    category: "Diplomas",
    entityType: "Diploma",
    entityId: "8192a3b4-c5d6-e7f8-091a-2b3c4d5e6f70",
    user: {
      name: "Abdulrahman Mohamed",
      email: "abdulrahman@elevate.com",
      role: "Admin",
    },
    occurredAt: "2026-04-02T12:00:00.000Z",
    sourceIp: "192.168.10.21",
    title: "Diploma Delete By Abdulrahman Mohamed",
    payload: {
      title: "Deprecated Diploma Track",
    },
  },
]

// Helpers
export function getAuditLogById(id: string): AuditLogEntry | undefined {
  return auditLogs.find((entry) => entry.id === id)
}

export function formatAuditTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: "UTC",
  })
}

export function formatAuditDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "short",
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}

export function formatAuditDateTime(iso: string): string {
  return `${formatAuditTime(iso)} ${formatAuditDate(iso)}`
}
