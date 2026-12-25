import { useState, useMemo } from "react";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { ScrollReveal } from "../../shared/components/motion/ScrollReveal";
import { ArrowUpRight, ChevronDown, X } from "lucide-react";
import {
  TIMELINE_CATEGORIES,
  TIMELINE_ENTRIES,
  type TimelineCategory,
  type TimelineEntry,
} from "./timeline.data";

export function TimelineSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<TimelineCategory>("Todos");
  const [activeId, setActiveId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredEntries = useMemo(() => {
    if (selectedCategory === "Todos") return TIMELINE_ENTRIES;
    return TIMELINE_ENTRIES.filter(
      (entry) => entry.category === selectedCategory,
    );
  }, [selectedCategory]);

  const activeEntry = useMemo(
    () => filteredEntries.find((entry) => entry.id === activeId) ?? null,
    [filteredEntries, activeId],
  );

  const handleSelectCategory = (category: TimelineCategory) => {
    setSelectedCategory(category);
    setActiveId(null);
  };

  const toggleEntry = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="timeline"
      className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-6 py-16 md:py-20 border-b border-(--border-subtle)"
    >
      <ScrollReveal>
        <div>
          <div className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-(--accent-primary) mb-3 block">
                Evolução do portfólio
              </span>
              <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-[-0.04em] text-(--text-primary)">
                Histórico do phelyp.dev
              </h2>
            </div>
            <p className="text-[15px] text-(--text-secondary) max-w-md">
              Registro das versões, decisões de arquitetura, segurança e
              mudanças visuais deste site. Clique em um marco para ver os
              detalhes.
            </p>
          </div>

          {/* Filtros por categoria */}
          <div
            className="flex flex-wrap items-center gap-2 mb-8 md:mb-10"
            role="group"
            aria-label="Filtrar marcos do portfólio por categoria"
          >
            {TIMELINE_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleSelectCategory(category)}
                  aria-pressed={isActive}
                  className={`px-3 py-1.5 rounded font-mono text-xs transition-colors duration-120 cursor-pointer border ${
                    isActive
                      ? "bg-(--accent-primary) text-(--on-primary) border-(--accent-primary) font-medium"
                      : "bg-(--bg-surface) text-(--text-secondary) border-(--border-subtle) hover:border-(--border-bright) hover:text-(--text-primary)"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* ── DESKTOP / TABLET (md+): Linha horizontal com marcos alternados ── */}
          <div className="hidden md:block">
            <div className="overflow-x-auto pb-2">
              <div className="relative min-w-[760px]">
                {/* Eixo horizontal central */}
                <div
                  aria-hidden="true"
                  className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-(--border-bright)"
                />

                <ol
                  className="grid gap-3 items-stretch"
                  style={{
                    gridTemplateColumns: `repeat(${filteredEntries.length}, minmax(0, 1fr))`,
                  }}
                >
                  {filteredEntries.map((entry, index) => {
                    const isTop = index % 2 === 0;
                    const isSelected = activeEntry?.id === entry.id;

                    return (
                      <li
                        key={entry.id}
                        className="relative grid grid-rows-[1fr_24px_1fr] items-stretch"
                      >
                        {/* Metade superior */}
                        <div className="flex flex-col justify-end items-center">
                          {isTop && (
                            <>
                              <TimelineCompactCard
                                entry={entry}
                                isSelected={isSelected}
                                onToggle={() => toggleEntry(entry.id)}
                              />
                              <span
                                aria-hidden="true"
                                className={`w-px h-5 transition-colors ${
                                  isSelected
                                    ? "bg-(--accent-primary)"
                                    : "bg-(--border-bright)"
                                }`}
                              />
                            </>
                          )}
                        </div>

                        {/* Nó central sobre a linha */}
                        <div className="flex items-center justify-center relative z-10">
                          <button
                            type="button"
                            onClick={() => toggleEntry(entry.id)}
                            aria-label={`Ver detalhes de ${entry.version} — ${entry.shortTitle}`}
                            aria-expanded={isSelected}
                            className={`h-3 w-3 rounded-full ring-4 ring-(--bg-base) transition-transform cursor-pointer ${
                              isSelected
                                ? "bg-(--accent-primary) scale-125"
                                : "bg-(--accent-primary)/80 hover:scale-125"
                            }`}
                          />
                        </div>

                        {/* Metade inferior */}
                        <div className="flex flex-col justify-start items-center">
                          {!isTop && (
                            <>
                              <span
                                aria-hidden="true"
                                className={`w-px h-5 transition-colors ${
                                  isSelected
                                    ? "bg-(--accent-primary)"
                                    : "bg-(--border-bright)"
                                }`}
                              />
                              <TimelineCompactCard
                                entry={entry}
                                isSelected={isSelected}
                                onToggle={() => toggleEntry(entry.id)}
                              />
                            </>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>

            {/* Painel de detalhes abaixo da trilha (mantém alinhamento intacto) */}
            <AnimatePresence mode="wait">
              {activeEntry && (
                <m.div
                  key={activeEntry.id}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: -8 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -6 }
                  }
                  transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                  className="mt-6"
                >
                  <TimelineDetailPanel
                    entry={activeEntry}
                    onClose={() => setActiveId(null)}
                  />
                </m.div>
              )}
            </AnimatePresence>
          </div>

          {/* ── MOBILE (< md): Trilha vertical compacta com expansão inline ── */}
          <ol className="md:hidden relative border-l border-(--border-subtle) ml-2 space-y-4">
            {filteredEntries.map((entry) => {
              const isSelected = activeEntry?.id === entry.id;
              return (
                <li key={entry.id} className="relative pl-5">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[5px] top-4 h-2.5 w-2.5 rounded-full ring-4 ring-(--bg-base) transition-colors ${
                      isSelected
                        ? "bg-(--accent-primary)"
                        : "bg-(--accent-primary)/75"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => toggleEntry(entry.id)}
                    aria-expanded={isSelected}
                    className={`w-full text-left bg-(--bg-surface) border rounded-md p-3.5 transition-colors cursor-pointer ${
                      isSelected
                        ? "border-(--accent-primary)"
                        : "border-(--border-subtle) hover:border-(--border-bright)"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2 font-mono text-[11px]">
                        <span className="text-(--accent-primary) font-medium">
                          {entry.version}
                        </span>
                        <span className="text-(--text-muted)">
                          {entry.dateLabel}
                        </span>
                      </div>
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className={`text-(--text-muted) transition-transform ${
                          isSelected ? "rotate-180 text-(--accent-primary)" : ""
                        }`}
                      />
                    </div>
                    <h3 className="font-display font-semibold text-sm text-(--text-primary)">
                      {entry.shortTitle}
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-(--text-muted)">
                      {entry.category}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <m.div
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1, height: "auto" }
                            : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-2">
                          <TimelineDetailPanel
                            entry={entry}
                            onClose={() => setActiveId(null)}
                            compact
                          />
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </div>
      </ScrollReveal>
    </section>
  );
}

function TimelineCompactCard({
  entry,
  isSelected,
  onToggle,
}: {
  entry: TimelineEntry;
  isSelected: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isSelected}
      className={`w-full text-left rounded-md p-3 border transition-colors duration-120 cursor-pointer bg-(--bg-surface) ${
        isSelected
          ? "border-(--accent-primary) bg-(--bg-surface-elevated)"
          : "border-(--border-subtle) hover:border-(--border-bright)"
      }`}
    >
      <div className="flex items-center justify-between gap-1.5 mb-1">
        <span className="font-mono text-[11px] font-medium text-(--accent-primary)">
          {entry.version}
        </span>
        <span className="font-mono text-[10px] text-(--text-muted)">
          {entry.dateLabel}
        </span>
      </div>
      <h3 className="font-display font-semibold text-[13px] leading-snug text-(--text-primary) line-clamp-2 mb-1.5">
        {entry.shortTitle}
      </h3>
      <div className="flex items-center justify-between gap-1">
        <span className="font-mono text-[10px] uppercase tracking-wider text-(--text-muted)">
          {entry.category}
        </span>
        {entry.screenshotUrl && (
          <span className="font-mono text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-xs border border-(--border-subtle) bg-(--bg-surface-elevated) text-(--text-secondary)">
            Foto
          </span>
        )}
      </div>
    </button>
  );
}

function TimelineDetailPanel({
  entry,
  onClose,
  compact = false,
}: {
  entry: TimelineEntry;
  onClose: () => void;
  compact?: boolean;
}) {
  return (
    <article
      className={`bg-(--bg-surface) border border-(--border-bright) rounded-md ${
        compact ? "p-4" : "p-6"
      }`}
    >
      <div
        className={`grid gap-5 ${
          entry.screenshotUrl && !compact
            ? "lg:grid-cols-12 items-start"
            : "grid-cols-1"
        }`}
      >
        <div
          className={
            entry.screenshotUrl && !compact ? "lg:col-span-7" : undefined
          }
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs mb-1">
                <span className="text-(--accent-primary) font-medium">
                  {entry.version}
                </span>
                <span aria-hidden="true" className="text-(--border-bright)">
                  ·
                </span>
                <span className="text-(--text-muted)">{entry.dateLabel}</span>
                <span aria-hidden="true" className="text-(--border-bright)">
                  ·
                </span>
                <span className="uppercase tracking-wider text-(--text-muted)">
                  {entry.category}
                </span>
              </div>
              <h3 className="font-display font-semibold text-base md:text-lg tracking-[-0.02em] text-(--text-primary)">
                {entry.title}
              </h3>
            </div>
            {!compact && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar detalhes do marco"
                className="inline-flex items-center justify-center w-8 h-8 rounded border border-(--border-subtle) bg-(--bg-surface-elevated) text-(--text-secondary) hover:text-(--text-primary) hover:border-(--border-bright) transition-colors cursor-pointer shrink-0"
              >
                <X size={14} aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="text-sm text-(--text-secondary) leading-relaxed mb-4">
            {entry.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-(--border-subtle)">
            <div className="flex flex-wrap gap-1.5">
              {entry.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-mono text-(--text-muted) px-2 py-0.5 rounded-xs bg-(--bg-surface-elevated) border border-(--border-subtle)"
                >
                  {tag}
                </span>
              ))}
            </div>
            {entry.linkUrl && (
              <a
                href={entry.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-(--accent-primary) hover:opacity-80 transition-opacity"
              >
                <span>Detalhes</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {entry.screenshotUrl && (
          <figure
            className={
              !compact ? "lg:col-span-5 flex flex-col gap-2" : "flex flex-col gap-2"
            }
          >
            <div className="overflow-hidden rounded border border-(--border-subtle) bg-(--bg-base)">
              <img
                src={entry.screenshotUrl}
                alt={entry.screenshotAlt || entry.title}
                width={640}
                height={400}
                loading="lazy"
                decoding="async"
                className="w-full h-auto object-cover"
              />
            </div>
            {entry.screenshotAlt && (
              <figcaption className="font-mono text-[11px] text-(--text-muted)">
                {entry.screenshotAlt}
              </figcaption>
            )}
          </figure>
        )}
      </div>
    </article>
  );
}
