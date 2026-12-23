import { useState, useEffect, useMemo } from "react";
import { ScrollReveal } from "../../shared/components/motion/ScrollReveal";
import { useCursorStore } from "../../shared/stores/useCursorStore";
import { ProjectCaseStudyModal } from "./ProjectCaseStudy";
import { FolderGit2, Search, SlidersHorizontal, X } from "lucide-react";
export type Project = {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string | null;
  demoUrl: string | null;
  imageUrl?: string;
  screenshots?: string[];
  featured: boolean;
  order: number;
  problem?: string;
  solution?: string;
  technicalDecisions?: string;
  challenges?: string;
  impact?: string;
};
type FetchStatus = "idle" | "loading" | "success" | "error";

export function ProjectsSection() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [status, setStatus] = useState<FetchStatus>("loading");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedTech, setSelectedTech] = useState<string>("Todos");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [showAllMobile, setShowAllMobile] = useState(false);

  useEffect(() => {
    const apiUrl = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
    fetch(`${apiUrl}/api/projects`)
      .then(async (res) => {
        if (!res.ok) throw new Error("Falha ao carregar projetos");
        const json = await res.json();
        setProjects(json.data);
        setStatus("success");
      })
      .catch(() => setStatus("error"));
  }, []);

  const availableTechs = useMemo(() => {
    const counts = new Map<string, number>();
    projects.forEach((project) => {
      project.techStack.forEach((tech) => {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      });
    });

    const topTechs = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 8)
      .map(([tech]) => tech);

    return ["Todos", ...topTechs];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesTech =
        selectedTech === "Todos" ||
        project.techStack.some(
          (tech) => tech.toLowerCase() === selectedTech.toLowerCase(),
        );

      const matchesQuery =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.techStack.some((tech) => tech.toLowerCase().includes(query));

      return matchesTech && matchesQuery;
    });
  }, [projects, selectedTech, searchQuery]);

  return (
    <section
      id="projects"
      className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 md:py-20 border-b border-(--border-subtle)"
    >
      <ScrollReveal>
        <div>
          <div className="mb-10 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-(--accent-primary) mb-3 block">
                Portfólio
              </span>
              <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-[-0.04em] text-(--text-primary)">
                Projetos em destaque
              </h2>
            </div>
            <p className="text-[15px] text-(--text-secondary) max-w-md">
              Seleção dos projetos que melhor representam minha evolução como
              desenvolvedor.
            </p>
          </div>

          {status === "loading" && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-(--bg-surface) border border-(--border-subtle) rounded-md p-6 animate-pulse h-48"
                />
              ))}
            </div>
          )}
          {status === "error" && (
            <p className="text-center text-(--text-muted) text-sm py-8 border border-(--border-subtle) rounded-md bg-(--bg-surface)">
              Não foi possível carregar os projetos no momento.
            </p>
          )}
          {status === "success" && (
            <>
              <div className="mb-8 md:mb-10 flex flex-col gap-4 items-start">
                {/* Toggle compacto para mobile */}
                <button
                  type="button"
                  onClick={() => setShowMobileFilters((prev) => !prev)}
                  aria-expanded={showMobileFilters}
                  className="md:hidden inline-flex items-center gap-2 px-4 py-2 rounded bg-(--bg-surface) border border-(--border-subtle) font-mono text-xs uppercase tracking-wider text-(--text-secondary) hover:text-(--text-primary) hover:border-(--border-bright) transition-colors cursor-pointer"
                >
                  <SlidersHorizontal
                    size={14}
                    className="text-(--accent-primary)"
                  />
                  {showMobileFilters ? "Ocultar filtros" : "Filtrar projetos"}
                  {(selectedTech !== "Todos" || searchQuery.trim() !== "") && (
                    <span className="h-2 w-2 rounded-full bg-(--accent-primary)" />
                  )}
                </button>

                <div
                  className={`w-full flex-col lg:flex-row lg:items-center lg:justify-between gap-4 ${showMobileFilters ? "flex" : "hidden"} md:flex`}
                >
                  {/* Campo de busca */}
                  <div className="relative w-full max-w-sm">
                    <Search
                      size={15}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-(--text-muted) pointer-events-none"
                    />
                    <input
                      id="project-search"
                      name="search"
                      type="search"
                      autoComplete="off"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar por projeto ou tecnologia..."
                      aria-label="Buscar projetos"
                      className="w-full bg-(--bg-surface) border border-(--border-subtle) rounded pl-10 pr-9 py-2 text-sm text-(--text-primary) placeholder:text-(--text-muted) focus:outline-none focus:border-(--border-bright) transition-colors"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Limpar busca"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-(--text-muted) hover:text-(--text-primary) cursor-pointer"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>

                  {/* Chips de tecnologia */}
                  <div
                    className="flex flex-wrap items-center gap-2"
                    role="group"
                    aria-label="Filtrar projetos por tecnologia"
                  >
                    {availableTechs.map((tech) => {
                      const isActive = selectedTech === tech;
                      return (
                        <button
                          key={tech}
                          type="button"
                          onClick={() => setSelectedTech(tech)}
                          aria-pressed={isActive}
                          className={`px-3 py-1.5 rounded font-mono text-xs transition-colors duration-120 cursor-pointer border ${
                            isActive
                              ? "bg-(--accent-primary) text-(--on-primary) border-(--accent-primary) font-medium"
                              : "bg-(--bg-surface) text-(--text-secondary) border-(--border-subtle) hover:border-(--border-bright) hover:text-(--text-primary)"
                          }`}
                        >
                          {tech}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="text-center py-12 bg-(--bg-surface) border border-(--border-subtle) rounded-md">
                  <p className="text-sm text-(--text-secondary) mb-3">
                    Nenhum projeto encontrado para os filtros selecionados.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedTech("Todos");
                      setSearchQuery("");
                    }}
                    className="px-4 py-2 rounded font-mono text-xs uppercase tracking-wider border border-(--border-subtle) text-(--accent-primary) hover:border-(--border-bright) transition-colors cursor-pointer"
                  >
                    Limpar filtros
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredProjects.map((project, index) => {
                      const hasActiveFilter =
                        selectedTech !== "Todos" || searchQuery.trim() !== "";
                      const hiddenOnMobile =
                        !showAllMobile && !hasActiveFilter && index >= 2;

                      return (
                        <div
                          key={project.id}
                          className={
                            hiddenOnMobile ? "hidden md:flex" : "flex"
                          }
                        >
                          <ProjectCard
                            project={project}
                            onSelect={() => setSelectedProject(project)}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {selectedTech === "Todos" &&
                    searchQuery.trim() === "" &&
                    filteredProjects.length > 2 && (
                      <div className="mt-6 flex justify-center md:hidden">
                        <button
                          type="button"
                          onClick={() => setShowAllMobile((prev) => !prev)}
                          aria-expanded={showAllMobile}
                          className="px-5 py-2.5 rounded bg-(--bg-surface) border border-(--border-subtle) font-mono text-xs uppercase tracking-wider text-(--accent-primary) hover:border-(--border-bright) transition-colors cursor-pointer"
                        >
                          {showAllMobile
                            ? "Mostrar menos ↑"
                            : `Ver todos os projetos (${filteredProjects.length}) ↓`}
                        </button>
                      </div>
                    )}
                </>
              )}
            </>
          )}
        </div>
      </ScrollReveal>
      <ProjectCaseStudyModal
        key={selectedProject?.id ?? "none"}
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
function ProjectCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: () => void;
}) {
  const setHovering = useCursorStore((state) => state.setHovering);
  const [isStackVisible, setIsStackVisible] = useState(false);
  return (
    <article
      className="group relative flex flex-col w-full bg-(--bg-surface) border border-(--border-subtle) rounded-md p-4 sm:p-5 hover:border-(--border-bright) transition-colors duration-120"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      {/* Banner do Projeto */}
      {project.imageUrl ? (
        <div className="relative w-full aspect-video overflow-hidden rounded mb-4 border border-(--border-subtle) bg-(--bg-surface-elevated)">
          <img
            src={project.imageUrl}
            alt={project.title}
            width={640}
            height={360}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
        </div>
      ) : (
        <div className="relative w-full h-24 sm:h-auto sm:aspect-video overflow-hidden rounded mb-4 border border-(--border-subtle) bg-(--bg-surface-elevated) flex items-center justify-center">
          <FolderGit2
            size={28}
            className="text-(--text-muted) group-hover:text-(--accent-primary) transition-colors duration-120"
          />
        </div>
      )}

      <h3 className="font-display font-semibold text-base sm:text-lg tracking-[-0.02em] text-(--text-primary) mb-2 group-hover:text-(--accent-primary) transition-colors duration-120">
        {project.title}
      </h3>
      <p className="text-sm text-(--text-secondary) leading-relaxed mb-4 flex-1 line-clamp-3 md:line-clamp-none">
        {project.description}
      </p>
      <div
        className={`flex flex-wrap gap-1.5 mb-4 ${isStackVisible ? "flex" : "hidden"} md:flex`}
      >
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="text-[11px] font-mono text-(--text-muted) px-2 py-0.5 rounded-xs bg-(--bg-surface-elevated) border border-(--border-subtle)"
          >
            {tech}
          </span>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setIsStackVisible((prev) => !prev)}
        className="md:hidden mb-4 font-mono text-[11px] uppercase tracking-wider text-(--text-muted) hover:text-(--accent-primary) transition-colors duration-120 text-left cursor-pointer"
      >
        {isStackVisible ? "Ocultar stack ↑" : "Ver stack ↓"}
      </button>

      <div className="flex items-center gap-4 pt-3 border-t border-(--border-subtle)">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-(--text-secondary) hover:text-(--text-primary) transition-colors duration-120"
          >
            GitHub →
          </a>
        )}
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-(--accent-primary) hover:opacity-80 transition-opacity duration-120"
          >
            Demo →
          </a>
        )}
        <button
          type="button"
          onClick={onSelect}
          className="ml-auto text-xs font-medium text-(--text-primary) bg-(--bg-surface-elevated) border border-(--border-subtle) hover:border-(--border-bright) px-3 py-1.5 rounded transition-colors duration-120 cursor-pointer"
        >
          Case Study
        </button>
      </div>
    </article>
  );
}
