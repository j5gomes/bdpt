import {
  Link,
  Outlet,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import { ThemeSwitcher } from "@/components/ui/theme-switcher";

interface RouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
  component: Root,
});

function Root() {
  return (
    <div className="min-h-screen bg-muted pt-40">
      <div className="mx-auto min-h-screen max-w-[960px] bg-background shadow-md">
        <header className="border-b border-border">
          <div className="px-6">
            <div className="flex h-14 items-center gap-6">
              <Link to="/" className="text-sm font-semibold tracking-tight">
                BD Portugal
              </Link>
              <nav className="flex items-center gap-4">
                <Link
                  to="/series"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground [&.active]:font-medium [&.active]:text-foreground"
                >
                  Séries
                </Link>
                <Link
                  to="/albums"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground [&.active]:font-medium [&.active]:text-foreground"
                >
                  Álbuns
                </Link>
              </nav>
              <div className="ml-auto">
                <ThemeSwitcher />
              </div>
            </div>
          </div>
        </header>

        <main className="px-6 py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
