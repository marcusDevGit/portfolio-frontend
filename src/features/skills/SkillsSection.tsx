import { useState, useEffect } from "react";
import { Sparkles, type LucideIcon } from "lucide-react";
import { ScrollReveal } from "../../shared/components/motion/ScrollReveal";
import { useProfileStore } from "../../shared/stores/useProfileStore";

type Skill = {
  name: string;
  icon?: string;
  lucideIcon?: LucideIcon;
  customSvg?: "gemini";
  maskIcon?: string;
  colored?: boolean;
};
type SkillCategory = {
  title: string;
  description: string;
  skills: Skill[];
};

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    description: "interfaces modernas e responsivas",
    skills: [
      { name: "React", icon: "devicon-react-original", colored: true },
      { name: "JavaScript", icon: "devicon-javascript-plain", colored: true },
      { name: "Tailwind", icon: "devicon-tailwindcss-plain", colored: true },
      { name: "HTML", icon: "devicon-html5-plain", colored: true },
      { name: "CSS", icon: "devicon-css3-plain", colored: true },
    ],
  },
  {
    title: "Backend",
    description: "APIs escaláveis e seguras",
    skills: [
      { name: "TypeScript", icon: "devicon-typescript-plain", colored: true },
      { name: "Node.js", icon: "devicon-nodejs-plain", colored: true },
      { name: "Express", icon: "devicon-express-original", colored: false },
      { name: "PostgreSQL", icon: "devicon-postgresql-plain", colored: true },
      { name: "Prisma", icon: "devicon-prisma-original", colored: false },
    ],
  },
  {
    title: "Ferramentas",
    description: "Fluxo de trabalho profissional",
    skills: [
      { name: "Git", icon: "devicon-git-plain", colored: true },
      { name: "GitHub", icon: "devicon-github-original", colored: false },
      { name: "Docker", icon: "devicon-docker-plain", colored: true },
      { name: "AI", lucideIcon: Sparkles },
      { name: "Gemini", customSvg: "gemini" },
      { name: "Antigravity", maskIcon: "/icons/antigravity.svg" },
    ],
  },
];

const EMPTY_STACKS: string[] = [];

export function SkillsSection() {
  const activeStacks = useProfileStore((state) => state.profile?.stacks ?? EMPTY_STACKS);
  const fetchProfile = useProfileStore((state) => state.fetchProfile);
  const [activeCategory, setActiveCategory] = useState<string>(
    SKILL_CATEGORIES[0].title,
  );

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const selectedCategory =
    SKILL_CATEGORIES.find((cat) => cat.title === activeCategory) ??
    SKILL_CATEGORIES[0];

  return (
    <section
      id="skills"
      className="relative z-10 max-w-[1200px] mx-auto px-6 py-16 md:py-20 border-b border-(--border-subtle)"
    >
      <ScrollReveal>
        <div>
          <div className="mb-10 md:mb-12 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-(--accent-primary) mb-3 block">
                Habilidades
              </span>
              <h2 className="font-display font-semibold text-3xl md:text-4xl tracking-[-0.04em] text-(--text-primary)">
                Stack técnica
              </h2>
            </div>
            <p className="text-[15px] text-(--text-secondary) max-w-md">
              Tecnologias que uso no dia a dia para construir os projetos.
            </p>
          </div>

          {/* Mobile: abas compactas para evitar 3 cards empilhados */}
          <div className="md:hidden space-y-4">
            <div
              className="flex items-center gap-2"
              role="tablist"
              aria-label="Categorias de habilidades"
            >
              {SKILL_CATEGORIES.map((category) => {
                const isSelected = category.title === selectedCategory.title;
                return (
                  <button
                    key={category.title}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category.title)}
                    className={`px-3.5 py-2 rounded font-mono text-xs transition-colors duration-120 cursor-pointer border ${
                      isSelected
                        ? "bg-(--accent-primary) text-(--on-primary) border-(--accent-primary) font-medium"
                        : "bg-(--bg-surface) text-(--text-secondary) border-(--border-subtle)"
                    }`}
                  >
                    {category.title}
                  </button>
                );
              })}
            </div>
            <SkillCategoryCard category={selectedCategory} />
          </div>

          {/* Desktop: grid completo com 3 colunas */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((category) => (
              <SkillCategoryCard key={category.title} category={category} />
            ))}
          </div>
          {activeStacks.length > 0 && (
            <div className="mt-10 md:mt-12 pt-6 border-t border-(--border-subtle)">
              <span className="font-mono text-xs uppercase tracking-widest text-(--text-muted) mb-4 block">
                Outras Tecnologias & Stacks Ativas
              </span>
              <div className="flex flex-wrap gap-2">
                {activeStacks.map((stack) => (
                  <span
                    key={stack}
                    className="px-3 py-1 rounded-xs bg-(--bg-surface) border border-(--border-subtle) text-xs font-mono text-(--text-secondary) hover:border-(--border-bright) hover:text-(--text-primary) transition-colors select-none"
                  >
                    {stack}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </ScrollReveal>
    </section>
  );
}

function SkillCategoryCard({ category }: { category: SkillCategory }) {
  const [showAll, setShowAll] = useState(false);
  const visibleSkills = showAll ? category.skills : category.skills.slice(0, 3);
  const hasMore = category.skills.length > 3;
  return (
    <div className="bg-(--bg-surface) border border-(--border-subtle) rounded-md p-6 hover:border-(--border-bright) transition-colors duration-120">
      <h3 className="font-display font-semibold text-(--text-primary) text-lg tracking-[-0.02em] mb-1">
        {category.title}
      </h3>
      <p className="text-xs text-(--text-muted) mb-6">{category.description}</p>
      <div className="grid grid-cols-3 gap-3">
        {visibleSkills.map((skill) => (
          <SkillItem key={skill.name} skill={skill} />
        ))}

        {!showAll &&
          category.skills.slice(3).map((skill) => (
            <div key={skill.name} className="hidden md:block">
              <SkillItem skill={skill} />
            </div>
          ))}
      </div>
      {hasMore && (
        <button
          type="button"
          onClick={() => setShowAll((prev) => !prev)}
          className="md:hidden mt-4 font-mono text-xs uppercase tracking-wider text-(--accent-primary) hover:opacity-80 transition-opacity duration-120 cursor-pointer"
        >
          {showAll ? "Ver menos ↑" : `+${category.skills.length - 3} mais ↓`}
        </button>
      )}
    </div>
  );
}

function SkillItem({ skill }: { skill: Skill }) {
  const LucideIconComponent = skill.lucideIcon;
  return (
    <div className="group flex flex-col items-center gap-2 p-3 rounded border border-transparent hover:border-(--border-subtle) hover:bg-(--bg-surface-elevated) transition-colors duration-120 cursor-default">
      {skill.customSvg === "gemini" ? (
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          aria-hidden="true"
          className="text-(--accent-primary) group-hover:scale-105 transition-transform duration-120"
        >
          <path
            fill="currentColor"
            d="M12 0C12 6.627 17.373 12 24 12C17.373 12 12 17.373 12 24C12 17.373 6.627 12 0 12C6.627 12 12 6.627 12 0Z"
          />
        </svg>
      ) : skill.maskIcon ? (
        <span
          aria-hidden="true"
          className="w-6 h-6 bg-(--accent-primary) group-hover:scale-105 transition-transform duration-120"
          style={{
            WebkitMaskImage: `url(${skill.maskIcon})`,
            maskImage: `url(${skill.maskIcon})`,
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
          }}
        />
      ) : LucideIconComponent ? (
        <LucideIconComponent
          size={24}
          aria-hidden="true"
          className="text-(--accent-primary) group-hover:scale-105 transition-transform duration-120"
        />
      ) : (
        <i
          className={`${skill.icon} ${skill.colored ? "colored" : "text-(--text-secondary)"} text-2xl group-hover:scale-105 transition-transform duration-120`}
        />
      )}
      <span className="text-[11px] font-mono text-(--text-muted) text-center leading-tight group-hover:text-(--text-primary) transition-colors duration-120">
        {skill.name}
      </span>
    </div>
  );
}
