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

  return (
    <section id="github" className="relative z-10 py-24 px-4">
      <ScrollReveal>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-display uppercase tracking-widest text-(--accent-cyan) mb-4 block">
              Open Source
            </span>
            <h2 className="font-display font-bold text-3xl md:text-5xl text-(--text-primary) mb-4">
              Engenharia Aberta
            </h2>
            <p className="font-body text-(--text-secondary) max-w-xl mx-auto">
              Foco no código atual. Consistência fala mais alto que palavras.
            </p>
          </div>
          <div className="mb-10">
            {!imgError ? (
              <img
                src={`https://ghchart.rshah.org/${GITHUB_USERNAME}`}
                alt="Calendário de contribuições do GitHub de Marcus"
                loading="lazy"
                decoding="async"
                className="w-full max-w-full rounded-xl border border-(--border-subtle) opacity-90"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="w-full rounded-2xl border border-(--border-subtle) bg-(--bg-card) p-8 text-center">
                Gráfico de contribuições temporariamente indisponível.
              </div>
            )}
          </div>
          {status === "loading" && (
            <div className="text-center text-zinc-500 animate-pulse">
              Sincronizando com o GitHub...
            </div>
          )}

          {status === "success" && (
            <div className="flex flex-col gap-8">
              {/* Linha Superior: Stack e Streak (Lado a lado no Desktop) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Stack Principal */}
                <div className="bg-white/2 border border-white/5 rounded-2xl p-6 flex flex-col justify-center">
                  <h3 className="font-display text-sm font-bold text-zinc-400 uppercase tracking-widest mb-6 text-center">
                    Stack Principal Atual
                  </h3>
                  <div className="space-y-4 max-w-xs mx-auto w-full">
                    {languages.map((lang) => (
                      <div
                        key={lang.name}
                        className="flex justify-between items-center border-b border-white/5 pb-2"
                      >
                        <span className="text-(--text-primary) font-mono text-sm">
                          {lang.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* GitHub Streak */}
                <div className="bg-white/2 border border-white/5 rounded-2xl p-6 flex items-center justify-center">
                  <img
                    src={`https://github-readme-streak-stats.herokuapp.com/?user=${GITHUB_USERNAME}&theme=${theme === "light" ? "default" : "dark"}&hide_border=true&background=00000000&ring=00D1FF&fire=00D1FF&currStreakNum=${theme === "light" ? "1e293b" : "ffffff"}`}
                    alt="GitHub Streak Stats"
                    loading="lazy"
                    decoding="async"
                    className="w-full max-w-md opacity-90"
                  />
                </div>
              </div>
              {/* Linha Inferior: Últimos Commits (2 no desktop, 1 no mobile) */}
              <div className="bg-white/2 border border-white/5 rounded-2xl p-6 sm:p-8 flex flex-col min-h-[280px] sm:min-h-[320px] justify-between">
                <h3 className="font-display text-sm font-bold text-zinc-400 uppercase tracking-widest mb-6 text-center">
                  Últimos Commits
                </h3>
                {recentRepos.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
                    {recentRepos.map((repo, index) => (
                      <a
                        key={repo.id}
                        href={repo.html_url}
                        target="_blank"
                        rel="noreferrer"
                        onMouseEnter={() => setHovering(true)}
                        onMouseLeave={() => setHovering(false)}
                        className={`group w-full p-6 sm:p-8 rounded-xl border border-(--border-subtle) bg-(--bg-card) hover:bg-(--bg-card) hover:border-(--accent-cyan)/50 transition-all flex-col justify-between ${
                          index > 0 ? "hidden md:flex" : "flex"
                        }`}
                      >
                        <h4 className="text-(--text-primary) font-bold text-xl mb-3 group-hover:text-(--accent-cyan) transition-colors">
                          {repo.name}
                        </h4>
                        <p className="text-sm text-zinc-500 line-clamp-3 mb-6 flex-1">
                          {repo.description ||
                            "Desenvolvimento ativo. Acesse para ver o código fonte."}
                        </p>
                        <div className="flex items-center justify-between text-xs font-mono text-zinc-400 pt-4 border-t border-white/5">
                          <span className="text-(--accent-cyan)">
                            {repo.language || "Code"}
                          </span>
                          <span>⭐ {repo.stargazers_count}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-zinc-500 text-sm">
                    Nenhum repositório público recente.
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="text-center mt-10">
            <a
              href={`https://github.com/${GITHUB_USERNAME}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-(--border-subtle) text-(--text-primary) font-display font-semibold text-sm uppercase tracking-widest hover:border-(--accent-cyan)/50 hover:text-(--text-primary) transition-all duration-300"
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
