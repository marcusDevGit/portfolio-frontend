import { useThemeStore } from "../../shared/stores/useThemeStore";
import { useEffect, useState } from "react";
import { ScrollReveal } from "../../shared/components/motion/ScrollReveal";
import { useCursorStore } from "../../shared/stores/useCursorStore";
import {
  ContributionHeatmap,
  type GitHubContributions,
} from "./ContributionHeatmap";

const GITHUB_USERNAME = "marcusDevGit";

type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  fork: boolean;
};

export function GitHubSection() {
  const [recentRepos, setRecentRepos] = useState<GitHubRepo[]>([]);
  const [languages, setLanguages] = useState<
    { name: string; count: number; percentage?: number }[]
  >([]);
  const [contributions, setContributions] = useState<GitHubContributions | undefined>(
    undefined,
  );
  const [status, setStatus] = useState<
    "loading" | "error" | "success" | "idle"
  >("loading");

  const setHovering = useCursorStore((state) => state.setHovering);
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus("loading");

    fetch(`${import.meta.env.VITE_API_URL}/api/github/stats`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Falha na API");
        const data = await res.json();

        if (Array.isArray(data.repos)) {
          setRecentRepos(data.repos.slice(0, 2));
        }

        setLanguages(data.languages.slice(0, 5));
        if (data.contributions && Array.isArray(data.contributions.days)) {
          setContributions(data.contributions);
        }
        setStatus("success");
      })
      .catch(() => {
        setStatus("error");
      });
  }, []);

  // URL única evita caches divergentes no Heroku/CDN entre Dark e Light Mode
  const streakStatsUrl = `https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USERNAME}&theme=dark&hide_border=true&background=00000000&ring=a9cf6a&fire=a9cf6a&currStreakNum=efeee8&sideNums=efeee8&sideLabels=bbbeb3&currStreakLabel=a9cf6a&dates=8b9184&stroke=2f322e`;

  return (
    <section
      id="github"
      className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 md:py-20 border-b border-(--border-subtle)"
    >
      <ScrollReveal>
        <div>
          <div className="mb-10 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-(--accent-primary) mb-3 block">
                Open Source
              </span>
              <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-[-0.04em] text-(--text-primary)">
                Engenharia Aberta
              </h2>
            </div>
            <p className="text-[15px] text-(--text-secondary) max-w-md">
              Foco no código atual. Consistência fala mais alto que palavras.
            </p>
          </div>
          <ContributionHeatmap contributions={contributions} status={status} />
          {status === "loading" && (
            <div className="text-center font-mono text-xs text-(--text-muted) animate-pulse py-6">
              Sincronizando com o GitHub...
            </div>
          )}

          {status === "success" && (
            <div className="flex flex-col gap-6">
              {/* Linha Superior: Stack e Streak (Lado a lado em Tablet e Desktop) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Stack Principal */}
                <div className="bg-(--bg-surface) border border-(--border-subtle) rounded-md p-5 md:p-6 flex flex-col justify-center">
                  <h3 className="font-mono text-xs text-(--text-muted) uppercase tracking-widest mb-4">
                    Stack Principal Atual
                  </h3>
                  <div className="space-y-3 w-full">
                    {languages.map((lang) => {
                      const pct =
                        typeof lang.percentage === "number" ? lang.percentage : null;
                      return (
                        <div key={lang.name} className="space-y-1.5">
                          <div className="flex justify-between items-center text-sm font-mono">
                            <span className="text-(--text-primary)">{lang.name}</span>
                            {pct !== null && (
                              <span className="text-xs text-(--text-muted)">
                                {pct.toFixed(1)}%
                              </span>
                            )}
                          </div>
                          {pct !== null && (
                            <div className="h-1.5 w-full rounded-full bg-(--bg-surface-elevated) overflow-hidden">
                              <div
                                className="h-full rounded-full bg-(--accent-primary) transition-all duration-300"
                                style={{ width: `${Math.min(100, Math.max(pct, 2))}%` }}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
                {/* GitHub Streak */}
                <div className="bg-(--bg-surface) border border-(--border-subtle) rounded-md p-5 md:p-6 flex items-center justify-center">
                  <img
                    src={streakStatsUrl}
                    alt="GitHub Streak Stats"
                    width={495}
                    height={195}
                    loading="lazy"
                    decoding="async"
                    className="w-full max-w-md opacity-95"
                    style={
                      theme === "light"
                        ? {
                            filter:
                              "invert(0.92) hue-rotate(180deg) saturate(1.15) contrast(1.08)",
                          }
                        : undefined
                    }
                  />
                </div>
              </div>
              {/* Linha Inferior: Últimos Commits (2 no desktop, 1 no mobile) */}
              <div className="bg-(--bg-surface) border border-(--border-subtle) rounded-md p-6 flex flex-col justify-between">
                <h3 className="font-mono text-xs text-(--text-muted) uppercase tracking-widest mb-5">
                  Últimos Commits
                </h3>
                {recentRepos.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
                    {recentRepos.map((repo, index) => (
                      <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onMouseEnter={() => setHovering(true)}
                        onMouseLeave={() => setHovering(false)}
                        className={`group w-full p-5 rounded border border-(--border-subtle) bg-(--bg-surface-elevated) hover:border-(--border-bright) transition-colors flex-col justify-between ${
                          index > 0 ? "hidden md:flex" : "flex"
                        }`}
                      >
                        <h4 className="text-(--text-primary) font-display font-semibold text-base mb-2 group-hover:text-(--accent-primary) transition-colors">
                          {repo.name}
                        </h4>
                        <p className="text-sm text-(--text-secondary) line-clamp-3 mb-4 flex-1">
                          {repo.description ||
                            "Desenvolvimento ativo. Acesse para ver o código fonte."}
                        </p>
                        <div className="flex items-center justify-between text-xs font-mono text-(--text-muted) pt-3 border-t border-(--border-subtle)">
                          <span className="text-(--accent-primary)">
                            {repo.language || "Code"}
                          </span>
                          <span>⭐ {repo.stargazers_count}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-(--text-muted) text-sm">
                    Nenhum repositório público recente.
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="mt-8">
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded border border-(--border-subtle) bg-(--bg-surface) text-(--text-primary) font-medium text-sm hover:border-(--border-bright) transition-colors duration-120"
            >
              Ver perfil completo
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
