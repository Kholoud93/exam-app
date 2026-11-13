import { notFound } from "next/navigation";
interface DiplomaDetailsPageProps {
    params: Promise<{ id: string }>;
}


export default async function DiplomaDetailsPage({
    params,
    }: DiplomaDetailsPageProps) {
    const { id } = await params;
    if (id.length !== 6) {
        notFound();
    }
        return (
            <main>
                <h1>Diploma Details</h1>
                <p>diploma id {id}</p>
            </main>
        );
}
    