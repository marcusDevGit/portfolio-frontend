import { useThemeStore } from "../../shared/stores/useThemeStore";
import { useEffect, useState } from "react";
import { ScrollReveal } from "../../shared/components/motion/ScrollReveal";
import { useCursorStore } from "../../shared/stores/useCursorStore";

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
  const [languages, setLanguages] = useState<{ name: string; count: number }[]>(
    [],
  );
  const [status, setStatus] = useState<
    "loading" | "error" | "success" | "idle"
  >("loading");
  const [imgError, setImgError] = useState(false);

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

        setLanguages(data.languages.slice(0, 4));
        setStatus("success");
      })
      .catch(() => {
        setStatus("error");
      });
  }, []);

  const streakAccent = theme === "light" ? "425b20" : "a9cf6a";
  const streakText = theme === "light" ? "1e221b" : "efeee8";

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
          <div className="mb-8 bg-(--bg-surface) border border-(--border-subtle) rounded-md p-4 md:p-6 overflow-x-auto">
            {!imgError ? (
              <img
                src={`https://ghchart.rshah.org/${streakAccent}/${GITHUB_USERNAME}`}
                alt="Calendário de contribuições do GitHub de Marcus"
                width={663}
                height={104}
                loading="lazy"
                decoding="async"
                className="w-full min-w-[780px] rounded opacity-100"
                style={
                  theme === "dark"
                    ? {
                        filter:
                          "invert(0.92) hue-rotate(180deg) saturate(1.6) contrast(1.1)",
                      }
                    : { filter: "saturate(1.25) contrast(1.05)" }
                }
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full rounded p-6 text-center text-sm text-(--text-muted)">
                Gráfico de contribuições temporariamente indisponível.
              </div>
            )}
          </div>
          {status === "loading" && (
            <div className="text-center font-mono text-xs text-(--text-muted) animate-pulse py-6">
              Sincronizando com o GitHub...
            </div>
          )}

          {status === "success" && (
            <div className="flex flex-col gap-6">
              {/* Linha Superior: Stack e Streak (Lado a lado no Desktop) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Stack Principal */}
                <div className="bg-(--bg-surface) border border-(--border-subtle) rounded-md p-6 flex flex-col justify-center">
                  <h3 className="font-mono text-xs text-(--text-muted) uppercase tracking-widest mb-5">
                    Stack Principal Atual
                  </h3>
                  <div className="space-y-3 w-full">
                    {languages.map((lang) => (
                      <div
                        key={lang.name}
                        className="flex justify-between items-center border-b border-(--border-subtle) last:border-0 pb-2 last:pb-0"
                      >
                        <span className="text-(--text-primary) font-mono text-sm">
                          {lang.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* GitHub Streak */}
                <div className="bg-(--bg-surface) border border-(--border-subtle) rounded-md p-6 flex items-center justify-center">
                  <img
                    src={`https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USERNAME}&theme=${theme === "light" ? "default" : "dark"}&hide_border=true&background=00000000&ring=${streakAccent}&fire=${streakAccent}&currStreakNum=${streakText}`}
                    alt="GitHub Streak Stats"
                    width={495}
                    height={195}
                    loading="lazy"
                    decoding="async"
                    className="w-full max-w-md opacity-95"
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
