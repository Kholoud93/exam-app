import { notFound } from "next/navigation"

const DIPLOMA_ID_LENGTH = 6

type DiplomaDetailsPageProps = {
  params: Promise<{ id: string }>
}

export default async function DiplomaDetailsPage({
  params,
}: DiplomaDetailsPageProps) {
  const { id } = await params

  if (id.length !== DIPLOMA_ID_LENGTH) {
    notFound()
  }

  return (
    <main>
      <h1>Diploma Details</h1>
      <p>diploma id {id}</p>
    </main>
  )
}
