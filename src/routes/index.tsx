import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">BD Portugal</h1>
        <p className="text-muted-foreground">
          A maior base de dados de banda desenhada portuguesa.
        </p>
      </div>

      <div className="flex gap-3">
        <Button asChild>
          <Link to="/albums">Explorar álbuns</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/series">Explorar séries</Link>
        </Button>
      </div>
    </div>
  );
}
