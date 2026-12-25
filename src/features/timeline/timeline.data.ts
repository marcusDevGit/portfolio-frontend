export type TimelineCategory =
  | "Todos"
  | "Arquitetura"
  | "Segurança"
  | "Layout"
  | "Feature";

export type TimelineEntry = {
  id: string;
  version: string;
  dateLabel: string;
  title: string;
  shortTitle: string;
  description: string;
  category: Exclude<TimelineCategory, "Todos">;
  tags: string[];
  screenshotUrl?: string;
  screenshotAlt?: string;
  linkUrl?: string;
};

export const TIMELINE_CATEGORIES: TimelineCategory[] = [
  "Todos",
  "Arquitetura",
  "Segurança",
  "Layout",
  "Feature",
];

/**
 * Histórico de versões do próprio portfólio (phelyp.dev).
 * Contrato pronto para futura migração para Prisma/CMS (model TimelineItem).
 */
export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: "v1-launch",
    version: "V1.0",
    dateLabel: "Mai 2026",
    shortTitle: "Lançamento Full-Stack",
    title: "V1.0 — Lançamento Full-Stack (Vercel + Cloud Run)",
    description:
      "Primeira versão do portfólio com arquitetura desacoplada: SPA em React + TypeScript na Vercel e API BFF em Node.js + Prisma + NeonDB + Upstash Redis no Google Cloud Run.",
    category: "Arquitetura",
    tags: ["React", "Node.js", "Vercel", "Cloud Run"],
  },
  {
    id: "v2-cms-analytics",
    version: "V2.1",
    dateLabel: "Nov 2026",
    shortTitle: "CMS, Analytics & Telegram",
    title: "V2.1 — CMS, Analytics & Notificações",
    description:
      "Contador real de visitas por sessão, gestão de mensagens no Marcus OS CMS, notificações instantâneas via Telegram, endpoint /health real com comando status no terminal e galeria de screenshots nos estudos de caso.",
    category: "Feature",
    tags: ["CMS", "PostgreSQL", "Telegram API"],
  },
  {
    id: "v3-platform",
    version: "V3.0",
    dateLabel: "Nov 2026",
    shortTitle: "Express v5, Zod v4 & CI",
    title: "V3.0 — Express v5, Zod v4, Testes & CI/CD",
    description:
      "Migração para Express v5 e Zod v4, container multi-stage não-root no Cloud Run, suíte de testes com Vitest + Supertest e pipelines de CI no GitHub Actions.",
    category: "Arquitetura",
    tags: ["Express v5", "Zod v4", "Vitest", "Docker"],
  },
  {
    id: "v3-polish",
    version: "V3.1",
    dateLabel: "Nov 2026",
    shortTitle: "UX Mobile & Visual Neon",
    title: "V3.1 — UX Mobile, Seed Idempotente & GitHub Insights",
    description:
      "Filtros recolhíveis e abas de stack no mobile, seed do Prisma idempotente preservando mídias do CMS, ordenação do GitHub por commits reais (pushed) e adaptação do MatrixRain para o tema claro.",
    category: "Layout",
    tags: ["Prisma", "Redis", "UX Mobile"],
    screenshotUrl: "/images/timeline/v3-home.png",
    screenshotAlt: "Layout anterior do portfólio (V3.1 — Dark Neon)",
  },
  {
    id: "v3-security-hardening",
    version: "Sec",
    dateLabel: "Dez 2026",
    shortTitle: "Hardening & WAF",
    title: "Hardening de Segurança & Observabilidade",
    description:
      "Regras WAF na Cloudflare, uploads/exclusões via Signed URL autenticada no backend (sem policy anônima no bucket), logs estruturados com pino-http + redact, headers HTTP/CSP/HSTS na Vercel, pin de HS256 no JWT e correção de CVEs.",
    category: "Segurança",
    tags: ["JWT", "CSP", "Cloudflare WAF", "Pino"],
  },
  {
    id: "v4-editorial",
    version: "V4.0",
    dateLabel: "Dez 2026",
    shortTitle: "Redesign Editorial & Timeline",
    title: "V4.0 — Redesign Editorial & Linha do Tempo",
    description:
      "Nova identidade visual editorial (Dark e Light mode), fontes Geist/Geist Mono auto-hospedadas, overlays acessíveis com Escape, polimento responsivo para desktop/tablet/mobile e redução de bundle.",
    category: "Layout",
    tags: ["React 19", "Tailwind v4", "Geist", "Stitch"],
    screenshotUrl: "/images/timeline/v4-home.png",
    screenshotAlt: "Novo layout editorial do portfólio (V4.0 — Dark Editorial)",
  },
];
