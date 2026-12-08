import { createRootRoute, Link, Outlet } from "@tanstack/react-router";
import { useLayoutEffect, useRef } from "react";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { WhaleHorizon } from "../components/WhaleHorizon";
import { scrambleContainerText } from "../lib/textScramble";
import { PreferencesProvider, usePreferences } from "../state/preferences";

function RootShell() {
  const { locale } = usePreferences();
  const mainRef = useRef<HTMLElement | null>(null);
  const prevLocaleRef = useRef(locale);

  useLayoutEffect(() => {
    if (prevLocaleRef.current === locale) return;
    prevLocaleRef.current = locale;
    const main = mainRef.current;
    if (!main) return;
    return scrambleContainerText(main);
  }, [locale]);

  return (
    <div className="relative min-h-dvh bg-ground text-ink">
      <a href="#main-heading" className="skip-link visually-hidden">
        {locale === "pt" ? "Pular para o conteúdo" : "Skip to content"}
      </a>

      <WhaleHorizon />

      <div className="pointer-events-none relative z-10 mx-auto max-w-[672px] px-6 pt-[272px] sm:pt-[clamp(160px,calc(100dvh-640px),340px)]">
        <div className="pointer-events-auto">
          <SiteHeader />
          <main ref={mainRef}>
            <Outlet />
          </main>
          <SiteFooter />
        </div>
      </div>
    </div>
  );
}

function NotFoundView() {
  return (
    <section className="py-12">
      <h1 id="main-heading" tabIndex={-1} className="m-0 text-base font-medium text-ink-strong">
        404
      </h1>
      <p className="mt-3 text-base text-ink">This page drifted below the surface.</p>
      <p className="mt-6 text-sm">
        <Link
          to="/"
          className="font-medium text-ink-strong underline decoration-underline decoration-1 underline-offset-4 hover:decoration-ink-strong"
        >
          ← Back home
        </Link>
      </p>
    </section>
  );
}

export const Route = createRootRoute({
  component: () => (
    <PreferencesProvider>
      <RootShell />
    </PreferencesProvider>
  ),
  notFoundComponent: NotFoundView,
});
