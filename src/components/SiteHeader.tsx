import { PROFILE, t } from "../data/portfolio";
import { usePreferences } from "../state/preferences";
import { ThemePicker } from "./ThemePicker";

const controlBtnClass =
  "inline-flex min-h-6 cursor-pointer items-center justify-center gap-1 rounded-[2px] border-0 bg-transparent px-1 py-0 text-[0.875rem] leading-[1.25] font-normal text-ink-soft transition-[color,transform] duration-150 ease-[var(--ease-ui)] hover:text-ink-strong active:scale-[0.97]";

export function SiteHeader() {
  const { locale, toggleLocale, activeView, setActiveView } = usePreferences();
  const isHome = activeView === "home";

  const identity = (
    <div className="flex items-start gap-3.5 text-left">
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
        <button
          type="button"
          onClick={() => setActiveView("home")}
          className="cursor-pointer border-0 bg-transparent p-0 text-left transition-opacity duration-150 ease-[var(--ease-ui)] hover:opacity-85"
          aria-label={locale === "pt" ? "Pedro Haubert, voltar ao início" : "Pedro Haubert, home"}
        >
          {identity}
        </button>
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
          {locale}
        </button>

        <ThemePicker triggerClassName={controlBtnClass} />
      </nav>
    </header>
  );
}
