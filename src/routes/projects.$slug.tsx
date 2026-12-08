import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { InlineIcon } from "../components/InlineIcons";
import { PROJECTS, t } from "../data/portfolio";
import { usePreferences } from "../state/preferences";

function ProjectDetailPage() {
  const { project } = Route.useLoaderData();
  const { locale } = usePreferences();

  const title = t(project.title, locale);

  useEffect(() => {
    document.title = `${title} | Pedro Haubert`;
  }, [title]);

  return (
    <article className="flex flex-col gap-9">
      <div className="stagger-item stagger-1">
        <Link
          to="/"
          className="inline-block text-sm text-ink-soft no-underline transition-colors duration-150 ease-[var(--ease-ui)] hover:text-ink-strong"
        >
          ← {locale === "pt" ? "Início" : "Index"}
        </Link>

        <div className="mt-5 flex items-baseline justify-between gap-4">
          <h1
            id="main-heading"
            tabIndex={-1}
            className="m-0 text-lg leading-[1.35] font-medium text-ink-strong [text-wrap:balance] focus:outline-none"
          >
            {title}
          </h1>
          <span className="shrink-0 font-mono text-xs tabular-nums text-ink-soft">
            {project.year}
          </span>
        </div>

        <p className="mt-3.5 mb-0 text-base leading-[1.75] text-ink [text-wrap:pretty]">
          {t(project.summary, locale)}
        </p>
        <p className="mt-3 mb-0 text-sm leading-[1.71] text-ink-soft [text-wrap:pretty]">
          {t(project.context, locale)}
        </p>
      </div>

      {/* Dotted-leader metric sheet (from taste/unvalley Application piece) */}
      <section className="stagger-item stagger-2">
        <h2 className="m-0 mb-2.5 text-sm font-normal text-ink-soft">
          {locale === "pt" ? "Métricas & Escopo" : "Metrics & Scope"}
        </h2>
        <dl className="m-0 flex flex-col gap-1.5">
          {project.metrics.map((metric) => (
            <div
              key={metric.label.en}
              className="flex flex-col gap-0 text-sm leading-[1.71] sm:flex-row sm:items-baseline sm:gap-3"
            >
              <dt className="shrink-0 text-ink-soft">{t(metric.label, locale)}</dt>
              <span
                className="hidden min-w-6 flex-1 -translate-y-1 border-b border-dotted border-line sm:block"
                aria-hidden="true"
              />
              <dd className="m-0 shrink-0 tabular-nums text-ink">{t(metric.value, locale)}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Architecture highlights */}
      <section className="stagger-item stagger-3">
        <h2 className="m-0 mb-3 text-sm font-normal text-ink-soft">
          {locale === "pt" ? "Notas de engenharia" : "Engineering notes"}
        </h2>
        <ul className="m-0 flex list-disc flex-col gap-2.5 pl-4 text-sm leading-[1.71] text-ink">
          {project.highlights[locale].map((point) => (
            <li key={point} className="[text-wrap:pretty]">
              {point}
            </li>
          ))}
        </ul>
      </section>

      {/* Inline tech strip */}
      <section className="stagger-item stagger-4">
        <h2 className="m-0 mb-2.5 text-sm font-normal text-ink-soft">Stack</h2>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink">
          {project.stack.map((item) => (
            <span key={item.label} className="inline-flex items-center gap-1.5">
              {item.icon ? <InlineIcon name={item.icon} size={14} /> : null}
              <span>{item.label}</span>
            </span>
          ))}
        </div>
      </section>

      {project.links && project.links.length > 0 ? (
        <div className="stagger-item stagger-5 flex flex-wrap gap-5 pt-1 text-sm">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ink-strong underline decoration-underline decoration-1 underline-offset-4 transition-[color,text-decoration-color] duration-150 ease-[var(--ease-ui)] hover:decoration-ink-strong"
            >
              {t(link.label, locale)} ↗
            </a>
          ))}
        </div>
      ) : null}
    </article>
  );
}

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = PROJECTS.find((p) => p.slug === params.slug);
    if (!project) {
      throw notFound();
    }
    return { project };
  },
  component: ProjectDetailPage,
});
