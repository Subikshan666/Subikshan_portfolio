import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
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
import { PageTransition } from "@/components/vintage";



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
      { name: "description", content: "An interactive portfolio of Subikshan D — Full Stack Developer, DevOps Engineer, and UI/UX Designer." },
      { name: "author", content: "Subikshan D" },
      { property: "og:title", content: "Subikshan D — Portfolio" },
      { property: "og:description", content: "Developer and creative technologist portfolio." },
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

function Intro() {
  const [show,setShow]=useState(false);
  const reduced=useReducedMotion();
  useEffect(()=>{
    if(reduced || sessionStorage.getItem("sd-intro")) return;
    sessionStorage.setItem("sd-intro","1");
    setShow(true);
    const timer=window.setTimeout(()=>setShow(false),1300);
    return ()=>window.clearTimeout(timer);
  },[reduced]);
  return <AnimatePresence>{show&&<motion.div aria-hidden="true" className="sd-preloader" exit={{y:"-100%"}} transition={{duration:.55,ease:[.76,0,.24,1]}} onClick={()=>setShow(false)}><motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.5}}>SD<span>.</span><small>SUBIKSHAN D / PORTFOLIO</small></motion.div></motion.div>}</AnimatePresence>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Intro />
        <Nav />
        <main className="flex-1">
          <PageTransition>
            <Outlet />
          </PageTransition>
        </main>
        <Footer />
        <ContactPhone />

      </div>
    </QueryClientProvider>
  );
}
