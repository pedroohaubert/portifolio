import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { InlineIcon } from "../components/InlineIcons";
import { LeaderRow } from "../components/LeaderRow";
import { COURSES, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, t } from "../data/portfolio";
import { usePreferences } from "../state/preferences";

function ResumePage() {
  const { locale } = usePreferences();

  useEffect(() => {
    document.title = locale === "pt" ? "Currículo | Pedro Haubert" : "Resume | Pedro Haubert";
  }, [locale]);

  return (
    <div className="flex flex-col gap-11">
      <div className="stagger-item stagger-1">
        <div className="no-print flex items-center justify-between">
          <Link
            to="/"
            className="text-sm text-ink-soft no-underline transition-colors duration-150 ease-[var(--ease-ui)] hover:text-ink-strong"
          >
            ← {locale === "pt" ? "Início" : "Index"}
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="cursor-pointer rounded-[2px] border-0 bg-transparent px-1.5 py-1 text-sm text-ink-soft transition-[color,transform] duration-150 ease-[var(--ease-ui)] hover:text-ink-strong active:scale-[0.97]"
          >
            {locale === "pt" ? "Imprimir / PDF" : "Print / PDF"}
          </button>
        </div>

        <h1
          id="main-heading"
          tabIndex={-1}
          className="mt-5 mb-0 text-lg leading-[1.35] font-medium text-ink-strong focus:outline-none"
        >
          {PROFILE.name}
        </h1>
        <p className="mt-1 mb-0 text-sm text-ink-soft">
          {t(PROFILE.role, locale)} · {PROFILE.city} · {PROFILE.email}
        </p>
      </div>

      {/* Experience */}
      <section className="stagger-item stagger-2 flex flex-col gap-5">
        <h2 className="m-0 text-sm font-normal text-ink-soft">
          {locale === "pt" ? "Experiência" : "Experience"}
        </h2>

        <div className="flex flex-col gap-7">
          {EXPERIENCE.map((item) => (
            <div key={item.id} className="flex flex-col gap-2">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <div className="inline-flex flex-wrap items-center gap-2">
                  <InlineIcon name={item.companyIcon} size={15} />
                  <h3 className="m-0 text-sm font-medium text-ink-strong">
                    {t(item.role, locale)}
                  </h3>
                  <span className="text-sm text-ink-soft">· {item.company}</span>
                </div>
                <span className="shrink-0 font-mono text-xs tabular-nums text-ink-soft">
                  {t(item.period, locale)}
                </span>
              </div>

              <ul className="m-0 flex list-disc flex-col gap-1.5 pl-4 text-sm leading-[1.68] text-ink">
                {item.bullets[locale].map((b) => (
                  <li key={b} className="[text-wrap:pretty]">
                    {b}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-x-3.5 gap-y-1 pt-0.5 text-xs text-ink-soft">
                {item.tech.map((tech) => (
                  <span key={tech.label} className="inline-flex items-center gap-1">
                    {tech.icon ? <InlineIcon name={tech.icon} size={12} /> : null}
                    <span>{tech.label}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="stagger-item stagger-3 flex flex-col gap-4">
        <h2 className="m-0 text-sm font-normal text-ink-soft">
          {locale === "pt" ? "Formação" : "Education"}
        </h2>

        <div className="flex flex-col gap-4">
          {EDUCATION.map((edu) => (
            <div key={edu.institution} className="flex flex-col gap-0.5">
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <span className="inline-flex items-center gap-2 text-sm font-medium text-ink-strong">
                  {edu.icon ? <InlineIcon name={edu.icon} size={14} /> : null}
                  <span>{edu.institution}</span>
                </span>
                <span className="shrink-0 font-mono text-xs tabular-nums text-ink-soft">
                  {t(edu.period, locale)}
                </span>
              </div>
              <p className="m-0 text-sm text-ink-soft">{t(edu.degree, locale)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected Projects */}
      <section className="stagger-item stagger-4">
        <h2 className="m-0 mb-2.5 text-sm font-normal text-ink-soft">
          {locale === "pt" ? "Projetos" : "Projects"}
        </h2>
        <ul role="list" className="m-0 flex list-none flex-col gap-0.5 p-0">
          {PROJECTS.map((project) => (
            <li key={project.slug}>
              <LeaderRow
                kind="project"
                slug={project.slug}
                title={t(project.title, locale)}
                meta={t(project.shortMeta, locale)}
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Courses & Languages */}
      <section className="stagger-item stagger-5 flex flex-col gap-6">
        <div>
          <h2 className="m-0 mb-2.5 text-sm font-normal text-ink-soft">
            {locale === "pt" ? "Cursos & Certificados" : "Courses & Certificates"}
          </h2>
          <ul role="list" className="m-0 flex list-none flex-col gap-0.5 p-0">
            {COURSES.map((course) => (
              <li key={course.title}>
                <LeaderRow kind="static" title={course.title} meta={t(course.provider, locale)} />
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="m-0 mb-2 text-sm font-normal text-ink-soft">
            {locale === "pt" ? "Idiomas" : "Languages"}
          </h2>
          <p className="m-0 text-sm text-ink">
            {locale === "pt"
              ? "Português (nativo) · Inglês (fluente)"
              : "Portuguese (native) · English (fluent)"}
          </p>
        </div>
      </section>
    </div>
  );
}

export const Route = createFileRoute("/resume")({
  component: ResumePage,
});
