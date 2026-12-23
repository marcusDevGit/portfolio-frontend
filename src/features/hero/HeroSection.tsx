import { m, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, Code2, Briefcase } from "lucide-react";
import { useProfileStore } from "../../shared/stores/useProfileStore";
import { useCursorStore } from "../../shared/stores/useCursorStore";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const profile = useProfileStore((state) => state.profile);
  const setHovering = useCursorStore((state) => state.setHovering);

  const portraitSrc = profile?.avatarUrl || "/images/perfil-port.png";

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay, ease: [0.2, 0, 0, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative z-10 max-w-[1200px] mx-auto px-5 md:px-6 py-8 md:py-20 border-b border-(--border-subtle)"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
        {/* Coluna Esquerda (7 cols) — Identidade Editorial */}
        <div className="lg:col-span-7 flex flex-col items-start gap-5 md:gap-6">
          <m.div {...fadeUp(0)} className="inline-flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full bg-(--accent-primary)"
              aria-hidden="true"
            />
            <span className="font-mono text-xs tracking-[0.03em] text-(--text-secondary)">
              Disponível para projetos
            </span>
          </m.div>

          <m.div {...fadeUp(0.06)} className="flex flex-col gap-2">
            <p className="text-[15px] text-(--text-muted)">Olá, eu sou</p>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-[64px] leading-[1.06] tracking-[-0.05em] text-(--text-primary) text-balance">
              Marcus Phellypp<span className="text-(--accent-primary)">.</span>
            </h1>
            <p className="font-display font-semibold text-lg tracking-[-0.02em] text-(--text-secondary)">
              Desenvolvedor Full Stack
            </p>
          </m.div>

          <m.p
            {...fadeUp(0.12)}
            className="text-[17px] leading-[1.65] text-(--text-secondary) max-w-[54ch] text-pretty"
          >
            Construo aplicações web escaláveis e interfaces precisas com React,
            Node.js e TypeScript — unindo arquitetura limpa no backend e
            disciplina tipográfica no frontend.
          </m.p>

          <m.div
            {...fadeUp(0.18)}
            className="flex items-center gap-3 w-full sm:w-auto sm:gap-4 pt-2"
          >
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-(--accent-primary) text-(--on-primary) font-medium text-sm transition-opacity duration-120 ease-out hover:opacity-90"
            >
              <span>Explorar projetos</span>
              <ArrowDown size={16} aria-hidden="true" className="hidden sm:inline" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-2 py-2.5 sm:py-2 rounded sm:rounded-none border border-(--border-bright) sm:border-0 font-medium text-sm text-(--text-primary) sm:text-(--text-secondary) hover:text-(--text-primary) transition-colors duration-120 ease-out"
            >
              <span className="sm:hidden">Contato</span>
              <span className="hidden sm:inline">Entrar em contato</span>
              <ArrowRight size={15} aria-hidden="true" className="hidden sm:inline" />
            </a>
          </m.div>

          <m.div
            {...fadeUp(0.24)}
            className="flex items-center gap-5 pt-4 border-t border-(--border-subtle) w-full max-w-sm"
          >
            <a
              href="https://github.com/marcusDevGit"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-(--text-muted) hover:text-(--text-primary) transition-colors duration-120"
            >
              <Code2 size={14} aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/marcus25-dev/"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHovering(true)}
              onMouseLeave={() => setHovering(false)}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-(--text-muted) hover:text-(--text-primary) transition-colors duration-120"
            >
              <Briefcase size={14} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </m.div>
        </div>

        {/* Coluna Direita (5 cols) — Retrato Editorial */}
        <m.div
          {...fadeUp(0.14)}
          className="lg:col-span-5 flex flex-col gap-2.5"
        >
          <div className="aspect-[4/4.7] w-full overflow-hidden rounded border border-(--border-bright) bg-(--bg-surface)">
            <img
              src={portraitSrc}
              alt="Retrato de Marcus Phellypp, desenvolvedor Full Stack"
              width={480}
              height={564}
              loading="eager"
              decoding="async"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <p className="font-mono text-xs text-(--text-muted) flex items-center justify-between">
            <span>phelyp.dev</span>
            <span>Brasil · Full Stack</span>
          </p>
        </m.div>
      </div>
    </section>
  );
}
