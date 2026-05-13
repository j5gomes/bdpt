import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/series/$slug')({
  component: SeriesDetailPage,
})

function SeriesDetailPage() {
  const { slug } = Route.useParams()
  return <div>{slug}</div>
}
