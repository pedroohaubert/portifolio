import { STACK_GROUPS, t } from "../data/portfolio";
import { usePreferences } from "../state/preferences";
import { LeaderRow } from "./LeaderRow";

export function StackPanel({ onBack }: { onBack: () => void }) {
  const { locale } = usePreferences();

  return (
    <div className="stagger-item stagger-1 flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <button
          type="button"
          onClick={onBack}
          className="w-fit cursor-pointer border-0 bg-transparent p-0 text-sm text-ink-soft transition-colors duration-150 ease-[var(--ease-ui)] hover:text-ink-strong"
        >
          ← {locale === "pt" ? "Voltar" : "Back"}
        </button>

        <div>
          <h2
            id="stack-panel-heading"
            className="m-0 text-base leading-[1.35] font-medium text-ink-strong"
          >
            {locale === "pt" ? "Stack & Ferramentas" : "Stack & Tools"}
          </h2>
          <p className="mt-2 mb-0 text-sm leading-[1.71] text-ink-soft [text-wrap:pretty]">
            {locale === "pt"
              ? "O que eu uso de verdade no trabalho e nos projetos por fora."
              : "What I actually reach for at work and on side projects."}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-7">
        {STACK_GROUPS.map((group) => (
          <section key={group.category.en}>
            <h3 className="m-0 mb-2 text-sm font-normal text-ink-soft">
              {t(group.category, locale)}
            </h3>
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
    </div>
  );
}
