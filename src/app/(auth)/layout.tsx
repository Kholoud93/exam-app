import { AuthBrandingPanel } from "@/features/auth/components/auth-branding-panel"

// Layout
export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="grid min-h-full md:grid-cols-2">
      <AuthBrandingPanel />
      <main className="flex items-center justify-center bg-background px-4 py-8 sm:px-8 sm:py-10 md:px-10">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  )
}
