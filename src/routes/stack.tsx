import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { LeaderRow } from "../components/LeaderRow";
import { STACK_GROUPS, t } from "../data/portfolio";
import { usePreferences } from "../state/preferences";

function StackPage() {
  const { locale } = usePreferences();

  useEffect(() => {
    document.title =
      locale === "pt" ? "Stack & Ferramentas | Pedro Haubert" : "Stack & Tools | Pedro Haubert";
  }, [locale]);

  return (
    <div className="flex flex-col gap-10">
      <div className="stagger-item stagger-1">
        <Link
          to="/"
          className="inline-block text-sm text-ink-soft no-underline transition-colors duration-150 ease-[var(--ease-ui)] hover:text-ink-strong"
        >
          ← {locale === "pt" ? "Início" : "Index"}
        </Link>

        <h1
          id="main-heading"
          tabIndex={-1}
          className="mt-5 mb-0 text-lg leading-[1.35] font-medium text-ink-strong focus:outline-none"
        >
          {locale === "pt" ? "Stack & Ferramentas" : "Stack & Tools"}
        </h1>
        <p className="mt-2.5 mb-0 text-sm leading-[1.71] text-ink-soft [text-wrap:pretty]">
          {locale === "pt"
            ? "Tecnologias que uso no dia a dia para agentes de IA em produção, modelagem clínica e aplicações web."
            : "Technologies I reach for across production AI agents, clinical modeling, and fast client-rendered web apps."}
        </p>
      </div>

      {STACK_GROUPS.map((group, idx) => (
        <section key={group.category.en} className={`stagger-item stagger-${Math.min(5, idx + 2)}`}>
          <h2 className="m-0 mb-2 text-sm font-normal text-ink-soft">
            {t(group.category, locale)}
          </h2>
          <ul role="list" className="m-0 flex list-none flex-col gap-0.5 p-0">
            {group.items.map((item) => (
              <li key={item.name}>
                <LeaderRow
                  kind="static"
                  icon={item.icon}
                  title={item.name}
                  meta={item.note ? t(item.note, locale) : ""}
                />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

export const Route = createFileRoute("/stack")({
  component: StackPage,
});
