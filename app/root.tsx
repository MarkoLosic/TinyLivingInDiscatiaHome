import { useEffect } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration, isRouteErrorResponse, useLocation } from "react-router";
import type { Route } from "./+types/root";
import "@fontsource-variable/bricolage-grotesque/index.css";
import "@fontsource-variable/public-sans/index.css";
import "@fontsource-variable/public-sans/wght-italic.css";
import "./styles/global.css";
import displayLatin from "@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2?url";
import displayLatinExt from "@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-ext-wght-normal.woff2?url";
import bodyLatin from "@fontsource-variable/public-sans/files/public-sans-latin-wght-normal.woff2?url";
import bodyLatinExt from "@fontsource-variable/public-sans/files/public-sans-latin-ext-wght-normal.woff2?url";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { ConsentBanner } from "./components/ConsentBanner";
import { trackPageView } from "./lib/analytics";
import { site } from "./content/site";

// Serbian Latin needs both subsets (č, ć, đ, š, ž live in latin-ext), so all four are on every page.
const fontPreloads = [displayLatin, displayLatinExt, bodyLatin, bodyLatinExt].map((href) => ({
  rel: "preload",
  href,
  as: "font",
  type: "font/woff2",
  crossOrigin: "anonymous" as const,
}));

export const links: Route.LinksFunction = () => [
  ...fontPreloads,
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "alternate", type: "application/rss+xml", title: `${site.name}: zapisi`, href: "/rss.xml" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-Latn">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#FFFFFF" />
        {/* Enables scroll reveals only when JS runs and motion is welcome. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js-reveal')",
          }}
        />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

function PageViews() {
  const { pathname } = useLocation();
  useEffect(() => trackPageView(pathname), [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      {site.placeholderContent && (
        <p className="sample-notice">
          Primjer sadržaja: zapisi i dio podataka o kući služe samo za prikaz dizajna.
        </p>
      )}
      <Header />
      <main id="sadrzaj" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <ConsentBanner />
      <PageViews />
    </>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  return (
    <>
      <Header />
      <main id="sadrzaj" className="page page--narrow">
        <h1 className="page__title">{notFound ? "Ova stranica ne postoji" : "Nešto je pošlo po zlu"}</h1>
        <p className="lead">
          {notFound
            ? "Možda je zapis preimenovan ili je adresa pogrešno ukucana."
            : "Stranica se nije učitala kako treba. Osvježite je ili se vratite na početnu."}
        </p>
        <p>
          <a className="button" href="/">
            Na početnu
          </a>
        </p>
      </main>
      <Footer />
    </>
  );
}
