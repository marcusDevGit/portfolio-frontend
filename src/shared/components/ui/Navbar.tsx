import { useState } from "react";
import { useCursorStore } from "../../stores/useCursorStore";
import { useThemeStore } from "../../stores/useThemeStore";
import { useCommandStore } from "../../stores/useCommandStore";
import { Sun, Moon, Menu, X, Search } from "lucide-react";
import { m, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Sobre", href: "#about" },
  { label: "Projetos", href: "#projects" },
  { label: "Stack", href: "#skills" },
  { label: "GitHub", href: "#github" },
  { label: "Contato", href: "#contact" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const setHovering = useCursorStore((state) => state.setHovering);
  const { theme, toggleTheme } = useThemeStore();
  const openCommandPalette = useCommandStore((state) => state.open);

  function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault();
    setIsMenuOpen(false);

    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const targetId = href.replace(/^#/, "");
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <header className="sticky top-0 z-50 bg-(--bg-base)/95 backdrop-blur-md border-b border-(--border-subtle)">
      <nav
        aria-label="Navegação principal"
        className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-6"
      >
        <a
          href="#top"
          onClick={(e) => scrollToSection(e, "#")}
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
          className="font-display font-semibold text-lg tracking-tight text-(--text-primary)"
        >
          MP<span className="text-(--accent-primary)">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-6 list-none">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="text-[13px] font-medium text-(--text-secondary) hover:text-(--text-primary) transition-colors duration-120 ease-out"
                onMouseEnter={() => setHovering(true)}
                onMouseLeave={() => setHovering(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCommandPalette}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            className="hidden sm:inline-flex items-center gap-2 px-3 py-1.5 rounded border border-(--border-subtle) bg-(--bg-surface) text-(--text-secondary) hover:text-(--text-primary) hover:border-(--border-bright) transition-colors duration-120 ease-out cursor-pointer"
            aria-label="Abrir paleta de comandos"
          >
            <Search size={14} aria-hidden="true" />
            <span className="text-[13px] font-medium">Comandos</span>
            <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded-xs bg-(--bg-surface-elevated) border border-(--border-subtle) text-(--text-muted)">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            className="inline-flex items-center justify-center w-9 h-9 rounded border border-(--border-subtle) bg-(--bg-surface) text-(--text-secondary) hover:text-(--text-primary) hover:border-(--border-bright) transition-colors duration-120 ease-out cursor-pointer"
            aria-label={
              theme === "dark"
                ? "Alternar para modo claro"
                : "Alternar para modo escuro"
            }
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-(--border-subtle) bg-(--bg-surface) text-(--text-secondary) hover:text-(--text-primary) hover:border-(--border-bright) transition-colors duration-120 ease-out cursor-pointer"
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <m.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="md:hidden bg-(--bg-surface) border-b border-(--border-subtle)"
          >
            <ul className="flex flex-col list-none px-6 py-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="block py-3.5 text-[15px] font-medium text-(--text-secondary) hover:text-(--text-primary) transition-colors duration-120 border-b border-(--border-dark) last:border-0"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="py-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    openCommandPalette();
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded border border-(--border-subtle) bg-(--bg-surface-elevated) text-(--text-secondary) text-sm font-medium cursor-pointer"
                >
                  <Search size={14} aria-hidden="true" />
                  Abrir comandos
                </button>
              </li>
            </ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
