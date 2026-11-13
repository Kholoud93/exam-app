import Link from "next/link";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div>
            <header>
                <h2>Exam App Dashboard</h2>
            </header>

            <aside>
                <nav>
                    <p>Dashboard Navigation</p>
                    <ul>
                        <li><Link href="/dashboard">Dashboard</Link></li>
                        <li><Link href="/diplomas">Diplomas</Link></li>
                        <li><Link href="/exams">Exams</Link></li>
                    </ul>
                </nav>
            </aside>

            <main>{children}</main>
        </div>
    );
}