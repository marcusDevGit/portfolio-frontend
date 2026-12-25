import { useState, useEffect, useRef } from "react";
import { useCursorStore } from "../../stores/useCursorStore";
import { useThemeStore } from "../../stores/useThemeStore";
import { useCommandStore } from "../../stores/useCommandStore";
import { Sun, Moon, Menu, X, Search } from "lucide-react";
import { m, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
  { label: "Sobre", href: "#about", index: "01" },
  { label: "Projetos", href: "#projects", index: "02" },
  { label: "Stack", href: "#skills", index: "03" },
  { label: "GitHub", href: "#github", index: "04" },
  { label: "Evolução", href: "#timeline", index: "05" },
  { label: "Contato", href: "#contact", index: "06" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const setHovering = useCursorStore((state) => state.setHovering);
  const { theme, toggleTheme } = useThemeStore();
  const openCommandPalette = useCommandStore((state) => state.open);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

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
        className="max-w-[1200px] mx-auto px-5 md:px-6 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-6"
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
          {/* Botão compacto (ícone) para Command Palette no mobile */}
          <button
            type="button"
            onClick={openCommandPalette}
            className="sm:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-(--border-subtle) bg-(--bg-surface) text-(--text-secondary) hover:text-(--text-primary) hover:border-(--border-bright) transition-colors duration-120 ease-out cursor-pointer"
            aria-label="Abrir paleta de comandos"
          >
            <Search size={16} aria-hidden="true" />
          </button>

          {/* Botão expandido para Command Palette em telas >= sm */}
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
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className={`md:hidden inline-flex items-center justify-center w-9 h-9 rounded border transition-colors duration-120 ease-out cursor-pointer ${
              isMenuOpen
                ? "border-(--border-bright) bg-(--bg-surface-elevated) text-(--text-primary)"
                : "border-(--border-subtle) bg-(--bg-surface) text-(--text-secondary) hover:text-(--text-primary) hover:border-(--border-bright)"
            }`}
            aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu-panel"
          >
            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <m.nav
            id="mobile-menu-panel"
            aria-label="Menu móvel"
            key="mobile-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="md:hidden px-5 py-2 border-t border-(--border-subtle) bg-(--bg-surface) flex flex-col divide-y divide-(--border-subtle)"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="py-3 flex items-center justify-between text-sm font-medium text-(--text-primary) hover:text-(--accent-primary) transition-colors duration-120"
              >
                <span>{link.label}</span>
                <span className="font-mono text-xs text-(--accent-primary)">
                  {link.index}
                </span>
              </a>
            ))}
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
