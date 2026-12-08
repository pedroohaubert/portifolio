import type { Locale } from "../state/preferences";

export type IconKey =
  | "python"
  | "typescript"
  | "azure"
  | "fourtrix"
  | "cyrela"
  | "outlier"
  | "w2a"
  | "ufcspa"
  | "pytorch"
  | "cloudflare"
  | "langchain"
  | "catboost"
  | "nextjs"
  | "oracle"
  | "react"
  | "fastapi"
  | "docker"
  | "postgres"
  | "csharp"
  | "java"
  | "sql"
  | "vercel"
  | "rex"
  | "gui"
  | "antigravity"
  | "claude"
  | "pi"
  | "aside"
  | "maestri"
  | "antinote";

export interface LocalizedText {
  en: string;
  pt: string;
}

export interface ProjectEntry {
  slug: string;
  title: LocalizedText;
  year: string;
  summary: LocalizedText;
  /** Optional direct GitHub repository link; when omitted, rendered as non-clickable text. */
  githubUrl?: string;
}

export interface EducationEntry {
  institution: string;
  shortName: string;
  icon?: IconKey;
  degree: LocalizedText;
  location?: string;
  period: LocalizedText;
}

export interface CourseEntry {
  title: string;
  provider: LocalizedText;
}

export interface WritingEntry {
  id: string;
  title: LocalizedText;
  meta: LocalizedText;
  href: string;
}

export interface StackGroup {
  category: LocalizedText;
  items: Array<{ name: string; icon?: IconKey; note?: LocalizedText }>;
}

export const PROFILE = {
  name: "Pedro Haubert",
  role: {
    en: "Software Engineer",
    pt: "Software Engineer",
  },
  city: "Porto Alegre, Brazil",
  email: "pedrohaubert1@gmail.com",
  phone: "+55 51 99562-7119",
  github: "https://github.com/pedroohaubert",
  skillsRepo: "https://github.com/pedroohaubert/skills",
  linkedin: "https://linkedin.com/in/pedro-haubert-3a971a293",
  instagram: "https://www.instagram.com/pedrohaubrt/",
  resumePdf: "/pedro-haubert-resume.pdf",
} as const;

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "hospital-mortality",
    title: {
      en: "Hospital Mortality Prediction",
      pt: "Predição de Mortalidade Hospitalar",
    },
    year: "2026",
    summary: {
      en: "Calibrated clinical risk model (spline logistic regression and CatBoost) for ERAMIA-RS 2026, reaching AUC 0.737 and Brier 0.204 across 6,332 patient records in 5×5 cross-validation.",
      pt: "Modelo clínico calibrado (regressão logística com splines e CatBoost) para a ERAMIA-RS 2026, com AUC 0,737 e Brier 0,204 em 6.332 pacientes na validação cruzada 5×5.",
    },
    githubUrl: "https://github.com/pedroohaubert/hospital-mortality-prediction",
  },
  {
    slug: "n1-support-ai",
    title: {
      en: "N1 Support Platform",
      pt: "Plataforma de Suporte N1",
    },
    year: "2025–2026",
    summary: {
      en: "High-availability production customer-support agent system for Cyrela via 4TRIX IT, handling 15,000+ messages/month on Azure with RAG, observability, and human-validation gates.",
      pt: "Sistema de agentes de suporte N1 em produção para a Cyrela via 4TRIX IT, com 15.000+ mensagens/mês na Azure, busca semântica, observabilidade e validação humana.",
    },
  },
  {
    slug: "snapcontrol-assistant",
    title: {
      en: "SnapControl ERP Assistant",
      pt: "Assistente ERP SnapControl",
    },
    year: "2025",
    summary: {
      en: "Multimodal LLM support assistant built at W2ABRASIL, grounded in SnapControl ERP docs to guide non-technical users with images, videos, and role-specific profiles.",
      pt: "Assistente de suporte com LLM criado na W2ABRASIL, ancorado na documentação do ERP SnapControl para guiar usuários com imagens, vídeos e perfis por cargo.",
    },
  },
  {
    slug: "sophia",
    title: {
      en: "Sophia (Educational Assistant)",
      pt: "Sophia (Assistente Educacional)",
    },
    year: "2024",
    summary: {
      en: "TypeScript and Next.js study assistant turning structured LLM responses into clickable in-chat quizzes for teachers and students (FEBIC 2024 finalist).",
      pt: "Assistente educacional em TypeScript e Next.js que transforma respostas estruturadas de LLMs em quizzes clicáveis no chat (finalista FEBIC 2024).",
    },
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    institution: "Universidade Federal de Ciências da Saúde de Porto Alegre",
    shortName: "UFCSPA",
    icon: "ufcspa",
    degree: {
      en: "B.Sc. in Biomedical Informatics (2nd semester)",
      pt: "Bacharelado em Informática Biomédica (2º semestre)",
    },
    location: "Porto Alegre, RS",
    period: { en: "Mar 2026 – Dec 2030 (expected)", pt: "Mar 2026 – Dez 2030 (previsão)" },
  },
  {
    institution: "Universidade do Vale do Rio dos Sinos (UNISINOS)",
    shortName: "UNISINOS",
    degree: {
      en: "B.Sc. in Computer Science (transferred)",
      pt: "Bacharelado em Ciência da Computação (não concluído)",
    },
    period: { en: "Feb 2025 – Jul 2026", pt: "Fev 2025 – Jul 2026" },
  },
  {
    institution: "Escola Técnica Estadual Monteiro Lobato",
    shortName: "CIMOL",
    degree: {
      en: "Technical Diploma in IT (integrated with high school)",
      pt: "Técnico em Informática (integrado ao ensino médio)",
    },
    period: { en: "Feb 2022 – Dec 2024", pt: "Fev 2022 – Dez 2024" },
  },
];

export const COURSES: CourseEntry[] = [
  {
    title: "CC50 (Harvard CS50)",
    provider: { en: "Fundação Estudar (70h)", pt: "Fundação Estudar (70h)" },
  },
  {
    title: "Data Structures and Algorithms + LeetCode",
    provider: { en: "Augusto Galego", pt: "Augusto Galego" },
  },
  {
    title: "curso.dev/web",
    provider: {
      en: "Filipe Deschamps",
      pt: "Filipe Deschamps",
    },
  },
];

export const WRITING: WritingEntry[] = [
  {
    id: "software-em-estado-liquido",
    title: {
      en: "Software em estado líquido",
      pt: "Software em estado líquido",
    },
    meta: {
      en: "LinkedIn ↗",
      pt: "LinkedIn ↗",
    },
    href: `${PROFILE.linkedin}/recent-activity/articles/`,
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    category: { en: "Languages", pt: "Linguagens" },
    items: [
      {
        name: "TypeScript",
        icon: "typescript",
        note: {
          en: "my go-to for most projects",
          pt: "uso pra quase tudo sem pensar duas vezes",
        },
      },
      {
        name: "Python",
        icon: "python",
        note: {
          en: "backends where JS tooling falls short",
          pt: "quando o ecossistema do JS não dá conta",
        },
      },
      {
        name: "SQL",
        icon: "sql",
        note: {
          en: "shows up in almost every project",
          pt: "acaba aparecendo em quase todo projeto",
        },
      },
      {
        name: "C#",
        icon: "csharp",
        note: {
          en: "not my favorite, but solid with Azure",
          pt: "não sou o maior fã, mas funciona bem na Azure",
        },
      },
      {
        name: "Java",
        icon: "java",
        note: {
          en: "my soft spot for algorithms and challenges",
          pt: "meu queridinho pra algoritmos e desafios",
        },
      },
    ],
  },
  {
    category: { en: "Data & Cloud", pt: "Dados & Nuvem" },
    items: [
      {
        name: "Azure",
        icon: "azure",
        note: {
          en: "daily driver at work",
          pt: "uso no trabalho todo dia",
        },
      },
      {
        name: "Cloudflare",
        icon: "cloudflare",
        note: {
          en: "where most of my personal projects live",
          pt: "maioria dos projetos pessoais tá aqui",
        },
      },
      {
        name: "Vercel",
        icon: "vercel",
        note: {
          en: "Next.js, AI SDK workflows, and agent sandboxes",
          pt: "Next.js, AI SDK e o sandbox pra agentes",
        },
      },
      {
        name: "PostgreSQL & Supabase",
        icon: "postgres",
        note: {
          en: "default database for personal projects",
          pt: "meu banco padrão pra projetos pessoais",
        },
      },
      {
        name: "Oracle",
        icon: "oracle",
        note: {
          en: "my daily VPS, plus past Oracle DB work",
          pt: "uso a VPS todo dia (e já trabalhei com o banco)",
        },
      },
      {
        name: "Docker",
        icon: "docker",
        note: {
          en: "containers, VMs, and everything in between",
          pt: "containers, VMs e o que mais precisar subir",
        },
      },
    ],
  },
  {
    category: { en: "Tools", pt: "Ferramentas" },
    items: [
      {
        name: "Rex",
        icon: "rex",
        note: {
          en: "best terminal multiplexer and best-looking terminal",
          pt: "melhor multiplexer de terminais",
        },
      },
      {
        name: "Use Gui",
        icon: "gui",
        note: {
          en: "design sites directly in code",
          pt: "pra desenhar o site direto no código",
        },
      },
      {
        name: "Antigravity CLI",
        icon: "antigravity",
        note: {
          en: "thanks to the Google student plan",
          pt: "uso pelo plano de estudante da Google",
        },
      },
      {
        name: "Claude Code",
        icon: "claude",
        note: {
          en: "classic harness (provided at work)",
          pt: "harness clássico (fornecido no trabalho)",
        },
      },
      {
        name: "Pi",
        icon: "pi",
        note: {
          en: "my favorite harness",
          pt: "minha harness favorita",
        },
      },
      {
        name: "Aside",
        icon: "aside",
        note: {
          en: "best modern browser",
          pt: "melhor navegador hoje",
        },
      },
      {
        name: "Maestri",
        icon: "maestri",
        note: {
          en: "clean way to orchestrate agents and workflows",
          pt: "orquestração de agentes e criação de workflows",
        },
      },
      {
        name: "Antinote",
        icon: "antinote",
        note: {
          en: "minimal, fast, and practical notes",
          pt: "notas rápidas, leves e simples",
        },
      },
    ],
  },
];

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
