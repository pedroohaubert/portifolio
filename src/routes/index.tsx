import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EntityLink, ProseLink, TechChip } from "../components/EntityChip";
import { LeaderRow } from "../components/LeaderRow";
import { EXPERIENCE, PROFILE, PROJECTS, t } from "../data/portfolio";
import { usePreferences } from "../state/preferences";

function HomePage() {
  const { locale } = usePreferences();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = "Pedro Haubert | Fullstack Developer & AI Engineer";
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <div className="flex flex-col gap-12">
      {/* Bio prose with official inline company & technology icons */}
      <section className="stagger-item stagger-2 flex flex-col gap-6 text-base leading-[1.75] text-ink [text-wrap:pretty]">
        {locale === "en" ? (
          <>
            <p className="m-0">
              I build fullstack web apps, production AI agents, and cloud services with{" "}
              <TechChip icon="python" label="Python" />,{" "}
              <TechChip icon="typescript" label="TypeScript" />, and{" "}
              <TechChip icon="azure" label="Azure" /> at{" "}
              <EntityLink icon="fourtrix" label="4TRIX IT" to="/resume" />, maintaining an N1
              support platform for <EntityLink icon="cyrela" label="Cyrela" to="/resume" /> at
              15,000+ messages/month.
            </p>
            <p className="m-0">
              Studying Biomedical Informatics at{" "}
              <EntityLink icon="ufcspa" label="UFCSPA" to="/resume" /> in Porto Alegre. On the side
              I train calibrated clinical models with <TechChip icon="catboost" label="CatBoost" />{" "}
              and <TechChip icon="pytorch" label="PyTorch" />, and ship lean tools on{" "}
              <TechChip icon="cloudflare" label="Cloudflare" />.
            </p>
            <p className="m-0">
              You can reach me on <ProseLink label="GitHub" href={PROFILE.github} />,{" "}
              <ProseLink label="LinkedIn" href={PROFILE.linkedin} />,{" "}
              <ProseLink label="Instagram" href={PROFILE.instagram} />, or{" "}
              <button
                type="button"
                onClick={copyEmail}
                className="cursor-pointer border-0 bg-transparent p-0 font-medium text-ink-strong underline decoration-dotted decoration-underline decoration-1 underline-offset-4 transition-[color,text-decoration-color] duration-150 ease-[var(--ease-ui)] hover:decoration-ink-strong"
              >
                {copied ? "copied email" : PROFILE.email}
              </button>
              .
              <span className="visually-hidden" aria-live="polite">
                {copied ? "Email copied to clipboard." : ""}
              </span>
            </p>
          </>
        ) : (
          <>
            <p className="m-0">
              Construo aplicações web fullstack, agentes de IA em produção e serviços em nuvem com{" "}
              <TechChip icon="python" label="Python" />,{" "}
              <TechChip icon="typescript" label="TypeScript" /> e{" "}
              <TechChip icon="azure" label="Azure" /> na{" "}
              <EntityLink icon="fourtrix" label="4TRIX IT" to="/resume" />, mantendo uma plataforma
              de suporte N1 para a <EntityLink icon="cyrela" label="Cyrela" to="/resume" /> com
              15.000+ mensagens/mês.
            </p>
            <p className="m-0">
              Estudo Informática Biomédica na{" "}
              <EntityLink icon="ufcspa" label="UFCSPA" to="/resume" /> em Porto Alegre. Em paralelo,
              treino modelos clínicos calibrados com <TechChip icon="catboost" label="CatBoost" /> e{" "}
              <TechChip icon="pytorch" label="PyTorch" />, e publico ferramentas leves na{" "}
              <TechChip icon="cloudflare" label="Cloudflare" />.
            </p>
            <p className="m-0">
              Você pode falar comigo no <ProseLink label="GitHub" href={PROFILE.github} />,{" "}
              <ProseLink label="LinkedIn" href={PROFILE.linkedin} />,{" "}
              <ProseLink label="Instagram" href={PROFILE.instagram} />, ou{" "}
              <button
                type="button"
                onClick={copyEmail}
                className="cursor-pointer border-0 bg-transparent p-0 font-medium text-ink-strong underline decoration-dotted decoration-underline decoration-1 underline-offset-4 transition-[color,text-decoration-color] duration-150 ease-[var(--ease-ui)] hover:decoration-ink-strong"
              >
                {copied ? "e-mail copiado" : PROFILE.email}
              </button>
              .
              <span className="visually-hidden" aria-live="polite">
                {copied ? "E-mail copiado para a área de transferência." : ""}
              </span>
            </p>
          </>
        )}
      </section>

      {/* Explore */}
      <section className="stagger-item stagger-3">
        <h2 className="m-0 mb-2.5 text-sm leading-[1.71] font-normal text-ink-soft">
          {locale === "pt" ? "Explorar" : "Explore"}
        </h2>
        <ul role="list" className="m-0 flex list-none flex-col gap-0.5 p-0">
          <li>
            <LeaderRow
              kind="route"
              to="/resume"
              title={locale === "pt" ? "Currículo" : "Resume"}
              meta={
                locale === "pt"
                  ? "Experiência, formação e cursos"
                  : "Experience, education & courses"
              }
            />
          </li>
          <li>
            <LeaderRow
              kind="route"
              to="/stack"
              title={locale === "pt" ? "Stack & Ferramentas" : "Stack & Tools"}
              meta={
                locale === "pt"
                  ? "Linguagens, engenharia de IA e nuvem"
                  : "Languages, AI engineering & cloud"
              }
            />
          </li>
        </ul>
      </section>

      {/* Projects */}
      <section className="stagger-item stagger-4">
        <h2 className="m-0 mb-2.5 text-sm leading-[1.71] font-normal text-ink-soft">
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

      {/* Experience */}
      <section className="stagger-item stagger-5">
        <h2 className="m-0 mb-2.5 text-sm leading-[1.71] font-normal text-ink-soft">
          {locale === "pt" ? "Experiência" : "Experience"}
        </h2>
        <ul role="list" className="m-0 flex list-none flex-col gap-0.5 p-0">
          {EXPERIENCE.map((item) => (
            <li key={item.id}>
              <LeaderRow
                kind="route"
                to="/resume"
                icon={item.companyIcon}
                title={t(item.role, locale)}
                meta={t(item.shortMeta, locale)}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export const Route = createFileRoute("/")({
  component: HomePage,
});
