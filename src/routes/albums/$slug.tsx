import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/albums/$slug')({
  component: AlbumDetailPage,
})

function AlbumDetailPage() {
  const { slug } = Route.useParams()
  return <div>{slug}</div>
}
