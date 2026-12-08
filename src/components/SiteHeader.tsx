import { Link, useRouterState } from "@tanstack/react-router";
import { PROFILE, t } from "../data/portfolio";
import { usePreferences } from "../state/preferences";

const controlBtnClass =
  "inline-flex min-h-6 cursor-pointer items-center justify-center gap-1 rounded-[2px] border-0 bg-transparent px-1 py-0 text-[0.875rem] leading-[1.25] font-normal text-ink-soft transition-[color,transform] duration-150 ease-[var(--ease-ui)] hover:text-ink-strong active:scale-[0.97]";

export function SiteHeader() {
  const { locale, toggleLocale, theme, cycleTheme } = usePreferences();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  const themeLabel =
    locale === "pt"
      ? theme === "system"
        ? "sistema"
        : theme === "dark"
          ? "escuro"
          : "claro"
      : theme;

  const identity = (
    <div className="flex items-start gap-3.5">
      <picture className="block h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-white/15">
        <source srcSet="/avatar.webp" type="image/webp" />
        <img
          src="/avatar.jpg"
          alt={PROFILE.name}
          width={44}
          height={44}
          fetchPriority="high"
          className="block h-full w-full object-cover"
        />
      </picture>

      <div className="flex flex-col">
        {isHome ? (
          <h1
            id="main-heading"
            tabIndex={-1}
            className="m-0 text-base leading-[1.25] font-normal text-ink-strong focus:outline-none"
          >
            {PROFILE.name}
          </h1>
        ) : (
          <span className="text-base leading-[1.25] font-normal text-ink-strong">
            {PROFILE.name}
          </span>
        )}
        <span className="mt-1 text-sm leading-[1.43] text-ink-soft">{t(PROFILE.role, locale)}</span>
      </div>
    </div>
  );

  return (
    <header className="no-print stagger-item stagger-1 flex items-start justify-between gap-4 pb-8">
      {isHome ? (
        identity
      ) : (
        <Link
          to="/"
          className="no-underline transition-opacity duration-150 ease-[var(--ease-ui)] hover:opacity-85"
          aria-label={locale === "pt" ? "Pedro Haubert, voltar ao início" : "Pedro Haubert, home"}
        >
          {identity}
        </Link>
      )}

      <nav
        aria-label={locale === "pt" ? "Controles da página" : "Page controls"}
        className="flex shrink-0 items-center gap-3 pt-px"
      >
        <button
          type="button"
          onClick={toggleLocale}
          className={controlBtnClass}
          aria-label={
            locale === "pt" ? "Mudar idioma para inglês" : "Switch language to Portuguese"
          }
        >
          {locale === "en" ? "pt" : "en"}
        </button>

        <button
          type="button"
          onClick={cycleTheme}
          className={controlBtnClass}
          aria-label={
            locale === "pt"
              ? `Alternar tema (atual: ${themeLabel})`
              : `Switch color theme (current: ${themeLabel})`
          }
        >
          <span>{themeLabel}</span>
          <span aria-hidden="true">▾</span>
        </button>
      </nav>
    </header>
  );
}
