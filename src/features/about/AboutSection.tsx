import { useState, useEffect } from "react";
import { PROJECTS } from "../projects/projects.data";
import { ScrollReveal } from "../../shared/components/motion/ScrollReveal";
import { useProfileStore } from "../../shared/stores/useProfileStore";

export function AboutSection() {
  const [isExpanded, setIsExpanded] = useState(false);
  const profile = useProfileStore((state) => state.profile);
  const fetchProfile = useProfileStore((state) => state.fetchProfile);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return (
    <section
      id="about"
      className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 md:py-20 border-b border-(--border-subtle)"
    >
      <ScrollReveal>
        <div>
          {/* Cabeçalho Editorial */}
          <div className="mb-10 md:mb-12">
            <span className="font-mono text-xs uppercase tracking-widest text-(--accent-primary) mb-3 block">
              Sobre
            </span>
            <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-[-0.04em] text-(--text-primary)">
              Quem sou eu
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-8 bg-(--bg-surface) border border-(--border-subtle) rounded-md p-6 md:p-8 flex flex-col justify-between">
              <div className="space-y-4 text-[15px] text-(--text-secondary) leading-relaxed max-w-[65ch]">
                {profile?.bio ? (
                  <p className="whitespace-pre-line">{profile.bio}</p>
                ) : (
                  <p>
                    Desenvolvedor{" "}
                    <strong className="text-(--text-primary) font-medium">
                      Full Stack
                    </strong>{" "}
                    em formação, com foco em aplicações modernas utilizando
                    React.js, Node.js, PostgreSQL e TypeScript. Adquirindo
                    experiência com desenvolvimento de interfaces responsivas,
                    APIs REST e integração entre frontend e backend.
                  </p>
                )}
                <div
                  className={`space-y-4 ${isExpanded ? "block" : "hidden"} md:block`}
                >
                  <p>
                    Além da área de tecnologia, minha trajetória profissional
                    desenvolveu habilidades importantes como{" "}
                    <strong className="text-(--text-primary) font-medium">
                      trabalho em equipe, suporte técnico e comunicação.
                    </strong>
                  </p>
                  <p>
                    Atualmente busco oportunidades para crescer como
                    desenvolvedor e contribuir com projetos reais no mercado de
                    tecnologia.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsExpanded((prev) => !prev)}
                className="md:hidden mt-4 self-start font-mono text-xs uppercase tracking-widest text-(--accent-primary) hover:opacity-80 transition-opacity duration-120 cursor-pointer"
              >
                {isExpanded ? "Ver menos ↑" : "Ver mais ↓"}
              </button>
            </div>

            <div className="lg:col-span-4 bg-(--bg-surface) border border-(--border-subtle) rounded-md p-5 md:p-6 lg:p-8 grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-6 items-center">
              <div className="text-center lg:text-left pr-2 lg:pr-0 border-r lg:border-r-0 lg:border-b border-(--border-subtle) lg:pb-5">
                <p className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl tracking-tight text-(--accent-primary)">
                  {PROJECTS.length}
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-(--text-muted) mt-1">
                  Projetos realizados
                </p>
              </div>
              <div className="text-center lg:text-left pr-2 lg:pr-0 border-r lg:border-r-0 lg:border-b border-(--border-subtle) lg:pb-5">
                <p className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl tracking-tight text-(--accent-primary)">
                  Full Stack
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-(--text-muted) mt-1">
                  Perfil técnico
                </p>
              </div>
              <div className="text-center lg:text-left">
                <p className="font-display font-semibold text-xl sm:text-2xl lg:text-3xl tracking-tight text-(--accent-primary)">
                  100%
                </p>
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-(--text-muted) mt-1">
                  Foco em qualidade
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
