import { AuthBrandingPanel } from "@/components/auth/auth-branding-panel"

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <div className="grid min-h-full font-mono md:grid-cols-2">
      <AuthBrandingPanel />
      <main className="flex items-center justify-center bg-background px-6 py-10 sm:px-10">
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  )
}
