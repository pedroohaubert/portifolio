import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { EntityLink, ProseLink, TechChip } from "../components/EntityChip";
import { LeaderRow } from "../components/LeaderRow";
import { StackPanel } from "../components/StackPanel";
import { PROFILE, PROJECTS, WRITING } from "../data/portfolio";
import { usePreferences } from "../state/preferences";

function CopyEmailInline({
  label,
  copiedLabel,
  email,
  copied,
  onCopy,
}: {
  label: string;
  copiedLabel: string;
  email: string;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onCopy}
      title={email}
      aria-label={`${label}: ${email}`}
      className="group inline cursor-pointer border-0 bg-transparent p-0 font-medium text-ink-strong transition-colors duration-150 ease-[var(--ease-ui)]"
    >
      <span className="underline decoration-dotted decoration-underline decoration-1 underline-offset-4 transition-[text-decoration-color] duration-150 ease-[var(--ease-ui)] group-hover:decoration-ink-strong">
        {label}
      </span>
      {copied ? (
        <>
          <svg
            width="13"
            height="13"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="ml-1 inline-block align-[-0.14em] text-ink-strong"
          >
            <path
              d="M3.25 8.5 6.5 11.75 12.75 4.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="ml-1 text-xs font-normal text-ink-soft">({copiedLabel})</span>
        </>
      ) : (
        <svg
          width="13"
          height="13"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="ml-1 inline-block align-[-0.14em] text-ink-soft transition-colors duration-150 ease-[var(--ease-ui)] group-hover:text-ink-strong"
        >
          <rect
            x="5.5"
            y="5.5"
            width="8"
            height="8"
            rx="1.5"
            stroke="currentColor"
            strokeWidth="1.35"
          />
          <path
            d="M10.5 5.5V3.75A1.25 1.25 0 0 0 9.25 2.5H3.75A1.25 1.25 0 0 0 2.5 3.75v5.5a1.25 1.25 0 0 0 1.25 1.25H5.5"
            stroke="currentColor"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </svg>
      )}
    </button>
  );
}

function HomePage() {
  const { locale, activeView, setActiveView } = usePreferences();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = "pedro haubert";
  }, []);

  const copyEmail = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      ok = true;
    } catch {
      try {
        const input = document.createElement("textarea");
        input.value = PROFILE.email;
        input.setAttribute("readonly", "");
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        ok = document.execCommand("copy");
        document.body.removeChild(input);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } else {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  if (activeView === "stack") {
    return <StackPanel onBack={() => setActiveView("home")} />;
  }

  const featuredProject = PROJECTS[0];
  const featuredArticle = WRITING[0];

  return (
    <div className="stagger-item stagger-1 flex flex-col gap-10">
      {/* Bio prose with official inline company & technology icons */}
      <section className="flex flex-col gap-4 text-base leading-[1.75] text-ink [text-wrap:pretty]">
        {locale === "en" ? (
          <>
            <p className="m-0">
              I've been curious about technology ever since I was a kid. I started coding at 15, and
              today I work as a software engineer.
            </p>
            <p className="m-0">
              I'm pretty detail-oriented and like making software that actually feels good to use,
              even if it means spending an extra hour or two tweaking the design and animations,
              experimenting, and moving things around.
            </p>
            <p className="m-0">
              Currently, I work at{" "}
              <EntityLink icon="fourtrix" label="4TRIX IT" href="https://4trixit.com.br/" /> as a
              Consultant Software Engineer &amp; GenAI Specialist, primarily at{" "}
              <EntityLink icon="cyrela" label="Cyrela" href="https://www.cyrela.com.br/" />, one of
              the biggest real estate companies in Brazil, developing agents and internal software
              to optimize workflows for different business areas.
            </p>
            <p className="m-0">
              Daily, I build with <TechChip icon="typescript" label="TypeScript" /> and{" "}
              <TechChip icon="python" label="Python" />, working with cloud services like{" "}
              <TechChip icon="azure" label="Azure" /> at work and{" "}
              <TechChip icon="cloudflare" label="Cloudflare" /> for personal projects.
            </p>
            <p className="m-0">
              I live in Porto Alegre and study Biomedical Informatics at{" "}
              <EntityLink icon="ufcspa" label="UFCSPA" href="https://ufcspa.edu.br/" />. I've leaned
              into it to step out of corporate software a bit and into the challenge of using
              software to take care of people.
            </p>
            <p className="m-0 pt-1">
              You can reach me on <ProseLink label="LinkedIn" href={PROFILE.linkedin} />,{" "}
              <ProseLink label="Instagram" href={PROFILE.instagram} />, or by{" "}
              <CopyEmailInline
                label="email"
                copiedLabel="copied"
                email={PROFILE.email}
                copied={copied}
                onCopy={copyEmail}
              />
              .
              <span className="visually-hidden" aria-live="polite">
                {copied ? "Email copied to clipboard." : ""}
              </span>
            </p>
          </>
        ) : (
          <>
            <p className="m-0">
              Desde pequeno sempre fui uma criança muito curiosa e interessada por tecnologia.
              Comecei a programar com 15 anos e hoje trabalho como engenheiro de software.
            </p>
            <p className="m-0">
              Me considero uma pessoa detalhista e gosto de fazer software que seja realmente
              prazeroso de usar, nem que eu gaste uma ou duas horas a mais ajustando o design e
              animações, experimentando e arrastando coisas para lá e para cá.
            </p>
            <p className="m-0">
              Trabalho na{" "}
              <EntityLink icon="fourtrix" label="4TRIX IT" href="https://4trixit.com.br/" /> como
              Engenheiro de Software Consultor e Especialista em GenAI, atuando principalmente na{" "}
              <EntityLink icon="cyrela" label="Cyrela" href="https://www.cyrela.com.br/" />, uma das
              maiores empresas do setor imobiliário do Brasil, desenvolvendo agentes e softwares
              internos pra otimizar processos de diferentes áreas da empresa.
            </p>
            <p className="m-0">
              No dia a dia programo em <TechChip icon="typescript" label="TypeScript" /> e{" "}
              <TechChip icon="python" label="Python" />, usando serviços em nuvem como{" "}
              <TechChip icon="azure" label="Azure" /> no trabalho e{" "}
              <TechChip icon="cloudflare" label="Cloudflare" /> nos projetos pessoais.
            </p>
            <p className="m-0">
              Hoje moro em Porto Alegre e estudo Informática Biomédica na{" "}
              <EntityLink icon="ufcspa" label="UFCSPA" href="https://ufcspa.edu.br/" />. Escolhi
              essa área pra sair um pouco do software corporativo e encarar o desafio de usar
              software pra cuidar das pessoas.
            </p>
            <p className="m-0 pt-1">
              Você pode falar comigo no <ProseLink label="LinkedIn" href={PROFILE.linkedin} />,{" "}
              <ProseLink label="Instagram" href={PROFILE.instagram} /> ou por{" "}
              <CopyEmailInline
                label="e-mail"
                copiedLabel="copiado"
                email={PROFILE.email}
                copied={copied}
                onCopy={copyEmail}
              />
              .
              <span className="visually-hidden" aria-live="polite">
                {copied ? "E-mail copiado para a área de transferência." : ""}
              </span>
            </p>
          </>
        )}
      </section>

      {/* Flat editorial dotted-leader index */}
      <section aria-label={locale === "pt" ? "Links e destaques" : "Links and highlights"}>
        <div className="flex flex-col gap-0.5">
          <LeaderRow
            kind="download"
            href={PROFILE.resumePdf}
            download="Pedro-Haubert-Resume.pdf"
            title={locale === "pt" ? "Currículo" : "Resume"}
            meta={locale === "pt" ? "versão em PDF ↓" : "download my resume ↓"}
          />
          <LeaderRow
            kind="action"
            onClick={() => setActiveView("stack")}
            title={locale === "pt" ? "Stack & Ferramentas" : "Stack & Tools"}
            meta={
              locale === "pt" ? "o que eu uso no dia a dia" : "technologies and tools I use daily"
            }
          />
          <LeaderRow kind="external" href={PROFILE.github} title="GitHub" meta="@pedroohaubert ↗" />
          <LeaderRow
            kind="external"
            href={PROFILE.skillsRepo}
            title="Skills"
            meta={locale === "pt" ? "skills que uso com agentes ↗" : "skills I use with agents ↗"}
          />
          {featuredProject?.githubUrl ? (
            <LeaderRow
              kind="external"
              href={featuredProject.githubUrl}
              title="Hospital Mortality Prediction Challenge"
              meta="ERAMIA-RS 2026 ↗"
            />
          ) : null}
          {featuredArticle ? (
            <LeaderRow
              kind="external"
              href={featuredArticle.href}
              title="Software em estado líquido"
              meta={locale === "pt" ? "artigo no LinkedIn ↗" : "article on LinkedIn ↗"}
            />
          ) : null}
        </div>
      </section>
    </div>
  );
}

export const Route = createFileRoute("/")({
  component: HomePage,
});
