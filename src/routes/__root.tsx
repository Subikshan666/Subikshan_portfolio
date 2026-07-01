import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { Nav, Footer } from "@/components/nav";
import { ContactPhone } from "@/components/contact-phone";
import { VintageAtmosphere, PageTransition } from "@/components/vintage";
import { ScrollTireTrack } from "@/components/scroll-track";


function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-8xl text-ink">404</h1>
        <p className="mt-4 font-mono-tech text-xs uppercase tracking-[0.4em] text-blueprint/70">
          Page not catalogued
        </p>
        <Link
          to="/"
          className="mt-6 inline-block border border-blueprint px-6 py-3 font-mono-tech text-xs uppercase tracking-[0.3em] text-ink hover:bg-blueprint hover:text-background transition-colors"
        >
          Return to Index
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="font-serif text-3xl text-ink">An exception was raised</h1>
        <p className="mt-3 font-mono-tech text-xs text-blueprint/70">{error.message}</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="mt-6 border border-blueprint px-6 py-3 font-mono-tech text-xs uppercase tracking-[0.3em] text-ink hover:bg-blueprint hover:text-background"
        >
          Try again
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Subikshan D — Full Stack Developer · DevOps · UI/UX" },
      { name: "description", content: "A cinematic blueprint portfolio of Subikshan D — Full Stack Developer, DevOps Engineer, and UI/UX Designer." },
      { name: "author", content: "Subikshan D" },
      { property: "og:title", content: "Subikshan D — Portfolio" },
      { property: "og:description", content: "Cinematic vintage blueprint portfolio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=IBM+Plex+Mono:wght@400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <VintageAtmosphere />
      <div className="relative z-10 flex min-h-screen flex-col">
        <Nav />
        <main className="flex-1">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
        <Footer />
        <ContactPhone />
        <ScrollTireTrack />
      </div>
    </QueryClientProvider>
  );
}
