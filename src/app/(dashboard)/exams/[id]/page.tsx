type ExamDetailsPageProps = {
    params: Promise<{ id: string }>;
}

export default async function ExamDetailsPage({
    params,
}: ExamDetailsPageProps) {
    const { id } = await params;
  
    return <main>
        <h1>Exam Details</h1>
        <p>Exam ID: {id}</p>
    </main>
}