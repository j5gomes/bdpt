import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

export const Route = createFileRoute("/albums/")({
  component: AlbumsPage,
});

type Album = {
  id: string;
  title: string;
  slug: string;
  volume: number | null;
  coverUrl: string | null;
  series: {
    title: string;
    slug: string;
    publisher: { name: string } | null;
  } | null;
};

function AlbumsPage() {
  const { data: albums = [], isLoading } = useQuery<Album[]>({
    queryKey: ["albums"],
    queryFn: () => fetch("/api/albums").then((r) => r.json()),
  });

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold tracking-tight">Álbuns</h1>
      {isLoading ? (
        <Grid>
          {Array.from({ length: 8 }).map((_, i) => (
            <CoverSkeleton key={i} />
          ))}
        </Grid>
      ) : (
        <Grid>
          {albums.map((album) => {
            const publisher = album.series?.publisher?.name ?? null;
            const title = album.series
              ? album.volume != null
                ? `${album.series.title} - Tome ${album.volume}`
                : album.title
              : album.title;

            return (
              <Link
                key={album.id}
                to="/albums/$slug"
                params={{ slug: album.slug }}
              >
                <CoverCard
                  coverUrl={album.coverUrl}
                  publisher={publisher}
                  title={title}
                />
              </Link>
            );
          })}
        </Grid>
      )}
    </div>
  );
}

function Grid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
      {children}
    </div>
  );
}

function CoverCard({
  coverUrl,
  publisher,
  title,
}: {
  coverUrl: string | null;
  publisher: string | null;
  title: string;
}) {
  return (
    <div className="group flex flex-col gap-2">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md bg-muted">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={title}
            className="h-full w-full object-cover transition-opacity group-hover:opacity-90"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="32"
              height="32"
              viewBox="0 0 256 256"
              fill="currentColor"
            >
              <path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM108,84a28,28,0,1,1-28-28A28,28,0,0,1,108,84Zm-16,0a12,12,0,1,0-12,12A12,12,0,0,0,92,84Zm109.66,96a8,8,0,0,1-11.32,0l-42.07-42.06-7.14,7.13a8,8,0,0,1-11.31,0l-30.06-30.06-48,48a8,8,0,0,1-11.32-11.32l53.66-53.65a8,8,0,0,1,11.31,0l30.07,30.07,7.13-7.13a8,8,0,0,1,11.31,0l47.74,47.73A8,8,0,0,1,201.66,180Z" />
            </svg>
          </div>
        )}
      </div>
      <div className="flex flex-col gap-0.5">
        {publisher && (
          <span className="text-sm font-semibold leading-tight">
            {publisher}
          </span>
        )}
        <span className="text-sm leading-tight text-muted-foreground">
          {title}
        </span>
      </div>
    </div>
  );
}

function CoverSkeleton() {
  return (
    <div className="flex flex-col gap-2">
      <div className="aspect-[3/4] w-full animate-pulse rounded-md bg-muted" />
      <div className="flex flex-col gap-1">
        <div className="h-3.5 w-2/3 animate-pulse rounded bg-muted" />
        <div className="h-3 w-full animate-pulse rounded bg-muted" />
      </div>
    </div>
  );
}
