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
  | "java";

export interface LocalizedText {
  en: string;
  pt: string;
}

export interface ProjectEntry {
  slug: string;
  title: LocalizedText;
  year: string;
  shortMeta: LocalizedText;
  summary: LocalizedText;
  context: LocalizedText;
  metrics: Array<{ label: LocalizedText; value: LocalizedText }>;
  highlights: { en: string[]; pt: string[] };
  stack: Array<{ label: string; icon?: IconKey }>;
  links?: Array<{ label: LocalizedText; href: string }>;
}

export interface ExperienceEntry {
  id: string;
  role: LocalizedText;
  company: string;
  companyIcon: IconKey;
  companyHref?: string;
  location: LocalizedText;
  period: LocalizedText;
  shortMeta: LocalizedText;
  bullets: { en: string[]; pt: string[] };
  tech: Array<{ label: string; icon?: IconKey }>;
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

export interface StackGroup {
  category: LocalizedText;
  items: Array<{ name: string; icon?: IconKey; note?: LocalizedText }>;
}

export const PROFILE = {
  name: "Pedro Haubert",
  role: {
    en: "Fullstack Developer & AI Engineer",
    pt: "Fullstack Developer & AI Engineer",
  },
  city: "Porto Alegre, Brazil",
  email: "pedrohaubert1@gmail.com",
  phone: "+55 51 99562-7119",
  github: "https://github.com/pedroohaubert",
  linkedin: "https://linkedin.com/in/pedro-haubert-3a971a293",
  instagram: "https://www.instagram.com/pedrohaubrt/",
} as const;

export const PROJECTS: ProjectEntry[] = [
  {
    slug: "n1-support-ai",
    title: {
      en: "N1 Support AI Platform",
      pt: "Plataforma de IA · Suporte N1",
    },
    year: "2025–2026",
    shortMeta: {
      en: "15k+ msgs/mo · 4TRIX IT / Cyrela",
      pt: "15k+ msgs/mês · 4TRIX IT / Cyrela",
    },
    summary: {
      en: "High-availability production N1 customer-support AI agent system serving Cyrela with semantic retrieval, observability, and human-validation gates.",
      pt: "Sistema de agentes de IA de suporte N1 em produção de alta disponibilidade para a Cyrela, com busca semântica, observabilidade e validações humanas.",
    },
    context: {
      en: "Started from scratch with the web scraper and initial agentic architecture, then evolved into a production multi-service platform handling over 15,000 messages per month on Azure.",
      pt: "Iniciado do zero com o web scraper e a arquitetura agêntica inicial, evoluído para uma plataforma em produção com mais de 15.000 mensagens por mês no Azure.",
    },
    metrics: [
      {
        label: { en: "Production volume", pt: "Volume em produção" },
        value: { en: "15,000+ messages / month", pt: "15.000+ mensagens / mês" },
      },
      {
        label: { en: "Primary client", pt: "Cliente principal" },
        value: { en: "Cyrela (via 4TRIX IT)", pt: "Cyrela (via 4TRIX IT)" },
      },
      {
        label: { en: "Guardrails", pt: "Salvaguardas" },
        value: { en: "Evals, telemetry & human gates", pt: "Evals, telemetria e validação humana" },
      },
      {
        label: { en: "Cloud runtime", pt: "Infraestrutura" },
        value: { en: "Azure microservices & CI/CD", pt: "Microsserviços Azure & CI/CD" },
      },
    ],
    highlights: {
      en: [
        "Designed prompt architecture, context engineering, semantic retrieval (RAG), and offline/online evaluations across Python, TypeScript, SQL, and C#.",
        "Built the ingestion scraper and early orchestration layer using LangChain, Azure AI Foundry, and Copilot Studio.",
        "Applied distributed-systems resilience, application security, and automated CI/CD pipelines for zero-downtime releases.",
      ],
      pt: [
        "Desenho de prompts, engenharia de contexto, recuperação semântica (RAG) e avaliações em Python, TypeScript, SQL e C#.",
        "Criação do web scraper de ingestão e arquitetura agêntica inicial usando LangChain, Azure AI Foundry e Copilot Studio.",
        "Microsserviços e APIs REST no Azure com padrões de sistemas distribuídos, segurança aplicacional e pipelines CI/CD.",
      ],
    },
    stack: [
      { label: "Python", icon: "python" },
      { label: "TypeScript", icon: "typescript" },
      { label: "Azure", icon: "azure" },
      { label: "LangChain", icon: "langchain" },
      { label: "C#", icon: "csharp" },
      { label: "SQL" },
    ],
  },
  {
    slug: "hospital-mortality",
    title: {
      en: "Hospital Mortality Prediction",
      pt: "Predição de Mortalidade Hospitalar",
    },
    year: "2026",
    shortMeta: {
      en: "ERAMIA-RS 2026 · AUC 0.737",
      pt: "ERAMIA-RS 2026 · AUC 0.737",
    },
    summary: {
      en: "Calibrated clinical risk model combining spline logistic regression and CatBoost, evaluated in 5×5 cross-validation across 6,332 patient records.",
      pt: "Modelo clínico calibrado combinando regressão logística com splines e CatBoost, avaliado em validação cruzada 5×5 em 6.332 pacientes.",
    },
    context: {
      en: "Developed for ERAMIA-RS 2026 with strict out-of-fold validation, probability calibration, reproducible Typer CLI entrypoints, and automated pytest verification.",
      pt: "Desenvolvido para a ERAMIA-RS 2026 com validação rigorosa, calibração probabilística, CLI reproduzível em Typer e cobertura de testes com pytest.",
    },
    metrics: [
      {
        label: { en: "Discrimination", pt: "Discriminação" },
        value: { en: "AUC 0.737 (95% CI 0.725–0.750)", pt: "AUC 0,737 (IC 95% 0,725–0,750)" },
      },
      {
        label: { en: "Calibration", pt: "Calibração" },
        value: { en: "Brier score 0.204", pt: "Brier score 0,204" },
      },
      {
        label: { en: "Cohort & CV", pt: "Coorte e validação" },
        value: { en: "6,332 patients · 5×5 CV", pt: "6.332 pacientes · CV 5×5" },
      },
      {
        label: { en: "Model family", pt: "Família do modelo" },
        value: { en: "Spline Logistic + CatBoost", pt: "Regressão Spline + CatBoost" },
      },
    ],
    highlights: {
      en: [
        "Blended interpretable spline logistic regression with gradient-boosted trees (CatBoost) to balance discrimination and clinical probability calibration.",
        "Packaged training, cross-validation, and evaluation behind a deterministic Typer CLI verified by pytest suites.",
        "Reported bootstrapped 95% confidence intervals and Brier calibration alongside ROC-AUC to avoid overconfident clinical estimates.",
      ],
      pt: [
        "Combinação de regressão logística com splines interpretáveis e CatBoost para equilibrar discriminação e calibração clínica.",
        "Pipeline empacotado em uma CLI determinística com Typer e validado por testes automatizados em pytest.",
        "Métricas reportadas com intervalo de confiança de 95% e Brier score para evitar probabilidades mal calibradas.",
      ],
    },
    stack: [
      { label: "Python", icon: "python" },
      { label: "CatBoost", icon: "catboost" },
      { label: "scikit-learn" },
      { label: "pandas" },
      { label: "Typer" },
      { label: "pytest" },
    ],
    links: [
      {
        label: { en: "Source on GitHub", pt: "Código no GitHub" },
        href: "https://github.com/pedroohaubert/hospital-mortality-prediction",
      },
    ],
  },
  {
    slug: "snapcontrol-assistant",
    title: {
      en: "SnapControl ERP Assistant",
      pt: "Assistente ERP SnapControl",
    },
    year: "2025",
    shortMeta: {
      en: "Grounded multimodal RAG · W2ABRASIL",
      pt: "RAG multimodal · W2ABRASIL",
    },
    summary: {
      en: "LLM support assistant grounded in SnapControl ERP documentation that guides non-technical users with step-by-step images, videos, and role-aware context.",
      pt: "Chatbot de suporte com LLM ancorado na documentação do ERP SnapControl, guiando usuários não técnicos com imagens, vídeos e perfis por cargo/empresa.",
    },
    context: {
      en: "Built during my software development internship at W2ABRASIL alongside shipping production ERP modules across Node.js, C#, and Oracle PL/SQL & APEX.",
      pt: "Construído durante o estágio de desenvolvimento na W2ABRASIL, em paralelo à entrega de funcionalidades no ERP em Node.js, C# e Oracle (PL/SQL, APEX).",
    },
    metrics: [
      {
        label: { en: "Organization", pt: "Empresa" },
        value: { en: "W2ABRASIL · Taquara, RS", pt: "W2ABRASIL · Taquara, RS" },
      },
      {
        label: { en: "Grounding", pt: "Ancoragem" },
        value: { en: "SnapControl docs + media assets", pt: "Documentação SnapControl + mídia" },
      },
      {
        label: { en: "Personalization", pt: "Personalização" },
        value: { en: "Role- & company-specific profiles", pt: "Perfis por cargo e empresa" },
      },
    ],
    highlights: {
      en: [
        "Retrieved relevant screenshots and tutorial video clips inline so non-technical operators could follow ERP workflows without escalating tickets.",
        "Scoped retrieval and tone by user role and company configuration so answers matched enabled ERP modules.",
        "Shipped core ERP maintenance features across Node.js, C#, Oracle PL/SQL, APEX, XML e-invoicing, and jQuery.",
      ],
      pt: [
        "Retorno inline de capturas de tela e vídeos tutoriais para guiar operadores não técnicos sem abrir chamados.",
        "Contexto filtrado por perfil de permissão e configuração da empresa no ERP.",
        "Manutenção e entrega de novas rotinas em Node.js, C#, Oracle PL/SQL, APEX, XML e jQuery.",
      ],
    },
    stack: [
      { label: "Node.js" },
      { label: "C#", icon: "csharp" },
      { label: "Oracle", icon: "oracle" },
      { label: "RAG / LLMs" },
    ],
  },
  {
    slug: "sophia",
    title: {
      en: "Sophia · AI Educational Assistant",
      pt: "Sophia · Assistente Educacional de IA",
    },
    year: "2024",
    shortMeta: {
      en: "Interactive quiz chat · FEBIC 2024 finalist",
      pt: "Quizzes interativos · Finalista FEBIC 2024",
    },
    summary: {
      en: "AI study assistant transforming structured LLM responses into clickable in-chat quizzes for teachers and students.",
      pt: "Assistente educacional que transforma respostas estruturadas de LLMs em quizzes clicáveis dentro do chat para professores e alunos.",
    },
    context: {
      en: "Built in TypeScript and Next.js and selected as a finalist at FEBIC 2024 (Feira Brasileira de Iniciação Científica).",
      pt: "Desenvolvido em TypeScript e Next.js e selecionado como finalista na FEBIC 2024 (Feira Brasileira de Iniciação Científica).",
    },
    metrics: [
      {
        label: { en: "Recognition", pt: "Reconhecimento" },
        value: { en: "FEBIC 2024 Finalist", pt: "Finalista FEBIC 2024" },
      },
      {
        label: { en: "Interface", pt: "Interface" },
        value: {
          en: "Structured LLM -> clickable quiz UI",
          pt: "LLM estruturado -> quiz clicável",
        },
      },
      {
        label: { en: "Core stack", pt: "Stack principal" },
        value: { en: "TypeScript · Next.js", pt: "TypeScript · Next.js" },
      },
    ],
    highlights: {
      en: [
        "Turned free-form LLM answers into interactive multiple-choice quiz cards rendered right inside the conversation stream.",
        "Designed for both teachers drafting quick classroom checks and students reviewing subjects interactively.",
      ],
      pt: [
        "Conversão de saídas de LLM em cartões interativos de múltipla escolha renderizados diretamente no fluxo do chat.",
        "Projetado tanto para professores criarem verificações rápidas quanto para estudantes revisarem conteúdo.",
      ],
    },
    stack: [
      { label: "TypeScript", icon: "typescript" },
      { label: "Next.js", icon: "nextjs" },
      { label: "React", icon: "react" },
    ],
    links: [{ label: { en: "GitHub profile", pt: "Perfil no GitHub" }, href: PROFILE.github }],
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "4trix-mid",
    role: {
      en: "Mid-level AI/GenAI Consultant",
      pt: "Consultor de IA/GenAI Pleno",
    },
    company: "4TRIX IT",
    companyIcon: "fourtrix",
    location: { en: "Remote", pt: "Remoto" },
    period: { en: "Feb 2026 – Present", pt: "Fev 2026 – Atual" },
    shortMeta: { en: "4TRIX IT · 2026–", pt: "4TRIX IT · 2026–" },
    bullets: {
      en: [
        "Maintain a high-availability production N1 support AI agent system (15,000+ messages/month) with monitoring, observability, and human-validation gates.",
        "Build agentic systems and AI-assisted development tools using prompt design, context engineering, semantic retrieval (RAG), and evaluations in Python, TypeScript, SQL, and C# (primary client: Cyrela).",
        "Develop cloud-based microservices and REST APIs on Azure, applying distributed-systems patterns, application security, and CI/CD deployment pipelines.",
        "Own agile delivery end to end: requirements, architecture, coding, debugging, and troubleshooting.",
      ],
      pt: [
        "Manutenção de um sistema de agentes de IA de suporte N1 em produção de alta disponibilidade (15.000+ mensagens/mês) com monitoramento, observabilidade e portões de validação humana.",
        "Desenvolvimento de sistemas agênticos e ferramentas assistidas por IA com prompt design, engenharia de contexto, RAG e avaliações em Python, TypeScript, SQL e C# (cliente principal: Cyrela).",
        "Criação de microsserviços e APIs REST no Azure com padrões de sistemas distribuídos, segurança aplicacional e pipelines CI/CD.",
        "Entrega ágil de ponta a ponta: requisitos, arquitetura, implementação, depuração e troubleshooting.",
      ],
    },
    tech: [
      { label: "Python", icon: "python" },
      { label: "TypeScript", icon: "typescript" },
      { label: "Azure", icon: "azure" },
      { label: "C#", icon: "csharp" },
      { label: "SQL" },
    ],
  },
  {
    id: "4trix-jr",
    role: {
      en: "Junior AI/GenAI Consultant",
      pt: "Consultor de IA/GenAI Júnior",
    },
    company: "4TRIX IT",
    companyIcon: "fourtrix",
    location: { en: "Remote", pt: "Remoto" },
    period: { en: "Nov 2025 – Feb 2026", pt: "Nov 2025 – Fev 2026" },
    shortMeta: { en: "4TRIX IT · 2025–2026", pt: "4TRIX IT · 2025–2026" },
    bullets: {
      en: [
        "Built the web scraper and initial agentic architecture for an N1 customer-support AI system.",
        "Developed and integrated LLM applications using Python, LangChain, Azure AI Foundry, and Copilot Studio.",
      ],
      pt: [
        "Construção do web scraper e arquitetura agêntica inicial para um sistema de suporte N1 com IA.",
        "Desenvolvimento e integração de aplicações LLM usando Python, LangChain, Azure AI Foundry e Copilot Studio.",
      ],
    },
    tech: [
      { label: "Python", icon: "python" },
      { label: "LangChain", icon: "langchain" },
      { label: "Azure", icon: "azure" },
    ],
  },
  {
    id: "outlier",
    role: {
      en: "AI Trainer (Freelance)",
      pt: "AI Trainer (Freelance)",
    },
    company: "Outlier",
    companyIcon: "outlier",
    location: { en: "Remote", pt: "Remoto" },
    period: { en: "Dec 2024 – Jan 2026", pt: "Dez 2024 – Jan 2026" },
    shortMeta: { en: "Outlier · 2024–2026", pt: "Outlier · 2024–2026" },
    bullets: {
      en: [
        "Authored RLHF code-generation data in Java, Python, and JavaScript for instruction following and library use.",
      ],
      pt: [
        "Autoria de dados RLHF para geração de código em Java, Python e JavaScript focados em aderência a instruções e uso de bibliotecas.",
      ],
    },
    tech: [
      { label: "Python", icon: "python" },
      { label: "Java", icon: "java" },
      { label: "JavaScript" },
    ],
  },
  {
    id: "w2a",
    role: {
      en: "Software Development Intern",
      pt: "Estagiário de Desenvolvimento de Software",
    },
    company: "W2ABRASIL",
    companyIcon: "w2a",
    location: { en: "Taquara, RS", pt: "Taquara, RS" },
    period: { en: "Jan 2025 – Mar 2025", pt: "Jan 2025 – Mar 2025" },
    shortMeta: { en: "W2ABRASIL · 2025", pt: "W2ABRASIL · 2025" },
    bullets: {
      en: [
        "Built an LLM support chatbot grounded in SnapControl ERP documentation that guides non-technical users with images, videos, and role- or company-specific profiles.",
        "Maintained and shipped ERP features with Node.js, C#, Oracle (PL/SQL, APEX), XML, and jQuery.",
      ],
      pt: [
        "Desenvolvimento de chatbot de suporte com LLM ancorado na documentação do ERP SnapControl, guiando usuários não técnicos com imagens, vídeos e perfis por cargo/empresa.",
        "Manutenção e entrega de recursos no ERP com Node.js, C#, Oracle (PL/SQL, APEX), XML e jQuery.",
      ],
    },
    tech: [
      { label: "Node.js" },
      { label: "C#", icon: "csharp" },
      { label: "Oracle", icon: "oracle" },
    ],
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
    title: "CC50 · Harvard's Computer Science",
    provider: { en: "Fundação Estudar (70h)", pt: "Fundação Estudar (70h)" },
  },
  {
    title: "Data Structures and Algorithms + LeetCode",
    provider: { en: "Augusto Galego", pt: "Augusto Galego" },
  },
  {
    title: "curso.dev",
    provider: {
      en: "Filipe Deschamps · Git, testing, CI/CD, Docker",
      pt: "Filipe Deschamps · Git, testes, CI/CD, Docker",
    },
  },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    category: { en: "Languages", pt: "Linguagens" },
    items: [
      {
        name: "Python",
        icon: "python",
        note: { en: "AI agents, ML & APIs", pt: "Agentes de IA, ML e APIs" },
      },
      {
        name: "TypeScript",
        icon: "typescript",
        note: { en: "Full-stack & tooling", pt: "Full-stack e tooling" },
      },
      {
        name: "SQL",
        note: { en: "Analytics & relational modeling", pt: "Consultas e modelagem relacional" },
      },
      {
        name: "C#",
        icon: "csharp",
        note: { en: "Enterprise & Azure services", pt: "Serviços corporativos e Azure" },
      },
      {
        name: "Java",
        icon: "java",
        note: { en: "RLHF & algorithmic coding", pt: "RLHF e algoritmos" },
      },
    ],
  },
  {
    category: { en: "AI Engineering", pt: "Engenharia de IA" },
    items: [
      {
        name: "AI Agents & Harness Engineering",
        note: {
          en: "Production orchestration & human gates",
          pt: "Orquestração e validações humanas",
        },
      },
      {
        name: "RAG & Context Engineering",
        note: { en: "Semantic retrieval & grounding", pt: "Busca semântica e ancoragem" },
      },
      {
        name: "LangChain",
        icon: "langchain",
        note: { en: "Pipelines, tool calling & evals", pt: "Pipelines, ferramentas e evals" },
      },
      {
        name: "Azure AI Foundry & Copilot Studio",
        icon: "azure",
        note: { en: "Enterprise LLM deployment", pt: "Implantação corporativa de LLMs" },
      },
      {
        name: "AI SDK & Workflow Automation",
        note: { en: "Structured outputs & streaming UI", pt: "Saídas estruturadas e streaming" },
      },
    ],
  },
  {
    category: { en: "Machine Learning", pt: "Machine Learning" },
    items: [
      {
        name: "PyTorch",
        icon: "pytorch",
        note: { en: "Deep learning & experimentation", pt: "Deep learning e experimentação" },
      },
      {
        name: "CatBoost",
        icon: "catboost",
        note: { en: "Tabular clinical risk models", pt: "Modelos tabulares clínicos" },
      },
      {
        name: "scikit-learn & pandas",
        note: { en: "Splines, calibration & 5×5 CV", pt: "Splines, calibração e CV 5×5" },
      },
      {
        name: "pytest & Typer",
        note: { en: "Reproducible ML pipelines", pt: "Pipelines reproduzíveis de ML" },
      },
    ],
  },
  {
    category: { en: "Web & APIs", pt: "Web & APIs" },
    items: [
      {
        name: "React",
        icon: "react",
        note: { en: "React 19, Compiler & TanStack", pt: "React 19, Compiler e TanStack" },
      },
      {
        name: "Next.js",
        icon: "nextjs",
        note: { en: "Web apps & interactive AI chat", pt: "Apps web e chats de IA" },
      },
      {
        name: "FastAPI",
        icon: "fastapi",
        note: { en: "Typed Python microservices", pt: "Microsserviços Python tipados" },
      },
      {
        name: "Node.js & REST",
        note: { en: "Backend integration & XML e-invoicing", pt: "Integrações e NF-e XML" },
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
          en: "Microservices, observability & CI/CD",
          pt: "Microsserviços, observabilidade e CI/CD",
        },
      },
      {
        name: "Cloudflare",
        icon: "cloudflare",
        note: { en: "Workers & edge static delivery", pt: "Workers e entrega na edge" },
      },
      {
        name: "PostgreSQL & Supabase",
        icon: "postgres",
        note: { en: "Relational & vector storage", pt: "Armazenamento relacional e vetorial" },
      },
      {
        name: "Oracle PL/SQL & APEX",
        icon: "oracle",
        note: { en: "Enterprise ERP databases", pt: "Bancos corporativos de ERP" },
      },
      {
        name: "Docker & CI/CD",
        icon: "docker",
        note: { en: "Containers & automated releases", pt: "Contêineres e deploys automatizados" },
      },
    ],
  },
];

export function t(text: LocalizedText, locale: Locale): string {
  return text[locale];
}
