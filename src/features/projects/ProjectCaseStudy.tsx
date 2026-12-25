import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { m, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Project } from "./ProjectsSection";
import { useCursorStore } from "../../shared/stores/useCursorStore";
import { ExpandableText } from "./ExpandableText";

interface ModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  isOpen,
  onClose,
}: ModalProps) {
  const setHovering = useCursorStore((state) => state.setHovering);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!project) return null;

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-(--scrim)/90 cursor-pointer"
          />
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
            className="relative w-full max-w-4xl bg-(--bg-surface) border border-(--border-bright) rounded-md shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
          >
            <div className="flex items-start justify-between gap-4 p-4 sm:p-6 border-b border-(--border-subtle)">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-(--accent-primary) mb-1.5 block">
                  Estudo de Caso
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold tracking-[-0.03em] text-(--text-primary) mb-3 font-display">
                  {project.title}
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono text-(--text-secondary) bg-(--bg-surface-elevated) px-2 py-0.5 rounded-xs border border-(--border-subtle)"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
                className="inline-flex items-center justify-center w-9 h-9 rounded border border-(--border-subtle) bg-(--bg-surface-elevated) text-(--text-secondary) hover:text-(--text-primary) hover:border-(--border-bright) transition-colors cursor-pointer shrink-0"
                aria-label="Fechar modal"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto text-(--text-secondary) space-y-6 sm:space-y-7 scroll-smooth">
              {project.screenshots && project.screenshots.length > 0 && (
                <section aria-label="Galeria de telas">
                  <h3 className="font-mono text-[11px] font-medium tracking-widest text-(--text-muted) uppercase mb-3">
                    Galeria de Telas ({activeIndex + 1}/
                    {project.screenshots.length})
                  </h3>
                  <div className="relative rounded overflow-hidden border border-(--border-subtle) bg-(--bg-base)">
                    <img
                      src={project.screenshots[activeIndex]}
                      alt={`${project.title} - Tela ${activeIndex + 1}`}
                      width={960}
                      height={540}
                      loading="lazy"
                      decoding="async"
                      className="w-full max-h-80 object-contain mx-auto"
                    />
                    {project.screenshots.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex((prev) =>
                              prev === 0
                                ? project.screenshots!.length - 1
                                : prev - 1,
                            )
                          }
                          aria-label="Tela anterior"
                          className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded border border-(--border-subtle) bg-(--bg-surface)/90 text-(--text-primary) hover:border-(--border-bright) transition-colors cursor-pointer"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setActiveIndex((prev) =>
                              prev === project.screenshots!.length - 1
                                ? 0
                                : prev + 1,
                            )
                          }
                          aria-label="Próxima tela"
                          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded border border-(--border-subtle) bg-(--bg-surface)/90 text-(--text-primary) hover:border-(--border-bright) transition-colors cursor-pointer"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </>
                    )}
                  </div>
                  {project.screenshots.length > 1 && (
                    <div className="flex gap-2 mt-3 overflow-x-auto pb-1">
                      {project.screenshots.map((url, index) => (
                        <button
                          key={url}
                          type="button"
                          onClick={() => setActiveIndex(index)}
                          aria-label={`Ver tela ${index + 1}`}
                          className={`shrink-0 w-16 h-12 rounded overflow-hidden border transition-colors cursor-pointer ${
                            index === activeIndex
                              ? "border-(--accent-primary)"
                              : "border-(--border-subtle) opacity-60 hover:opacity-100"
                          }`}
                        >
                          <img
                            src={url}
                            alt={`Miniatura ${index + 1}`}
                            width={64}
                            height={48}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </section>
              )}
              {project.problem && (
                <section>
                  <h3 className="font-mono text-[11px] font-medium tracking-widest text-(--text-muted) uppercase mb-2">
                    O Problema
                  </h3>
                  <ExpandableText text={project.problem} />
                </section>
              )}
              {project.solution && (
                <section>
                  <h3 className="font-mono text-[11px] font-medium tracking-widest text-(--text-muted) uppercase mb-2">
                    A Solução
                  </h3>
                  <ExpandableText text={project.solution} />
                </section>
              )}
              {project.technicalDecisions && (
                <section>
                  <h3 className="font-mono text-[11px] font-medium tracking-widest text-(--text-muted) uppercase mb-2">
                    Arquitetura & Decisões Técnicas
                  </h3>
                  <ExpandableText text={project.technicalDecisions} />
                </section>
              )}
              {project.challenges && (
                <section>
                  <h3 className="font-mono text-[11px] font-medium tracking-widest text-(--text-muted) uppercase mb-2">
                    Desafios Superados
                  </h3>
                  <ExpandableText text={project.challenges} />
                </section>
              )}
              {project.impact && (
                <section>
                  <h3 className="font-mono text-[11px] font-medium tracking-widest text-(--text-muted) uppercase mb-2">
                    Impacto Final
                  </h3>
                  <ExpandableText text={project.impact} />
                </section>
              )}
            </div>
            {/* Footer Fixo */}
            <div className="p-4 sm:p-5 border-t border-(--border-subtle) flex flex-col sm:flex-row gap-3 bg-(--bg-surface-elevated)">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHovering(true)}
                  onMouseLeave={() => setHovering(false)}
                  className="flex-1 bg-(--accent-primary) text-(--on-primary) text-center font-medium text-sm py-2.5 rounded hover:opacity-90 transition-opacity"
                >
                  Ver aplicação ao vivo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHovering(true)}
                  onMouseLeave={() => setHovering(false)}
                  className="flex-1 bg-(--bg-surface) text-(--text-primary) text-center font-medium text-sm py-2.5 rounded border border-(--border-bright) hover:bg-(--bg-base) transition-colors"
                >
                  Acessar código-fonte
                </a>
              )}
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
  return createPortal(modalContent, document.body);
}
